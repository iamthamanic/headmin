import { FastifyInstance } from 'fastify';
import { AutomationCreateSchema, AutomationEnableSchema, AutomationTestRunSchema } from '@headmin/contracts';
import { validateBody } from '../lib/validate';
import { requirePermission } from '../lib/rbac';
import { makeEvent } from '../lib/events';
import { publishEvent } from '../services/events';

export async function automationRoutes(app: FastifyInstance) {
      app.get('/', { preHandler: requirePermission('automations.read') }, async () => {
        const data = await app.db.automation.findMany();
        return { data, total: data.length };
      });

      app.get('/:id', { preHandler: requirePermission('automations.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const automation = await app.db.automation.findUnique({ where: { id } });
        if (!automation) {
          reply.code(404).send({ error: 'not found' });
          return;
        }
        return { data: automation };
      });

  app.post('/', { preHandler: requirePermission('automations.write') }, async (request) => {
    const body = validateBody(AutomationCreateSchema, request.body);
    const automation = await app.db.automation.create({ data: body });
    return { data: automation };
  });

      app.post('/:id/enable', { preHandler: requirePermission('automations.publish') }, async (request) => {
        const id = (request.params as any).id as string;
        const body = validateBody(AutomationEnableSchema, request.body);
        const automation = await app.db.automation.update({
          where: { id },
          data: { status: body.enabled ? 'ENABLED' : 'DISABLED' }
        });
        return { data: automation };
      });

      app.post('/:id/test-run', { preHandler: requirePermission('automations.write') }, async (request) => {
        const id = (request.params as any).id as string;
        const body = validateBody(AutomationTestRunSchema, request.body || {});
        const run = await app.db.automationRun.create({
          data: {
            automationId: id,
            status: 'TEST_REQUESTED',
            startedAt: new Date(),
            outputJson: body.samplePayload || null
          }
        });

    await publishEvent(app, makeEvent('automation.run.requested', { runId: run.id }));

    return { data: run };
  });
}
