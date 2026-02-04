# Headmin – Projektstatus

Stand: Februar 2025. Übersicht: Was bereits umgesetzt ist, was getestet und abgenommen wurde, und was noch offen ist.

---

## 1. Was wir schon haben (implementiert)

### Core & Infrastruktur
- **Monorepo** mit pnpm: `apps/api`, `apps/admin`, `apps/worker`, `packages/contracts`, `packages/kernel`, `packages/connectors/*`
- **API** (Fastify + Prisma): CRUD für Projekte, Formulare, Issues, CMS-Verbindungen, CMS-Mappings, Integration-Templates, Automations, Integration-Tags
- **Worker** (PGMQ): Event-Bus, Job-Verarbeitung (z. B. Automations)
- **Admin-UI** (Next.js 14 + react-admin): Login, Dashboard, Ressourcen-Listen und -Details
- **Datenbank**: Prisma-Schema, Migrationen, Seed (Admin-User, Beispiel-Projekt)
- **Auth**: Login/Logout, JWT, Session; Auth-Provider und Data-Provider im Admin

### Formulare (Forms)
- **Form-Builder** (schema-basiert): Felder (text, email, textarea, number, checkbox, select, date) mit Key, Label, Required, Placeholder, Optionen
- **FormCreate**: Neues Formular mit Name, Projekt, Schema (FormBuilder)
- **FormEdit**: Formular bearbeiten, Speichern, **Veröffentlichen** (POST `/forms/:id/publish`)
- **FormShow**: Detail mit **Einbettung** (Form-ID + Beispiel-Script-Snippet)
- **API**: Form-Versioning (Draft), `schemaJson` im neuesten Draft in GET `/forms/:id`

### CMS-Verbindungen & Mapping
- **Provider**: Storyblok, Payload CMS, Strapi (Enum + Connectors)
- **Connectors**: `cms-storyblok`, `cms-payload`, `cms-strapi` (testConnection, introspect, resolveBySlug; Webhook-Stubs)
- **CmsConnectionWizard** (Admin): Mehrschritt – Provider wählen → Name & Zugangsdaten → Verbindung anlegen & testen
- **CmsMappingCreate** (Admin): Mapping anlegen mit **Issue-Ingestion** (Content Type/Komponente, Feld-Mappings: Titel, Body, Komponente, Feld)
- **API**: CRUD für `cmsConnections`, `cmsMappings`; Connector-Service im Backend

### Integrationen / Externe Tools
- **Menü**: „Templates“ in **„Externe Tools“** umbenannt
- **ExternalToolWizard** (Admin): Mehrschritt – Tool-Typ (VWO, Zoho PageSense, Benutzerdefiniert) → Name & Projekt → Anlegen
- **IntegrationTemplateList**: Liste „Externe Tools“, Create startet Wizard

### Issues (Bug-Tracker-UI)
- **Schema**: Issue um optionale Felder ergänzt: `component`, `field`, `confidence`
- **API**: Filter (status, search, dateFrom, dateTo, component), Pagination (_start, _end, _sort, _order), Aggregation (counts), PUT `/issues/:id`, GET `/export` (CSV/JSON)
- **IssueList** (Admin): Bug-Tracker-UI – Header mit Gesamtanzahl, Tabs (Gesamt/Offen/Analysiert), Suche, Filter (Komponente, Datum), Tabelle (#, Datum, Komponente, Feld, Bug-Beschreibung, Status, Konfidenz, Aktionen), Empty States, Pagination, Export/Refresh
- **IssueShow** / **IssueEdit**: Anzeige und Bearbeitung inkl. neuer Felder

### Build & Fixes (Session)
- **CmsMappingCreate**: `transform` von SimpleForm auf Create (react-admin v4)
- **FormCreate**: Import `useCreate` ergänzt
- **FormEdit**: `useEditContext()` für ID, kein `useParams`/react-router-dom
- **Next.js**: Eigene `_document` entfernt („Html outside _document“), Meta in `_app`; `getServerSideProps` auf Index; **custom _error** mit `getServerSideProps` (kein statisches Pre-Render für 404/500)
- **next.config.js**: `output: 'standalone'` auskommentiert (optional)
- **Worker**: Abhängigkeit `zod` ergänzt
- **API tsconfig**: Nur `src` im Build-Include (Tests ausgeschlossen)

---

## 2. Was getestet und für fertig befunden wurde

- **Admin-Build**: `pnpm run build` (Next.js) – erfolgreich (inkl. Lint & TypeScript)
- **Worker-Build**: `pnpm run build` (tsc) – erfolgreich nach Hinzufügen von `zod`
- **Contracts- und Connector-Builds**: erfolgreich
- **Prisma-Migrationen**: angewendet (u. a. `add_issue_component_field_confidence`, `add_cms_provider_payload_strapi`)
- **Manuelle Abnahme (laut Kontext)**: Bug-Tracker-UI, Form-Builder, CMS-Wizard, Externe-Tools-Wizard, Mapping-Formular; Login und Backend-Erreichbarkeit nach Anpassung von Proxy/Auth-Fehlermeldungen

**Noch nicht grün:**
- **API-Build** (tsc): mehrere TypeScript-Fehler (dotenv, fastify-plugin, bcryptjs-Typen, Prisma-Input-Typen, Spread-Typen) – API läuft im Dev-Modus (`pnpm -C apps/api dev`) trotzdem

---

## 3. Was noch gemacht werden muss

### Kurzfristig (Build & Typen)
- [ ] **API TypeScript**: Fehlende Typen/Module beheben (dotenv, fastify-plugin, @types/bcryptjs); Prisma-Create-Inputs (automations, integrations) und Spread-Typen (projects) anpassen; ggf. `body.items`-Optional-Chaining
- [ ] **Lockfile**: Nach Änderungen ggf. `pnpm install --no-frozen-lockfile` und Lockfile committen

### Features & UX (PRD / User Journeys)
- [ ] **Formulare**: Submissions an Headmin mit Weiterleitung (Webhook/ERP); ggf. öffentliches Submit-Endpoint + Speicherung
- [ ] **CMS**: Introspection-UI, Preview/Test, „Active provider“ pro Environment; Webhook-Verify/Translate in Connectors ausarbeiten
- [ ] **Integrationen/Tags**: Rules/Targeting-UI, Release/Approval-Workflow, Rollback, Audit; Custom-Script mit Guardrails
- [ ] **Issues**: Zuweisung (Assign), Labels; optional KI-Assist
- [ ] **Automations**: EventBus-Events (content.updated, form.updated, tag.release.published, issue.created) durchgängig nutzen; Actions (notify, revalidate, cache purge) von Placeholder zu konkreter Implementierung
- [ ] **RBAC**: Rollen (Admin, Publisher, Editor, Viewer, Service Account) und Berechtigungen im Backend + Admin
- [ ] **Secrets**: Secret-Verschlüsselung, keine Secrets im Log; ggf. KMS/HSM (laut SECURITY.md)
- [ ] **Audit Log**: Für jede Änderung (ohne Secrets im Klartext)
- [ ] **Multi-Environment**: dev/stage/prod klar getrennt; Runtime-Config cachebar (ETag/If-None-Match, TTL)

### Deployment & Ops
- [ ] **Docker**: docker-compose für api, worker, admin, postgres stabilisieren und dokumentieren
- [ ] **.env.example** und Env-Validierung (zod) vollständig
- [ ] **Reverse Proxy** (optional, PRD)
- [ ] **Vercel**: Admin-Deploy prüfen (ohne `output: 'standalone'` oder mit Behebung der Document-Pre-Render-Thematik)

### Dokumentation & Qualität
- [ ] **TODO.json** / MIGRATION.md: Lücken und Storyblok-spezifische Punkte aktualisieren
- [ ] **E2E-/Integrationstests**: API-Integrationstests mit Postgres; ggf. Admin-E2E
- [ ] **Storyblok-Connector**: Provider-spezifische Details (laut README) ausarbeiten

---

## 4. Quick Reference – Lokal starten

```bash
# Infra
docker compose up -d postgres
# PGMQ: create extension pgmq; pgmq.create('headmin_events');

# DB
pnpm -C apps/api prisma migrate dev --name init
pnpm -C apps/api prisma db seed

# Dienste (getrennte Terminals)
pnpm -C apps/api dev      # API :4000
pnpm -C apps/worker dev   # Worker
pnpm -C apps/admin dev    # Admin :3006
```

- Admin: http://localhost:3006  
- API: http://localhost:4000  
- Login (Seed): admin@headmin.local / ChangeMe123!
