import { DurableObject } from 'cloudflare:workers';

export class MyDO extends DurableObject<Env> {
  async greeting() {
    return Response.json({ message: 'Hallo! Was ist los?' });
  }
}

export default {} satisfies ExportedHandler<Env>;
