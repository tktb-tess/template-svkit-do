import { DurableObject } from 'cloudflare:workers';
import type { ReadonlyDeep } from 'type-fest';
import { Category, MemoWithCreatedAtAndID, ID } from '@template-svkit-do/schema';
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

  getAllMemos(): ReadonlyDeep<MemoWithCreatedAtAndID[]> {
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

  addMemo(title: string, category: Category, text: string): ID | null {
    console.log('called addMemo()');
    const created_at = new Date().toISOString();

    const newid = this.ctx.storage.sql
      .exec(
        `INSERT INTO memos (title, category, text, created_at) VALUES (?, ?, ?, ?) RETURNING memoid;`,
        title.trim(),
        category,
        text.trim(),
        created_at,
      )
      .one()['memoid'];

    const res = v.safeParse(ID, newid);

    if (res.success) {
      console.log({
        message: 'new memo',
        memo: { title, category, text, created_at, memoid: res.output },
      });
      return res.output;
    } else {
      console.error({
        message: 'failed to get memoid',
        memo: { title, category, text, created_at },
      });
      return null;
    }
  }

  deleteMemo(memoid: ID) {
    console.log('called deleteMemo()');
    const deleted = this.ctx.storage.sql
      .exec(`DELETE FROM memos WHERE memoid = ? RETURNING *;`, memoid)
      .one();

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
