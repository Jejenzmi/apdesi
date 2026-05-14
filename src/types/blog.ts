import { type BlocksContent } from "@strapi/blocks-react-renderer";

import { Media, Meta } from ".";

export interface Articles {
  data: Article[];
  meta: Meta;
}

/** Item / entry utama */
export interface Article {
  id: number;
  documentId: string;
  title: string;
  slug?: string; // ada pada data baru
  excerpt?: string | null; // ringkasan artikel, opsional
  location?: string | null; // ada pada contoh pertama
  date?: string | null; // "YYYY-MM-DD" pada contoh pertama
  createdAt?: string; // ISO datetime (kadang ada)
  updatedAt?: string; // ISO datetime (kadang ada)
  publishedAt?: string | null; // ISO datetime atau null
  isHeader?: boolean; // ada pada contoh pertama
  views?: number; // ada pada contoh kedua
  content?: BlocksContent;
  author?: Author | null;
  category?: Category | null;
  media?: Media | null; // contoh pertama menggunakan `media`
  thumbnail?: Media | null; // contoh kedua menggunakan `thumbnail`
}

/** Author / user kecil */
export interface Author {
  id: number;
  documentId?: string;
  username: string;
  email?: string;
  provider?: string;
  confirmed?: boolean;
  blocked?: boolean;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string | null;
}

/** Kategori artikel */
export interface Category {
  id: number;
  documentId?: string;
  name: string;
  slug?: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string | null;
}
