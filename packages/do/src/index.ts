import { DurableObject } from 'cloudflare:workers';
import type { ReadonlyDeep } from 'type-fest';
import { Category, Memo, MemoWithCreatedAtAndID, ID } from '@template-svkit-do/schema';
import * as v from 'valibot';

export class TemplateDO extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    console.log('called constructor()');

    ctx.storage.sql.exec(
      `CREATE TABLE IF NOT EXISTS memos (
        memoid      INTEGER PRIMARY KEY,
        title       TEXT    NOT NULL,
        category    TEXT    NOT NULL,
        text        TEXT    NOT NULL,
        created_at  TEXT    NOT NULL
      ) STRICT;`,
    );
  }

  getMemos(): ReadonlyDeep<MemoWithCreatedAtAndID[]> {
    console.log('called getMemos()');
    const array = this.ctx.storage.sql.exec(`SELECT * FROM memos;`).toArray();
    const filtered = array
      .map((m) => {
        const res = v.safeParse(MemoWithCreatedAtAndID, m);
        if (res.success) {
          return res.output;
        } else {
          console.error(res.issues);
          return null;
        }
      })
      .filter((m) => m != null);

    console.log({ memos: filtered, message: 'memos' });
    return filtered;
  }

  addMemo(title: string, category: Category, text: string) {
    console.log('called addMemo()');
    const created_at = new Date().toISOString();
    console.log({ message: 'new memo', title, category, text, created_at });

    this.ctx.storage.sql.exec(
      `INSERT INTO memos (title, category, text, created_at) VALUES (?, ?, ?, ?);`,
      title,
      category,
      text,
      created_at,
    );
  }

  addMemos(memos: readonly Memo[]) {
    console.log('called addMemos()');
    const created_at = new Date().toISOString();
    const binds = memos.map(() => `(?, ?, ?, ?)`).join(',');
    console.log({ message: 'new memos', memos, created_at });

    const queryString = `INSERT INTO memos (title, category, text, created_at) VALUES ${binds};`;
    const flatten = memos.flatMap((m) => [m.title, m.category, m.text, created_at]);
    this.ctx.storage.sql.exec(queryString, ...flatten);
  }

  deleteMemo(memoid: ID) {
    console.log('called deleteMemo()');
    const deleted = this.ctx.storage.sql
      .exec(`DELETE FROM memos WHERE memoid = ? RETURNING *;`, memoid)
      .toArray();

    console.log({ message: 'deleted memo', memo: deleted });
  }

  searchByCategory(category: Category): ReadonlyDeep<MemoWithCreatedAtAndID[]> {
    console.log('called searchByCategory()');
    const arr = this.ctx.storage.sql
      .exec(`SELECT * FROM memos WHERE category = ?;`, category)
      .toArray();

    const filtered = arr
      .map((m) => {
        const res = v.safeParse(MemoWithCreatedAtAndID, m);

        if (res.success) {
          return res.output;
        } else {
          console.error(res.issues);
          return null;
        }
      })
      .filter((m) => m != null);

    console.log({ message: 'memos', memos: filtered });

    return filtered;
  }
}

export default {} satisfies ExportedHandler<Env>;
