import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Chip } from "@heroui/react";
import { FaUsers, FaMapMarkedAlt, FaCalendarAlt, FaUser, FaMapMarkerAlt } from "react-icons/fa";
import { FaChevronRight } from "react-icons/fa6";

import { getDesaDetail } from "@/app/action";
import { Renderer } from "@/components/render/detail-berita";
import PotensiCard from "@/components/card/PotensiCard";
import GisMapWrapper from "@/components/map/GisMapWrapper";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data } = await getDesaDetail(slug);

  return {
    title: data?.name ?? "Desa",
    description: `Profil desa ${data?.name} — ${data?.regency}, ${data?.province}`,
    openGraph: {
      images: data?.thumbnail?.url ? [data.thumbnail.url] : [],
    },
  };
}

export default async function DesaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data: desa } = await getDesaDetail(slug);

  const hasMap =
    desa.latitude != null && desa.longitude != null;

  const mapFeatures = desa.gisFeatures ?? [];

  return (
    <div className="relative flex flex-col gap-0 overflow-hidden">
      {/* Hero image */}
      <div className="relative w-full h-[22rem] md:h-[30rem]">
        <Image
          fill
          alt={desa.name}
          className="object-cover"
          src={desa.thumbnail?.url || "/images/desa-placeholder.webp"}
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

        <div className="absolute bottom-0 left-0 right-0 z-10 px-4 pb-8 utils-container">
          <div className="flex items-center gap-3 mb-4 text-sm text-white/70">
            <Link href="/" className="hover:text-white">
              Beranda
            </Link>
            <FaChevronRight className="text-xs" />
            <Link href="/ensiklopedia" className="hover:text-white">
              Ensiklopedia Desa
            </Link>
            <FaChevronRight className="text-xs" />
            <span className="text-white font-semibold">{desa.name}</span>
          </div>

          <h1 className="text-3xl font-bold text-white md:text-4xl lg:text-5xl">
            {desa.name}
          </h1>

          <div className="flex flex-wrap gap-2 mt-3">
            <Chip color="primary" variant="solid" size="sm">
              {desa.province}
            </Chip>
            <Chip color="secondary" variant="solid" size="sm">
              {desa.regency}
            </Chip>
            <Chip color="default" variant="solid" size="sm" className="bg-white/20 text-white">
              {desa.district}
            </Chip>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-10 px-4 py-10 utils-container">
        {/* Info grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {desa.population != null && (
            <div className="flex flex-col gap-1 p-4 bg-primary/5 rounded-2xl border border-primary/20">
              <div className="flex items-center gap-2 text-primary">
                <FaUsers />
                <span className="text-xs font-semibold uppercase tracking-wide">Penduduk</span>
              </div>
              <span className="text-lg font-bold text-gray-800">
                {desa.population.toLocaleString("id-ID")}
              </span>
              <span className="text-xs text-gray-500">jiwa</span>
            </div>
          )}

          {desa.area != null && (
            <div className="flex flex-col gap-1 p-4 bg-green-50 rounded-2xl border border-green-200">
              <div className="flex items-center gap-2 text-green-600">
                <FaMapMarkedAlt />
                <span className="text-xs font-semibold uppercase tracking-wide">Luas Wilayah</span>
              </div>
              <span className="text-lg font-bold text-gray-800">
                {desa.area.toLocaleString("id-ID")}
              </span>
              <span className="text-xs text-gray-500">km²</span>
            </div>
          )}

          {desa.foundedYear != null && (
            <div className="flex flex-col gap-1 p-4 bg-orange-50 rounded-2xl border border-orange-200">
              <div className="flex items-center gap-2 text-orange-600">
                <FaCalendarAlt />
                <span className="text-xs font-semibold uppercase tracking-wide">Tahun Berdiri</span>
              </div>
              <span className="text-lg font-bold text-gray-800">{desa.foundedYear}</span>
            </div>
          )}

          {desa.villageHead && (
            <div className="flex flex-col gap-1 p-4 bg-blue-50 rounded-2xl border border-blue-200">
              <div className="flex items-center gap-2 text-blue-600">
                <FaUser />
                <span className="text-xs font-semibold uppercase tracking-wide">Kepala Desa</span>
              </div>
              <span className="text-base font-semibold text-gray-800 line-clamp-2">
                {desa.villageHead}
              </span>
            </div>
          )}

          {desa.postalCode && (
            <div className="flex flex-col gap-1 p-4 bg-gray-50 rounded-2xl border border-gray-200">
              <div className="flex items-center gap-2 text-gray-600">
                <FaMapMarkerAlt />
                <span className="text-xs font-semibold uppercase tracking-wide">Kode Pos</span>
              </div>
              <span className="text-lg font-bold text-gray-800">{desa.postalCode}</span>
            </div>
          )}
        </div>

        {/* Description */}
        {desa.description && (
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Tentang Desa</h2>
            <div className="prose max-w-none text-gray-700">
              <Renderer content={desa.description} />
            </div>
          </div>
        )}

        {/* Map */}
        {(hasMap || mapFeatures.length > 0) && (
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Lokasi Desa</h2>
            <GisMapWrapper
              features={
                hasMap && mapFeatures.length === 0
                  ? [
                      {
                        id: 0,
                        documentId: "",
                        name: desa.name,
                        featureType: "village",
                        latitude: desa.latitude,
                        longitude: desa.longitude,
                        color: "#e53e3e",
                        description: `${desa.district}, ${desa.regency}`,
                        desa: { id: desa.id, name: desa.name, slug: desa.slug },
                      },
                    ]
                  : mapFeatures
              }
              center={
                hasMap
                  ? [desa.latitude as number, desa.longitude as number]
                  : undefined
              }
              zoom={12}
              height="400px"
            />
          </div>
        )}

        {/* Potensis */}
        {desa.potensis && desa.potensis.length > 0 && (
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-gray-800">Potensi Desa</h2>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {desa.potensis.map((potensi) => (
                <PotensiCard key={potensi.id} potensi={potensi} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
