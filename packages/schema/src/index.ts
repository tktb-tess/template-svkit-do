import * as v from 'valibot';

const Category = v.union([v.literal('todo'), v.literal('info'), v.literal('caution')]);

type Category = v.InferOutput<typeof Category>;

const Memo = v.object({
  title: v.string(),
  category: Category,
  text: v.string(),
});

type Memo = v.InferOutput<typeof Memo>;

const __BRAND_ID: unique symbol = Symbol('ID');

const ID = v.pipe(v.number(), v.integer(), v.minValue(0), v.brand(__BRAND_ID));
type ID = v.InferOutput<typeof ID>;

const MemoWithCreatedAtAndID = v.object({
  ...Memo.entries,
  created_at: v.pipe(v.string(), v.isoTimestamp()),
  memoid: ID,
});

type MemoWithCreatedAtAndID = v.InferOutput<typeof MemoWithCreatedAtAndID>;

export { Category, Memo, MemoWithCreatedAtAndID, ID };
