"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const src_1 = require("../src");
(0, vitest_1.describe)('contracts', () => {
    (0, vitest_1.it)('validates runtime config response', () => {
        const parsed = src_1.RuntimeConfigResponseSchema.parse({
            tags: [],
            formRefs: [],
            featureFlags: [],
            etag: 'etag'
        });
        (0, vitest_1.expect)(parsed.tags).toEqual([]);
    });
    (0, vitest_1.it)('validates event envelope', () => {
        const parsed = src_1.EventEnvelopeSchema.parse({
            id: 'evt_1',
            type: 'issue.created',
            ts: new Date().toISOString(),
            source: 'test',
            payload: { ok: true }
        });
        (0, vitest_1.expect)(parsed.type).toBe('issue.created');
    });
});
