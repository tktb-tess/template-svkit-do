import * as v from 'valibot';

const createParser = <S extends v.BaseSchema<unknown, unknown, v.BaseIssue<unknown>>>(
  schema: S,
): {
  parse: (o: unknown) => v.InferOutput<S>;
  test: (o: unknown) => o is v.InferInput<S>;
  readonly schema: S;
} => {
  return {
    parse: (o: unknown) => v.parse(schema, o),
    test: (o: unknown) => v.is(schema, o),
    schema,
  };
};

const categorySchema = v.union([v.literal('todo'), v.literal('info'), v.literal('caution')]);

type Category = v.InferOutput<typeof categorySchema>;
const Category = createParser(categorySchema);

const memoSchema = v.object({
  title: v.string(),
  category: categorySchema,
  text: v.string(),
});

type Memo = v.InferOutput<typeof memoSchema>;
const Memo = createParser(memoSchema);

const memoAndCreatedAtSchema = v.object({
  ...memoSchema.entries,
  created_at: v.pipe(v.string(), v.isoTimestamp()),
});

type MemoAndCreatedAt = v.InferOutput<typeof memoAndCreatedAtSchema>;
const MemoAndCreatedAt = createParser(memoAndCreatedAtSchema);

const __BRAND_ID = Symbol('id');

const memoAndCreatedAtAndIdSchema = v.object({
  ...memoAndCreatedAtSchema.entries,
  id: v.pipe(v.number(), v.integer(), v.minValue(0), v.brand(__BRAND_ID)),
});

type MemoAndCreatedAtAndId = v.InferOutput<typeof memoAndCreatedAtAndIdSchema>;
const MemoAndCreatedAtAndId = createParser(memoAndCreatedAtAndIdSchema);

export { Category, Memo, MemoAndCreatedAt, MemoAndCreatedAtAndId };
