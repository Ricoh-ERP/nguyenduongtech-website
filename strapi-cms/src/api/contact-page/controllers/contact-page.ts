/**
 * contact-page controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::contact-page.contact-page" as any,
  ({ strapi }) => ({
    async find(ctx) {
      // Define explicit population for all components.
      // NOTE: Keep this list in sync with the contact-page schema.
      // Current schema attributes: hero (with contact_form), elite_stack, map_section, faq, final_cta
      const populate: any = {
        layout: {
          on: {
            "contact.hero": {
              populate: {
                background_desktop: {
                  populate: "*",
                },
                background_mobile: {
                  populate: "*",
                },
                contact_form: {
                  populate: "*",
                },
                features: {
                  populate: "*",
                },
              },
            },
            "contact.map-section": {
              populate: "*",
            },
            "contact.faq": {
              populate: {
                questions: { populate: "*" },
              },
            },
          },
        },
      };

      // Sanitize the incoming query
      const sanitizedQuery = await this.sanitizeQuery(ctx);

      // Use findFirst for Single Type in Strapi v5 — always fetch published
      const entity = await strapi
        .documents("api::contact-page.contact-page" as any)
        .findFirst({
          ...sanitizedQuery,
          populate,
          status: "published",
        });

      // Return transformed response
      return this.transformResponse(entity);
    },
  }),
);
