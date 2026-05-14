import Image from "next/image";
import Link from "next/link";
import { FaRegNewspaper } from "react-icons/fa6";
import { FiArrowRightCircle } from "react-icons/fi";
import { IoImages } from "react-icons/io5";

import {
  getAbout,
  getGallery,
  getHeaderImg,
  getNewArticle,
  getStructure,
  getMultipleSettings,
} from '@/app/action';

import HomepageBanner from "@/components/carousel/BannerCarousel";
import TentangCarousel from "@/components/carousel/TentangCarousel";
import GalleryCarousel from "@/components/carousel/GalleryCarousel";
import OrganizationCarousel from "@/components/carousel/OrganizationCarousel";
import ArticleCard from "@/components/card/ArticleCard";
import SingleArticleCard from "@/components/card/SingleArticleCard";
import Button from "@/components/button";
import AosInit from "@/components/aos";

export default async function Home() {
  const [banner, tentang, berita, galeri, struktur, homeSettings] = await Promise.all([
    getHeaderImg(),
    getAbout(),
    getNewArticle(),
    getGallery(),
    getStructure(),
    getMultipleSettings([
      "homepage_partner_heading",
      "homepage_partner_description",
      "homepage_partner_1_name",
      "homepage_partner_2_name",
      "homepage_news_heading",
      "homepage_news_description",
      "homepage_gallery_heading",
    ]),
  ]);

  return (
    <div className="relative flex flex-col overflow-hidden">
      <AosInit>
        <section className="relative overflow-x-hidden">
          <HomepageBanner data={banner.result} />
        </section>

        <section className="flex flex-col gap-12 px-4 py-10 utils-container">
          <div className="flex flex-col items-center gap-4 text-center text-[#6F482A]">
            <h1
              className="text-2xl font-semibold md:text-3xl"
              data-aos="fade-up"
            >
              {homeSettings.homepage_partner_heading || "Didukung Oleh"}
            </h1>
            <p className="max-w-5xl text-base md:text-lg" data-aos="fade-up">
              {homeSettings.homepage_partner_description || (
                <>
                  <span className="font-semibold">APDESI Merah Putih</span>&nbsp;
                  berkolaborasi dengan Kementerian Dalam Negeri dan Kementerian
                  Desa, Pembangunan Daerah Tertinggal, dan Transmigrasi dalam
                  memperkuat peran desa di seluruh Indonesia.
                </>
              )}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center justify-center gap-10"
            data-aos="fade"
          >
            <div className="flex flex-col items-center gap-4 p-4 text-center cursor-pointer lg:h-64 group">
              <div className="relative w-40 h-40 p-2 overflow-hidden">
                <Image
                  fill
                  alt="Logo"
                  className="object-contain"
                  sizes="160px"
                  src="/images/kemendagri.webp"
                />
              </div>
              <h1 className="w-64 text-base font-medium leading-tight text-gray-700">
                {homeSettings.homepage_partner_1_name || "Kementrian Dalam Negeri"}
              </h1>
            </div>

            <div className="flex flex-col items-center gap-4 p-4 text-center cursor-pointer lg:h-64 group">
              <div className="relative w-40 h-40 p-2 overflow-hidden">
                <Image
                  fill
                  alt="Logo"
                  className="object-contain"
                  sizes="160px"
                  src="/images/kemendesa.webp"
                />
              </div>
              <h1 className="w-64 text-base font-medium leading-tight text-gray-700">
                {homeSettings.homepage_partner_2_name || "Kementrian Desa & Pembangunan Daerah Tertinggal"}
              </h1>
            </div>
          </div>
        </section>

        <section
          className="w-full px-4 py-10 lg:py-0 lg:pt-10 bg-[#FFF5F5]"
          id="about"
        >
          <div className="utils-container">
            <h1
              className="mb-6 text-xl font-semibold text-center lg:text-left md:text-2xl lg:mb-0"
              data-aos="fade-right"
            >
              TENTANG KAMI
            </h1>

            <div className="grid items-center grid-cols-1 gap-6 lg:grid-cols-10">
              <div
                className="flex justify-center lg:justify-end lg:col-span-4"
                data-aos="fade-up"
              >
                <div className=" relative h-[26rem] lg:h-[40rem] lg:w-full lg:-translate-x-8 aspect-[3/4]">
                  <Image
                    fill
                    alt="Kepala Diskominfo Kab Purwakarta"
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    src="/images/ketua-apdesi-merah-putih.webp"
                  />
                </div>
              </div>

              <div
                className="flex flex-col justify-center lg:col-span-6"
                data-aos="fade"
              >
                <TentangCarousel content={tentang?.data} />
              </div>
            </div>
          </div>
        </section>

        <section className="p-4 py-10 utils-container">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="text-primary" data-aos="fade-up">
                <FaRegNewspaper size={32} />
              </span>
              <h1
                className="text-2xl font-semibold md:text-3xl"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                {homeSettings.homepage_news_heading || "Berita Desa Terkini"}
              </h1>
              <p
                className="text-base text-gray-700 md:text-lg"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                {homeSettings.homepage_news_description || "Update kegiatan, program, dan publikasi resmi dari APDESI Merah Putih"}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-10">
              <div className="hidden lg:col-span-7 lg:block">
                <SingleArticleCard data={berita?.data} limit={1} />
              </div>
              <div className="flex flex-col gap-6 lg:col-span-3">
                <ArticleCard data={berita?.data} limit={2} />
              </div>
            </div>

            <div className="flex justify-center w-full mx-auto">
              <Link href="/berita">
                <Button
                  className="w-fit"
                  color="primary"
                  endContent={<FiArrowRightCircle size={16} />}
                  radius="full"
                  variant="bordered"
                >
                  Lihat Selengkapnya
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="relative py-10 overflow-hidden text-center text-white bg-gradient-to-br from-primary to-secondary lg:py-14">
          <div className="absolute inset-0 z-0 pointer-events-none">
            <Image
              fill
              priority
              alt="Footer Background"
              className="object-cover opacity-20"
              sizes="100vw"
              src="/images/bg-footer.jpg"
            />
          </div>

          <div className="relative z-10 flex flex-col gap-6 px-4 utils-container">
            <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
              <div
                className="flex flex-col items-center justify-center gap-2 lg:flex-row md:justify-start"
                data-aos="fade-right"
              >
                <span className="text-white">
                  <IoImages size={32} />
                </span>
                <h1 className="text-2xl font-semibold md:text-3xl">
                  {homeSettings.homepage_gallery_heading || "Galeri Kegiatan"}
                </h1>
              </div>
              <Link href="/galeri">
                <Button
                  className="text-white w-fit border-white/60 bg-white/10"
                  color="default"
                  data-aos="fade-left"
                  radius="full"
                  variant="bordered"
                >
                  Lihat Semua Galeri
                </Button>
              </Link>
            </div>
            <GalleryCarousel galeri={galeri.data} />
          </div>
        </section>

        <section className="w-full px-4 py-10 translate-y-8 utils-container">
          <OrganizationCarousel struktur={struktur.data} />
        </section>
      </AosInit>
    </div>
  );
}
