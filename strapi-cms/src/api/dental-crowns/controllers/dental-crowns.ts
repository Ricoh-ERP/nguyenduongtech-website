/**
 * dental-crowns controller
 */
import { factories } from "@strapi/strapi";

const POPULATE: any = {
  metadata_image: true,
  layout: {
    on: {
      "dental-crowns.hero": { populate: "*" },
      "dental-crowns.when-need-crown": { populate: { items: { populate: "*" } } },
      "dental-crowns.crown-types": { populate: { items: { populate: "*" } } },
      "dental-crowns.journey": { populate: { steps: { populate: "*" } } },
      "dental-crowns.lifespan": {
        populate: {
          factors: { populate: "*" },
          materials: { populate: "*" },
        },
      },
      "dental-crowns.care": {
        populate: {
          daily_habits: { populate: "*" },
          things_to_avoid: { populate: "*" },
          avoid_image: { populate: "*" },
        },
      },
      "dental-crowns.decision-guide": {
        populate: {
          rows: { populate: "*" },
          comparison_rows: { populate: "*" },
        },
      },
      "dental-crowns.pricing": {
        populate: {
          bg_desktop: { populate: "*" },
          bg_mobile: { populate: "*" },
          pricing_rows: { populate: "*" },
          payment_methods: {
            populate: {
              icon: { populate: "*" },
            },
          },
        },
      },
      "dental-crowns.why-choose": { populate: { items: { populate: "*" } } },
      "dental-crowns.faq": { populate: { questions: { populate: "*" } } },
      "dental-crowns.cta": { populate: "*" },
    },
  },
};

export default factories.createCoreController(
  "api::dental-crowns.dental-crowns",
  ({ strapi }) => ({
    async find(ctx) {
      try {
        const sanitizedQuery = await this.sanitizeQuery(ctx);
        const status = (
          ctx.query.status === "draft" ? "draft" : "published"
        ) as "draft" | "published";

        const entity = await strapi
          .documents("api::dental-crowns.dental-crowns")
          .findFirst({ ...sanitizedQuery, populate: POPULATE, status });

        if (!entity) return ctx.notFound("Dental crowns page not found");
        return this.transformResponse(entity);
      } catch (error: any) {
        strapi.log.error("[dental-crowns controller] Error:", error);
        ctx.status = 500;
        return { error: "Internal server error" };
      }
    },
  }),
);
