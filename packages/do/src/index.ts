import { DurableObject } from 'cloudflare:workers';
import type { ReadonlyDeep } from 'type-fest';
import { Category, Memo, MemoWithCreatedAtAndID, ID } from '@template-svkit-do/schema';
import * as v from 'valibot';

export class TemplateDO extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);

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
    const array = this.ctx.storage.sql.exec(`SELECT * FROM memos;`).toArray();
    return array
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
  }

  addMemo(title: string, category: Category, text: string) {
    const created_at = new Date().toISOString();

    this.ctx.storage.sql.exec(
      `INSERT INTO memos (title, category, text, created_at) VALUES (?, ?, ?, ?);`,
      title,
      category,
      text,
      created_at,
    );
  }

  addMemos(memos: readonly Memo[]) {
    const created_at = new Date().toISOString();

    const binds = memos.map(() => `(?, ?, ?, ?)`).join(',');

    const queryString = `INSERT INTO memos (title, category, text, created_at) VALUES ${binds};`;
    const flatten = memos.flatMap((m) => [m.title, m.category, m.text, created_at]);

    this.ctx.storage.sql.exec(queryString, ...flatten);
  }

  deleteMemo(memoid: ID) {
    this.ctx.storage.sql.exec(`DELETE FROM memos WHERE memoid = ?;`, memoid);
  }

  searchByCategory(category: Category): ReadonlyDeep<MemoWithCreatedAtAndID[]> {
    const arr = this.ctx.storage.sql
      .exec(`SELECT * FROM memos WHERE category = ?;`, category)
      .toArray();

    return arr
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
  }
}

export default {} satisfies ExportedHandler<Env>;
