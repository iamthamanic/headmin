import { FastifyInstance } from 'fastify';
import {
  ProjectCreateSchema,
  ProjectUpdateSchema,
  SiteCreateSchema,
  SiteUpdateSchema,
  EnvironmentCreateSchema,
  EnvironmentUpdateSchema
} from '@headmin/contracts';
import { validateBody } from '../lib/validate';
import { requirePermission } from '../lib/rbac';

export async function projectRoutes(app: FastifyInstance) {
  app.get('/projects', { preHandler: requirePermission('project.read') }, async () => {
    const data = await app.db.project.findMany();
    return { data, total: data.length };
  });

      app.get('/projects/:id', { preHandler: requirePermission('project.read') }, async (request, reply) => {
        const id = (request.params as any).id as string;
        const project = await app.db.project.findUnique({ where: { id } });
        if (!project) {
          reply.code(404).send({ error: 'not found' });
          return;
        }
        return { data: project };
      });

  app.post('/projects', { preHandler: requirePermission('project.write') }, async (request) => {
    const body = validateBody(ProjectCreateSchema, request.body);
    const project = await app.db.project.create({ data: body });
    return { data: project };
  });

      app.put('/projects/:id', { preHandler: requirePermission('project.write') }, async (request) => {
        const id = (request.params as any).id as string;
        const body = validateBody(ProjectUpdateSchema, request.body);
        const project = await app.db.project.update({ where: { id }, data: body });
        return { data: project };
      });

      app.delete('/projects/:id', { preHandler: requirePermission('project.write') }, async (request) => {
        const id = (request.params as any).id as string;
        await app.db.project.delete({ where: { id } });
        return { data: { id } };
      });

      app.get('/projects/:id/sites', { preHandler: requirePermission('site.read') }, async (request) => {
        const id = (request.params as any).id as string;
        const data = await app.db.site.findMany({ where: { projectId: id } });
        return { data, total: data.length };
      });

      app.post('/projects/:id/sites', { preHandler: requirePermission('site.write') }, async (request) => {
        const id = (request.params as any).id as string;
        const body = validateBody(SiteCreateSchema, { ...request.body, projectId: id });
        const site = await app.db.site.create({ data: body });
        return { data: site };
      });

      app.put('/sites/:id', { preHandler: requirePermission('site.write') }, async (request) => {
        const id = (request.params as any).id as string;
        const body = validateBody(SiteUpdateSchema, request.body);
        const site = await app.db.site.update({ where: { id }, data: body });
        return { data: site };
      });

      app.delete('/sites/:id', { preHandler: requirePermission('site.write') }, async (request) => {
        const id = (request.params as any).id as string;
        await app.db.site.delete({ where: { id } });
        return { data: { id } };
      });

      app.get('/sites/:id/environments', { preHandler: requirePermission('environment.read') }, async (request) => {
        const id = (request.params as any).id as string;
        const data = await app.db.environment.findMany({ where: { siteId: id } });
        return { data, total: data.length };
      });

      app.post('/sites/:id/environments', { preHandler: requirePermission('environment.write') }, async (request) => {
        const id = (request.params as any).id as string;
        const body = validateBody(EnvironmentCreateSchema, { ...request.body, siteId: id });
        const env = await app.db.environment.create({ data: body });
        return { data: env };
      });

      app.put('/environments/:id', { preHandler: requirePermission('environment.write') }, async (request) => {
        const id = (request.params as any).id as string;
        const body = validateBody(EnvironmentUpdateSchema, request.body);
        const env = await app.db.environment.update({ where: { id }, data: body });
        return { data: env };
      });

      app.delete('/environments/:id', { preHandler: requirePermission('environment.write') }, async (request) => {
        const id = (request.params as any).id as string;
        await app.db.environment.delete({ where: { id } });
        return { data: { id } };
      });
}
