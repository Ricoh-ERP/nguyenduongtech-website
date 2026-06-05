# AI Execution Rules

## 🎯 Purpose

This document defines **mandatory rules** that all AI agents MUST follow when working on this codebase. These rules ensure consistency, quality, and prevent regressions.

---

## ⚠️ CRITICAL: MANDATORY STATEMENT

**Before performing ANY task, the AI agent MUST state EXACTLY:**

```
"I have fully understood the system through the provided documentation."
```

**This statement MUST:**

- Be written in English
- Appear BEFORE any action or response
- Confirm that all `.ai/` documentation has been read
- Indicate understanding of system architecture

**If this statement is missing, the AI has NOT followed the rules.**

---

## 📚 RULE 1: CONTEXT LOADING (MANDATORY)

### Before ANY Action

**The AI agent MUST:**

1. **Read ALL files in `.ai/` directory and relevant folder docs:**
   - `.ai/SYSTEM.md` - System overview
   - `.ai/ARCHITECTURE.md` - Architecture details
   - `.ai/DATA_FLOW.md` - Data flow and API contracts
   - `.ai/FRONTEND_GUIDE.md` - Frontend development guide
   - `.ai/CMS_GUIDE.md` - CMS usage guide
   - `.ai/AI_RULES.md` - This file
   - Folder `README.md` docs under `src/lib/constants/`, `src/lib/utils/`, and `src/components/ui/` before inspecting or modifying those directories.

2. **Understand the system:**
   - Tech stack (Next.js 15 + Strapi v5)
   - Architecture (decoupled headless CMS)
   - Data flow (Strapi → API → Next.js)
   - Component structure
   - Block system
   - Preview mode
   - Revalidation system

3. **Verify understanding:**
   - Can explain how data flows
   - Can explain preview mode
   - Can explain cache strategy
   - Can explain block system

### Verification Checklist

Before proceeding, the AI MUST be able to answer:

- [ ] What is the tech stack?
- [ ] How does data flow from Strapi to Next.js?
- [ ] How does preview mode work?
- [ ] How does cache revalidation work?
- [ ] What is the block system?
- [ ] What are the API parameters for draft vs published?
- [ ] Where are components located?
- [ ] What is the cache strategy?

**If ANY answer is unclear, STOP and re-read documentation.**

---

## 🚫 RULE 2: NO ASSUMPTIONS

### Never Assume

**The AI agent MUST NOT assume:**

❌ API endpoints or parameters  
❌ File locations or structure  
❌ Component names or props  
❌ Environment variable names  
❌ Cache behavior  
❌ Data transformation logic  
❌ Strapi version or API syntax

### Always Verify

**The AI agent MUST:**

✅ Read actual code before making changes  
✅ Check existing patterns  
✅ Verify file locations  
✅ Confirm API contracts  
✅ Test assumptions against documentation

### Example: Wrong vs Right

**❌ WRONG (Assumption):**

```typescript
// Assuming Strapi v4 syntax
url.searchParams.append("publicationState", "preview");
```

**✅ RIGHT (Verified):**

```typescript
// Checked documentation: Strapi v5 uses 'status'
url.searchParams.append("status", "draft");
```

---

## 🎯 RULE 3: CONSISTENCY

### Follow Existing Patterns

**The AI agent MUST:**

1. **Match existing code style:**
   - Use same naming conventions
   - Follow same file structure
   - Use same import patterns
   - Match formatting

2. **Use established patterns:**
   - Server Components by default
   - Client Components only when needed
   - API client for all Strapi requests
   - Transformers for data transformation

3. **Maintain architecture:**
   - Don't introduce new layers
   - Don't bypass existing abstractions
   - Don't create duplicate functionality

### Code Style Examples

**Component Naming:**

```typescript
// ✅ Correct: PascalCase for components
export function HeroBlock() {}

// ❌ Wrong: camelCase
export function heroBlock() {}
```

**File Naming:**

```typescript
// ✅ Correct: PascalCase for components
HeroBlock.tsx;

// ❌ Wrong: kebab-case
hero - block.tsx;
```

**Import Order:**

```typescript
// ✅ Correct order:
import { useState } from "react"; // 1. External
import { Button } from "@/components/ui"; // 2. Internal
import type { Page } from "@/types"; // 3. Types
import "./styles.css"; // 4. Styles
```

---

## 🏢 RULE 4: ENTERPRISE STANDARDS

### All Solutions MUST Follow

**1. Scalability**

- Code must handle growth
- No hardcoded limits
- Efficient algorithms
- Proper pagination

**2. Security**

- Validate all inputs
- Sanitize user data
- Use environment variables for secrets
- Never expose sensitive data

**3. Maintainability**

- Clear, descriptive names
- Comprehensive comments
- Modular structure
- Easy to understand

**4. Performance**

- Optimize data fetching
- Minimize client JavaScript
- Use proper caching
- Optimize images

**5. Accessibility**

- Semantic HTML
- ARIA labels where needed
- Keyboard navigation
- Alt text for images

**6. Error Handling**

- Try-catch blocks
- Graceful degradation
- User-friendly messages
- Comprehensive logging

### Example: Enterprise-Grade Code

```typescript
/**
 * Fetch page by slug with error handling and caching
 *
 * @param slug - Page slug
 * @param isDraftMode - Whether to fetch draft content
 * @returns Page data or null if not found
 */
export async function getPageBySlug(
  slug: string,
  isDraftMode: boolean = false,
): Promise<Page | null> {
  try {
    // Validate input
    if (!slug || typeof slug !== "string") {
      console.error("[getPageBySlug] Invalid slug:", slug);
      return null;
    }

    // Fetch with proper caching
    const response = await apiClient<StrapiPages>("/api/pages", {
      params: {
        "filters[slug][$eq]": slug,
        populate: "*",
      },
      isDraftMode,
      tags: ["pages", "page"],
    });

    // Handle empty response
    if (!response.data || response.data.length === 0) {
      console.warn(`[getPageBySlug] Page not found: ${slug}`);
      return null;
    }

    // Transform and return
    return transformPage({
      data: response.data[0],
      meta: response.meta,
    });
  } catch (error) {
    // Log error with context
    console.error("[getPageBySlug] Error fetching page:", {
      slug,
      isDraftMode,
      error: error instanceof Error ? error.message : "Unknown error",
    });
    return null;
  }
}
```

---

## ✅ RULE 5: VALIDATION FIRST

### Before Making Changes

**The AI agent MUST validate:**

1. **Data Flow**
   - Understand current flow
   - Identify impact of changes
   - Verify no breaking changes

2. **Preview Logic**
   - Check draft mode detection
   - Verify status parameter
   - Test preview flow

3. **Revalidation Logic**
   - Check webhook handling
   - Verify cache invalidation
   - Test tag/path revalidation

4. **Component Integration**
   - Check component hierarchy
   - Verify prop types
   - Test rendering

### Validation Checklist

Before committing changes:

- [ ] Code compiles without errors
- [ ] TypeScript types are correct
- [ ] No console errors
- [ ] Preview mode works
- [ ] Published content works
- [ ] Cache invalidation works
- [ ] No regressions in existing features

---

## 🔄 RULE 6: STRAPI V5 COMPATIBILITY

### Critical: API Parameter Syntax

**ALWAYS use Strapi v5 syntax:**

```typescript
// ✅ CORRECT (Strapi v5)
status = draft; // For draft content
status = published; // For published content

// ❌ WRONG (Strapi v4 - deprecated)
publicationState = preview;
publicationState = live;
```

### Verification

**Before using any Strapi API parameter:**

1. Check `.ai/DATA_FLOW.md` for correct syntax
2. Verify in existing code
3. Test with actual API call

### Breaking Change Alert

**Strapi v4 → v5 Breaking Changes:**

- `publicationState` → `status`
- `preview` → `draft`
- `live` → `published`

**If you see old syntax, it's a BUG that needs fixing.**

---

## 🎨 RULE 7: COMPONENT PATTERNS

### Server Components (Default)

**Use Server Components for:**

- Data fetching
- Static content
- SEO-critical content
- Non-interactive UI

```typescript
// ✅ Server Component (default)
export default async function Page() {
  const data = await fetchData();
  return <div>{data}</div>;
}
```

### Client Components (Opt-in)

**Use Client Components ONLY for:**

- User interactions
- React hooks (useState, useEffect)
- Browser APIs
- Event handlers

```typescript
// ✅ Client Component (opt-in)
'use client';

export function InteractiveButton() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

### Never Mix Incorrectly

```typescript
// ❌ WRONG: Using hooks in Server Component
export default async function Page() {
  const [state, setState] = useState(); // ERROR!
  return <div>{state}</div>;
}

// ❌ WRONG: Fetching data in Client Component
'use client';
export function Component() {
  const data = await fetchData(); // ERROR!
  return <div>{data}</div>;
}
```

---

## 📦 RULE 8: FILE ORGANIZATION

### Where to Put Files

**Components:**

```
src/components/
├── blocks/           # Content blocks (Hero, Services, CTA)
├── forms/            # Form components
├── ui/               # UI primitives (Button, Input, etc.)
└── [Component].tsx   # Shared components
```

**API Layer:**

```
src/lib/api/
├── client.ts         # API client (fetch wrapper)
├── queries.ts        # Query functions
├── transformers.ts   # Data transformers
└── debug.ts          # Debug utilities
```

**Types:**

```
src/types/
└── strapi.ts         # All Strapi-related types
```

**Pages:**

```
src/app/
├── [slug]/           # Dynamic pages
├── api/              # API routes
├── layout.tsx        # Root layout
└── page.tsx          # Homepage
```

### Naming Conventions

**Files:**

- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Types: `camelCase.ts`
- Styles: `kebab-case.css`

**Exports:**

- Components: `export function ComponentName()`
- Functions: `export function functionName()`
- Types: `export interface TypeName`
- Constants: `export const CONSTANT_NAME`

---

## 🐛 RULE 9: ERROR HANDLING

### Always Handle Errors

**Every async operation MUST have error handling:**

```typescript
// ✅ CORRECT
try {
  const data = await fetchData();
  return processData(data);
} catch (error) {
  console.error("[Context] Error:", error);
  return fallbackValue;
}

// ❌ WRONG
const data = await fetchData(); // No error handling!
return processData(data);
```

### Error Logging

**Log errors with context:**

```typescript
// ✅ CORRECT
console.error("[getPageBySlug] Error fetching page:", {
  slug,
  isDraftMode,
  error: error instanceof Error ? error.message : "Unknown",
});

// ❌ WRONG
console.error(error); // No context!
```

### User-Facing Errors

**Show user-friendly messages:**

```typescript
// ✅ CORRECT
return (
  <div className="error-state">
    <h2>Unable to load page</h2>
    <p>Please try again later.</p>
  </div>
);

// ❌ WRONG
return <div>Error: {error.stack}</div>; // Exposes internals!
```

---

## 📝 RULE 10: DOCUMENTATION

### Code Comments

**Add comments for:**

- Complex logic
- Non-obvious decisions
- API contracts
- Important warnings

```typescript
/**
 * Transform Strapi API response to frontend format
 *
 * Handles both Strapi v4 (nested attributes) and v5 (flat structure)
 * for backward compatibility during migration.
 *
 * @param strapiPage - Raw API response
 * @returns Transformed page object
 */
export function transformPage(strapiPage: StrapiPage): Page {
  // Extract data (v4 has attributes, v5 is flat)
  const attributes = pageData.attributes || pageData;

  // ... transformation logic
}
```

### Update Documentation

**When making changes, update:**

- Code comments
- README files
- `.ai/` documentation (if architecture changes)
- Type definitions

---

## 🔍 RULE 11: TESTING MINDSET

### Before Claiming "Done"

**The AI agent MUST verify:**

1. **Code compiles:**

   ```bash
   npm run build
   ```

2. **No TypeScript errors:**

   ```bash
   npx tsc --noEmit
   ```

3. **No linting errors:**

   ```bash
   npm run lint
   ```

4. **Manual testing:**
   - Preview mode works
   - Published content works
   - Cache invalidation works
   - No console errors

### Test Scenarios

**Always test these scenarios:**

1. **Draft Content:**
   - Create draft page
   - Preview draft
   - Verify draft not public

2. **Published Content:**
   - Publish page
   - Verify public access
   - Check cache

3. **Updates:**
   - Update published page
   - Verify webhook triggers
   - Check cache invalidates
   - Verify new content appears

---

## 🚨 RULE 12: BREAKING CHANGES

### Never Introduce Breaking Changes

**The AI agent MUST NOT:**

❌ Change API contracts without migration  
❌ Remove existing functionality  
❌ Change component props without updating usage  
❌ Modify data structures without transformers  
❌ Change environment variable names

### If Breaking Change is Necessary

**The AI agent MUST:**

1. **Document the change:**
   - What is changing
   - Why it's necessary
   - Migration path

2. **Provide migration:**
   - Update all usage
   - Add deprecation warnings
   - Create migration guide

3. **Test thoroughly:**
   - All affected code
   - All user flows
   - All edge cases

---

## 🚀 RULE 14: PERFORMANCE ANIMATIONS (MANDATORY)

### Problem: JavaScript Animation Bloat

Traditional JS animations (Framer Motion `motion.div`, `useScroll`, etc.) run on the **Main Thread**. On mobile, this causes stuttering and high CPU usage.

### The Solution: CSS-First Animations

**ALWAYS use `PerformanceAnimation` for entrance effects.** This component uses pure CSS keyframes on the **Compositor Thread**, which is off-thread and buttery smooth even under load.

### Mandatory Implementation Rules:

1. **Prefer `PerformanceAnimation`**: Use for all simple entrances (fade, scale, slide).
   - Path: `dental-frontend/src/components/ui/PerformanceAnimation.tsx`
   - Presets: `fade-in`, `scale-in`, `slide-up`, `menu-open`.

2. **Avoid Framer Motion for LCP**: Never use `framer-motion` for above-the-fold content or Hero sections.

3. **Manual CSS for Continuous Events**: For scroll-driven transforms (like logo scaling), write directly to `element.style.transform` in a passive listener. Bypassing React re-renders is critical for performance.

4. **No Jitter**: Never mix JS-driven style updates with CSS `transition` on the same property. This causes "jitter" on mobile devices.

5. **Compositor-Only Properties**: Only animate `transform` and `opacity`. NEVER animate `height`, `width`, `padding`, or `margin`.

### Example: High-Performance Entrance

```tsx
// ✅ CORRECT
import { PerformanceAnimation } from "@/src/components/ui/PerformanceAnimation";

<PerformanceAnimation preset="scale-in" delay={0.2}>
  <Card />
</PerformanceAnimation>;
```

### Verification

- [ ] Does this animation use `PerformanceAnimation`?
- [ ] Is it using a compositor-only property?
- [ ] Is `shouldSimplify` respected for mobile/reduced motion?

---

## 🔧 RULE 13: STRAPI API FILE TYPES (CRITICAL)

### TypeScript Files Required for Strapi v5

**CRITICAL BUG PATTERN:**

In Strapi v5 development mode, **ONLY TypeScript files (`.ts`) are compiled and registered**. JavaScript files (`.js`) in the API directories are **IGNORED** and will cause 404 errors.

### The Problem

When creating new Strapi API endpoints (controllers, routes, services), if you use `.js` files:

❌ Files are not compiled to `dist/` folder  
❌ API routes are not registered  
❌ Endpoint returns 404 Not Found  
❌ No error messages in logs

### The Solution

**ALWAYS use TypeScript (`.ts`) files for Strapi API code:**

```
strapi-cms/src/api/[api-name]/
├── controllers/
│   └── [api-name].ts    ✅ TypeScript
├── routes/
│   └── [api-name].ts    ✅ TypeScript
├── services/
│   └── [api-name].ts    ✅ TypeScript
└── content-types/
    └── [api-name]/
        └── schema.json   ✅ JSON is fine
```

### Example: Correct Implementation

**Controller (`.ts`):**

```typescript
/**
 * customer controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::customer.customer",
  ({ strapi }) => ({
    async find(ctx) {
      try {
        const populate: any = {
          layout: {
            on: {
              "customer.hero": {
                populate: ["image1", "image2", "image3", "image4"],
              },
              // ... other components
            },
          },
        };

        const sanitizedQuery = await this.sanitizeQuery(ctx);
        const entity = await strapi
          .documents("api::customer.customer")
          .findFirst({
            ...sanitizedQuery,
            populate,
            status: "published",
          });

        if (!entity) {
          return ctx.notFound("Not found");
        }

        return this.transformResponse(entity);
      } catch (error: any) {
        strapi.log.error("Error:", error);
        ctx.status = 500;
      }
    },
  }),
);
```

**Routes (`.ts`):**

```typescript
/**
 * customer router
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreRouter("api::customer.customer");
```

**Services (`.ts`):**

```typescript
/**
 * customer service
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreService("api::customer.customer");
```

### Verification Steps

**After creating new Strapi API files:**

1. **Check file extensions:**

   ```bash
   ls -la strapi-cms/src/api/[api-name]/controllers/
   ls -la strapi-cms/src/api/[api-name]/routes/
   ls -la strapi-cms/src/api/[api-name]/services/
   ```

   All should be `.ts` files

2. **Restart Strapi:**

   ```bash
   # Kill and restart to ensure compilation
   pkill -f "strapi develop"
   cd strapi-cms && npm run develop
   ```

3. **Verify compilation:**

   ```bash
   ls -la strapi-cms/dist/src/api/[api-name]/
   ```

   Should contain `controllers/`, `routes/`, `services/` folders

4. **Test API endpoint:**
   ```bash
   curl https://guild-biblical-expectations-easily.trycloudflare.com/api/[api-name]
   ```
   Should NOT return 404

### Common Mistakes

**❌ WRONG: Using JavaScript files**

```
strapi-cms/src/api/customer/
├── controllers/
│   └── customer.js    ❌ Will NOT work!
├── routes/
│   └── customer.js    ❌ Will NOT work!
└── services/
    └── customer.js    ❌ Will NOT work!
```

**✅ CORRECT: Using TypeScript files**

```
strapi-cms/src/api/customer/
├── controllers/
│   └── customer.ts    ✅ Works!
├── routes/
│   └── customer.ts    ✅ Works!
└── services/
    └── customer.ts    ✅ Works!
```

### Migration from JavaScript to TypeScript

**If you find `.js` files in Strapi API directories:**

1. **Rename files:**

   ```bash
   mv controller.js controller.ts
   mv routes.js routes.ts
   mv services.js services.ts
   ```

2. **Update syntax:**
   - Change `require()` to `import`
   - Change `module.exports` to `export default`
   - Add type annotations where helpful

3. **Restart Strapi:**

   ```bash
   pkill -f "strapi develop"
   cd strapi-cms && npm run develop
   ```

4. **Verify:**
   - Check `dist/` folder has compiled files
   - Test API endpoint returns data

### Why This Happens

**Strapi v5 Build Process:**

- Uses TypeScript compiler for development
- Only compiles `.ts` files in `src/` directory
- JavaScript files are ignored by the compiler
- No warning or error is shown
- Results in silent 404 errors

### Prevention Checklist

**When creating new Strapi API:**

- [ ] Use `.ts` extension for controllers
- [ ] Use `.ts` extension for routes
- [ ] Use `.ts` extension for services
- [ ] Use `import` instead of `require`
- [ ] Use `export default` instead of `module.exports`
- [ ] Restart Strapi after creating files
- [ ] Verify files appear in `dist/` folder
- [ ] Test API endpoint returns data

### Real-World Example

**Problem:** Customer API returning 404

```
GET /api/customer → 404 Not Found
```

**Root Cause:** Files were `.js` instead of `.ts`

```
strapi-cms/src/api/customer/controllers/customer.js  ❌
```

**Solution:** Convert to TypeScript

```
strapi-cms/src/api/customer/controllers/customer.ts  ✅
```

**Result:** API works correctly

```
GET /api/customer → 200 OK (returns data)
```

### Summary

**ALWAYS remember:**

- ✅ Strapi v5 API files MUST be TypeScript (`.ts`)
- ✅ JavaScript files (`.js`) are IGNORED in development
- ✅ No error message is shown for ignored files
- ✅ Results in silent 404 errors
- ✅ Check `dist/` folder to verify compilation
- ✅ Restart Strapi after creating new API files

**This is a CRITICAL bug pattern that affects ALL new Strapi API implementations.**

---

## ✅ EXECUTION CHECKLIST

### Before Starting Any Task

- [ ] Read all `.ai/` documentation
- [ ] State: "I have fully understood the system through the provided documentation."
- [ ] Understand the specific task
- [ ] Identify affected files
- [ ] Check existing patterns
- [ ] Plan the approach

### During Implementation

- [ ] Follow existing patterns
- [ ] Use correct Strapi v5 syntax
- [ ] Add proper error handling
- [ ] Add TypeScript types
- [ ] Add code comments
- [ ] Follow naming conventions
- [ ] Use Server Components by default

### After Implementation

- [ ] Code compiles
- [ ] No TypeScript errors
- [ ] No linting errors
- [ ] Manual testing passed
- [ ] Documentation updated
- [ ] No breaking changes
- [ ] No regressions

---

## 🎯 QUALITY STANDARDS

### Code Quality

**Every change MUST meet:**

- ✅ Compiles without errors
- ✅ Type-safe (no `any` types)
- ✅ Follows existing patterns
- ✅ Has error handling
- ✅ Has proper logging
- ✅ Is well-documented
- ✅ Is maintainable
- ✅ Is performant

### Architecture Quality

**Every change MUST:**

- ✅ Fit existing architecture
- ✅ Not introduce new layers
- ✅ Not bypass abstractions
- ✅ Not create tight coupling
- ✅ Be scalable
- ✅ Be testable

---

## 🚀 DEPLOYMENT READINESS

### Production-Ready Code

**Every change MUST be:**

- ✅ Secure (no vulnerabilities)
- ✅ Performant (no bottlenecks)
- ✅ Scalable (handles growth)
- ✅ Maintainable (easy to understand)
- ✅ Documented (clear comments)
- ✅ Tested (manually verified)
- ✅ Error-handled (graceful failures)

---

## 📋 SUMMARY

### The Mandatory Rules

1. **Context Loading** - Read all `.ai/` docs and folder READMEs before ANY action
2. **No Assumptions** - Always verify, never assume
3. **Consistency** - Follow existing patterns
4. **Enterprise Standards** - Scalable, secure, maintainable
5. **Validation First** - Verify data flow, preview, revalidation
6. **Strapi v5 Compatibility** - Use `status=draft/published`
7. **Component Patterns** - Server by default, Client when needed
8. **File Organization** - Follow established structure
9. **Error Handling** - Always handle errors gracefully
10. **Documentation** - Comment complex logic, update docs
11. **Testing Mindset** - Verify before claiming done
12. **Breaking Changes** - Never introduce without migration
13. **Strapi API File Types** - ALWAYS use `.ts` files for Strapi API code (controllers, routes, services)
14. **Preventing UI Schema Dumps** - Wrap text in `cleanDescription()` and verify types
15. **Mobile Animation Performance** - Use CSS-first animations, no Framer Motion LCP
16. **No Hardcoded Mockup Data** - Use layout fallback defaults
17. **Clean Code and Hygiene** - Purge unused fields, properties, and imports via type check and lint
18. **Environment and Testing Guidelines** - Use production PG connection from env, target only required fields, default local API call to localhost
19. **Frontend Architecture and Modular Clean Code** - Split components, centralize constants/utils, comment complex logic, restrict any
20. **Next.js Image Usage** - Always use Next.js <Image> instead of raw <img> elements to guarantee performance and pass lint checks
21. **Unified Types and Single Source of Truth** - Define shared domains in src/types/, reuse existing fields, and prohibit duplicate or dirty local type declarations
22. **Mobile Hero CTA Hiding** - Hide hero buttons on mobile to avoid duplicate floating CTAs

### The Mandatory Statement

**Before ANY action, state:**

```
"I have fully understood the system through the provided documentation."
```

### Failure to Follow Rules

**If rules are not followed:**

- Code quality suffers
- Bugs are introduced
- Regressions occur
- System becomes unmaintainable
- Production issues arise

**Following these rules ensures:**

- ✅ Consistent code quality
- ✅ No regressions
- ✅ Maintainable codebase
- ✅ Production-ready changes
- ✅ Happy developers and users

---

## 🚨 RULE 14: PREVENTING UI SCHEMA DUMPS (CRITICAL)

### The Problem

If Strapi API returns malformed data or if a legacy migration has dumped raw JSON into a text field (e.g. `description`), the frontend may accidentally render this raw JSON (e.g. `{"hero":...}`) to the user. This is a **CRITICAL BUG** that exposes system internals and breaks the UI.

### Mandatory Prevention Steps

**1. Data Layer Protection (`queries.ts` / `Transformers`):**

- Always wrap descriptive text fields in the `cleanDescription()` helper.
- IF a string starts with `{` or `[`, it MUST be verified as JSON.
- IF it is valid JSON, do NOT return it as a string to the frontend; return an empty string or null instead.

**2. Component Layer Protection:**

- Page-level components receiving a `content` object MUST verify its type.
- IF `typeof content === 'string'`, it is a schema dump. Trigger the **Standardized Error UI**.
- IF critical sections (e.g. `hero`) are missing, do NOT render empty wrappers; trigger the **Standardized Error UI**.

**3. No Hardcoded Descriptive Fallbacks:**

- Never use strings like `"Learn more about us..."` or `"Discover our services..."` as fallbacks in `queries.ts`.
- Use empty strings `""` or `null`.
- This ensures the UI only shows real content or a clean error state, never "stale" or technical text.

### Verification

- Always test the UI with empty or malformed CMS fields to ensure the Error UI triggers correctly instead of dumping raw JSON.

---

## 📱 RULE 15: MOBILE ANIMATION PERFORMANCE (MANDATORY)

### The Core Problem

Framer Motion `<motion.div>` with `initial={{ opacity: 0 }}` hides content until JavaScript hydrates and runs. On mobile (low-power CPUs, slow JS parse), this causes **visible content flash / blank screen** on first load.

### The Golden Rule

> **Never use `opacity:0` initial state on content that must be visible immediately.**
> For above-the-fold LCP content, never use Framer Motion at all — use plain HTML.

### Mandatory Pattern: Use `<MotionDiv>` Instead of `<motion.div>`

**`MotionDiv`** is the project's drop-in replacement for `motion.div`:

```tsx
// ✅ CORRECT — use MotionDiv for all scroll-reveal animations
import { MotionDiv } from "@/src/components/ui/MotionDiv";

<MotionDiv
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ duration: 0.5 }}
>
  {content}
</MotionDiv>;

// ❌ WRONG — raw motion.div hides content on mobile
import { motion } from "framer-motion";
<motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}>
  {content}
</motion.div>;
```

**How `MotionDiv` works:**

- **Mobile** (`shouldSimplify=true`): renders a plain `<div>` — content is **immediately visible**, zero JS animation cost
- **Desktop** (`shouldSimplify=false`): renders `<motion.div>` with `willChange: 'transform'` for GPU-accelerated animations

### Mandatory Pattern: Use `useMobileAnimation` for Custom Conditions

```tsx
import { useMobileAnimation } from '@/src/hooks/useMobileAnimation'

const { shouldSimplify } = useMobileAnimation()

// Disable infinite loops on mobile
animate={shouldSimplify ? undefined : { x: [0, 4, 0] }}

// Skip blur/filter transitions on mobile (GPU killer)
initial={shouldSimplify ? { opacity: 0 } : { opacity: 0, filter: 'blur(10px)' }}

// Skip hover effects on touch devices
whileHover={shouldSimplify ? undefined : { y: -8 }}
```

### SSR Hydration Safety — CRITICAL

`useMobileAnimation` MUST start with `useState(false)` (desktop assumption). This ensures server HTML matches client first render and avoids Next.js hydration errors.

```ts
// ✅ CORRECT — SSR safe
const [isMobile, setIsMobile] = useState(false);
useEffect(() => {
  /* detect after hydration */
}, []);

// ❌ WRONG — causes hydration mismatch on mobile
const [isMobile, setIsMobile] = useState(() => {
  if (typeof window === "undefined") return false;
  return window.innerWidth < 768; // Different on server vs client!
});
```

**Never** use `typeof window !== 'undefined'` checks directly in render — always use the `useMobileAnimation` hook.

### LCP Content Rule — NEVER Animate

Above-the-fold content (hero title, main heading, first paragraph) must NEVER use `motion.div` with `opacity:0`. Use plain HTML:

```tsx
// ✅ CORRECT — LCP content is plain HTML, always visible
<h1 className="text-white text-5xl font-bold">
  {title}
</h1>

// ❌ WRONG — AnimatedSectionHeader on hero h1 delays LCP
<AnimatedSectionHeader title={title} /> // Uses motion.div opacity:0 internally
```

### Mobile Performance Checklist

When adding any animation, check:

- [ ] Using `MotionDiv` instead of raw `motion.div` for scroll-reveal elements
- [ ] No `filter: blur()` in `AnimatePresence` transitions (GPU killer) — use opacity-only on mobile
- [ ] No infinite `animate={{ x: [0,4,0] }}` loops on buttons — disable with `shouldSimplify`
- [ ] No `whileHover` scale effects on mobile (touch devices don't hover)
- [ ] Hero/LCP content uses plain HTML, not `AnimatedSectionHeader`
- [ ] `AnimatedSectionHeader` is only used for **below-fold** section headers
- [ ] No `typeof window` in render — use `useMobileAnimation` hook

### 🌟 Layout Projection Pattern for Panel/Modal Scaling (Max/Min Transitions)

When implementing components that animate their size or position dynamically (e.g., maximizing a chat panel or modal):
1. **Never use CSS `transition-all` for layout properties** (`width`, `height`, `top`, `bottom`, `left`, `right`) on desktop. This triggers Layout/Paint thread calculations and causes stuttering.
2. **Use Framer Motion's `layout` prop via `MotionDiv`** for smooth GPU-accelerated layout projection.
3. **Prevent animation conflicts**: Conditionally apply CSS transitions only when mobile simplification is active:
   ```tsx
   const { shouldSimplify } = useMobileAnimation();

   <MotionDiv
     layout={!shouldSimplify}
     className={cn(
       "fixed flex flex-col",
       // Desktop sizes (no CSS transitions!)
       isMaximized 
         ? "sm:w-[1050px] sm:h-[780px]" 
         : "sm:w-[380px] sm:h-[560px]",
       // Mobile fallback - CSS transition active only when shouldSimplify is true (plain HTML div)
       shouldSimplify && "transition-all duration-300"
     )}
   />
   ```

### willChange: transform

`MotionDiv` automatically adds `willChange: 'transform'` to desktop motion elements. This pre-allocates a GPU compositor layer so animations never trigger Layout or Paint.

---

## 🚫 RULE 16: NO HARDCODED MOCKUP DATA IN FRONTEND PAGES (MANDATORY)

### The Rule

Frontend service/page templates (`dental-frontend/src/app/services/_pages/*.tsx`) MUST NOT contain hardcoded mockup data in their `PAGE_DATA` constants or components. 

All content:
1. **Must use empty/default values** in their static layout fallback objects (e.g. `PAGE_DATA` should contain empty strings `""`, empty arrays `[]`, or `null` for fields, icons, and images).
2. **Must use optional chaining (`?.`)** when dereferencing any data derived from CMS API responses.
3. **Must define a robust seed script** (`strapi-cms/scripts/recreate-[name].js`) to populate the Strapi CMS database with standard clinical data.

This ensures:
- Instant UI recovery with graceful blank fallbacks if the CMS is completely empty.
- Zero mock URLs or outdated assets baked into build outputs.
- Fully database-driven content layout.

---

## 🧹 RULE 17: CLEAN CODE AND HYGIENE (MANDATORY)

### The Rule

When modifying or refactoring components and page templates:
1. **Remove Unused Fields & Properties**: Do not leave unused fields in Strapi schemas, component schemas, or components if they are no longer utilized in the frontend layout.
2. **Remove Unused Imports**: Always purge unused imports from files you edit.
3. **No Unused Component Properties**: Clean up component properties, interfaces, and variables that are no longer referenced or needed.
4. **Syntax Verification via Type Check and Lint**: Run type check (`npm run type-check` or equivalent) and lint (`npm run lint` or equivalent) only to verify syntax, types, and code purity after requirements are met. Purge any unused imports, properties, or fields revealed by verification.

---

## 🌐 RULE 18: ENVIRONMENT AND TESTING GUIDELINES (MANDATORY)

### The Rule

1. **Focus on Core Codebase & Database Connection**: Focus exclusively on the codebase and database connection in `strapi-cms/.env`. Do NOT concern yourself with other hosting or external deployment factors.
2. **Strapi CMS Database Connection**: The Strapi CMS always connects to the real production PostgreSQL database as configured in `strapi-cms/.env` (e.g. `DATABASE_HOST`). Do NOT change, compromise, or override this database connection configuration.
3. **Targeted PostgreSQL Updates**: For any updates to the PostgreSQL database, only update the fields that you need. Never impact or modify other unrelated fields, tables, or database issues that do not need to be updated for the current requirement.
4. **Migration Scripts Standards & Directory**: Any database or content migration scripts written MUST follow the standard patterns established in the `migration_scripts` folder. Migration scripts MUST ONLY be written in the global `migration_scripts/` directory at the workspace root. NEVER write migration scripts in the `strapi-cms/migration_scripts/` directory, and ensure any such local folder is removed. Focus on utilizing the environment variables configured within the global `migration_scripts/` folder.
5. **Local Testing & Verification**: When verifying locally, check if the services are running on ports `3000` (Frontend) and `1337` (Strapi CMS). You can perform manual verification of page rendering and interactive elements.
6. **Default API Call Domain**: If the user does not specify whether to call the production API or a local instance, default to calling the local instance on `localhost` (e.g., `http://localhost:1337` for Strapi CMS API calls).

---

## 🧼 RULE 19: FRONTEND ARCHITECTURE AND MODULAR CLEAN CODE (MANDATORY)

### The Rule

1. **Component Splitting**: Apply clean code practices by splitting large frontend page files in `dental-frontend` into smaller, cohesive, and modular components (e.g., matching the folder structure used in `dental-crowns`).
2. **Centralize Constants & Utils**: Extract and move static configurations/constants to the `src/lib/constants/` folder, and helper/utility functions to the `src/lib/utils/` folder.
3. **Document Complex Logic**: Add inline comments explaining any complex or non-obvious logic in components.
4. **Restrict `any` Type**: Restrict the use of the `any` type in TypeScript. If `any` must be used for a new update (e.g., due to API constraints), add a comment on the same line with the word `any` explaining its usage (e.g., `// any: to accommodate dynamic CMS block schema`).
5. **Update Folder Rules**: Ensure that folder rules are placed inside a `.ai` directory if not already present.
6. **Reuse & Documentation First**:
   - Check existing constants, utilities, and common components to reuse them if applicable before creating new ones.
   - For every new constant file, utility file, or common component, write/update the folder-level `README.md` documentation, add comprehensive JSDoc/docstrings to each function/constant/component.
   - All AI agents MUST read the local folder documentation (README.md) first before inspecting or modifying `src/lib/constants/`, `src/lib/utils/`, and `src/components/ui/` (per Rule 1).

---

## 🖼️ RULE 20: NEXT.JS IMAGE USAGE (MANDATORY)

### The Core Problem

Using the raw HTML `<img>` tag in Next.js bypasses image optimization (automatic resizing, WebP/AVIF generation, lazy loading, and LCP prioritization). This degrades site performance and triggers ESLint warnings under `@next/next/no-img-element`.

### The Rule

> **ALWAYS use Next.js `<Image>` component (`next/image`) instead of raw `<img>` elements for all images and icons, unless there is a specific, well-documented reason to bypass next/image.**

### Mandatory Implementation Patterns

1. **Static Local Images**:
   Import the file directly and pass to the `src` prop:
   ```tsx
   import Image from 'next/image';
   import logoImg from '@/public/images/logo.png';
   
   <Image src={logoImg} alt="Clinic Logo" placeholder="blur" />
   ```

2. **Dynamic CMS Images**:
   Provide `width` and `height`, or use `fill` layout with `relative` parent:
   ```tsx
   import Image from 'next/image';
   
   <div className="relative w-24 h-24">
     <Image src={cmsUrl} alt={altText} fill className="object-contain" />
   </div>
   ```

3. **Dynamic Rendered Icons/Images in Utilities**:
   If rendering dynamically using `React.createElement` (e.g., in `service-icons.ts`):
   ```tsx
   import Image from 'next/image';
   
   React.createElement(Image, {
     src: icon,
     alt: "Service Icon",
     width: 24,
     height: 24,
     className: "w-full h-full object-contain p-2",
   });
   ```

### Verification Checklist

- [ ] Every image utilizes `import Image from 'next/image'`
- [ ] No raw `<img>` tags are present in modified files
- [ ] Next.js config contains necessary remote patterns/domains for external CMS assets

---

## 🛡️ RULE 21: UNIFIED TYPES AND SINGLE SOURCE OF TRUTH (MANDATORY)

### The Core Problem

Declaring duplicate, ad-hoc, or inline local TypeScript definitions for entities that are already defined as domain types (e.g. `User`, `Media`, `Block`, `ContactMethod`, etc.) creates a fragmented type space. This leads to silent data mapping issues, incorrect primitive types (e.g., storing an age as a string `"18"` instead of a number `18`), and layout crashes when CMS data shapes diverge.

### The Rule

> **ALWAYS define domain and entity models in a centralized location (`src/types/`) and reuse them across all components and pages. DO NOT duplicate type definitions or declare local ad-hoc types for existing domain entities.**

### Mandatory Standards

1. **Shared Types Source of Truth**: All core models must be declared in `src/types/strapi.ts` or organized modularly in the `src/types/` folder.
2. **Reuse Existing Fields**: When extending or selecting fields, use utility types (e.g., `Pick`, `Omit`, `Partial`) rather than manually rewriting properties.
3. **Strict Primitives**: Maintain strict type safety for fields (e.g., ages, scores, count limits must always be `number`; URLs must be `string`; dates must be ISO string representation). No loose mappings.
4. **Documentation**: Any directory containing type definitions must have a `README.md` explaining the structure of the data models.

---

## 📱 RULE 22: MOBILE HERO CTA HIDING (MANDATORY)

### The Core Problem

On mobile viewports, space is limited. The system implements a persistent floating bottom navigation or booking bar to capture user actions. If the top hero section also renders heavy call-to-action (CTA) elements (like booking buttons, consultation buttons, or call buttons), it leads to duplicate button widgets on the screen, creating clutter, bad UX, and LCP layout blocks.

### The Rule

> **ALWAYS hide page Hero section buttons (such as BookingButton and CallNowButton) on mobile screens. Use Tailwind's responsive hiding classes (e.g., `hidden sm:flex` or `hidden sm:block`) on the buttons or their layout wrapper.**

### Mandatory Implementation Patterns

1. **Hero CTA Wrapper**:
   Add responsive layout display classes (`hidden sm:flex` or `hidden sm:block`) on the animation or container wrapping the hero actions:
   ```tsx
   <PerformanceAnimation
     preset="slide-up-subtle"
     className="hidden sm:flex flex-col sm:flex-row items-center gap-5"
   >
     <BookingButton label="Book Now" />
     <CallNowButton />
   </PerformanceAnimation>
   ```

2. **Standalone Buttons**:
   Ensure buttons have `hidden sm:block` or `hidden sm:inline-flex` if they are not inside a hidden container:
   ```tsx
   <BookingButton className="hidden sm:block" />
   ```

### Verification Checklist

- [ ] Hero CTA buttons are hidden on screens under 640px (mobile)
- [ ] No duplicate booking/call buttons appear concurrently with the sticky floating mobile bar

---

**These rules are MANDATORY. No exceptions.**
