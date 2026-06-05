# Shared Utilities Domain Map (shared/DOMAIN.md)

This document maps out the shared API client definitions, TS types, cache-revalidation constants, and data transformer logic.

---

## 1. Shared Fetch Client (`src/lib/api/client.ts`)

The `apiClient` utility handles authentication, request timeouts, and headers:
* **Signature**:
  ```typescript
  export async function apiClient<T>(
    endpoint: string,
    options?: ApiClientOptions
  ): Promise<T>
  ```
* **Parameters**:
  * `isDraftMode`: If true, sets query param `status=draft` and configures request cache headers to `no-store`.
  * `tags`: Array of cache tags to associate with this fetch query (e.g. `["solution"]`).
* **Cache Headers Mapping**:
  * **Draft Request**: `cache: 'no-store'`
  * **Published Request**: `cache: 'force-cache'`, `next: { tags, revalidate: false }` (utilizing on-demand webhook invalidation).

---

## 2. API Queries Map (`src/lib/api/queries.ts`)

Encapsulates all REST requests to Strapi v5:
* `getSolutions(locale, isDraftMode)`: Queries solutions filtered by locale.
* `getSolutionBySlug(slug, locale, isDraftMode)`: Queries single solution.
* `getCaseStudies(locale, isDraftMode)`: Queries client success stories.
* `getBlogPosts(locale, isDraftMode)`: Queries insight articles.
* `getTeamMembers(locale)`: Queries team profiles sorted by order.
* `submitContactInquiry(data)`: Sends sales RFP records via POST.

---

## 3. Cache & Revalidation Constants (`src/lib/constants/revalidate.ts`)

* **`MODEL_TAG_MAP`**: Maps incoming Strapi model names to Next.js cache tags.
  ```typescript
  export const MODEL_TAG_MAP = {
    solution: ['solutions', 'solution'],
    'case-study': ['case-studies', 'case-study'],
    'blog-post': ['blog-posts', 'blog-post'],
    'team-member': ['team-members', 'team-member']
  };
  ```
* **`MODEL_PATH_MAP`**: Maps incoming model collections to specific frontend pages that need revalidation.
  ```typescript
  export const MODEL_PATH_MAP = {
    solution: ['/', '/solutions'],
    'case-study': ['/', '/case-studies'],
    'blog-post': ['/', '/blog'],
    'team-member': ['/about']
  };
  ```

---

## 4. TypeScript Types (`src/types/strapi.ts`)

Strapi v5 returns a **flat structure** (no nested `data.attributes` wrappers). Types match this format:
* `StrapiBase`: Contains base fields (`id`, `documentId`, `locale`, `publishedAt`).
* `Solution`: Maps solution collections.
* `CaseStudy`: Maps case study collections.
* `BlogPost`: Maps blog post collections.
* `TeamMember`: Maps team profile collections.
* `ContactInquiry`: Maps contact RFP inquiry collections.
