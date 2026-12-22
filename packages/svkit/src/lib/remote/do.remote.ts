import { Memo } from '@template-svkit-do/schema';
import { query, command } from '$app/server';
import { env } from 'cloudflare:workers';

const NAME = 'global';

export const getMemos = query(async () => {
  const stub = env.TEMPLATE_DO.getByName(NAME);
  const memos = await stub.getMemos();
  return memos;
});

export const addMemo = command(Memo.schema, async (memo) => {
  const stub = env.TEMPLATE_DO.getByName(NAME);
  const { title, text, category } = memo;
  await stub.addMemo(title, category, text);
  await getMemos().refresh();
});
