import { FastifyInstance } from 'fastify';
import bcrypt from 'bcryptjs';
import { randomUUID } from 'crypto';
import { LoginRequestSchema } from '@headmin/contracts';
import { validateBody } from '../lib/validate';
import { requireAuth } from '../lib/auth';
import { config } from '../config';

export async function authRoutes(app: FastifyInstance) {
  app.post('/login', async (request, reply) => {
    const body = validateBody(LoginRequestSchema, request.body);
    const user = await app.db.user.findUnique({
      where: { email: body.email },
      include: { roles: { include: { role: true } } }
    });

    if (!user) {
      reply.code(401).send({ error: 'invalid credentials' });
      return;
    }

    const ok = await bcrypt.compare(body.password, user.passwordHash);
    if (!ok) {
      reply.code(401).send({ error: 'invalid credentials' });
      return;
    }

    const token = randomUUID();
    const expiresAt = new Date(Date.now() + config.SESSION_TTL_SECONDS * 1000);

    await app.db.session.create({
      data: {
        userId: user.id,
        token,
        expiresAt
      }
    });

    reply.send({
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        roles: user.roles.map((entry) => entry.role.key)
      }
    });
  });

  app.post('/logout', { preHandler: requireAuth }, async (request) => {
    const header = request.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (token) {
      await app.db.session.deleteMany({ where: { token } });
    }
    return { ok: true };
  });

  app.get('/me', { preHandler: requireAuth }, async (request) => {
    if (!request.user) {
      return { user: null };
    }

    return {
      user: {
        id: request.user.id,
        email: request.user.email,
        roles: request.user.roles.map((entry) => entry.role.key)
      }
    };
  });
}
