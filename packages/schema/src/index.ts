import * as v from 'valibot';

const Category = v.union([v.literal('todo'), v.literal('info'), v.literal('caution')]);

type Category = v.InferOutput<typeof Category>;

const Memo = v.object({
  title: v.string(),
  category: Category,
  text: v.string(),
});

type Memo = v.InferOutput<typeof Memo>;

const MemoWithCreatedAtAndId = v.object({
  ...Memo.entries,
  created_at: v.pipe(v.string(), v.isoTimestamp()),
  id: v.pipe(v.number(), v.integer(), v.minValue(0), v.brand('ID')),
});

type MemoWithCreatedAtAndId = v.InferOutput<typeof MemoWithCreatedAtAndId>;

export { Category, Memo, MemoWithCreatedAtAndId };
