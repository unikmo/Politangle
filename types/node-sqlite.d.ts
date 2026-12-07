// SQLite runtime is built into the Node 24 hosting target. The legacy Node 20
// type package does not declare this module.
declare module 'node:sqlite' {
  type Value = string | number | bigint | Uint8Array | null;
  type Row = Record<string, Value>;
  interface Statement {
    get(...values: Value[]): Row | undefined;
    all(...values: Value[]): Row[];
    run(...values: Value[]): {changes:number|bigint;lastInsertRowid:number|bigint};
  }
  export class DatabaseSync {
    constructor(path:string);
    exec(sql:string):void;
    prepare(sql:string):Statement;
    close():void;
  }
}
