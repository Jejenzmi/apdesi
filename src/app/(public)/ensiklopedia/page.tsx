import React, { Suspense } from "react";
import { Metadata } from "next";

import { getDesaList, getMultipleSettings } from '@/app/action';

import EnsiklopediaBanner from "@/components/banner/EnsiklopediaBanner";
import EnsiklopediaSection from "@/components/render/ensiklopedia";
import AosInit from "@/components/aos";

export const metadata: Metadata = {
  title: "Ensiklopedia Desa",
  description:
    "Temukan informasi lengkap tentang desa-desa di seluruh Indonesia — profil, potensi, data geografis, dan kependudukan dalam satu direktori terpadu.",
};

export default async function EnsiklopediaPage() {
  const [desaList, bannerSettings] = await Promise.all([
    getDesaList({ pageSize: 12 }),
    getMultipleSettings(["banner_ensiklopedia_title", "banner_ensiklopedia_subtitle", "banner_ensiklopedia_description"]),
  ]);

  return (
    <div className="relative flex flex-col gap-8 overflow-hidden lg:gap-12">
      <AosInit>
        <section className="relative overflow-x-hidden">
          <EnsiklopediaBanner
            title={bannerSettings.banner_ensiklopedia_title || undefined}
            subtitle={bannerSettings.banner_ensiklopedia_subtitle || undefined}
            description={bannerSettings.banner_ensiklopedia_description || undefined}
          />
        </section>

        <section className="flex flex-col gap-10 px-4 pb-12 utils-container">
          <div
            className="flex flex-col items-center justify-between w-full gap-6 text-center lg:flex-row"
            data-aos="fade-up"
          >
            <h1 className="w-64 text-2xl font-semibold text-gray-800" data-aos="fade-right">
              Daftar Desa
            </h1>
            <div className="w-full h-0.5 bg-primary" data-aos="fade" />
          </div>

          <Suspense fallback={<div>Memuat data...</div>}>
            <EnsiklopediaSection initialData={desaList} />
          </Suspense>
        </section>
      </AosInit>
    </div>
  );
}
