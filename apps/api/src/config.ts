import { z } from 'zod';
import { baseEnvSchema, loadEnv } from '@headmin/kernel';

const schema = baseEnvSchema.extend({
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string(),
  MASTER_KEY: z.string().min(32),
  JWT_SECRET: z.string().min(32),
  SESSION_TTL_SECONDS: z.coerce.number().default(86400),
  STORYBLOK_WEBHOOK_SECRET: z.string().optional(),
  PGMQ_QUEUE: z.string().default('headmin_events')
});

export const config = loadEnv(schema);
