import fp from 'fastify-plugin';

export default fp(async () => {
  // Redis/BullMQ queue removed in favor of Postgres PGMQ.
});
