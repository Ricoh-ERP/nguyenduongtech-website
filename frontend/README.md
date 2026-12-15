# ND SYSTEM Frontend

The Next.js App Router frontend for the ND SYSTEM website. Vietnamese and English pages live under `src/app/[locale]/`.

## Runtime and content

Docker Compose runs only this frontend. The local Strapi/PostgreSQL backend and its source have been removed. Homepage and solution content is maintained in frontend components and local fixtures.

Some older page and form components still have optional remote Strapi URL hooks. They are not local Docker services and are separate from the homepage/solution mock-data paths.

## Local development

```bash
npm ci
npm run dev
```

The frontend reads its environment from the repository `.env` or `frontend/.env.local`. Existing build-time `NEXT_PUBLIC_*` values remain required by the current app configuration.

## Production container

The Dockerfile uses Next.js `output: "standalone"` and copies only the traced server bundle, runtime dependencies, static chunks, and public assets into the non-root runner. Tests, local build directories, environment files, and source maps are excluded from the build context/runtime image.

```bash
docker compose --env-file ../.env build frontend
```

Use `../scripts/deploy-production.sh` for an approved production rollout. This repository task does not deploy automatically.

## Useful references

- `../.agent/homepage/README.md` — homepage section map and content ownership
- `../.agent/homepage/TECH_STACK.md` — UI conventions and runtime/build details
- `../.agent/homepage/UI_DESIGN_SYSTEM.md` — visual tokens and responsive conventions
- `../docs/homepage-2026-refresh/` — current homepage refresh notes
- `../docs/nd-enterprise-ai/` — Enterprise AI section documentation

`../migration_scripts/` and older CMS-oriented documents are historical maintenance material, not runtime dependencies.
