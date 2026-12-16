import { DurableObject } from 'cloudflare:workers';

export class MeinDO extends DurableObject<Env> {
  async greet() {
    console.log('call greet()');
    return { message: 'Hallo! Was ist los?' };
  }
}

export default {} satisfies ExportedHandler<Env>;
