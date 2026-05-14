/**
 * structure controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::structure.structure",
  ({ strapi }) => ({
    async find(ctx) {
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
        const docs = await strapi
          .documents("api::structure.structure")
          .findMany({
            populate: ["photo"],
            limit,
            offset,
            sort: { order: "asc" },
            status,
          });
        const total = await strapi
          .documents("api::structure.structure")
          .count({ status });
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
            },
          },
        });
      } catch (err) {
        strapi.log.error("structure.findAll error", err);
        return ctx.internalServerError("Internal server error");
      }
    },
  })
);
