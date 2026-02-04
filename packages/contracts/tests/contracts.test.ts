import { describe, it, expect } from 'vitest';
import { RuntimeConfigResponseSchema, EventEnvelopeSchema } from '../src';

describe('contracts', () => {
  it('validates runtime config response', () => {
    const parsed = RuntimeConfigResponseSchema.parse({
      tags: [],
      formRefs: [],
      featureFlags: [],
      etag: 'etag'
    });
    expect(parsed.tags).toEqual([]);
  });

  it('validates event envelope', () => {
    const parsed = EventEnvelopeSchema.parse({
      id: 'evt_1',
      type: 'issue.created',
      ts: new Date().toISOString(),
      source: 'test',
      payload: { ok: true }
    });
    expect(parsed.type).toBe('issue.created');
  });
});
