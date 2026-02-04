import { FastifyInstance } from 'fastify';
import { FormCreateSchema, FormUpdateSchema, FormSubmissionSchema } from '@headmin/contracts';
import { validateBody } from '../lib/validate';
import { requirePermission } from '../lib/rbac';
import { sha256 } from '../lib/hash';
import { makeEvent } from '../lib/events';
import { publishEvent } from '../services/events';

export async function formRoutes(app: FastifyInstance) {
  app.get('/', { preHandler: requirePermission('forms.read') }, async () => {
    const data = await app.db.form.findMany();
    return { data, total: data.length };
  });

      app.get('/:id/draft', { preHandler: requirePermission('forms.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const draft = await app.db.formVersion.findFirst({
          where: { formId: id, status: 'DRAFT' },
          orderBy: { version: 'desc' }
        });
        if (!draft) {
          reply.code(404).send({ error: 'no draft version' });
          return;
        }
        return { data: { schemaJson: draft.schemaJson } };
      });

      app.get('/:id', { preHandler: requirePermission('forms.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const form = await app.db.form.findUnique({
          where: { id },
          include: {
            versions: {
              where: { status: 'DRAFT' },
              orderBy: { version: 'desc' },
              take: 1
            }
          }
        });
        if (!form) {
          reply.code(404).send({ error: 'not found' });
          return;
        }
        const draft = (form as any).versions?.[0];
        return {
          data: {
            ...form,
            schemaJson: draft?.schemaJson ?? {}
          }
        };
      });

  app.post('/', { preHandler: requirePermission('forms.write') }, async (request) => {
    const body = validateBody(FormCreateSchema, request.body);
    const form = await app.db.form.create({
      data: {
        projectId: body.projectId,
        name: body.name,
        status: 'DRAFT',
        versions: {
          create: {
            version: 1,
            status: 'DRAFT',
            schemaJson: body.schemaJson || {},
            createdByUserId: request.user?.id
          }
        }
      }
    });

    return { data: form };
  });

      app.put('/:id', { preHandler: requirePermission('forms.write') }, async (request) => {
        const id = (request.params as any).id as string;
        const body = validateBody(FormUpdateSchema, request.body);
        const formId = id;

    if (body.name) {
      await app.db.form.update({ where: { id: formId }, data: { name: body.name } });
    }

    if (body.schemaJson) {
      const draft = await app.db.formVersion.findFirst({
        where: { formId, status: 'DRAFT' },
        orderBy: { version: 'desc' }
      });

      if (draft) {
        await app.db.formVersion.update({
          where: { id: draft.id },
          data: { schemaJson: body.schemaJson }
        });
      } else {
        const last = await app.db.formVersion.findFirst({
          where: { formId },
          orderBy: { version: 'desc' }
        });
        const version = last ? last.version + 1 : 1;
        await app.db.formVersion.create({
          data: {
            formId,
            version,
            status: 'DRAFT',
            schemaJson: body.schemaJson,
            createdByUserId: request.user?.id
          }
        });
      }
    }

        await publishEvent(app, makeEvent('form.updated', { formId }));
        return { ok: true };
      });

      app.post('/:id/publish', { preHandler: requirePermission('forms.publish') }, async (request, reply) => {
        const formId = (request.params as any).id as string;
    const draft = await app.db.formVersion.findFirst({
      where: { formId, status: 'DRAFT' },
      orderBy: { version: 'desc' }
    });
    if (!draft) {
      reply.code(400).send({ error: 'no draft version found' });
      return;
    }

    const published = await app.db.formVersion.update({
      where: { id: draft.id },
      data: { status: 'PUBLISHED', publishedAt: new Date() }
    });
    await app.db.form.update({ where: { id: formId }, data: { status: 'PUBLISHED' } });

    await publishEvent(app, makeEvent('form.published', { formId, versionId: published.id }));

    return { data: published };
  });

      app.get('/:id/runtime', async (request, reply) => {
        const formId = (request.params as any).id as string;
    const published = await app.db.formVersion.findFirst({
      where: { formId, status: 'PUBLISHED' },
      orderBy: { version: 'desc' }
    });
    if (!published) {
      reply.code(404).send({ error: 'form not published' });
      return;
    }

    return { formId, versionId: published.id, schemaJson: published.schemaJson };
  });

      app.post('/:id/submissions', async (request, reply) => {
        const formId = (request.params as any).id as string;
        // TODO: add rate limiting and abuse protection for public submissions.
        const body = validateBody(FormSubmissionSchema, request.body);
    const published = await app.db.formVersion.findFirst({
      where: { formId, status: 'PUBLISHED' },
      orderBy: { version: 'desc' }
    });
    if (!published) {
      reply.code(404).send({ error: 'form not published' });
      return;
    }

    const ip = request.ip || '';
    const submission = await app.db.formSubmission.create({
      data: {
        formId,
        formVersionId: published.id,
        dataJson: body.dataJson,
        sourceUrl: body.sourceUrl,
        ipHash: ip ? sha256(ip) : null
      }
    });

    await publishEvent(app, makeEvent('form.submitted', { formId, submissionId: submission.id }));

    return { data: submission };
  });
}
