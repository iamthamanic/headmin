import { PrismaClient } from '@prisma/client';

export function createDb() {
  return new PrismaClient();
}

export { PrismaClient } from '@prisma/client';
