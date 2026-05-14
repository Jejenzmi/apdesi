import { Media, Meta } from ".";

export interface DesaEntries {
  data: DesaEntry[];
  meta: Meta;
}

export interface DesaEntry {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  province: string;
  regency: string;
  district: string;
  postalCode?: string | null;
  population?: number | null;
  area?: number | null; // km²
  foundedYear?: number | null;
  villageHead?: string | null;
  description?: any | null; // BlocksContent JSON
  latitude?: number | null;
  longitude?: number | null;
  altitude?: number | null;
  geoJson?: any | null;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  thumbnail?: Media | null;
  potensis?: DesaPotensi[];
  gisFeatures?: GisFeature[];
  _count?: { potensis: number };
}

export interface DesaPotensiList {
  data: DesaPotensi[];
  meta: Meta;
}

export interface DesaPotensi {
  id: number;
  documentId: string;
  type: PotensiType;
  title: string;
  description?: any | null;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  thumbnail?: Media | null;
  desa?: { id: number; name: string; slug: string } | null;
}

export type PotensiType =
  | "PERTANIAN"
  | "PERKEBUNAN"
  | "PERIKANAN"
  | "PARIWISATA"
  | "KERAJINAN"
  | "INDUSTRI"
  | "BUDAYA"
  | "INFRASTRUKTUR"
  | "LAINNYA";

export interface GisFeatureList {
  data: GisFeature[];
  meta: Meta;
}

export interface GisFeature {
  id: number;
  documentId: string;
  name: string;
  featureType: string;
  latitude?: number | null;
  longitude?: number | null;
  geoJson?: any | null;
  color: string;
  icon?: string | null;
  description?: string | null;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
  desa?: { id: number; name: string; slug: string } | null;
}
