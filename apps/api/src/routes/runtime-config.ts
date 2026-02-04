import { FastifyInstance } from 'fastify';
import { RuntimeConfigQuerySchema } from '@headmin/contracts';
import { validateQuery } from '../lib/validate';
import { createEtag } from '../lib/etag';

export async function runtimeConfigRoutes(app: FastifyInstance) {
  app.get('/runtime-config', async (request, reply) => {
    const query = validateQuery(RuntimeConfigQuerySchema, request.query);

    const site = await app.db.site.findFirst({
      where: {
        OR: [
          { id: query.site },
          { domain: query.site }
        ]
      }
    });

    if (!site) {
      reply.code(404).send({ error: 'site not found' });
      return;
    }

    const env = await app.db.environment.findFirst({
      where: {
        OR: [
          { id: query.env },
          { slug: query.env, siteId: site.id }
        ]
      }
    });

    if (!env) {
      reply.code(404).send({ error: 'environment not found' });
      return;
    }

        // TODO: apply consent categories and targeting rules once consent policy is defined.
        const tags = await app.db.integrationTag.findMany({
      where: { projectId: site.projectId, status: 'PUBLISHED' },
      include: { targetingRules: true, template: true }
    });

    const forms = await app.db.form.findMany({
      where: { projectId: site.projectId, status: 'PUBLISHED' }
    });

    const formRefs = [] as any[];
    for (const form of forms) {
      const version = await app.db.formVersion.findFirst({
        where: { formId: form.id, status: 'PUBLISHED' },
        orderBy: { version: 'desc' }
      });
      if (version) {
        formRefs.push({ formId: form.id, versionId: version.id });
      }
    }

    const payload = {
      tags: tags.map((tag) => ({
        id: tag.id,
        name: tag.name,
        template: tag.template?.providerKey,
        configJson: tag.configJson,
        targetingRules: tag.targetingRules
      })),
      formRefs,
      featureFlags: []
    };

    const etagValue = `"${createEtag(payload)}"`;
    if (request.headers['if-none-match'] === etagValue) {
      reply.code(304).send();
      return;
    }

    reply.header('ETag', etagValue);
    reply.header('Cache-Control', 'private, max-age=30');
    reply.send({ ...payload, etag: etagValue });
  });
}
