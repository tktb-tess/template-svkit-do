import { DurableObject } from 'cloudflare:workers';
import { Category, Memo } from './decl';
import * as v from 'valibot';
import type { ReadonlyDeep } from 'type-fest';

export class TemplateDO extends DurableObject<Env> {
  readonly #memos: Memo[];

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

    this.#memos = cols.filter((m) => v.is(Memo, m));
  }

  getMemos(): ReadonlyDeep<Memo[]> {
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

  addMemos(memos: readonly Omit<Memo, 'created_at'>[]) {
    const created_at = new Date().toISOString();
    memos.forEach((m) => {
      const { title, category, text } = m;
      this.#memos.push({ title, category, text, created_at });
    });

    const binda = memos.map(() => `(?, ?, ?, ?)`).join(',');

    const queryString = `INSERT INTO memos (title, category, text, created_at) VALUES ${binda};`;
    const flatten = memos.flatMap((m) => [m.title, m.category, m.text, created_at]);

    this.ctx.storage.sql.exec(queryString, ...flatten);
  }
}

export default {} satisfies ExportedHandler<Env>;
