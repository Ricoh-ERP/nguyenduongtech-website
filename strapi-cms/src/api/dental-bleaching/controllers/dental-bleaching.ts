/**
 * dental-bleaching controller
 */

import { factories } from "@strapi/strapi";

const POPULATE: any = {
  metadata_image: true,
  layout: {
    on: {
      "dental-bleaching.hero": { populate: "*" },
      "dental-bleaching.what-is-bleaching": { populate: "*" },
      "dental-bleaching.discoloration-types": { populate: "*" },
      "dental-bleaching.treatment-options": {
        populate: {
          options: { populate: "*" },
          comparison_table: { populate: "*" },
        },
      },
      "dental-bleaching.safety": {
        populate: {
          items: { populate: "*" },
        },
      },
      "dental-bleaching.pre-treatment": {
        populate: {
          steps: { populate: "*" },
        },
      },
      "dental-bleaching.results": {
        populate: {
          timeline: { populate: "*" },
          points: { populate: "*" },
          cases: {
            populate: {
              before_image: { populate: "*" },
              after_image: { populate: "*" },
            },
          },
        },
      },
      "dental-bleaching.comparison": {
        populate: {
          rows: { populate: "*" },
        },
      },
      "dental-bleaching.faq": {
        populate: {
          questions: { populate: "*" },
        },
      },
      "dental-bleaching.clinic": {
        populate: {
          image: { populate: "*" },
          clinical_description: { populate: "*" },
          credentials: { populate: "*" },
          reviews: { populate: "*" },
        },
      },
      "dental-bleaching.cta": {
        populate: {
          background_image: { populate: "*" },
          human_image: { populate: "*" },
        },
      },
    },
  },
};

export default factories.createCoreController(
  "api::dental-bleaching.dental-bleaching",
  ({ strapi }) => ({
    async find(ctx) {
      try {
        const sanitizedQuery = await this.sanitizeQuery(ctx);

        // Determine status - use 'published' as default, or 'draft' if explicitly requested
        const status = (
          ctx.query.status === "draft" ? "draft" : "published"
        ) as "draft" | "published";

        const entity = await strapi
          .documents("api::dental-bleaching.dental-bleaching")
          .findFirst({
            ...sanitizedQuery,
            populate: POPULATE,
            status,
          });

        if (!entity) {
          return ctx.notFound("Dental bleaching page not found");
        }

        return this.transformResponse(entity);
      } catch (error: any) {
        strapi.log.error("[dental-bleaching controller] Error:", error);
        ctx.status = 500;
        return { error: "Internal server error" };
      }
    },
  }),
);
