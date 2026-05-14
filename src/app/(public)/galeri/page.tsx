import React, { Suspense } from "react";
import { Metadata } from "next";

import { getMultipleSettings } from "@/app/action";
import GalleryBanner from "@/components/banner/GalleryBanner";
import GallerySection from "@/components/render/gallery";
import AosInit from "@/components/aos";

export const metadata: Metadata = {
  title: "Galeri Kegiatan",
  description:
    "Lihat dokumentasi kegiatan, acara, dan momen penting Apdesi Merah Putih dalam memperkuat sinergi antar pemerintah desa di seluruh Indonesia.",
};

export default async function GalleryPage() {
  const bannerSettings = await getMultipleSettings([
    "banner_galeri_title",
    "banner_galeri_description",
  ]);

  return (
    <div className="relative flex flex-col gap-10 overflow-hidden lg:gap-12">
      <AosInit>
        <section className="relative overflow-x-hidden">
          <GalleryBanner
            title={bannerSettings.banner_galeri_title || undefined}
            description={bannerSettings.banner_galeri_description || undefined}
          />
        </section>

        <section
          className="flex flex-col px-4 gap-14 utils-container"
          id="galeri-content"
        >
          <div className="flex flex-col items-center justify-center w-full gap-4 text-center">
            <h1
              className="text-2xl font-semibold lg:text-3xl"
              data-aos="fade-up"
            >
              Jejak Digital APDESI Merah Putih
            </h1>
            <p className="text-lg" data-aos="fade-up">
              Update kegiatan, program, dan publikasi resmi dari APDESI Merah
              Putih.
            </p>
          </div>

          <Suspense fallback={<div>Memuat data...</div>}>
            <GallerySection />
          </Suspense>
        </section>
      </AosInit>
    </div>
  );
}
