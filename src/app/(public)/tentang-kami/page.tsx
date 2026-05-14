import { MdLibraryBooks } from "react-icons/md";
import Image from "next/image";
import { Metadata } from "next";

import { getAbout, getMisi, getTugas, getVisi, getMultipleSettings } from '@/app/action';

import ProfilBanner from "@/components/banner/ProfilBanner";
import VisiMisiCard from "@/components/card/VisiMisiCard";
import AosInit from "@/components/aos";
import { Renderer } from "@/components/render/detail-berita";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Apdesi Merah Putih adalah wadah solidaritas pemerintah desa yang berfokus pada peningkatan kapasitas, kolaborasi, dan kemandirian desa di Indonesia.",
};

export default async function TentangKamiPage() {
  const [tentang, misi, visi, tugas, bannerSettings] = await Promise.all([
    getAbout(),
    getMisi(),
    getVisi(),
    getTugas(),
    getMultipleSettings(["banner_profil_title", "banner_profil_description"]),
  ]);

  return (
    <div className="relative flex flex-col gap-10 overflow-hidden lg:gap-12">
      <AosInit>
        <section className="relative overflow-x-hidden">
          <ProfilBanner
            title={bannerSettings.banner_profil_title || undefined}
            description={bannerSettings.banner_profil_description || undefined}
          />
        </section>

        <section className="py-4">
          <div className="grid items-center justify-between w-full gap-8 px-4 utils-container md:grid-cols-2">
            <div
              className="flex justify-center transition-all duration-500 md:justify-start"
              data-aos="fade-right"
            >
              <div className="relative w-80 h-80 lg:w-120 lg:h-120">
                <Image
                  fill
                  alt="Logo Purwakarta"
                  className="object-contain transition-all duration-500"
                  src="/images/apdesi-profil.webp"
                />
              </div>
            </div>

            <div
              className="relative p-6 rounded-2xl bg-white/5 backdrop-blur md:p-8 lg:p-10"
              data-aos="fade-left"
            >
              <div className="absolute top-0 right-0 px-4 py-2 text-white rounded-tr-2xl rounded-bl-2xl bg-gradient-to-r from-primary to-secondary">
                <h1 className="text-base font-semibold md:text-lg">
                  Tentang APDESI Merah Putih
                </h1>
              </div>

              <div className="mt-12 text-base leading-relaxed text-gray-700 md:text-lg">
                <Renderer content={tentang.data?.text} />
              </div>
            </div>
          </div>
        </section>

        <div className="w-full bg-gradient-to-r from-primary to-secondary">
          <VisiMisiCard misi={misi.data?.text} visi={visi.data?.text} />
        </div>

        <section className="px-4 utils-container">
          <div className="flex flex-col gap-10">
            <div className="flex flex-col items-center gap-4 text-center">
              <div className="flex flex-col items-center justify-center gap-2 md:flex-row md:gap-4">
                <span className="text-primary" data-aos="fade-up">
                  <MdLibraryBooks size={32} />
                </span>
                <h1
                  className="text-2xl font-semibold md:text-3xl"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  Tugas Pokok APDESI Merah Putih
                </h1>
              </div>

              <p
                className="max-w-4xl text-sm text-gray-700 md:text-base lg:text-lg"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                Mewujudkan tata kelola pemerintahan desa yang profesional,
                transparan, dan berdaya saing melalui pembinaan, pendampingan,
                serta kolaborasi antar desa.
              </p>
            </div>

            <div
              className="px-4 py-6 mx-auto bg-white shadow-lg rounded-xl sm:p-8 md:p-10 lg:p-12 utils-container"
              data-aos="fade-up"
            >
              <h2 className="mb-6 text-xl font-bold text-primary md:text-2xl">
                Tugas Pokok
              </h2>
              <Renderer content={tugas.data?.text} />
            </div>
          </div>
        </section>
      </AosInit>
    </div>
  );
}
