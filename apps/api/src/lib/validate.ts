import type { ZodSchema } from 'zod';

export function validateBody<T>(schema: ZodSchema<T>, data: unknown): T {
  return schema.parse(data);
}

export function validateQuery<T>(schema: ZodSchema<T>, data: unknown): T {
  return schema.parse(data);
}
