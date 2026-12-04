# Phase 1 — Repository and dependency audit

## Agent task
Inspect `package.json`, lockfiles, `app/` or `pages/`, CSS setup, design tokens, current landing page, animation dependencies, viewport layout, routes and component conventions. Never assume the repo is blank.

### Commands to adapt and run
```bash
pwd
ls -la
find . -maxdepth 3 -type f \( -name 'package.json' -o -name '*lock*' -o -name 'next.config.*' \) -not -path './node_modules/*'
cat package.json
rg -n 'gsap|ScrollTrigger|useGSAP|motion|framer-motion|<svg|use client' app src components 2>/dev/null | head -100
```
Determine whether the project uses React 18/19, Next app router, TypeScript, Tailwind, shadcn, CSS modules and a test runner. Reuse existing design tokens.

### Dependency setup
Use the repository's package manager (`npm`, `pnpm`, `yarn`, `bun`). If missing, install:
```bash
npm install gsap @gsap/react
```
Optional for development and tests only if missing and allowed by repo conventions:
```bash
npm install -D @playwright/test
```
GSAP must be registered once in client code: `gsap.registerPlugin(useGSAP, ScrollTrigger)`.

### Deliverables
- Findings about existing route to integrate, conflicts, CSS, and bundle constraints.
- Exact command used, installed versions and changed files.
- Proposed path e.g. `src/components/smart-factory/` (or equivalent aligned with repo).
- No new Next.js app; no duplicate header/navigation or irrelevant refactor.
