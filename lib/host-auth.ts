import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { hostMailConfig, hostMailTransport } from './host-mail';
import { openPrivateDb } from './host-storage';

const derive = promisify(scrypt);
const hash = (value:string) => createHash('sha256').update(value).digest('hex');
const random = () => randomBytes(32).toString('base64url');
export const validToken = (value:unknown):value is string => typeof value==='string' && /^[A-Za-z0-9_-]{43}$/.test(value);
export const MAX_AGE = 5*86400;
const DUMMY = Buffer.alloc(16, 1).toString('hex');
export const emailAddress = (value:unknown) => {
  const email=typeof value==='string'?value.trim().toLowerCase():'';
  return email.length<=254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)?email:'';
};
export const validPassword = (value:unknown):value is string => typeof value==='string' && value.length>=8 && Buffer.byteLength(value)<=512;
type User = { uid: string; email: string; verified: number; password: string | null };
type Purpose = 'verify' | 'reset';
let conn: ReturnType<typeof openPrivateDb> | undefined;
export function authDb() {
  if (conn) return conn;
  const db=openPrivateDb('accounts.sqlite');
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (uid TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, verified INTEGER NOT NULL DEFAULT 0, password TEXT, disabled INTEGER NOT NULL DEFAULT 0);
    CREATE TABLE IF NOT EXISTS sessions (key TEXT PRIMARY KEY, uid TEXT NOT NULL REFERENCES users(uid), expiry INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS sessions_uid ON sessions(uid);
    CREATE INDEX IF NOT EXISTS sessions_expiry ON sessions(expiry);
    CREATE TABLE IF NOT EXISTS tokens (key TEXT PRIMARY KEY, uid TEXT NOT NULL REFERENCES users(uid), purpose TEXT NOT NULL, expiry INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS tokens_uid ON tokens(uid,purpose);
    CREATE INDEX IF NOT EXISTS tokens_expiry ON tokens(expiry);
    CREATE TABLE IF NOT EXISTS limits (key TEXT PRIMARY KEY, n INTEGER NOT NULL, expiry INTEGER NOT NULL);
    CREATE INDEX IF NOT EXISTS limits_expiry ON limits(expiry);
  `);
  return conn=db;
}
function atomic<T>(work:()=>T) {
  const db=authDb();
  db.exec('BEGIN IMMEDIATE');
  try {const value=work(); db.exec('COMMIT'); return value;}
  catch(error) {db.exec('ROLLBACK');throw error;}
}
const getByEmail = (email:string) => authDb().prepare('SELECT * FROM users WHERE email=? AND disabled=0').get(email) as User|undefined;
export function allowAuth(action:string,email:string,perAddress:number) {
  return atomic(()=>{
    const db=authDb(), now=Date.now(), window=10*60*1000, expiry=(Math.floor(now/window)+1)*window;
    db.prepare('DELETE FROM limits WHERE expiry<=?').run(now);
    const count=db.prepare('SELECT n FROM limits WHERE key=?');
    const update=db.prepare('INSERT INTO limits VALUES(?,1,?) ON CONFLICT(key) DO UPDATE SET n=n+1');
    const scoped=hash(action+'\0'+email), global='global:'+action;
    if(Number(count.get(scoped)?.n??0)>=perAddress || Number(count.get(global)?.n??0)>=180)return false;
    update.run(scoped,expiry);update.run(global,expiry);return true;
  });
}
async function encode(password:string,salt=randomBytes(16).toString('hex')) {
  const key=await derive(password,salt,64) as Buffer;
  return salt+':'+key.toString('hex');
}
export async function register(email:string,password:string) {
  const encoded=await encode(password);
  const user={uid:randomUUID(),email,verified:0,password:encoded};
  const r=authDb().prepare('INSERT INTO users(uid,email,password) VALUES(?,?,?) ON CONFLICT(email) DO NOTHING').run(user.uid,email,encoded);
  return r.changes===1?user:null;
}
export async function authenticate(email:string,password:string) {
  const user=getByEmail(email), stored=user?.password??DUMMY+':'+Buffer.alloc(64).toString('hex');
  const computed=await encode(password,stored.split(':')[0]);
  return timingSafeEqual(Buffer.from(computed),Buffer.from(stored)) && user?.password ? user : null;
}
export function createSession(uid:string, expectedPassword:string|null) {
  const token=random();
  return atomic(()=>{
    const db=authDb(), now=Date.now();
    // A concurrent password reset must not let an old password create a new session.
    const current=db.prepare('SELECT password FROM users WHERE uid=? AND disabled=0').get(uid);
    if(!current || current.password!==expectedPassword) throw new Error('Credentials changed');
    db.prepare('DELETE FROM sessions WHERE expiry<=?').run(now);
    db.prepare('INSERT INTO sessions VALUES(?,?,?)').run(hash(token),uid,now+MAX_AGE*1000);
    return token;
  });
}
export function sessionUser(token:unknown) {
  return validToken(token)?authDb().prepare('SELECT u.uid,u.email,u.verified FROM sessions s JOIN users u ON u.uid=s.uid WHERE s.key=? AND s.expiry>? AND u.disabled=0').get(hash(token),Date.now()) as Omit<User,'password'>|undefined:undefined;
}
export function revokeSession(token:unknown) {
  if(validToken(token))authDb().prepare('DELETE FROM sessions WHERE key=?').run(hash(token));
}
export function issueToken(uid:string,purpose:Purpose) {
  const token=random();
  atomic(()=>{
    const db=authDb(), now=Date.now();
    db.prepare('DELETE FROM tokens WHERE expiry<=?').run(now);
    // Keep an earlier delivered token usable if SMTP rejects a resend.
    db.prepare('INSERT INTO tokens VALUES(?,?,?,?)').run(hash(token),uid,purpose,now+(purpose==='verify'?86400000:1800000));
  });
  return token;
}
export async function consumeToken(token:string,purpose:Purpose,password?:string) {
  if(!validToken(token) || (purpose==='reset'&&!validPassword(password))) return false;
  const secret=hash(token);
  const select=authDb().prepare('SELECT t.uid FROM tokens t JOIN users u ON t.uid=u.uid WHERE t.key=? AND t.purpose=? AND t.expiry>? AND u.disabled=0');
  if(!select.get(secret,purpose,Date.now()))return false;
  const encoded=purpose==='reset'?await encode(password!):null;
  return atomic(()=>{
    const uid=select.get(secret,purpose,Date.now())?.uid;
    if(typeof uid!=='string')return false;
    const db=authDb();
    if(purpose==='verify')db.prepare('UPDATE users SET verified=1 WHERE uid=?').run(uid);
    else {
      db.prepare('UPDATE users SET password=?,verified=1 WHERE uid=?').run(encoded,uid);
      db.prepare('DELETE FROM sessions WHERE uid=?').run(uid);
    }
    db.prepare('DELETE FROM tokens WHERE uid=? AND purpose=?').run(uid,purpose);
    return true;
  });
}
export function requestReset(email:string) {return getByEmail(email);}
export function accountOrigin(env:NodeJS.ProcessEnv=process.env) {
  try {
    const url=new URL(env.POLITANGLE_ORIGIN??'');
    if(url.protocol==='https:' && url.origin===env.POLITANGLE_ORIGIN)return url.origin;
    if(env.NODE_ENV!=='production' && url.protocol==='http:' && ['localhost','127.0.0.1'].includes(url.hostname) && url.origin===env.POLITANGLE_ORIGIN)return url.origin;
  } catch {}
  return '';
}
export function authMailConfigured(env:NodeJS.ProcessEnv=process.env) {
  return Boolean(accountOrigin(env)&&env.POLITANGLE_DATA_DIR&&hostMailConfig(env));
}
export function sameOrigin(request:Request) {
  const origin=request.headers.get('origin');
  return Boolean(origin&&origin===accountOrigin()&&request.headers.get('content-type')?.split(';')[0]==='application/json');
}
export async function sendAccountEmail(user:{uid:string;email:string},purpose:Purpose) {
  if(!authMailConfigured()) throw new Error('Account delivery is not configured');
  const token=issueToken(user.uid,purpose);
  const url=accountOrigin()+'/account#'+purpose+'='+token;
  const config=hostMailConfig()!;
  const transport=hostMailTransport(config);
  const result=await transport.sendMail({from:{name:'Politangle',address:config.user},to:user.email,
    subject:purpose==='verify'?'Verify your Politangle email':'Reset your Politangle password',
    text:'Open this one-time link in your browser:\n\n'+url+'\n\nIf you did not request this, you can ignore this message.'});
  if(!result.accepted?.length||result.rejected?.length)throw new Error('Account email not accepted');
}
