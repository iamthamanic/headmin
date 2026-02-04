import { z } from 'zod';
import { baseEnvSchema, loadEnv } from '@headmin/kernel';

const schema = baseEnvSchema.extend({
  DATABASE_URL: z.string(),
  PGMQ_QUEUE: z.string().default('headmin_events'),
  PGMQ_VT_SECONDS: z.coerce.number().default(30),
  PGMQ_BATCH_SIZE: z.coerce.number().default(5),
  PGMQ_POLL_SECONDS: z.coerce.number().default(5),
  PGMQ_POLL_INTERVAL_MS: z.coerce.number().default(200),
  PGMQ_MAX_RETRIES: z.coerce.number().default(5)
});

export const config = loadEnv(schema);
