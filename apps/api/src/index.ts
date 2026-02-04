import path from 'path';
import { config as loadDotenv } from 'dotenv';

// Root-.env laden, wenn API aus apps/api gestartet wird (z. B. pnpm dev)
loadDotenv({ path: path.resolve(process.cwd(), '../../.env') });
loadDotenv({ path: path.resolve(process.cwd(), '.env') });

import { buildApp } from './app';
import { config } from './config';

const app = buildApp();

app.listen({ port: config.PORT, host: '0.0.0.0' })
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
