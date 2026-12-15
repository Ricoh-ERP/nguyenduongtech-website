# Frontend Documentation Index

## Active references

- [`README.md`](README.md) — local development and container runtime
- [`../.agent/homepage/README.md`](../.agent/homepage/README.md) — homepage ownership and section map
- [`../.agent/homepage/TECH_STACK.md`](../.agent/homepage/TECH_STACK.md) — dependencies, data flow, design conventions, and Docker notes
- [`../.agent/homepage/UI_DESIGN_SYSTEM.md`](../.agent/homepage/UI_DESIGN_SYSTEM.md) — visual system and responsive rules
- [`../docs/homepage-2026-refresh/`](../docs/homepage-2026-refresh/) — current homepage content and implementation plan
- [`../docs/nd-enterprise-ai/`](../docs/nd-enterprise-ai/) — Enterprise AI design and engineering evidence

## Runtime architecture

Docker Compose contains one service, `frontend`. The local Strapi and PostgreSQL services, source folder, and runtime volumes have been removed. Homepage and solution content comes from the frontend's local data. Some older page/form modules retain optional remote API helpers; those are not local container dependencies.

The production Docker image is generated from Next.js standalone output. It includes the traced Node runtime bundle, required packages, `.next/static`, and public assets; it does not contain the TypeScript source tree.

## Archived material

`../migration_scripts/` and older CMS-oriented documents are retained as historical references. They are not used by the current website build or runtime and must not be run against production.
