import { EventEnvelope } from '@headmin/contracts';
import { sendPgmqMessage } from '../queue/pgmq';

export function createEventBus(db: any, queueName: string) {
  return {
    async publish(event: EventEnvelope) {
      const outbox = await db.eventOutbox.create({
        data: {
          eventType: event.type,
          payloadJson: event,
          status: 'PENDING'
        }
      });

      await sendPgmqMessage(db, queueName, { eventId: outbox.id, event });
      return outbox;
    }
  };
}
