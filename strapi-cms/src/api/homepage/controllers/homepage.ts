/**
 * homepage controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::homepage.homepage",
  ({ strapi }) => ({
    async find(ctx) {
      try {
        // 1. Define custom population for all blocks in the dynamic zone
        const populate: any = {
          metadata_image: true,
          layout: {
            on: {
              "homepage.video-hero": {
                populate: [
                  "posterImage",
                  "titleLines",
                  "videoMedia",
                  "mobileBackgroundImage",
                ],
              },
              "homepage.hero": {
                populate: {
                  image: {
                    populate: "*",
                  },
                  user_avatars: {
                    populate: "*",
                  },
                },
              },
              "homepage.services": {
                populate: {
                  items: {
                    populate: ["image"],
                  },
                },
              },
              "homepage.trust": {
                populate: {
                  stats: {
                    populate: ["icon"],
                  },
                  certifications: {
                    populate: ["image"],
                  },
                },
              },
              "homepage.process": {
                populate: ["steps"],
              },
              "homepage.doctor": {
                populate: {
                  doctors: {
                    populate: ["image", "badges", "stats"],
                  },
                },
              },
              "homepage.about": {
                populate: ["image"],
              },
              "homepage.combined-testimonial-result": {
                populate: {
                  items: {
                    populate: ["beforeImage", "afterImage", "avatar"],
                  },
                },
              },
              "homepage.certification": {
                populate: {
                  titleLines: true,
                  certificates: {
                    populate: ["image"],
                  },
                },
              },
              "homepage.papers-section": {
                populate: {
                  papers: {
                    populate: ["image"],
                  },
                },
              },
              "homepage.faq": {
                populate: ["questions"],
              },
              "homepage.cta": {
                populate: ["background_image", "human_image"],
              },
              "homepage.blog-collection-section": {
                populate: {
                  posts: {
                    populate: ["coverImage"],
                  },
                },
              },
            },
          },
        };

        const sanitizedQuery = await this.sanitizeQuery(ctx);

        strapi.log.info("[homepage.find] Fetching homepage...");

        // Strapi v5: findFirst returns null when no published document exists.
        // Using findMany + [0] to also pass `status` filter safely.
        const entities = await strapi
          .documents("api::homepage.homepage")
          .findMany({
            ...sanitizedQuery,
            populate,
            status: "published",
          });

        strapi.log.info(
          `[homepage.find] Found ${entities?.length ?? 0} entities`,
        );

        const entity = entities && entities.length > 0 ? entities[0] : null;

        if (!entity) {
          strapi.log.warn("[homepage.find] No published homepage found.");
          ctx.status = 404;
          return { data: null, error: "Homepage not found" };
        }

        strapi.log.info("[homepage.find] Returning entity");

        // Return entity directly — Strapi v5 Document API returns flat structure.
        // Do NOT use this.transformResponse(entity) when entity may be null;
        // transformResponse crashes with "Cannot read properties of undefined (reading 'attributes')".
        return { data: entity, meta: {} };
      } catch (error: any) {
        strapi.log.error("Error in homepage controller find:", error);
        ctx.body = {
          error: error.message,
          details: error.details,
        };
        ctx.status = 500;
      }
    },
  }),
);
