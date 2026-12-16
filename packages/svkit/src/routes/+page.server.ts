import { env } from 'cloudflare:workers';
import type { PageServerLoad } from './$types';

export const prerender = false;
export const ssr = true;

export const load: PageServerLoad = async (_ev) => {
  const stub = env.MEIN_DO.getByName('foo');
  const resp = await stub.greet();
  const greeting = await resp.text();

  return { greeting };
};
