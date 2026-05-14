import React, { Suspense } from "react";
import { Metadata } from "next";

import { getPotensiList, getMultipleSettings } from '@/app/action';

import PotensiDesaBanner from "@/components/banner/PotensiDesaBanner";
import PotensiSection from "@/components/render/potensi";
import AosInit from "@/components/aos";

export const metadata: Metadata = {
  title: "Potensi Desa",
  description:
    "Eksplorasi berbagai potensi unggulan desa di Indonesia — mulai dari pertanian, pariwisata, kerajinan, perikanan, hingga budaya lokal.",
};

export default async function PotensiDesaPage() {
  const [potensiList, bannerSettings] = await Promise.all([
    getPotensiList({ pageSize: 12 }),
    getMultipleSettings(["banner_potensi_title", "banner_potensi_subtitle", "banner_potensi_description"]),
  ]);

  return (
    <div className="relative flex flex-col gap-8 overflow-hidden lg:gap-12">
      <AosInit>
        <section className="relative overflow-x-hidden">
          <PotensiDesaBanner
            title={bannerSettings.banner_potensi_title || undefined}
            subtitle={bannerSettings.banner_potensi_subtitle || undefined}
            description={bannerSettings.banner_potensi_description || undefined}
          />
        </section>

        <section className="flex flex-col gap-10 px-4 pb-12 utils-container">
          <div
            className="flex flex-col items-center justify-between w-full gap-6 text-center lg:flex-row"
            data-aos="fade-up"
          >
            <h1 className="w-64 text-2xl font-semibold text-gray-800" data-aos="fade-right">
              Potensi Desa
            </h1>
            <div className="w-full h-0.5 bg-primary" data-aos="fade" />
          </div>

          <Suspense fallback={<div>Memuat data...</div>}>
            <PotensiSection initialData={potensiList} />
          </Suspense>
        </section>
      </AosInit>
    </div>
  );
}
