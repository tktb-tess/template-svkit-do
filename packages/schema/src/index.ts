import * as v from 'valibot';

const Category = v.union([v.literal('todo'), v.literal('info'), v.literal('caution')]);

type Category = v.InferOutput<typeof Category>;

const Memo = v.object({
  title: v.pipe(v.string(), v.nonEmpty(), v.maxLength(100)),
  category: Category,
  text: v.pipe(v.string(), v.nonEmpty(), v.maxLength(10000)),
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
