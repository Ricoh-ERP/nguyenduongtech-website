# OMNISYNC AI Architecture Decision Records (DECISIONS.md)

This log documents key structural and system decisions, their contexts, options evaluated, and final choices.

---

## ADR 01: Migration of Dental Clinic to B2B AI Platform
* **Date**: June 2026
* **Status**: Approved
* **Context**: The legacy Saigon Dental Clinic codebase needed to be repurposed into an enterprise B2B AI solution platform (**OMNISYNC AI**) to showcase enterprise governance, workflow orchestration, capabilities, and data infrastructure layers.
* **Decision**: Purged all legacy dental assets, database scripts, and routes. Created five new collection models in Strapi: `Solution`, `CaseStudy`, `BlogPost`, `TeamMember`, and `ContactInquiry`. Seeded bilingual entries in English and Vietnamese to represent corporate internationalization.

---

## ADR 02: Integration of next-intl for i18n
* **Date**: June 2026
* **Status**: Approved
* **Context**: Multi-locale capability is a critical requirement for enterprise B2B customers in APAC.
* **Decision**: Adopted `next-intl` utilizing App Router folder localization routing (`[locale]/`). All root path requests redirect dynamically to Vietnamese (`/vi`) as the primary locale, with full translation configs stored in `locales/vi.json` and `locales/en.json`.

---

## ADR 03: Database Configuration (SQLite vs. PostgreSQL)
* **Date**: June 2026
* **Status**: Approved
* **Context**: Need lightweight development setup while preserving absolute stability and scaling limits in production.
* **Decision**: Configured a dual-database environment:
  * **Development**: SQLite (`.tmp/data.db`) for zero-dependency local starts and fast seeding.
  * **Production**: PostgreSQL 16 container running in docker-compose with persistent volume storage.

---

## ADR 04: AI-Native 3-Layer Memory Architecture
* **Date**: June 2026
* **Status**: Approved
* **Context**: Fragmented repository documentation (12 separate markdown files totaling ~47,000 tokens) was wasting agent token budget and causing context retrieval latency and attention drift.
* **Decision**: Transitioned to a structured **3-Layer Memory Architecture**:
  * **Layer 1: Project Brain** (CLAUDE.md, ARCHITECTURE.md, DECISIONS.md, ENV_MAP.md) - Global rules and designs read once.
  * **Layer 2: Domain Maps** (frontend/DOMAIN.md, cms/DOMAIN.md, shared/DOMAIN.md) - Area-specific layouts.
  * **Layer 3: Task Context** (.agent/tasks/, .agent/patterns/, .agent/context/) - Short-lived, task-focused data.
  This reduced initial token load by **over 90%** while making system modifications simple to trace.
