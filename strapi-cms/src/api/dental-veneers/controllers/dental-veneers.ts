/**
 * dental-veneers controller
 */
import { factories } from "@strapi/strapi";

const POPULATE: any = {
  metadata_image: true,
  layout: {
    on: {
      "dental-veneers.hero": { populate: "*" },
      "dental-veneers.what-are-veneers": { populate: "*" },
      "dental-veneers.pros-cons": {
        populate: { pros: { populate: "*" }, cons: { populate: "*" } },
      },
      "dental-veneers.comparison": { populate: { rows: { populate: "*" } } },
      "dental-veneers.candidates": {
        populate: {
          suitable: { populate: "*" },
          not_suitable: { populate: "*" },
        },
      },
      "dental-veneers.process": { populate: { steps: { populate: "*" } } },
      "dental-veneers.care": { populate: { items: { populate: "*" } } },
      "dental-veneers.pricing": { populate: { rows: { populate: "*" } } },
      "dental-veneers.cost-factors": { populate: { items: { populate: "*" } } },
      "dental-veneers.why-vietnam": {
        populate: {
          pillars: { populate: { icon: { populate: "*" } } },
          doctors: { populate: { avatar: { populate: "*" } } },
          image: { populate: "*" },
        },
      },
      "dental-veneers.testimonials": {
        populate: { patients: { populate: "*" } },
      },
      "dental-veneers.faq": { populate: { items: { populate: "*" } } },
      "dental-veneers.cta": { populate: "*" },
    },
  },
};

export default factories.createCoreController(
  "api::dental-veneers.dental-veneers",
  ({ strapi }) => ({
    async find(ctx) {
      try {
        const sanitizedQuery = await this.sanitizeQuery(ctx);
        const status = (
          ctx.query.status === "draft" ? "draft" : "published"
        ) as "draft" | "published";

        const entity = await strapi
          .documents("api::dental-veneers.dental-veneers")
          .findFirst({ ...sanitizedQuery, populate: POPULATE, status });

        if (!entity) return ctx.notFound("Dental veneers page not found");
        return this.transformResponse(entity);
      } catch (error: any) {
        strapi.log.error("[dental-veneers controller] Error:", error);
        ctx.status = 500;
        return { error: "Internal server error" };
      }
    },
  }),
);
