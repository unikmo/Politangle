import { createHash, randomBytes, scrypt as scryptCb, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { getAdminDb } from './db';

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export const SESSION_SECONDS = 60 * 60 * 24 * 5;
const TOKEN_SECONDS = { verify: 60 * 60 * 24 * 3, reset: 60 * 60 } as const;

export const sha = (value: string) => createHash('sha256').update(value).digest('hex');
export const normalizeEmail = (value: string) => value.trim().toLowerCase();
export const validEmail = (value: string) => value.length <= 254 && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(value);

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, 64);
  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`;
}
export async function checkPassword(password: string, stored: unknown) {
  if (typeof stored !== 'string') return false;
  const [kind, salt, hash] = stored.split('$');
  if (kind !== 'scrypt' || !salt || !hash) return false;
  const expected = Buffer.from(hash, 'base64');
  const actual = await scrypt(password, Buffer.from(salt, 'base64'), expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export type AuthUser = { uid: string; email: string; emailVerified: boolean };

export async function findUserByEmail(email: string) {
  const snap = await getAdminDb().collection('authUsers').where('email', '==', normalizeEmail(email)).limit(1).get();
  const doc = snap.docs[0];
  return doc ? ({ ...(doc.data() as Record<string, any>), uid: doc.id } as { uid: string; email: string; passwordHash: string | null; emailVerified: boolean }) : null;
}

export async function createUser(email: string, password: string) {
  const db = getAdminDb();
  const key = normalizeEmail(email);
  const uid = randomBytes(14).toString('hex');
  const passwordHash = await hashPassword(password);
  // The email lock doc makes two parallel sign-ups for one address impossible.
  await db.runTransaction(async (tx) => {
    const lock = db.collection('authEmails').doc(sha(key));
    if ((await tx.get(lock)).exists) throw new Error('EMAIL_IN_USE');
    tx.create(lock, { uid });
    tx.create(db.collection('authUsers').doc(uid), { email: key, passwordHash, emailVerified: false, createdAt: new Date().toISOString() });
  });
  return uid;
}

export async function issueToken(uid: string, kind: keyof typeof TOKEN_SECONDS) {
  const token = randomBytes(32).toString('base64url');
  await getAdminDb().collection('authTokens').doc(sha(token)).set({
    uid, kind, expiresAt: new Date(Date.now() + TOKEN_SECONDS[kind] * 1000).toISOString(),
  });
  return token;
}
export async function consumeToken(token: string, kind: keyof typeof TOKEN_SECONDS) {
  const ref = getAdminDb().collection('authTokens').doc(sha(token));
  return getAdminDb().runTransaction(async (tx) => {
    const snap = await tx.get(ref);
    const row = snap.data();
    if (!row || row.kind !== kind || new Date(row.expiresAt).getTime() < Date.now()) return null;
    tx.delete(ref);
    return row.uid as string;
  });
}

export async function createSession(uid: string) {
  const token = randomBytes(32).toString('base64url');
  await getAdminDb().collection('authSessions').doc(sha(token)).set({
    uid, expiresAt: new Date(Date.now() + SESSION_SECONDS * 1000).toISOString(),
  });
  return token;
}
export async function destroySession(token: string) {
  await getAdminDb().collection('authSessions').doc(sha(token)).delete();
}
export async function userForSession(token: string): Promise<AuthUser | null> {
  const db = getAdminDb();
  const session = (await db.collection('authSessions').doc(sha(token)).get()).data();
  if (!session || new Date(session.expiresAt).getTime() < Date.now()) return null;
  const user = (await db.collection('authUsers').doc(session.uid).get()).data();
  if (!user) return null;
  return { uid: session.uid, email: user.email, emailVerified: user.emailVerified === true };
}
