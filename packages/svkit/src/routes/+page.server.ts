import { env } from 'cloudflare:workers';
import type { PageServerLoad } from './$types';

export const prerender = false;
export const ssr = true;

export const load: PageServerLoad = async (_ev) => {
  const stub = env.TEMPLATE_DO.getByName('foo');
  const { message } = await stub.greet();

  return { message };
};
