# Homepage Section Work Guide

Use this workflow when adding, updating, or reviewing a homepage section. The current homepage is assembled in Next.js components; it is not currently rendered from a Strapi dynamic zone.

## Before changing a section

1. Read [the homepage index](.agent/homepage/README.md), the matching section brief, and [shared conventions](.agent/homepage/TECH_STACK.md) as needed.
2. Confirm current content/data ownership in code. Most section copy is in `frontend/src/app/[locale]/components/HomeIndustrialSections.tsx`; hero copy is passed by `page.tsx`; CTA fields currently come from mock `getHomepage()` data. Strapi fetching is commented out.
3. Check the section anchor, shared navigation links, media paths, responsive behavior, and animation hooks before changing structure.

## Implementation workflow

1. Keep section content localized for Vietnamese and English. Follow the existing `{ vi, en }` data pattern unless the owning component already uses `next-intl` messages.
2. Make the smallest change in the current owner component. Keep shared header, modal, floating contact, and chat behavior in their shared components.
3. Preserve keyboard access, meaningful image alt text, focus styles, and reduced-motion behavior.
4. For mobile-responsive changes, isolate adjustments to responsive styles and preserve the approved desktop layout and typography.
5. Maintain the light industrial visual language and restrained corner treatment of the target section.
6. Keep diagrams and photos clearly illustrative. Never imply live telemetry, a real production connection, or a deployment at a pictured partner without verified evidence.
7. Update the relevant section brief and homepage index if section order, anchor, content source, assets, interaction, or ownership changes.

## CMS changes

Do not add a Strapi component/dynamic-zone block based on the old workflow below. First confirm that the homepage query and renderer have been migrated to CMS-driven content and that the user asked for that migration. The current `getHomepage()` returns `MOCK_HOMEPAGE` and has its Strapi request commented out.

## Production deployment

- When the user explicitly asks to deploy the website to production, use `./scripts/deploy-production.sh` from the repository. Do not repeat ad hoc Compose build/recreate commands when this script is available.
- The script builds and replaces only the `frontend` service, saves the currently running frontend image under a timestamped rollback tag, waits for the Docker healthcheck, and requests `/vi` and `/en` inside the new container. It does not rebuild or restart Strapi or Postgres.
- To additionally verify the reverse-proxy domain, pass `PRODUCTION_SMOKE_URL=https://nguyenduongtech.com ./scripts/deploy-production.sh`. The script restores the previous image if deployment health or an enabled smoke check fails.
- Production deployment does not imply permission to commit, push, merge, or make unrelated service changes.
