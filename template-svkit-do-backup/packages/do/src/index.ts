import { DurableObject } from 'cloudflare:workers';
import type { ReadonlyDeep } from 'type-fest';
import { Category, MemoAndCreatedAt, Memo } from '@template-svkit-do/schema';

export class TemplateDO extends DurableObject<Env> {
  readonly #memos: MemoAndCreatedAt[];

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);

    const cols = ctx.storage.sql
      .exec(
        `CREATE TABLE IF NOT EXISTS memos (
        id          INTEGER PRIMARY KEY,
        title       TEXT    NOT NULL,
        category    TEXT    NOT NULL,
        text        TEXT    NOT NULL,
        created_at  TEXT    NOT NULL
      ) STRICT;

      SELECT * FROM memos;`,
      )
      .toArray();

    this.#memos = cols.filter((m) => MemoAndCreatedAt.test(m));
  }

  getMemos(): ReadonlyDeep<MemoAndCreatedAt[]> {
    return this.#memos;
  }

  addMemo(title: string, category: Category, text: string) {
    const created_at = new Date().toISOString();
    this.#memos.push({ title, category, text, created_at });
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
    memos.forEach((m) => {
      const { title, category, text } = m;
      this.#memos.push({ title, category, text, created_at });
    });

    const binds = memos.map(() => `(?, ?, ?, ?)`).join(',');

    const queryString = `INSERT INTO memos (title, category, text, created_at) VALUES ${binds};`;
    const flatten = memos.flatMap((m) => [m.title, m.category, m.text, created_at]);

    this.ctx.storage.sql.exec(queryString, ...flatten);
  }

  searchByCategory(category: Category) {
    const arr = this.ctx.storage.sql
      .exec(`SELECT * FROM memos WHERE category = ?;`, category)
      .toArray();

    return arr.filter((m) => MemoAndCreatedAt.test(m));
  }
}

export default {} satisfies ExportedHandler<Env>;
