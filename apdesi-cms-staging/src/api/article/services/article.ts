/**
 * article service
 */

import { factories } from "@strapi/strapi";

// export default factories.createCoreService('api::article.article');

export default factories.createCoreService(
  "api::article.article",
  ({ strapi }) => ({
    async incrementViews(id: number) {

      const article = await strapi.db.query("api::article.article").findOne({
        where: { id },
        select: ["views"],
      });

      if (!article) return null;

      const newViews = (article.views || 0) + 1;

      return await strapi.db.query("api::article.article").update({
        where: { id },
        data: { views: newViews },
      });
    },
  })
);
