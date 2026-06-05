/**
 * ai-chat-config controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::ai-chat-config.ai-chat-config" as any,
  ({ strapi }) => ({
    async find(ctx) {
      const populate: any = {
        ai_avatar: "*",
        common_questions: "*",
      };

      const sanitizedQuery = await this.sanitizeQuery(ctx);

      const entity = await strapi
        .documents("api::ai-chat-config.ai-chat-config" as any)
        .findFirst({
          ...sanitizedQuery,
          populate,
        });

      return this.transformResponse(entity);
    },
  }),
);
