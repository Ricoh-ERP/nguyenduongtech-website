# ND SYSTEM Website

Next.js website for ND SYSTEM, localized in Vietnamese and English.

## Runtime

Docker Compose runs one service: `frontend`. The local Strapi and PostgreSQL services, CMS source, PM2 configuration, and their persistent data have been retired. Homepage and solution-page content is served from frontend-owned data.

The frontend still contains optional legacy integrations for selected older pages and form flows. These do not start or require a local CMS container.

## Tech stack

- Next.js App Router, React, TypeScript, Tailwind CSS
- `next-intl` for Vietnamese and English
- GSAP and ScrollTrigger for motion
- Next.js standalone output in the production Docker image

## Local development

```bash
cd frontend
npm ci
npm run dev
```

## Container build

```bash
docker compose --env-file .env config --services
docker compose --env-file .env build frontend
```

The service list should contain only `frontend`. The production deployment entry point is `scripts/deploy-production.sh`; it rebuilds the frontend and removes orphan containers without deleting volumes.

## Project references

- Homepage agent guide: `.agent/homepage/README.md`
- Homepage tech stack and runtime notes: `.agent/homepage/TECH_STACK.md`
- Homepage refresh plan: `docs/homepage-2026-refresh/`
- Enterprise AI work: `docs/nd-enterprise-ai/`

`migration_scripts/` contains archived legacy content migration tools and is not part of the website runtime. Do not run those scripts against production.
