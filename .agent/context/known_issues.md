# Confirmed Agent Context and Homepage Caveats

This file contains repository facts that can otherwise mislead an agent. Recheck code before treating a caveat as current.

## Homepage data source

- `getHomepage()` in `frontend/src/lib/api/queries.ts` currently returns `MOCK_HOMEPAGE`; its Strapi call is commented out.
- The active homepage page passes only CTA title, subtitle, and button text from that result. The mock still contains legacy OMNISYNC/AI-oriented copy, so check what is rendered before changing CTA messaging.

## Machine-specific asset copy

`frontend/src/app/[locale]/page.tsx` attempts to copy generated images from a hard-coded `/Users/hoabui/.gemini/...` directory into `public/` during server rendering. Those source files are not portable and may be absent in another environment. The actual runtime paths used by the hero and CTA should be checked under `frontend/public/`.

## Evidence and illustration

The SFactory diagram is an animated illustration, not live production telemetry. Industry photos and partner cards do not prove a specific deployment. Do not add customer, performance, compatibility, or service-level claims without confirmation.
