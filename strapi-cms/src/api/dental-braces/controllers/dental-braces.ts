/**
 * dental-braces controller
 */
import { factories } from "@strapi/strapi";

const POPULATE: any = {
  metadata_image: true,
  layout: {
    on: {
      "dental-braces.hero": { populate: "*" },
      "dental-braces.what-are-braces": { populate: "*" },
      "dental-braces.braces-types": { populate: { items: { populate: "*" }, comparison: { populate: "*" } } },
      "dental-braces.conditions": { populate: { items: { populate: "*" } } },
      "dental-braces.process": { populate: { steps: { populate: "*" } } },
      "dental-braces.duration": { populate: { rows: { populate: "*" } } },
      "dental-braces.why-us": { populate: { items: { populate: "*" }, image: { populate: "*" } } },
      "dental-braces.care": { populate: { items: { populate: "*" } } },
      "dental-braces.faq": { populate: { questions: { populate: "*" } } },
      "dental-braces.cta": { populate: "*" },
    },
  },
};

export default factories.createCoreController(
  "api::dental-braces.dental-braces",
  ({ strapi }) => ({
    async find(ctx) {
      try {
        const sanitizedQuery = await this.sanitizeQuery(ctx);
        const status = (
          ctx.query.status === "draft" ? "draft" : "published"
        ) as "draft" | "published";

        const entity = await strapi
          .documents("api::dental-braces.dental-braces")
          .findFirst({ ...sanitizedQuery, populate: POPULATE, status });

        if (!entity) return ctx.notFound("Dental braces page not found");
        return this.transformResponse(entity);
      } catch (error: any) {
        strapi.log.error("[dental-braces controller] Error:", error);
        ctx.status = 500;
        return { error: "Internal server error" };
      }
    },
  }),
);
