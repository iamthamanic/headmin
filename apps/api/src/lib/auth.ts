import { FastifyReply, FastifyRequest } from 'fastify';

export async function requireAuth(request: FastifyRequest, reply: FastifyReply) {
  const header = request.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  if (!token) {
    reply.code(401).send({ error: 'unauthorized' });
    return;
  }

  const session = await request.server.db.session.findUnique({
    where: { token },
    include: { user: { include: { roles: { include: { role: true } } } } }
  });

  if (!session || session.expiresAt < new Date()) {
    reply.code(401).send({ error: 'unauthorized' });
    return;
  }

  request.user = {
    id: session.user.id,
    email: session.user.email,
    roles: session.user.roles
  };
}
