import { readFileSync, mkdtempSync, statSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

// The manifest contains only operational data. Validate the entire input before
// creating a new release data directory; never overwrite a live database.
const file=process.argv[2], parent=process.argv[3];
if(!file||!parent||!isAbsolute(parent)||(statSync(parent).mode&0o077)!==0||(statSync(file).mode&0o077)!==0)throw Error('Use a private manifest and absolute private parent directory (0700)');
const payload=JSON.parse(readFileSync(file,'utf8'));
if(payload.version!==1||!Array.isArray(payload.users)||!Array.isArray(payload.documents)||payload.expected?.users!==payload.users.length||payload.expected?.documents!==payload.documents.length)throw Error('Manifest counts failed');
const ids=new Set(), emails=new Set(), docs=new Set();
for(const user of payload.users){
  const {uid,email,verified,disabled}=user;
  if(typeof uid!=='string'||!uid||uid.includes('/')||uid==='.'||uid==='..'||ids.has(uid)||typeof email!=='string'||email!==email.toLowerCase()||email.length>254||!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)||emails.has(email)||typeof verified!=='boolean'||typeof disabled!=='boolean')throw Error('Invalid or duplicate account; reconcile before import');
  ids.add(uid);emails.add(email);
}
for(const {path,data} of payload.documents){
  if(typeof path!=='string'||docs.has(path)||path.split('/').length%2!==0||path.split('/').some(v=>!v||v==='.'||v==='..')||!data||typeof data!=='object'||Array.isArray(data))throw Error('Invalid or duplicate document');
  if(['certificationUsers','certificates','certificationAttempts','certificateEligibilities','certificateIssuances'].includes(path.split('/')[0])){
    const uid=path.startsWith('certificationUsers/')?path.split('/')[1]:data.uid;
    if(typeof uid!=='string'||!ids.has(uid))throw Error('Unmatched authorization record; reconcile before import');
  }
  docs.add(path);
}
process.umask(0o077);
const target=mkdtempSync(join(parent,'politangle-import-'));
const db=new DatabaseSync(join(target,'documents.sqlite'));
try {
  db.prepare('ATTACH DATABASE ? AS accounts').run(join(target,'accounts.sqlite'));
  db.exec(`BEGIN IMMEDIATE;
    CREATE TABLE documents (collection TEXT NOT NULL, id TEXT NOT NULL, body TEXT NOT NULL CHECK(json_valid(body)), PRIMARY KEY(collection,id)) WITHOUT ROWID;
    CREATE TABLE accounts.users (uid TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, verified INTEGER NOT NULL DEFAULT 0, password TEXT, disabled INTEGER NOT NULL DEFAULT 0);
  `);
  const docWrite=db.prepare('INSERT INTO documents VALUES(?,?,?)');
  for(const {path,data} of payload.documents){
    const at=path.lastIndexOf('/');
    docWrite.run(path.slice(0,at),path.slice(at+1),JSON.stringify(data));
  }
  const userWrite=db.prepare('INSERT INTO accounts.users(uid,email,verified,disabled) VALUES(?,?,?,?)');
  for(const u of payload.users)userWrite.run(u.uid,u.email,Number(u.verified),Number(u.disabled));
  if(db.prepare('SELECT count(*) n FROM documents').get().n!==payload.expected.documents||db.prepare('SELECT count(*) n FROM accounts.users').get().n!==payload.expected.users)throw Error('Import totals do not reconcile');
  db.exec('COMMIT');
} catch(error){try{db.exec('ROLLBACK');}catch{} throw error;} finally{db.close();}
console.log(`Read back ${payload.expected.users} accounts and ${payload.expected.documents} documents in ${target}`);
