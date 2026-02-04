import { randomUUID } from 'crypto';
import type { EventEnvelope, EventType } from '@headmin/contracts';

export function makeEvent(type: EventType, payload: any, source = 'api'): EventEnvelope {
  return {
    id: randomUUID(),
    type,
    ts: new Date().toISOString(),
    source,
    payload
  };
}
