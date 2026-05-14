import { Suspense } from "react";
import { Metadata } from "next";

import { getMultipleSettings } from "@/app/action";
import OrganisasiBanner from "@/components/banner/OrganisasiBanner";
import TeamSection from "@/components/render/teams";
import AosInit from "@/components/aos";

export const metadata: Metadata = {
  title: "Struktur Organisasi",
  description:
    "Kenali susunan kepengurusan Apdesi Merah Putih yang berkomitmen memajukan desa dan memperjuangkan kepentingan aparatur pemerintah desa di seluruh nusantara.",
};

export default async function StrukturOrganisasi() {
  const bannerSettings = await getMultipleSettings([
    "banner_organisasi_title",
    "banner_organisasi_description",
  ]);

  return (
    <div className="relative flex flex-col gap-10 overflow-hidden lg:gap-12">
      <AosInit>
        <section className="relative overflow-x-hidden">
          <OrganisasiBanner
            title={bannerSettings.banner_organisasi_title || undefined}
            description={bannerSettings.banner_organisasi_description || undefined}
          />
        </section>
        <section className="flex flex-col gap-12 px-4 utils-container">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="p-1.5 px-4 text-sm text-gray-400 border-2 border-gray-400 rounded-full w-fit">
              Profil Jajaran Kami
            </div>
            <h1 className="text-2xl font-semibold md:text-3xl">
              Profil Jajaran APDESI Merah Putih
            </h1>
            <p className="max-w-5xl text-base text-gray-700 md:text-lg">
              Tim kami terdiri dari individu profesional yang berdedikasi.
            </p>
          </div>

          <Suspense fallback={<div>Memuat data...</div>}>
            <TeamSection />
          </Suspense>
        </section>
      </AosInit>
    </div>
  );
}
