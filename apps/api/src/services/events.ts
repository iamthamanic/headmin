import { createEventBus } from '@headmin/kernel';
import type { EventEnvelope } from '@headmin/contracts';
import type { FastifyInstance } from 'fastify';
import { config } from '../config';

export async function publishEvent(app: FastifyInstance, event: EventEnvelope) {
  const bus = createEventBus(app.db, config.PGMQ_QUEUE);
  return bus.publish(event);
}
