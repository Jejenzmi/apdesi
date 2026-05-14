import { SVGProps } from "react";

export type IconSvgProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

export type Nullable<T> = T | null;

/** Media yang terkait dengan item */
export interface Media {
  id: number;
  documentId: string;
  name: string;
  alternativeText?: string | null;
  caption?: string | null;
  width?: number | null;
  height?: number | null;
  formats?: MediaFormats | null;
  hash?: string;
  ext?: string | null;
  mime?: string;
  size?: number | null; // ukuran dalam kilobytes (contoh: 162.98)
  url?: string | null;
  previewUrl?: string | null;
  provider?: string | null;
  provider_metadata?: unknown | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  publishedAt?: string | null;
}

/** Kumpulan format gambar (large, medium, small, thumbnail, dll) */
export interface MediaFormats {
  large?: FormatDetail | null;
  small?: FormatDetail | null;
  medium?: FormatDetail | null;
  thumbnail?: FormatDetail | null;
  [key: string]: FormatDetail | null | undefined; // untuk berjaga-jaga jika ada key lain
}

/** Rincian tiap format gambar */
export interface FormatDetail {
  ext?: string | null;
  url: string;
  hash?: string;
  mime?: string | null;
  name?: string | null;
  path?: string | null;
  size?: number | null; // kilobytes (contoh: 81.68)
  width?: number | null;
  height?: number | null;
  sizeInBytes?: number | null; // kadang ada juga ukuran dalam bytes
}

/** Meta / Pagination */
export interface Meta {
  pagination: Pagination;
}

export interface Pagination {
  page: number;
  pageSize: number;
  total: number;
  pageCount: number;
}
