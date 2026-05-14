import React from "react";
import { FaChevronRight } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

interface Props {
  title?: string;
  description?: string;
}

const ProfilBanner = ({
  title = "Memperkuat Desa, Menggerakkan Perubahan",
  description = "Dengan semangat gotong royong dan inovasi, APDESI Merah Putih membangun ekosistem pemerintahan desa yang terbuka, modern, dan berpihak pada kemajuan warga.",
}: Props) => {
  return (
    <section className="relative py-4 overflow-hidden text-white bg-gradient-to-b from-primary to-[#6F1111]">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          fill
          alt="Background Galeri"
          className="object-cover w-full h-full opacity-50"
          sizes="100vw"
          src="/images/bg-footer-2.png"
        />
      </div>

      <div className="relative z-10 flex flex-col justify-end lg:justify-center gap-6 px-4 utils-container h-[40rem] lg:h-[36rem]">
        <div className="absolute flex items-center w-full gap-4 text-sm top-1/6 left-4">
          <Link href="/">
            <h1 className="text-white/60 hover:text-white">Beranda</h1>
          </Link>
          <h2>
            <FaChevronRight />
          </h2>
          <p className="font-semibold">Tentang Kami</p>
        </div>

        <div className="flex flex-col items-center justify-between gap-10 text-center lg:flex-row lg:text-left">
          <div className="flex flex-col items-start justify-between gap-4">
            <h1 className="max-w-4xl text-3xl font-semibold md:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="max-w-3xl mt-4 text-base md:text-lg lg:text-xl">
              {description}
            </p>
          </div>
          <div className="transition-all duration-500">
            <div className="relative w-56 h-56 lg:w-72 lg:h-72">
              <Image
                fill
                alt="Logo APDESI"
                className="object-contain transition-all duration-500"
                sizes="(max-width: 1024px) 100vw, 40vw"
                src="/images/apdesi-image-hd.png"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProfilBanner;
