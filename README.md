# Headmin

Headmin is a self-hosted admin console with a swappable headless CMS. The core owns forms,
tags, issues, automations, secrets, releases, and audit logs. The CMS is a data provider
that can be replaced by swapping a connector and mapping.

## Stack
- API: Fastify + Prisma + Postgres
- Worker: Postgres PGMQ (Supabase Queues) worker
- Admin: Next.js + react-admin
- Shared: contracts + kernel packages

## Quickstart (local dev)
1. Copy `.env.example` to `.env` and set secrets.
2. Start infra: `docker compose up -d postgres`
3. Install deps: `pnpm install`
4. Enable PGMQ and create the queue:
   - `psql "$DATABASE_URL" -c "create extension if not exists pgmq;"`
   - `psql "$DATABASE_URL" -c "select pgmq.create('headmin_events');"`
5. Run Prisma migrate + seed:
   - `pnpm -C apps/api prisma migrate dev --name init`
   - `pnpm -C apps/api prisma db seed`
6. Run services (separate terminals):
   - `pnpm -C apps/api dev`
   - `pnpm -C apps/worker dev`
   - `pnpm -C apps/admin dev`

Admin UI: http://localhost:3006
API: http://localhost:4000

Default admin (seed):
- email: admin@headmin.local
- password: ChangeMe123!

## Docker Compose
`docker compose up --build` starts api, worker, admin, postgres.

## Repo layout
- apps/api: core API
- apps/worker: background jobs
- apps/admin: admin UI
- packages/contracts: DTOs, schemas, event contracts
- packages/kernel: shared config, crypto, rbac, eventbus
- packages/connectors/cms-storyblok: Storyblok connector

## Testing
`pnpm test` runs vitest in all packages. API integration tests require a reachable Postgres
database and migrated schema.

## Notes
- See `TODO.json` for known gaps and where to get details.
- The Storyblok connector is minimal and marked with TODOs for provider-specific details.
- PGMQ requires the `pgmq` extension and a queue named `headmin_events`.
