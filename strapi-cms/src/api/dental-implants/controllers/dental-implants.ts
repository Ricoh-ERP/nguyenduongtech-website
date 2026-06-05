/**
 * dental-implants controller
 */
import { factories } from "@strapi/strapi";

const POPULATE: any = {
  metadata_image: true,
  layout: {
    on: {
      "dental-implants.hero": { populate: "*" },
      "dental-implants.what-are-implants": { populate: "*" },
      "dental-implants.structure": { populate: "*" },
      "dental-implants.benefits": { populate: { items: { populate: "*" } } },
      "dental-implants.indications": { populate: { items: { populate: "*" } } },
      "dental-implants.types": { populate: { items: { populate: "*" } } },
      "dental-implants.procedure": { populate: { steps: { populate: "*" } } },
      "dental-implants.why-choose-us": {
        populate: { items: { populate: "*" } },
      },
      "dental-implants.doctors": { populate: { doctors: { populate: "*" } } },
      "dental-implants.brands": { populate: { items: { populate: "*" } } },
      "dental-implants.testimonials": {
        populate: { items: { populate: "*" } },
      },
      "dental-implants.pricing": { populate: { rows: { populate: "*" } } },
      "dental-implants.faq": { populate: { items: { populate: "*" } } },
      "dental-implants.cta": { populate: "*" },
    },
  },
};

export default factories.createCoreController(
  "api::dental-implants.dental-implants",
  ({ strapi }) => ({
    async find(ctx) {
      try {
        const sanitizedQuery = await this.sanitizeQuery(ctx);
        const status = (
          ctx.query.status === "draft" ? "draft" : "published"
        ) as "draft" | "published";

        const entity = await strapi
          .documents("api::dental-implants.dental-implants")
          .findFirst({ ...sanitizedQuery, populate: POPULATE, status });

        if (!entity) return ctx.notFound("Dental implants page not found");
        return this.transformResponse(entity);
      } catch (error: any) {
        strapi.log.error("[dental-implants controller] Error:", error);
        ctx.status = 500;
        return { error: "Internal server error" };
      }
    },
  }),
);
