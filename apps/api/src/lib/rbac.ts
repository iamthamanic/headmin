import { FastifyReply, FastifyRequest } from 'fastify';
import { can } from '@headmin/kernel';
import { requireAuth } from './auth';

export function requirePermission(permission: string) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    await requireAuth(request, reply);
    if (reply.sent) {
      return;
    }

    const roles = (request.user?.roles || []).map((entry) => entry.role.key);
    if (!can(roles, permission)) {
      reply.code(403).send({ error: 'forbidden' });
    }
  };
}
