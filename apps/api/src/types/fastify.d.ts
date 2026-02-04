import 'fastify';
import { PrismaClient } from '@prisma/client';

declare module 'fastify' {
  interface FastifyInstance {
    db: PrismaClient;
  }

  interface FastifyRequest {
    user?: {
      id: string;
      email: string;
      roles: { role: { key: string } }[];
    };
    rawBody?: Buffer;
  }
}
