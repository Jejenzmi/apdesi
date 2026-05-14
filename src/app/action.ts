/* eslint-disable prettier/prettier */
"use server";

import { notFound } from "next/navigation";

import axios from "@/config/axios";
import { IBanner } from "@/constants/carousel-data";
import { Article, Articles } from "@/types/blog";
import { Galleries } from "@/types/gallery";
import { Members } from "@/types/member";
import { DesaEntries, DesaEntry, DesaPotensiList, GisFeatureList } from "@/types/desa";

export async function getHeaderImg() {
  try {
    const { data }: { data: Galleries } = await axios.get(
      "galleries?isHeader=true"
    );

    const mapped: IBanner[] =
      data.data?.map((i) => ({
        id: i.id,
        title: i.title,
        description: i.description || "",
        image: i.media?.url || "/images/desa-placeholder.webp",
      })) ?? [];

    return {
      result: mapped,
    };
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getNewArticle() {
  try {
    const { data }: { data: Articles } = await axios.get(
      "articles?pageSize=3&sort=publishedAt&order=asc"
    );

    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getArticleSlug(slug: string) {
  try {
    const { data }: { data: { data: Article } } = await axios.get(
      `articles/slug/${slug}`
    );

    if (!data.data) notFound();

    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getAbout() {
  try {
    const { data } = await axios.get("tentang");

    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getVisi() {
  try {
    const { data } = await axios.get("visi");

    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getMisi() {
  try {
    const { data } = await axios.get("misi");

    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getTugas() {
  try {
    const { data } = await axios.get("tugas-pokok");

    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getGallery() {
  try {
    const { data }: { data: Galleries } = await axios.get(
      "galleries?pageSize=10"
    );

    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getStructure() {
  try {
    const { data }: { data: Members } = await axios.get(
      "structures?pageSize=3"
    );

    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getSiteSetting(key: string): Promise<string | null> {
  try {
    const { data } = await axios.get(`settings/${key}`);
    return data?.value ?? null;
  } catch {
    return null;
  }
}

export async function getMultipleSettings(keys: string[]): Promise<Record<string, string>> {
  const results = await Promise.allSettled(keys.map((k) => getSiteSetting(k)));
  return Object.fromEntries(
    keys.map((k, i) => [k, results[i].status === "fulfilled" ? (results[i] as PromiseFulfilledResult<string | null>).value ?? "" : ""])
  );
}

// ─── Ensiklopedia Desa ────────────────────────────────────────────────────────

export async function getDesaList(params?: {
  page?: number;
  pageSize?: number;
  search?: string;
  province?: string;
  regency?: string;
}) {
  try {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));
    if (params?.search) searchParams.set("search", params.search);
    if (params?.province) searchParams.set("province", params.province);
    if (params?.regency) searchParams.set("regency", params.regency);

    const { data }: { data: DesaEntries } = await axios.get(`desa?${searchParams.toString()}`);
    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getDesaDetail(slug: string): Promise<{ data: DesaEntry }> {
  try {
    const { data }: { data: { data: DesaEntry } } = await axios.get(`desa/${slug}`);
    if (!data.data) notFound();
    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

// ─── Potensi Desa ────────────────────────────────────────────────────────────

export async function getPotensiList(params?: {
  page?: number;
  pageSize?: number;
  type?: string;
  desaId?: number;
}) {
  try {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));
    if (params?.type) searchParams.set("type", params.type);
    if (params?.desaId) searchParams.set("desaId", String(params.desaId));

    const { data }: { data: DesaPotensiList } = await axios.get(`potensi?${searchParams.toString()}`);
    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

// ─── GIS ─────────────────────────────────────────────────────────────────────

export async function getGisMapFeatures(): Promise<GisFeatureList> {
  try {
    const { data }: { data: GisFeatureList } = await axios.get("gis/map");
    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}

export async function getGisFeatureList(params?: {
  page?: number;
  pageSize?: number;
  featureType?: string;
}) {
  try {
    const searchParams = new URLSearchParams();
    if (params?.page) searchParams.set("page", String(params.page));
    if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));
    if (params?.featureType) searchParams.set("featureType", params.featureType);
    const { data } = await axios.get(`gis/features?${searchParams.toString()}`);
    return data;
  } catch (err: any) {
    throw new Error("Gagal memuat data");
  }
}
