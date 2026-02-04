
# PRD - Headmin v0.1

## 1. Produktname
Headmin (Projektname: headmin)

## 2. Problem / Motivation
Betreiber einer Website (E-Commerce + Anfragegeschaeft) will eine zentrale Admin-Konsole: Formulare,
Integrationen/Tags, Debug/Issue-Board (u.a. aus CMS-Kommentaren), Automations. Das CMS soll austauschbar sein.

## 3. Zielbild
- Headmin-Core ist Source of Truth fuer Forms, Tags/Integrations, Issues, Automations, Secrets, Releases, Audit.
- CMS ist austauschbarer Content-Provider (Pages/Assets + optional Comments).
- Website integriert ein Loader-Snippet/SDK, das Runtime-Konfiguration aus Headmin holt.

## 4. Nicht-Ziele (v0)
- Kein vollwertiges ERP/Shop-Backend ersetzen.
- Kein ungegovernter Code-Editor.
- Kein vollwertiger Tag-Manager wie GTM.
- Kein Marketplace mit Dritt-Plugins.

## 5. Nutzerrollen
- Admin: alles, inkl. Secrets, Prod-Switch, RBAC.
- Publisher: darf Releases publishen, nicht Secrets aendern.
- Editor: kann Drafts aendern, nicht publishen.
- Viewer: read-only.
- Service Account: fuer Webhooks/Automation.

## 6. Kern-Module (Scope)
A) CMS Connections & Mapping
- Verbindungen zu CMS Providern (Storyblok v0).
- Introspection, Mapping, Preview/Test, Switch active provider pro Environment.

B) Forms
- Schema-driven Form Builder, Versioning, Publish, Embedding via form_id.
- Submissions gehen an Headmin mit Weiterleitung (Webhook/ERP).

C) Integrations/Tags
- Vendor Templates (VWO, Zoho PageSense) + Custom Script (mit Guardrails).
- Rules/Targeting, Release/Approval, Rollback, Audit.

D) Debug / Issues
- Ingestion aus CMS-Kommentaren (Storyblok) -> Issues.
- Manuelle Issues + Status/Labels/Assign.
- KI-Assist optional nur als Assistenz.

E) Automations
- EventBus im Core: content.updated/published, form.updated, tag.release.published, issue.created, etc.
- Actions: Webhook, notify (placeholder), revalidate (placeholder), cache purge (placeholder).

## 7. UX / Qualitaetsanforderungen
- Multi-Environment: dev/stage/prod getrennt.
- Audit Log fuer jede Aenderung (ohne Secrets im Klartext).
- Draft/Release/Publish Workflow fuer riskante Dinge (Tags, Mappings).
- Security: Secret-Verschluesselung, keine Secrets im Log.
- Performance: Runtime-config cachebar (ETag/If-None-Match), kurze TTL.

## 8. Deployment
- docker-compose fuer api, worker, admin, postgres.
- .env.example + env validation (zod).
- Reverse proxy optional (TODO).
