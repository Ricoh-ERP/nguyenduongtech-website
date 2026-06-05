/**
 * about-page controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::about-page.about-page" as any,
  ({ strapi }) => ({
    async find(ctx) {
      const populate: any = {
        hero: {
          populate: ["hero_images", "titleLines"],
        },
        excellence: {
          populate: {
            stats: { populate: { icon_image: { populate: "*" } } },
          },
        },
        why_choose_us: {
          populate: {
            features: { populate: { icon_image: { populate: "*" } } },
          },
        },
        philosophy: {
          populate: {
            tabs: { populate: { image: { populate: "*" } } },
            titleLines: true,
          },
        },
        core_values: {
          populate: {
            center_icon: { populate: "*" },
            values: { populate: { icon_image: { populate: "*" } } },
          },
        },
        commitment: {
          populate: {
            commitments: { populate: { icon_image: { populate: "*" } } },
            patient_avatars: { populate: "*" },
          },
        },
        cta: {
          populate: {
            background_image: { populate: "*" },
            human_image: { populate: "*" },
          },
        },
      };

      const sanitizedQuery = await this.sanitizeQuery(ctx);

      const entity = await strapi
        .documents("api::about-page.about-page" as any)
        .findFirst({
          ...sanitizedQuery,
          populate,
        });

      return this.transformResponse(entity);
    },
  }),
);
