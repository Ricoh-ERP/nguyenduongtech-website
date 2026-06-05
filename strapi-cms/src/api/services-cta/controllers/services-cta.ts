/**
 * services-cta controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::services-cta.services-cta" as any,
  ({ strapi }) => ({
    async find(ctx) {
      const populate: any = {
        cta: {
          populate: "*",
        },
      };

      const sanitizedQuery = await this.sanitizeQuery(ctx);

      const entity = await strapi
        .documents("api::services-cta.services-cta" as any)
        .findFirst({
          ...sanitizedQuery,
          populate,
          status: "published",
        });

      return this.transformResponse(entity);
    },
  }),
);
