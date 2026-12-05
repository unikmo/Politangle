import { DatabaseSync } from 'node:sqlite';
import { randomBytes } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

// Document store on SQLite. It mirrors the small slice of the Firestore Admin API
// that Politangle uses (collection/doc/get/set/update/create/delete, ==-queries,
// count, transactions, batches), so route code stays unchanged apart from its import.
// One database file on the HostEurope account; keep it outside the web root.

type Data = Record<string, any>;
type Op = '==';

function dbPath() {
  return resolve(process.env.POLITANGLE_DB_PATH || './data/politangle.sqlite');
}

let handle: DatabaseSync | null = null;
function sqlite() {
  if (handle) return handle;
  const file = dbPath();
  mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000; PRAGMA synchronous=NORMAL;
    CREATE TABLE IF NOT EXISTS docs(
      path TEXT PRIMARY KEY,
      parent TEXT NOT NULL,
      id TEXT NOT NULL,
      data TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS docs_parent ON docs(parent);`);
  handle = db;
  return db;
}

const encode = (data: Data) => JSON.stringify(data, (_k, v) => (v instanceof Date ? v.toISOString() : v));
const decode = (text: string): Data => JSON.parse(text);

function isPlain(value: unknown): value is Data {
  return typeof value === 'object' && value !== null && !Array.isArray(value) && !(value instanceof Date);
}
function deepMerge(base: Data, patch: Data): Data {
  const out: Data = { ...base };
  for (const [key, value] of Object.entries(patch)) {
    out[key] = isPlain(value) && isPlain(out[key]) ? deepMerge(out[key], value) : value;
  }
  return out;
}
function applyUpdate(base: Data, patch: Data): Data {
  const out: Data = JSON.parse(JSON.stringify(base));
  for (const [key, value] of Object.entries(patch)) {
    const parts = key.split('.');
    let target = out;
    for (const part of parts.slice(0, -1)) {
      if (!isPlain(target[part])) target[part] = {};
      target = target[part];
    }
    target[parts[parts.length - 1]] = value instanceof Date ? value.toISOString() : value;
  }
  return out;
}

export class DocumentSnapshot {
  constructor(readonly ref: DocumentReference, private readonly raw: Data | undefined) {}
  get id() { return this.ref.id; }
  get exists() { return this.raw !== undefined; }
  data(): Data | undefined { return this.raw === undefined ? undefined : JSON.parse(JSON.stringify(this.raw)); }
}

export class QuerySnapshot {
  constructor(readonly docs: DocumentSnapshot[]) {}
  get empty() { return this.docs.length === 0; }
  get size() { return this.docs.length; }
}

function readRaw(path: string): Data | undefined {
  const row = sqlite().prepare('SELECT data FROM docs WHERE path=?').get(path) as { data: string } | undefined;
  return row ? decode(row.data) : undefined;
}
function writeRaw(path: string, data: Data) {
  const slash = path.lastIndexOf('/');
  sqlite().prepare('INSERT INTO docs(path,parent,id,data) VALUES(?,?,?,?) ON CONFLICT(path) DO UPDATE SET data=excluded.data')
    .run(path, path.slice(0, slash), path.slice(slash + 1), encode(data));
}

export class DocumentReference {
  constructor(readonly firestore: Database, readonly path: string) {}
  get id() { return this.path.slice(this.path.lastIndexOf('/') + 1); }
  collection(name: string) { return new CollectionReference(this.firestore, `${this.path}/${name}`); }
  async get() { return new DocumentSnapshot(this, readRaw(this.path)); }
  async set(data: Data, options?: { merge?: boolean }) {
    const current = readRaw(this.path);
    writeRaw(this.path, options?.merge && current ? deepMerge(current, JSON.parse(encode(data))) : JSON.parse(encode(data)));
  }
  async create(data: Data) {
    if (readRaw(this.path) !== undefined) throw Object.assign(new Error('ALREADY_EXISTS: document already exists'), { code: 6 });
    writeRaw(this.path, JSON.parse(encode(data)));
  }
  async update(data: Data) {
    const current = readRaw(this.path);
    if (current === undefined) throw Object.assign(new Error('NOT_FOUND: no document to update'), { code: 5 });
    writeRaw(this.path, applyUpdate(current, data));
  }
  async delete() { sqlite().prepare('DELETE FROM docs WHERE path=?').run(this.path); }
}

class Query {
  constructor(
    readonly firestore: Database,
    protected readonly parent: string,
    private readonly filters: Array<[string, Op, unknown]> = [],
    private readonly order: Array<[string, 'asc' | 'desc']> = [],
    private readonly max: number | null = null,
  ) {}
  where(field: string, op: Op, value: unknown) {
    if (op !== '==') throw new Error(`Unsupported query operator: ${op}`);
    return new Query(this.firestore, this.parent, [...this.filters, [field, op, value]], this.order, this.max);
  }
  orderBy(field: string, direction: 'asc' | 'desc' = 'asc') {
    return new Query(this.firestore, this.parent, this.filters, [...this.order, [field, direction]], this.max);
  }
  limit(n: number) { return new Query(this.firestore, this.parent, this.filters, this.order, n); }
  private rows() {
    const rows = sqlite().prepare('SELECT id,data FROM docs WHERE parent=?').all(this.parent) as Array<{ id: string; data: string }>;
    let docs = rows.map((row) => ({ id: row.id, data: decode(row.data) }));
    const pick = (data: Data, field: string) => field.split('.').reduce<any>((acc, key) => (acc == null ? undefined : acc[key]), data);
    for (const [field, , value] of this.filters) docs = docs.filter((d) => JSON.stringify(pick(d.data, field)) === JSON.stringify(value));
    for (const [field, dir] of [...this.order].reverse()) {
      docs.sort((a, b) => {
        const x = pick(a.data, field), y = pick(b.data, field);
        const c = x === y ? 0 : x == null ? -1 : y == null ? 1 : x < y ? -1 : 1;
        return dir === 'desc' ? -c : c;
      });
    }
    return this.max === null ? docs : docs.slice(0, this.max);
  }
  async get() {
    return new QuerySnapshot(this.rows().map((d) => new DocumentSnapshot(new DocumentReference(this.firestore, `${this.parent}/${d.id}`), d.data)));
  }
  count() {
    return { get: async () => ({ data: () => ({ count: this.rows().length }) }) };
  }
}

export class CollectionReference extends Query {
  constructor(firestore: Database, readonly path: string) { super(firestore, path); }
  doc(id: string = randomBytes(10).toString('base64url')) { return new DocumentReference(this.firestore, `${this.path}/${id}`); }
  async add(data: Data) { const ref = this.doc(); await ref.create(data); return ref; }
}

export class Transaction {
  get(target: DocumentReference): Promise<DocumentSnapshot>;
  get(target: Query): Promise<QuerySnapshot>;
  async get(target: DocumentReference | Query): Promise<DocumentSnapshot | QuerySnapshot> { return target.get(); }
  set(ref: DocumentReference, data: Data, options?: { merge?: boolean }) { pending.push(() => ref.set(data, options)); return this; }
  create(ref: DocumentReference, data: Data) { pending.push(() => ref.create(data)); return this; }
  update(ref: DocumentReference, data: Data) { pending.push(() => ref.update(data)); return this; }
  delete(ref: DocumentReference) { pending.push(() => ref.delete()); return this; }
}
let pending: Array<() => Promise<void>> = [];

// Single in-process queue plus BEGIN IMMEDIATE (cross-process via busy_timeout).
let queue: Promise<unknown> = Promise.resolve();

export class Database {
  collection(name: string) { return new CollectionReference(this, name); }
  doc(path: string) { return new DocumentReference(this, path); }
  async runTransaction<T>(fn: (tx: Transaction) => Promise<T>): Promise<T> {
    const run = async () => {
      const db = sqlite();
      db.exec('BEGIN IMMEDIATE');
      pending = [];
      try {
        const result = await fn(new Transaction());
        const writes = pending; pending = [];
        for (const write of writes) await write();
        db.exec('COMMIT');
        return result;
      } catch (error) {
        pending = [];
        db.exec('ROLLBACK');
        throw error;
      }
    };
    const next = queue.then(run, run);
    queue = next.catch(() => undefined);
    return next;
  }
  // Removes the document and everything stored under it (subcollections included).
  async recursiveDelete(ref: DocumentReference) {
    const esc = String.fromCharCode(92);
    const like = ref.path.replace(/[\\%_]/g, (c) => esc + c) + '/%';
    sqlite().prepare(`DELETE FROM docs WHERE path=? OR path LIKE ? ESCAPE '${esc}'`).run(ref.path, like);
  }
  batch() {
    const ops: Array<() => Promise<void>> = [];
    const batch = {
      set(ref: DocumentReference, data: Data, options?: { merge?: boolean }) { ops.push(() => ref.set(data, options)); return batch; },
      create(ref: DocumentReference, data: Data) { ops.push(() => ref.create(data)); return batch; },
      update(ref: DocumentReference, data: Data) { ops.push(() => ref.update(data)); return batch; },
      delete(ref: DocumentReference) { ops.push(() => ref.delete()); return batch; },
      commit: async () => { await this.runTransaction(async () => { for (const op of ops) await op(); }); },
    };
    return batch;
  }
}

let instance: Database | null = null;
export function getAdminDb() { return (instance ??= new Database()); }
