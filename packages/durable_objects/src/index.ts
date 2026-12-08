import { DurableObject } from 'cloudflare:workers';

export class MyDO extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
  }

  async greeting(): Promise<Response> {
    return Response.json({ message: 'Hello World!' });
  }
}

export default {} satisfies ExportedHandler<Env>;
