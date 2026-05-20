import { Request } from 'express';

export interface PaginationOptions {
  page: number;
  pageSize: number;
  skip: number;
  take: number;
}

export interface PaginationMeta {
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    pageCount: number;
  };
}

/**
 * Parse pagination query parameters from an Express request.
 * Defaults: page=1, pageSize=10. Max pageSize=100.
 */
export function parsePaginationQuery(query: Request['query']): PaginationOptions {
  const page = Math.max(1, parseInt((query.page as string) || '1', 10));
  const rawPageSize = parseInt((query.pageSize as string) || '10', 10);
  const pageSize = Math.min(Math.max(1, rawPageSize), 100);
  const skip = (page - 1) * pageSize;

  return { page, pageSize, skip, take: pageSize };
}

/**
 * Build pagination meta object from total count, page, and pageSize.
 */
export function buildPaginationMeta(
  total: number,
  page: number,
  pageSize: number
): PaginationMeta {
  const pageCount = Math.ceil(total / pageSize) || 1;
  return {
    pagination: {
      page,
      pageSize,
      total,
      pageCount,
    },
  };
}
