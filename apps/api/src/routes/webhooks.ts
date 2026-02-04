import { FastifyInstance } from 'fastify';
import { config } from '../config';
import { getCmsConnector } from '../services/connectors';
import { publishEvent } from '../services/events';
import { makeEvent } from '../lib/events';

export async function webhookRoutes(app: FastifyInstance) {
  app.post('/storyblok', { config: { rawBody: true } }, async (request, reply) => {
    const connector = getCmsConnector('STORYBLOK');
    const rawBody = request.rawBody || Buffer.from('');
    const headers = request.headers as Record<string, string | undefined>;

    const verify = await connector.verifyWebhook({
      rawBody,
      headers,
      secret: config.STORYBLOK_WEBHOOK_SECRET
    });

    if (!verify.ok) {
      reply.code(401).send({ error: verify.reason || 'invalid signature' });
      return;
    }

        // TODO: confirm Storyblok webhook payload fields and map to project/connection.
        const projectId = (request.query as any)?.projectId || headers['x-headmin-project-id'];
        if (!projectId) {
          reply.code(400).send({ error: 'missing projectId (query or x-headmin-project-id)' });
          return;
        }
        const project = await app.db.project.findUnique({ where: { id: projectId } });
        if (!project) {
          reply.code(404).send({ error: 'project not found' });
          return;
        }

    const events = await connector.translateWebhook({ body: request.body });
    for (const event of events) {
      await publishEvent(app, event);

      if (event.type === 'comment.created') {
        const issue = await app.db.issue.create({
          data: {
            projectId,
            title: 'CMS comment received',
            source: 'CMS_COMMENT'
          }
        });
        await publishEvent(app, makeEvent('issue.created', { issueId: issue.id }));
      }
    }

    reply.send({ ok: true });
  });
}
