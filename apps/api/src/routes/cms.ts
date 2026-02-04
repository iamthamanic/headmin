import { FastifyInstance } from 'fastify';
import {
  CmsConnectionCreateSchema,
  CmsMappingCreateSchema,
  CmsActivateSchema,
  CmsResolveBySlugQuerySchema
} from '@headmin/contracts';
import { validateBody, validateQuery } from '../lib/validate';
import { requirePermission } from '../lib/rbac';
import { encryptObject, decryptObject } from '../services/secrets';
import { getCmsConnector } from '../services/connectors';
import { writeAudit } from '../services/audit';

export async function cmsRoutes(app: FastifyInstance) {
      app.get('/connections', { preHandler: requirePermission('cms.read') }, async () => {
        const data = await app.db.cmsConnection.findMany();
        return { data, total: data.length };
      });

      app.get('/connections/:id', { preHandler: requirePermission('cms.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const connection = await app.db.cmsConnection.findUnique({ where: { id } });
        if (!connection) {
          reply.code(404).send({ error: 'not found' });
          return;
        }
        return { data: connection };
      });

  app.post('/connections', { preHandler: requirePermission('cms.write') }, async (request) => {
    const body = validateBody(CmsConnectionCreateSchema, request.body);
    const encrypted = encryptObject(body.credentials);
    const secret = await app.db.secret.create({
      data: {
        projectId: body.projectId,
        name: `${body.name}-credentials`,
        cipherText: encrypted.cipherText,
        iv: encrypted.iv,
        tag: encrypted.tag,
        wrappedKey: encrypted.wrappedKey,
        wrappedKeyIv: encrypted.wrappedKeyIv,
        wrappedKeyTag: encrypted.wrappedKeyTag
      }
    });

    const connection = await app.db.cmsConnection.create({
      data: {
        projectId: body.projectId,
        provider: body.provider,
        name: body.name,
        credentialsSecretId: secret.id
      }
    });

    await writeAudit(app.db, {
      projectId: body.projectId,
      actorId: request.user?.id,
      entityType: 'CmsConnection',
      entityId: connection.id,
      action: 'create',
      afterJson: connection
    });

    return { data: connection };
  });

      app.post('/connections/:id/test', { preHandler: requirePermission('cms.read') }, async (request) => {
        const id = (request.params as any).id as string;
        const connection = await app.db.cmsConnection.findUnique({
          where: { id },
          include: { credentials: true }
        });
    if (!connection) {
      return { ok: false, details: 'Connection not found.' };
    }

    const credentials = decryptObject({
      cipherText: connection.credentials.cipherText,
      iv: connection.credentials.iv,
      tag: connection.credentials.tag,
      wrappedKey: connection.credentials.wrappedKey,
      wrappedKeyIv: connection.credentials.wrappedKeyIv,
      wrappedKeyTag: connection.credentials.wrappedKeyTag
    });

    const connector = getCmsConnector(connection.provider);
    return connector.testConnection({ credentials });
  });

      app.get('/connections/:id/introspect', { preHandler: requirePermission('cms.read') }, async (request) => {
        const id = (request.params as any).id as string;
        const connection = await app.db.cmsConnection.findUnique({
          where: { id },
          include: { credentials: true }
        });
    if (!connection) {
      return { error: 'not found' };
    }

    const credentials = decryptObject({
      cipherText: connection.credentials.cipherText,
      iv: connection.credentials.iv,
      tag: connection.credentials.tag,
      wrappedKey: connection.credentials.wrappedKey,
      wrappedKeyIv: connection.credentials.wrappedKeyIv,
      wrappedKeyTag: connection.credentials.wrappedKeyTag
    });

    const connector = getCmsConnector(connection.provider);
    return connector.introspect({ credentials });
  });

      app.get('/mappings', { preHandler: requirePermission('cms.read') }, async () => {
        const data = await app.db.cmsMappingProfile.findMany();
        return { data, total: data.length };
      });

      app.get('/mappings/:id', { preHandler: requirePermission('cms.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const mapping = await app.db.cmsMappingProfile.findUnique({ where: { id } });
        if (!mapping) {
          reply.code(404).send({ error: 'not found' });
          return;
        }
        return { data: mapping };
      });

  app.post('/mappings', { preHandler: requirePermission('cms.write') }, async (request) => {
    const body = validateBody(CmsMappingCreateSchema, request.body);
    const last = await app.db.cmsMappingProfile.findFirst({
      where: { connectionId: body.connectionId },
      orderBy: { version: 'desc' }
    });
    const version = last ? last.version + 1 : 1;

    const mapping = await app.db.cmsMappingProfile.create({
      data: {
        connectionId: body.connectionId,
        version,
        status: 'DRAFT',
        mappingJson: body.mappingJson,
        createdByUserId: request.user?.id
      }
    });

    return { data: mapping };
  });

      app.post('/mappings/:id/publish', { preHandler: requirePermission('cms.publish') }, async (request) => {
        const id = (request.params as any).id as string;
        const mapping = await app.db.cmsMappingProfile.update({
          where: { id },
          data: { status: 'PUBLISHED', publishedAt: new Date() }
        });
        return { data: mapping };
      });

      app.post('/environments/:envId/activate', { preHandler: requirePermission('cms.publish') }, async (request) => {
        const body = validateBody(CmsActivateSchema, request.body);
        const envId = (request.params as any).envId as string;
        const activation = await app.db.cmsEnvironmentActivation.upsert({
          where: { environmentId: envId },
          update: {
            connectionId: body.connectionId,
            mappingId: body.mappingId,
            activatedAt: new Date(),
            activatedByUserId: request.user?.id
          },
          create: {
            environmentId: envId,
            connectionId: body.connectionId,
            mappingId: body.mappingId,
            activatedByUserId: request.user?.id
          }
        });

    return { data: activation };
  });

  app.get('/preview/resolveBySlug', { preHandler: requirePermission('cms.read') }, async (request) => {
    const query = validateQuery(CmsResolveBySlugQuerySchema, request.query);
    const activation = await app.db.cmsEnvironmentActivation.findUnique({
      where: { environmentId: query.envId },
      include: { connection: { include: { credentials: true } } }
    });
    if (!activation) {
      return { error: 'No active connection for environment.' };
    }

    const credentials = decryptObject({
      cipherText: activation.connection.credentials.cipherText,
      iv: activation.connection.credentials.iv,
      tag: activation.connection.credentials.tag,
      wrappedKey: activation.connection.credentials.wrappedKey,
      wrappedKeyIv: activation.connection.credentials.wrappedKeyIv,
      wrappedKeyTag: activation.connection.credentials.wrappedKeyTag
    });

    const connector = getCmsConnector(activation.connection.provider);
    return connector.resolveBySlug({ slug: query.slug, locale: query.locale, credentials });
  });
}
