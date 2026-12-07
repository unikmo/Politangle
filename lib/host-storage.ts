import { randomUUID } from 'node:crypto';
import { lstatSync, mkdirSync } from 'node:fs';
import { join, isAbsolute } from 'node:path';
import { DatabaseSync } from 'node:sqlite';

type Data = Record<string, any>;
type Mode = 'replace' | 'merge' | 'create' | 'update';
class Increment { constructor(readonly amount: number) {} }
class ServerTime {}
export const FieldValue = { increment: (amount: number) => new Increment(amount), serverTimestamp: () => new ServerTime() };

function assign(input: Data, current: Data, merge: boolean): Data {
  const out: Data = Object.assign(Object.create(null), merge ? current : {});
  for (const [k,v] of Object.entries(input)) {
    if (v === undefined) continue;
    if (v instanceof Increment) out[k] = (typeof current[k] === 'number' ? current[k] : 0) + v.amount;
    else if (v instanceof ServerTime) out[k] = new Date().toISOString();
    else if (v !== null && typeof v === 'object' && !Array.isArray(v) && !(v instanceof Date)) {
      const prior = Object.hasOwn(current, k) && typeof current[k] === 'object' && current[k] !== null && !Array.isArray(current[k]) ? current[k] : Object.create(null);
      out[k] = assign(v, prior, merge);
    } else out[k] = v;
  }
  return out;
}

export function openPrivateDb(name: string) {
  const dir = process.env.POLITANGLE_DATA_DIR;
  if (!dir || !isAbsolute(dir)) throw new Error('An absolute private POLITANGLE_DATA_DIR is required');
  mkdirSync(dir, {recursive:true, mode:0o700});
  const st=lstatSync(dir);
  if(!st.isDirectory()||(st.mode&0o077)!==0) throw new Error('Data directory must be private (0700) and not a symlink');
  const conn = new DatabaseSync(join(dir, name));
  conn.exec('PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON;');
  return conn;
}

function safeKey(value: string) {
  if (!value || value.includes('/') || value === '.' || value === '..') throw new Error('Invalid document path segment');
  return value;
}

class Snapshot {
  constructor(readonly id: string, private readonly row?: Data, readonly ref?: Document) {}
  get exists() { return this.row !== undefined; }
  data(): Data | undefined { return this.row; }
}
class Result extends Snapshot {
  constructor(id: string, private readonly body: Data) { super(id, body); }
  override data(): Data { return this.body; }
}
class Document {
  constructor(readonly store: Store, readonly path: string, readonly id: string) {}
  collection(name: string) { return this.store.collection(this.path+'/'+this.id+'/'+safeKey(name)); }
  get() { return this.store.serial(() => this.store.read(this)); }
  set(data: Data, opts?: {merge?: boolean}) { return this.store.serial(() => this.store.write(this, data, opts?.merge ? 'merge' : 'replace')); }
  create(data: Data) { return this.store.serial(() => this.store.write(this, data, 'create')); }
  update(data: Data) { return this.store.serial(() => this.store.write(this, data, 'update')); }
}
type Filter = [string, unknown];
class Query {
  constructor(readonly store: Store, readonly path: string, readonly filters: Filter[] = [], readonly sort?: [string,'asc'|'desc'], readonly cap?: number) {}
  where(key: string, operator: '==', value: unknown) {
    if (operator !== '==' || !['string','number','boolean'].includes(typeof value)) throw new Error('Unsupported document filter');
    return new Query(this.store,this.path,[...this.filters,[key,value]],this.sort,this.cap);
  }
  orderBy(key: string, direction: 'asc'|'desc'='asc') {return new Query(this.store,this.path,this.filters,[key,direction],this.cap);}
  limit(n: number) { if (!Number.isSafeInteger(n) || n<1) throw new Error('Invalid document limit'); return new Query(this.store,this.path,this.filters,this.sort,n);}
  private sql() {
    // All values are bound. The only SQL interpolation is a fixed ASC/DESC keyword.
    const params: (string|number)[] = [this.path];
    const jsonKey = (key:string) => {
      if (!/^[A-Za-z0-9_]+$/.test(key)) throw new Error('Unsupported field name');
      return '$.'+key;
    };
    let sql = 'FROM documents WHERE collection=?';
    for (const [key,val] of this.filters) {
      sql += ' AND json_extract(body,?) = json_extract(?,\'$\') AND json_type(body,?) = json_type(?,\'$\')';
      const serialized = JSON.stringify(val);
      params.push(jsonKey(key), serialized, jsonKey(key), serialized);
    }
    if (this.sort) {
      sql += ' AND json_type(body,?) IS NOT NULL ORDER BY json_extract(body,?) '+(this.sort[1]==='desc'?'DESC':'ASC')+', id ASC';
      params.push(jsonKey(this.sort[0]),jsonKey(this.sort[0]));
    } else sql += ' ORDER BY id ASC';
    if (this.cap !== undefined) { sql+=' LIMIT ?'; params.push(this.cap); }
    return {sql,params};
  }
  get() { return this.store.serial(() => {
    const {sql,params}=this.sql();
    const rows=this.store.db.prepare('SELECT id,body '+sql).all(...params);
    const docs=rows.map(row=>new Result(String(row.id),JSON.parse(String(row.body))));
    return {docs, empty:docs.length===0, size:docs.length};
  }); }
  count() { return {get: () => this.store.serial(() => {
    const {sql,params}=this.sql();
    const count=Number(this.store.db.prepare('SELECT count(*) AS n FROM (SELECT id '+sql+')').get(...params)?.n);
    return { data: () => ({count}) };
  }) }; }
}
class Collection extends Query {
  doc(id: string = randomUUID()) {return new Document(this.store,this.path,safeKey(id));}
  async add(data: Data) {const ref=this.doc(); await this.store.serial(()=>this.store.write(ref,data,'create')); return ref;}
}
class Transaction {
  constructor(private store: Store) {}
  async get(ref: Document) {return this.store.read(ref);}
  set(ref: Document,data: Data,opts?:{merge?:boolean}) {this.store.write(ref,data,opts?.merge?'merge':'replace'); return this;}
  update(ref: Document,data: Data) {this.store.write(ref,data,'update');return this;}
  create(ref: Document,data: Data) {this.store.write(ref,data,'create');return this;}
}
export class Store {
  readonly db: DatabaseSync;
  private tail: Promise<unknown> = Promise.resolve();
  constructor() {
    this.db=openPrivateDb('documents.sqlite');
    this.db.exec('CREATE TABLE IF NOT EXISTS documents (collection TEXT NOT NULL, id TEXT NOT NULL, body TEXT NOT NULL CHECK(json_valid(body)), PRIMARY KEY(collection,id)) WITHOUT ROWID;');
  }
  serial<T>(work: ()=>T|Promise<T>): Promise<T> {
    const next=this.tail.then(work);
    this.tail=next.then(()=>undefined,()=>undefined);
    return next;
  }
  collection(path: string) { path.split('/').forEach(safeKey); return new Collection(this,path); }
  read(ref: Document) {
    const row=this.db.prepare('SELECT body FROM documents WHERE collection=? AND id=?').get(ref.path,ref.id);
    return new Snapshot(ref.id,row ? JSON.parse(String(row.body)) : undefined,ref);
  }
  write(ref:Document,data:Data,mode:Mode) {
    const snapshot=this.read(ref);
    if (mode==='create' && snapshot.exists) throw new Error('DOCUMENT_ALREADY_EXISTS');
    if (mode==='update' && !snapshot.exists) throw new Error('DOCUMENT_NOT_FOUND');
    this.db.prepare('INSERT INTO documents(collection,id,body) VALUES(?,?,?) ON CONFLICT(collection,id) DO UPDATE SET body=excluded.body')
      .run(ref.path,ref.id,JSON.stringify(assign(data,snapshot.data()??Object.create(null),mode==='merge'||mode==='update')));
  }
  runTransaction<T>(work:(tx:Transaction)=>Promise<T>|T) { return this.serial(async()=>{
    this.db.exec('BEGIN IMMEDIATE');
    try {const value=await work(new Transaction(this));this.db.exec('COMMIT');return value;}
    catch(error) {this.db.exec('ROLLBACK');throw error;}
  }); }
  recursiveDelete(ref:Document) {
    return this.runTransaction(()=>this.removeTree(ref.path,ref.id));
  }
  private removeTree(path:string,id:string) {
    const prefix=path+'/'+id+'/';
    this.db.prepare('DELETE FROM documents WHERE (collection=? AND id=?) OR substr(collection,1,?)=?').run(path,id,prefix.length,prefix);
  }
  purgeExpired(now=new Date().toISOString()) {
    return this.runTransaction(()=>{
      const parents=this.db.prepare("SELECT id FROM documents WHERE collection='schoolAssessments' AND json_extract(body,'$.expiresAt')<=?").all(now);
      for(const row of parents)this.removeTree('schoolAssessments',String(row.id));
      this.db.prepare("DELETE FROM documents WHERE collection GLOB 'schoolAssessments/*/answers' AND json_extract(body,'$.expiresAtTimestamp')<=?").run(now);
      this.db.prepare("DELETE FROM documents WHERE collection='contactRateLimits' AND json_extract(body,'$.expiresAt')<=?").run(now);
      return parents.length;
    });
  }
  batch() {
    const pending: [Document,Data][]=[];
    return {set:(ref:Document,data:Data)=>{pending.push([ref,data]);},commit:()=>this.runTransaction(tx=>{for(const [ref,data] of pending) tx.set(ref,data);})};
  }
}
let singleton: Store | undefined;
export function getAdminDb() {return singleton ??= new Store();}
