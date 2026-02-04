import { z } from 'zod';

export const LoginRequestSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});

export const UserSchema = z.object({
  id: z.string(),
  email: z.string().email(),
  name: z.string().nullable().optional(),
  roles: z.array(z.string()).optional()
});

export const LoginResponseSchema = z.object({
  token: z.string(),
  user: UserSchema
});

export const LogoutResponseSchema = z.object({
  ok: z.boolean()
});
