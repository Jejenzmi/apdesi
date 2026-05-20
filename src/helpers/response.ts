import { buildPaginationMeta } from './pagination';

/**
 * Format a collection response with pagination meta.
 */
export function formatCollection<T>(
  data: T[],
  total: number,
  page: number,
  pageSize: number
): { data: T[]; meta: ReturnType<typeof buildPaginationMeta> } {
  return {
    data,
    meta: buildPaginationMeta(total, page, pageSize),
  };
}

/**
 * Format a single item response.
 */
export function formatSingle<T>(data: T): { data: T } {
  return { data };
}

/**
 * Format a single type response (visi, misi, tentang, tugas-pokok).
 * Same as formatSingle but kept separate for clarity.
 */
export function formatSingleType<T>(data: T): { data: T } {
  return { data };
}

/**
 * Format an error response matching Strapi-compatible shape.
 */
export function formatError(
  status: number,
  name: string,
  message: string
): { error: { status: number; name: string; message: string } } {
  return {
    error: {
      status,
      name,
      message,
    },
  };
}
