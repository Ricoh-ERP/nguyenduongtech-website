# Kiro AI Development Rules - frontend & cms

## 🚫 RULE 17: NO HARDCODED MOCKUP DATA IN FRONTEND PAGES (MANDATORY)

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

**These rules are MANDATORY. No exceptions.**
