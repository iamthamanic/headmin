# CMS Migration (Switching Providers)

This document describes the high level steps to switch CMS providers without refactoring Headmin.

1. Add a new CMS connection (provider + credentials).
2. Run Introspection and Mapping Wizard for the new provider.
3. Save Mapping Draft and verify with Preview/resolveBySlug.
4. Publish Mapping.
5. Activate the new connection per environment (dev/stage/prod).
6. Monitor runtime-config and preview endpoints.
7. Optionally migrate CMS references in content to new provider IDs.

TODO: add provider-specific migration checklist after Storyblok docs are confirmed.
