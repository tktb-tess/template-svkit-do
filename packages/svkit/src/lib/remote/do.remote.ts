import { Memo, ID } from '@template-svkit-do/schema';
import { query, command, form } from '$app/server';
import { env } from 'cloudflare:workers';

const getStub = () => env.TEMPLATE_DO.getByName('global');

export const getMemos = query(async () => {
  const stub = getStub();
  const memos = await stub.getMemos();
  return memos;
});

export const addMemo = form(Memo, async (memo) => {
  const stub = getStub();
  const { title, text, category } = memo;
  await stub.addMemo(title, category, text);
  await getMemos().refresh();
});

export const deleteMemo = command(ID, async (memoid) => {
  const stub = getStub();
  await stub.deleteMemo(memoid);
  await getMemos().refresh();
});
