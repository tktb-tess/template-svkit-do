import * as v from 'valibot';

const Category = v.union([v.literal('todo'), v.literal('info'), v.literal('caution')]);
type Category = v.InferOutput<typeof Category>;

const created_at = v.pipe(v.string(), v.isoTimestamp());

const Memo = v.object({
  title: v.string(),
  category: Category,
  text: v.string(),
  created_at,
});

type Memo = v.InferOutput<typeof Memo>;

export { Category, Memo };
