import { Media, Meta } from ".";

export interface Galleries {
  data: Gallery[];
  meta: Meta;
}

/** Item (entry) utama */
export interface Gallery {
  id: number;
  documentId: string;
  title: string;
  description?: string | null;
  location: string;
  date: string; // "YYYY-MM-DD"
  createdAt: string; // ISO datetime string
  updatedAt: string; // ISO datetime string
  publishedAt?: string | null; // ISO datetime string atau null
  isHeader: boolean;
  media?: Media | null;
}
