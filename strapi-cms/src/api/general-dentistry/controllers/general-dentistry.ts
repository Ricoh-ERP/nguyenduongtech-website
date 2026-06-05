/**
 * general-dentistry controller
 */
import { factories } from "@strapi/strapi";

const POPULATE: any = {
  metadata_image: true,
  layout: {
    on: {
      "general-dentistry.hero": { populate: "*" },
      "general-dentistry.importance": {
        populate: {
          items: { populate: "*" },
          image: { populate: "*" },
        },
      },
      "general-dentistry.services": { populate: { items: { populate: "*" } } },
      "general-dentistry.process": { populate: { steps: { populate: "*" } } },
      "general-dentistry.pricing": { populate: { rows: { populate: "*" } } },
      "general-dentistry.why-us": { populate: { items: { populate: "*" } } },
      "general-dentistry.faq": { populate: { questions: { populate: "*" } } },
      "general-dentistry.cta": { populate: "*" },
    },
  },
};

export default factories.createCoreController(
  "api::general-dentistry.general-dentistry",
  ({ strapi }) => ({
    async find(ctx) {
      try {
        const sanitizedQuery = await this.sanitizeQuery(ctx);
        const status = (
          ctx.query.status === "draft" ? "draft" : "published"
        ) as "draft" | "published";

        const entity = await strapi
          .documents("api::general-dentistry.general-dentistry")
          .findFirst({ ...sanitizedQuery, populate: POPULATE, status });

        if (!entity) return ctx.notFound("General dentistry page not found");
        return this.transformResponse(entity);
      } catch (error: any) {
        strapi.log.error("[general-dentistry controller] Error:", error);
        ctx.status = 500;
        return { error: "Internal server error" };
      }
    },
  }),
);
