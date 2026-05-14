import { Media, Meta } from ".";

export interface Members {
  data: Member[];
  meta: Meta;
}

export type OrgLevel = 'DPP' | 'DPD' | 'DPC';

export interface Member {
  id: number;
  documentId: string;
  name: string;
  position?: string | null;
  quote?: string | null;
  level?: OrgLevel;
  region?: string | null;
  order?: number;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string | null;
  photo?: Media | null;
}
