import { DurableObject } from 'cloudflare:workers';

export class MeinDO extends DurableObject<Env> {
  async greet(): Promise<Response> {
    return Response.json({ message: 'Hallo! Was ist los?' });
  }
}

export default {} satisfies ExportedHandler<Env>;
