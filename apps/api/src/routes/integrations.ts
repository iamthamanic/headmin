import { FastifyInstance } from 'fastify';
import {
  IntegrationTemplateCreateSchema,
  IntegrationTagCreateSchema,
  IntegrationTagUpdateSchema,
  TagReleaseCreateSchema
} from '@headmin/contracts';
import { validateBody } from '../lib/validate';
import { requirePermission } from '../lib/rbac';
import { makeEvent } from '../lib/events';
import { publishEvent } from '../services/events';

export async function integrationRoutes(app: FastifyInstance) {
      app.get('/templates', { preHandler: requirePermission('integrations.read') }, async () => {
        const data = await app.db.integrationTemplate.findMany();
        return { data, total: data.length };
      });

      app.get('/templates/:id', { preHandler: requirePermission('integrations.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const template = await app.db.integrationTemplate.findUnique({ where: { id } });
        if (!template) {
          reply.code(404).send({ error: 'not found' });
          return;
        }
        return { data: template };
      });

  app.post('/templates', { preHandler: requirePermission('integrations.write') }, async (request) => {
    const body = validateBody(IntegrationTemplateCreateSchema, request.body);
    const template = await app.db.integrationTemplate.create({ data: body });
    return { data: template };
  });

  app.get('/tags', { preHandler: requirePermission('integrations.read') }, async () => {
    const data = await app.db.integrationTag.findMany({ include: { targetingRules: true } });
    return { data, total: data.length };
  });

      app.get('/tags/:id', { preHandler: requirePermission('integrations.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const tag = await app.db.integrationTag.findUnique({
          where: { id },
          include: { targetingRules: true }
        });
    if (!tag) {
      reply.code(404).send({ error: 'not found' });
      return;
    }
    return { data: tag };
  });

  app.post('/tags', { preHandler: requirePermission('integrations.write') }, async (request) => {
    const body = validateBody(IntegrationTagCreateSchema, request.body);
    const tag = await app.db.integrationTag.create({
      data: {
        projectId: body.projectId,
        templateId: body.templateId,
        name: body.name,
        configJson: body.configJson,
        status: 'DRAFT',
        targetingRules: body.targetingRules
          ? { create: body.targetingRules.map((rule) => ({ type: rule.type, valueJson: rule.valueJson })) }
          : undefined
      },
      include: { targetingRules: true }
    });
    return { data: tag };
  });

      app.put('/tags/:id', { preHandler: requirePermission('integrations.write') }, async (request) => {
        const body = validateBody(IntegrationTagUpdateSchema, request.body);
        const tagId = (request.params as any).id as string;

    if (body.targetingRules) {
      await app.db.targetingRule.deleteMany({ where: { tagId } });
    }

    const tag = await app.db.integrationTag.update({
      where: { id: tagId },
      data: {
        name: body.name,
        configJson: body.configJson,
        targetingRules: body.targetingRules
          ? { create: body.targetingRules.map((rule) => ({ type: rule.type, valueJson: rule.valueJson })) }
          : undefined
      },
      include: { targetingRules: true }
    });

    return { data: tag };
  });

      app.get('/releases', { preHandler: requirePermission('integrations.read') }, async () => {
        const data = await app.db.tagRelease.findMany({ include: { items: true } });
        return { data, total: data.length };
      });

      app.get('/releases/:id', { preHandler: requirePermission('integrations.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const release = await app.db.tagRelease.findUnique({ where: { id }, include: { items: true } });
        if (!release) {
          reply.code(404).send({ error: 'not found' });
          return;
        }
        return { data: release };
      });

  app.post('/releases', { preHandler: requirePermission('integrations.write') }, async (request) => {
    const body = validateBody(TagReleaseCreateSchema, request.body);
    const release = await app.db.tagRelease.create({
      data: {
        projectId: body.projectId,
        name: body.name,
        status: 'DRAFT',
        createdByUserId: request.user?.id,
        items: {
          create: body.items.map((item) => ({ tagId: item.tagId, action: item.action }))
        }
      },
      include: { items: true }
    });

    await publishEvent(app, makeEvent('tag.release.created', { releaseId: release.id }));

    return { data: release };
  });

      app.post('/releases/:id/publish', { preHandler: requirePermission('integrations.publish') }, async (request) => {
        const id = (request.params as any).id as string;
        const release = await app.db.tagRelease.update({
          where: { id },
          data: { status: 'PUBLISHED', publishedAt: new Date() },
          include: { items: true }
        });

        for (const item of release.items) {
          if (item.action === 'publish') {
            await app.db.integrationTag.update({
              where: { id: item.tagId },
              data: { status: 'PUBLISHED' }
            });
          } else if (item.action === 'archive') {
            await app.db.integrationTag.update({
              where: { id: item.tagId },
              data: { status: 'ARCHIVED' }
            });
          }
        }

        await publishEvent(app, makeEvent('tag.release.published', { releaseId: release.id }));

        return { data: release };
      });

      app.post('/releases/:id/rollback', { preHandler: requirePermission('integrations.publish') }, async (request) => {
        const id = (request.params as any).id as string;
        const release = await app.db.tagRelease.update({
          where: { id },
          data: { status: 'ROLLED_BACK' },
          include: { items: true }
        });

        // TODO: restore previous tag statuses based on audit history.
        await publishEvent(app, makeEvent('tag.release.published', { releaseId: release.id, rolledBack: true }));

        return { data: release };
      });
}
