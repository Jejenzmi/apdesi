import React, { Suspense } from "react";
import { Metadata } from "next";

import { getNewArticle } from '@/app/action';

import BeritaBanner from "@/components/banner/BeritaBanner";
import BeritaSection from "@/components/render/berita";
import Button from "@/components/button";
import AosInit from "@/components/aos";

export const metadata: Metadata = {
  title: "Berita",
  description:
    "Temukan berita terbaru seputar desa, kebijakan, dan kegiatan dari Apdesi Merah Putih. Kami hadir untuk memperkuat peran pemerintah desa menuju Indonesia maju dan mandiri.",
};

export default async function AboutPage() {
  const terbaru = await getNewArticle();

  return (
    <div className="relative flex flex-col gap-8 overflow-hidden lg:gap-12">
      <AosInit>
        <section className="relative overflow-x-hidden">
          <BeritaBanner berita={terbaru.data} />
        </section>

        {/* <section
          className="flex flex-col gap-10 px-4 utils-container"
          data-aos-delay="100"
        >
          <div className="flex flex-col items-center justify-between w-full gap-6 text-center lg:flex-row">
            <h1
              className="text-2xl font-semibold text-gray-800 w-46"
              data-aos="fade-right"
            >
              Info Terkini
            </h1>
            <div className="w-full h-0.5 bg-primary" data-aos="fade" />
            <div className="flex items-center gap-4" data-aos="fade-left">
              <Button className="px-5" radius="full" variant="bordered">
                Berita
              </Button>
              <Button className="px-5" radius="full" variant="bordered">
                Pengumuman
              </Button>
            </div>
          </div>

          <div
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
            data-aos="fade-up"
            data-aos-delay="300"
          >
            <ArticleCard2 data={ARTICLE_DATA} limit={2} />

            <div className="flex flex-col gap-4">
              {sideArticles.map((item, index) => (
                <div
                  key={item.id}
                  data-aos="fade-left"
                  data-aos-delay={400 + index * 100}
                >
                  <ArticleCard3 {...item} />
                </div>
              ))}
            </div>
          </div>
        </section> */}

        <section className="flex flex-col gap-10 px-4 utils-container">
          <div className="flex flex-col items-center justify-between w-full gap-6 text-center lg:flex-row">
            <h1
              className="w-64 text-2xl font-semibold text-gray-800"
              data-aos="fade-right"
            >
              Semua Berita
            </h1>
            <div className="w-full h-0.5 bg-primary" data-aos="fade" />
            <div className="flex items-center gap-4" data-aos="fade-left">
              <Button className="px-5" radius="full" variant="bordered">
                Berita
              </Button>
              <Button className="px-5" radius="full" variant="bordered">
                Pengumuman
              </Button>
            </div>
          </div>

          <Suspense fallback={<div>Memuat data...</div>}>
            <BeritaSection />
          </Suspense>
        </section>
      </AosInit>
    </div>
  );
}
