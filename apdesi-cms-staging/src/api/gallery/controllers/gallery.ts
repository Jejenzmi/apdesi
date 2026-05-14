/**
 * gallery controller
 */

import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::gallery.gallery",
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

        // parse isHeader query (accept 'true','false','1','0','yes','no')
        const rawIsHeader = ctx.query.isHeader as string | undefined;
        let filters: Record<string, any> = {};

        if (typeof rawIsHeader !== "undefined") {
          const normalized = rawIsHeader.toLowerCase();
          const isHeader =
            normalized === "true" ||
            normalized === "1" ||
            normalized === "yes" ||
            normalized === "y";
          filters.isHeader = isHeader;
        }

        const docs = await strapi.documents("api::gallery.gallery").findMany({
          populate: ["media"],
          limit,
          offset,
          sort: { date: "desc" },
          status,
          filters,
        });

        const total = await strapi
          .documents("api::gallery.gallery")
          .count({ status, filters });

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
        strapi.log.error("gallery.findAll error", err);
        return ctx.internalServerError("Internal server error");
      }
    },
  })
);
