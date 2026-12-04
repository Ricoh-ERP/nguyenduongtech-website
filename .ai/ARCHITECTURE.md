# OMNISYNC AI Platform Architecture (ARCHITECTURE.md)

> **Current homepage note:** The homepage is an exception to the CMS-driven content flow described below. Its solution sections are currently implemented in localized Next.js components; `getHomepage()` returns mock data and its Strapi request is commented out. See [the homepage agent map](../.agent/homepage/README.md) before making homepage assumptions.

This document maps out the system components, data pipelines, network protocols, and security models of the decoupled OMNISYNC AI enterprise platform.

---

## 1. Decoupled Architecture

The platform separates data orchestration from display:
* **Next.js Frontend**: Consumes JSON payloads from Strapi, pre-renders static HTML pages using incremental static regeneration (ISR), and handles localized routing via `next-intl`.
* **Strapi Backend**: Provides content editing interfaces, manages relation links, handles media assets, and triggers Next.js revalidation webhooks upon publication events.

```
┌─────────────────┐                  ┌──────────────────┐                  ┌────────────────┐
│  User Browser   | <=== (HTTPS) === | Next.js Frontend | <== (REST API) = |   Strapi CMS   |
└─────────────────┘                  └──────────────────┘                  └────────────────┘
         ▲                                     ▲                                    │
         │ (Websocket)                         │ (On-Demand Webhook)                │
         ▼                                     │                                    v
┌─────────────────┐                            └───────────────────────────────── [PostgreSQL]
│  AI Chat Server │
└─────────────────┘
```

---

## 2. Core Data Flow Pipelines

### A. Published Content request Flow (Cached)
```
User -> Next.js -> Check Cache -> (Hit) -> Serve HTML
                               -> (Miss) -> Fetch from Strapi (status=published)
                                         -> Transform JSON -> Cache -> Render HTML
```

### B. Draft Preview Flow (Uncached)
```
Editor (Strapi) -> Clicks Preview -> Hits Next.js Preview API with Secret Token
                                   -> Sets Preview Cookie (__prerender_bypass)
                                   -> Redirects to Page (status=draft)
                                   -> Fetch directly from Strapi (cache=no-store)
                                   -> Render Preview Banner & HTML
```

### C. Webhook Cache Revalidation Flow
```
Editor Publishes -> Strapi Webhook -> POST Next.js /api/revalidate (with x-strapi-secret)
                                   -> Validates Webhook Secret Header
                                   -> Invokes revalidateTag() & revalidatePath()
                                   -> Marks Next.js cache entries as Stale
```

---

## 3. API Contract & Security Model

### Query status Parameter
Strapi v5 queries use the `status` URL parameter to govern publication filter logic:
* `status=published`: Retrieves only live entries (used for normal visitor pages).
* `status=draft`: Retrieves draft/unreleased content (used for preview screens).

### Platform Security Layers
1. **Strapi API Token**: Server-to-server authorization bearer token (`Authorization: Bearer <TOKEN>`) used by the Next.js API client to communicate with Strapi endpoints.
2. **Preview Mode Key**: A secret string shared between Next.js and Strapi (`NEXT_PREVIEW_SECRET`) verified to authorize preview sessions.
3. **Webhook Verification**: Next.js validates that incoming POST requests to `/api/revalidate` contain the correct `x-strapi-secret` header matching the environment variable `STRAPI_WEBHOOK_SECRET`.
4. **CORS policy**: Allowed hosts list is configured via `CLOUDFLARE_TUNNEL_HOST` to whitelist the public domain.
