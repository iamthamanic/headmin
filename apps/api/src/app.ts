import Fastify from 'fastify';
import cors from '@fastify/cors';
import helmet from '@fastify/helmet';
import { config } from './config';
import { ensurePgmqQueue } from '@headmin/kernel';
import dbPlugin from './plugins/db';
import { healthRoutes } from './routes/health';
import { authRoutes } from './routes/auth';
import { projectRoutes } from './routes/projects';
import { cmsRoutes } from './routes/cms';
import { formRoutes } from './routes/forms';
import { integrationRoutes } from './routes/integrations';
import { issueRoutes } from './routes/issues';
import { automationRoutes } from './routes/automations';
import { runtimeConfigRoutes } from './routes/runtime-config';
import { webhookRoutes } from './routes/webhooks';

export function buildApp() {
  const app = Fastify({ logger: { level: config.LOG_LEVEL } });

  app.register(cors, { origin: true, credentials: true });
  app.register(helmet);
  app.addContentTypeParser('application/json', { parseAs: 'buffer' }, (req, body, done) => {
    try {
      req.rawBody = body;
      const text = body.toString('utf8');
      done(null, text ? JSON.parse(text) : {});
    } catch (err) {
      done(err as Error);
    }
  });
  app.register(dbPlugin);

  app.addHook('onReady', async () => {
    await ensurePgmqQueue(app.db, config.PGMQ_QUEUE);
  });

  app.register(healthRoutes, { prefix: '/health' });
  app.register(authRoutes, { prefix: '/auth' });
  app.register(projectRoutes);
  app.register(cmsRoutes, { prefix: '/cms' });
  app.register(formRoutes, { prefix: '/forms' });
  app.register(integrationRoutes, { prefix: '/integrations' });
  app.register(issueRoutes, { prefix: '/issues' });
  app.register(automationRoutes, { prefix: '/automations' });
  app.register(runtimeConfigRoutes);
  app.register(webhookRoutes, { prefix: '/webhooks' });

  return app;
}
