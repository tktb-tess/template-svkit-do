import { DurableObject } from 'cloudflare:workers';

export class TemplateDO extends DurableObject<Env> {
  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
  }

  async greet() {
    console.log('called greet()');
    return { message: 'Hallo! Was ist los?' };
  }
}

export default {} satisfies ExportedHandler<Env>;
