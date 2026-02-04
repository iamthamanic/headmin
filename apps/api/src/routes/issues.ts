import { FastifyInstance } from 'fastify';
import { IssueCreateSchema, IssueUpdateSchema, IssueCommentCreateSchema } from '@headmin/contracts';
import { validateBody } from '../lib/validate';
import { requirePermission } from '../lib/rbac';
import { makeEvent } from '../lib/events';
import { publishEvent } from '../services/events';
import type { Prisma } from '@prisma/client';

function buildWhere(query: Record<string, string | undefined>): Prisma.IssueWhereInput {
  const where: Prisma.IssueWhereInput = {};
  if (query.status) {
    where.status = query.status as any;
  }
  if (query.component) {
    where.component = query.component;
  }
  if (query.search) {
    const q = query.search.trim();
    if (q) {
      where.OR = [
        { title: { contains: q, mode: 'insensitive' } },
        { component: { contains: q, mode: 'insensitive' } },
        { field: { contains: q, mode: 'insensitive' } }
      ];
    }
  }
  if (query.dateFrom || query.dateTo) {
    where.createdAt = {};
    if (query.dateFrom) {
      const d = new Date(query.dateFrom);
      if (!isNaN(d.getTime())) (where.createdAt as Prisma.DateTimeFilter).gte = d;
    }
    if (query.dateTo) {
      const d = new Date(query.dateTo);
      if (!isNaN(d.getTime())) (where.createdAt as Prisma.DateTimeFilter).lte = d;
    }
  }
  return where;
}

export async function issueRoutes(app: FastifyInstance) {
  app.get('/counts', { preHandler: requirePermission('issues.read') }, async () => {
    const [total, open, inProgress, resolved] = await Promise.all([
      app.db.issue.count(),
      app.db.issue.count({ where: { status: 'OPEN' } }),
      app.db.issue.count({ where: { status: 'IN_PROGRESS' } }),
      app.db.issue.count({ where: { status: 'RESOLVED' } })
    ]);
    return { data: { total, open, inProgress, resolved } };
  });

  app.get('/', { preHandler: requirePermission('issues.read') }, async (request) => {
    const query = (request.query as Record<string, string | undefined>) || {};
    const where = buildWhere(query);
    const orderBy = (query._sort && query._order)
      ? { [query._sort]: query._order.toLowerCase() as 'asc' | 'desc' }
      : { createdAt: 'desc' as const };
    const start = Math.max(0, parseInt(query._start ?? '0', 10) || 0);
    const end = Math.max(start, parseInt(query._end ?? '24', 10) || 24);
    const take = end - start;

    const [data, total, counts] = await Promise.all([
      app.db.issue.findMany({
        where,
        orderBy,
        skip: start,
        take,
        include: { comments: true, cmsRef: true }
      }),
      app.db.issue.count({ where }),
      Promise.all([
        app.db.issue.count(),
        app.db.issue.count({ where: { status: 'OPEN' } }),
        app.db.issue.count({ where: { status: 'IN_PROGRESS' } }),
        app.db.issue.count({ where: { status: 'RESOLVED' } })
      ]).then(([t, o, i, r]) => ({ total: t, open: o, inProgress: i, resolved: r }))
    ]);

    return { data, total, counts };
  });

  app.get('/export', { preHandler: requirePermission('issues.read') }, async (request, reply) => {
    const query = (request.query as Record<string, string | undefined>) || {};
    const where = buildWhere(query);
    const format = query.format === 'csv' ? 'csv' : 'json';
    const issues = await app.db.issue.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { cmsRef: true }
    });
    if (format === 'csv') {
      const header = 'id,title,status,component,field,confidence,source,createdAt,projectId';
      const rows = issues.map((i) =>
        [i.id, `"${(i.title || '').replace(/"/g, '""')}"`, i.status, i.component ?? '', i.field ?? '', i.confidence ?? '', i.source, i.createdAt.toISOString(), i.projectId].join(',')
      );
      reply.header('Content-Type', 'text/csv; charset=utf-8');
      return `${header}\n${rows.join('\n')}`;
    }
    return { data: issues };
  });

  app.get('/:id', { preHandler: requirePermission('issues.read') }, async (request, reply) => {
    const id = (request.params as any).id as string;
    const issue = await app.db.issue.findUnique({ where: { id }, include: { comments: true, cmsRef: true } });
    if (!issue) {
      reply.code(404).send({ error: 'not found' });
      return;
    }
    return { data: issue };
  });

  app.post('/', { preHandler: requirePermission('issues.write') }, async (request) => {
    const body = validateBody(IssueCreateSchema, request.body);
    const issue = await app.db.issue.create({
      data: {
        projectId: body.projectId,
        title: body.title,
        source: body.source === 'CMS_COMMENT' ? 'CMS_COMMENT' : 'MANUAL',
        cmsRefId: body.cmsRefId,
        component: body.component,
        field: body.field,
        confidence: body.confidence,
        createdByUserId: request.user?.id
      }
    });

    await publishEvent(app, makeEvent('issue.created', { issueId: issue.id }));

    return { data: issue };
  });

  app.put('/:id', { preHandler: requirePermission('issues.write') }, async (request, reply) => {
    const id = (request.params as any).id as string;
    const body = validateBody(IssueUpdateSchema, request.body);
    const issue = await app.db.issue.findUnique({ where: { id } });
    if (!issue) {
      reply.code(404).send({ error: 'not found' });
      return;
    }
    const updated = await app.db.issue.update({
      where: { id },
      data: {
        ...(body.status != null && { status: body.status as any }),
        ...(body.title != null && { title: body.title }),
        ...(body.component !== undefined && { component: body.component }),
        ...(body.field !== undefined && { field: body.field }),
        ...(body.confidence !== undefined && { confidence: body.confidence })
      },
      include: { comments: true, cmsRef: true }
    });
    await publishEvent(app, makeEvent('issue.updated', { issueId: id }));
    return { data: updated };
  });

  app.post('/:id/comments', { preHandler: requirePermission('issues.write') }, async (request) => {
    const body = validateBody(IssueCommentCreateSchema, request.body);
    const id = (request.params as any).id as string;
    const comment = await app.db.issueComment.create({
      data: {
        issueId: id,
        authorId: request.user?.id,
        body: body.body
      }
    });

    await publishEvent(app, makeEvent('issue.updated', { issueId: id }));

    return { data: comment };
  });
}
