# CMS Domain Map (cms/DOMAIN.md)

This document maps out the Strapi v5 headless CMS content types, collection fields, bootstrap seeder script logic, and webhook integration endpoints.

---

## 1. Content Types & Collection Schemas

All schemas are defined in `strapi-cms/src/api/[collection-name]/content-types/[collection-name]/schema.json`:

### A. Solution (`api::solution.solution`)
* **Purpose**: Represents an enterprise product or solution capability.
* **Fields**:
  * `name` (String, required)
  * `slug` (String, unique, required)
  * `track` (Enumeration: `ready-made` / `custom`)
  * `tagline` (String)
  * `description` (Text)
  * `features` (Repeatable Component `solutions.feature`: `title`, `body`, `icon`)
  * `use_cases` (Repeatable Component `solutions.use-case`: `industry`, `problem`, `outcome`)
  * `demo_video_url` (String)

### B. CaseStudy (`api::case-study.case-study`)
* **Purpose**: Records customer success case studies.
* **Fields**:
  * `client_name` (String, required)
  * `industry` (String)
  * `challenge` (Text)
  * `approach` (Text)
  * `results` (Repeatable Component `metrics.result`: `metric`, `value`, `unit`)
  * `solution_used` (Relation: Many-to-One with `Solution`)

### C. BlogPost (`api::blog-post.blog-post`)
* **Purpose**: Technical articles, governance guides, and blog entries.
* **Fields**:
  * `title` (String, required)
  * `slug` (String, unique, required)
  * `author` (String)
  * `category` (Enumeration: `ai-governance`, `workflow-automation`, `ai-capabilities`, `data-infrastructure`)
  * `body` (Text)
  * `seo_description` (Text)

### D. TeamMember (`api::team-member.team-member`)
* **Purpose**: Leadership team profiles.
* **Fields**:
  * `name` (String, required)
  * `role` (String)
  * `bio` (Text)
  * `linkedin_url` (String)
  * `order` (Integer)

### E. ContactInquiry (`api::contact-inquiry.contact-inquiry`)
* **Purpose**: Stores incoming sales and custom RFP requests.
* **Fields**:
  * `company_name` (String, required)
  * `contact_name` (String, required)
  * `email` (String, required)
  * `phone` (String)
  * `project_track` (Enumeration: `ready-made` / `custom-build`)
  * `requirements` (Text)
  * `status` (Enumeration: `new`, `contacted`, `closed`)

---

## 2. Seeder Bootstrap script (`strapi-cms/src/index.ts`)

Upon startup, the seeder automatically verifies if database records are empty:
1. Clears out old categories and entries.
2. Registers mock entries for English (`en`) and Vietnamese (`vi`) locales.
3. Automates role privileges, granting public permission to invoke `find` and `findOne` across all models and `create` on `contact-inquiry`.

---

## 3. Webhook Integration Configuration

* **Trigger Events**: `entry.publish`, `entry.unpublish`, `entry.update`
* **Target Endpoint**: `https://<frontend-url>/api/revalidate`
* **Headers**: `x-strapi-secret: <STRAPI_WEBHOOK_SECRET>`
* **Payload Body Format**:
  ```json
  {
    "event": "entry.publish",
    "model": "solution",
    "entry": {
      "id": 1,
      "slug": "omnisync-governance",
      "locale": "vi"
    }
  }
  ```
* **Revalidation Handler**: Located in `src/app/api/revalidate/route.ts`. Clears page and path cache using `revalidateTag` and `revalidatePath` based on model type.
