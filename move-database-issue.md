1. ✅ Mismatched API Token (401 on all Strapi APIs)
   Root cause: The STRAPI_API_TOKEN in docker-compose.yml (7f399a...) was from a previous environment and didn't exist in the production DB. Strapi stores hashed tokens, not raw values.
   Fix: Logged into Strapi admin, generated a new full-access token via /admin/api-tokens, updated docker-compose.yml with the real token.

2. ✅ Strapi Uploads Volume Mounted to Wrong Path (logo 404)
   Root cause: docker-compose.yml mounted strapi_uploads → /app/public/uploads but the Strapi process runs from /opt/app, so it serves from /opt/app/public/uploads.
   Fix: Changed volume mount to /opt/app/public/uploads and /opt/app/.cache, recreated the container, copied existing files over.

3. ✅ /services Page Cached as SSG 404
   Root cause: During docker build, Strapi was unreachable → getServicesListingData() returned null → notFound() was called → Next.js statically baked a 404 page.
   Fix: Added export const dynamic = 'force-dynamic' so it fetches live on every request.

4. ✅ /contact Page — Static-to-Dynamic Runtime Error (500)
   Root cause: getContactPage() had next: { revalidate: 0 } which forces dynamic mode at runtime, conflicting with the statically pre-rendered page shell from build time.
   Fix: Removed revalidate: 0 from getContactPage and getCustomersPage queries. Added force-dynamic to the contact page.

5. ✅ Orphaned Draft Rows in DB
   Root cause: DB migration left both draft and published versions of every singleton (homepages, footers, navigations, contact_pages, about_pages, services_overview).
   Fix: Deleted all orphaned draft rows — each table now has exactly one published row.
