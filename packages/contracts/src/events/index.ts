import { z } from 'zod';

export const EventTypeSchema = z.enum([
  'content.updated',
  'content.published',
  'comment.created',
  'form.updated',
  'form.published',
  'form.submitted',
  'tag.release.created',
  'tag.release.published',
  'issue.created',
  'issue.updated',
  'automation.run.requested',
  'automation.run.completed'
]);

export const EventEnvelopeSchema = z.object({
  id: z.string(),
  type: EventTypeSchema,
  ts: z.string(),
  source: z.string(),
  payload: z.any()
});

export type EventEnvelope = z.infer<typeof EventEnvelopeSchema>;
export type EventType = z.infer<typeof EventTypeSchema>;
