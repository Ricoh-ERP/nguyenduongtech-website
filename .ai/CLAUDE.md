# ND System Website — Engineering Conventions

Read this for cross-cutting implementation work. For homepage section-specific guidance, start at [`.agent/homepage/README.md`](../.agent/homepage/README.md).

## Technology stack

- Frontend: Next.js 15.4.11 App Router, React 19, TypeScript 5, Tailwind CSS 3.4.19.
- Localization: `next-intl` 4.13.x. The homepage has Vietnamese and English content.
- UI: Radix UI primitives and `lucide-react` icons.
- Motion: GSAP 3.15.x with `@gsap/react` and ScrollTrigger for timelines/process animation; CSS keyframes via `PerformanceAnimation` for lightweight entrance effects. Framer Motion is installed for other UI but is not the homepage's process-animation mechanism.
- CMS: separate Strapi 5.40.0 project under `strapi-cms/`; see its domain map before changing schemas or CMS APIs.
- Frontend fonts currently loaded in the locale layout: Inter, JetBrains Mono, and Roboto.

Verify installed versions in the relevant package manifest before upgrading or documenting stack changes. The Strapi app has its own React version and dependencies; do not conflate it with the frontend runtime.

## Implementation conventions

- Keep server components as the default. Add a client boundary only for browser state, events, effects, or interaction.
- Preserve explicit TypeScript props and accessible interaction semantics.
- Follow established localization ownership. Current homepage section copy is mostly bilingual data in the section component; shared UI uses `next-intl` messages. Do not move copy to another system without confirming the source of truth.
- Use the shared animation pattern that fits the behavior. Respect reduced motion and avoid competing timelines on the same target.
- Maintain responsive behavior and avoid changing approved desktop layouts during a mobile-only task.

## Data and claims

- Verify whether a query uses live CMS data, a mock, or a local constant before describing its source.
- Do not present illustrative images, diagrams, or animated flow as live production telemetry.
- Do not invent customer deployments, performance metrics, certifications, or service guarantees.
