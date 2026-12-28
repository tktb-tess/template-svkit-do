import { Memo, ID } from '@template-svkit-do/schema';
import { query, form } from '$app/server';
import { env } from 'cloudflare:workers';
import * as v from 'valibot';

const getStub = () => env.TEMPLATE_DO.getByName('global');

export const getAllMemos = query(async () => {
  const stub = getStub();
  const memos = await stub.getAllMemos();
  return memos;
});

export const addMemo = form(Memo, async (memo) => {
  const stub = getStub();
  const { title, text, category } = memo;
  await stub.addMemo(title, category, text);
  void getAllMemos().refresh();
});

export const deleteMemo = form(v.object({ memoid: ID }), async (o) => {
  const stub = getStub();
  await stub.deleteMemo(o.memoid);
  void getAllMemos().refresh();
});
