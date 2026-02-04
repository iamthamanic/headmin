import { z } from 'zod';

export const RuntimeConfigQuerySchema = z.object({
  site: z.string(),
  env: z.string(),
  url: z.string().optional(),
  locale: z.string().optional(),
  consent: z.string().optional()
});

export const RuntimeConfigResponseSchema = z.object({
  tags: z.array(z.any()),
  formRefs: z.array(z.any()),
  featureFlags: z.array(z.any()),
  etag: z.string().optional()
});
