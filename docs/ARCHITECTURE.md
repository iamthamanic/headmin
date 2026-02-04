# Architecture

## Monorepo Components
- apps/api: HTTP API (Core)
- apps/worker: Background jobs (webhook ingestion, automations, sync)
- apps/admin: Web Admin UI
- packages/contracts: DTOs, event schemas, connector interfaces
- packages/kernel: shared config, logger, crypto, db, http, rbac, eventbus
- packages/connectors/cms-storyblok: Storyblok connector (read + webhook)

## Data provenance (source of truth)
- CMS Content (Pages/Assets/Comments): Connector (provider API + webhooks)
- Forms: Headmin DB
- Tags/Integrations: Headmin DB
- Issues: Headmin DB (created from webhooks + manual)
- Automations: Headmin DB (definitions) + Worker executes
- Runtime Config: aggregated from Headmin DB + optional CMS refs
- Secrets: Headmin DB, encrypted at rest

## Core principles
- CMS is swappable: no CMS-specific IDs in feature objects except CmsRef.
- Mapping is data (MappingProfile), not code.
- Draft/Publish workflow for risk-sensitive entities.

## Event Bus
- Events are stored in EventOutbox and enqueued to Postgres PGMQ.
- Worker consumes events and runs automations.
- Example events: content.updated, form.published, tag.release.published, issue.created.
