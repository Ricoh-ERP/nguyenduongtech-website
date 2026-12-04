# Project Progress Log (progress_log.md)

Timeline record of workspace transitions:

---

## [2026-06-05] - 3-Layer Memory Architecture Implementation

### Added
* Layer 1: `.ai/CLAUDE.md`, `.ai/ARCHITECTURE.md`, `.ai/DECISIONS.md`, `.ai/ENV_MAP.md`.
* Layer 2: `.ai/frontend/DOMAIN.md`, `.ai/cms/DOMAIN.md`, `.ai/shared/DOMAIN.md`.
* Layer 3: `.agent/tasks/TEMPLATE.md`, `.agent/patterns/PerformanceAnimation.md`, `.agent/patterns/apiClient.md`.
* Layer 3 Context: `.agent/context/current_sprint.md`, `.agent/context/known_issues.md`, `.agent/context/progress_log.md`.

### Deprecated / Merged
* Overwrote legacy `.ai/system-architecture.md`, `.ai/development-standards.md`, and `.ai/MIGRATION_NOTES.md` with redirect notices.

## [2026-12-04] - Homepage Agent Documentation

### Added / Updated
* Added `.agent/homepage/` index, shared UI and tech-stack guides, and section briefs for all current homepage sections.
* Added `.agent/README.md` as the task-context entrypoint and linked it from `.ai/README.md`.
* Reconciled stale homepage workflow, component READMEs, frontend domain map, product context, animation pattern, and environment notes with current source.
* Recorded that homepage content is mostly inline/localized and that `getHomepage()` currently uses mock data while the Strapi request is disabled.
