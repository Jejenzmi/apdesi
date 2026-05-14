/**
 * article controller
 */

import { factories } from "@strapi/strapi";

// export default factories.createCoreController('api::article.article');

export default factories.createCoreController(
  "api::article.article",
  ({ strapi }) => ({
    async find(ctx: any) {
      try {
        const page = Math.max(
          parseInt((ctx.query.page as string) || "1", 10),
          1
        );
        const pageSize = Math.max(
          parseInt((ctx.query.pageSize as string) || "10", 10),
          1
        );
        const limit = pageSize;
        const offset = (page - 1) * limit;
        const status = "published";

        const allowedSortFields = ["publishedAt", "views"];
        const requestedSort = (ctx.query.sort as string) || "publishedAt";
        const requestedOrder = (
          (ctx.query.order as string) || "desc"
        ).toLowerCase();

        const sortField = allowedSortFields.includes(requestedSort)
          ? requestedSort
          : "publishedAt";
        const order = requestedOrder === "asc" ? "asc" : "desc";
        const sort: Record<string, "asc" | "desc"> = { [sortField]: order };

        // --- SEARCH (title) ---
        const rawQ = (ctx.query.q || ctx.query.search) as string | undefined;

        const filters: Record<string, any> = {};
        if (typeof rawQ !== "undefined" && rawQ.trim() !== "") {
          filters.title = { $containsi: rawQ.trim() };
        }

        const docs = await strapi.documents("api::article.article").findMany({
          populate: ["author", "category", "thumbnail"],
          limit,
          offset,
          sort,
          status,
          ...(Object.keys(filters).length ? { filters } : {}),
        });

        const total = await strapi.documents("api::article.article").count({
          status,
          ...(Object.keys(filters).length ? { filters } : {}),
        });

        const sanitized = await Promise.all(
          docs.map(async (d: any) => this.sanitizeOutput(d, ctx))
        );

        return ctx.send({
          data: sanitized,
          meta: {
            pagination: {
              page,
              pageSize: limit,
              total,
              pageCount: Math.ceil(total / limit),
              sort: {
                field: sortField,
                order,
              },
            },
          },
        });
      } catch (err) {
        strapi.log.error("article.findAll error", err);
        return ctx.internalServerError("Internal server error");
      }
    },
    async findOne(ctx) {
      const response = await super.findOne(ctx);

      if (response?.data) {
        await strapi
          .service("api::article.article")
          .incrementViews(response?.data?.id);
      }

      return response;
    },
    async findBySlug(ctx: any) {
      const { slug } = ctx.params;

      if (!slug) {
        return ctx.badRequest("Missing slug parameter");
      }

      try {
        const doc = await strapi.documents("api::article.article").findFirst({
          where: {
            slug: {
              $eq: slug,
            },
          },
          populate: ["author", "category", "thumbnail"],
          status: "published",
        });

        if (!doc) {
          return ctx.notFound("Article not found");
        }

        if (doc) {
          await strapi.service("api::article.article").incrementViews(doc?.id);
        }

        return ctx.send({ data: doc });
      } catch (err) {
        strapi.log.error("findBySlug error", err);
        return ctx.internalServerError("Internal error");
      }
    },
  })
);
