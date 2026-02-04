import fp from 'fastify-plugin';
import { createDb } from '@headmin/kernel';

export default fp(async (app) => {
  const db = createDb();
  app.decorate('db', db);

  app.addHook('onClose', async () => {
    await db.$disconnect();
  });
});
