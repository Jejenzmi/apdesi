import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaChevronRight } from "react-icons/fa6";

interface Props {
  title?: string;
  subtitle?: string;
  description?: string;
}

const EnsiklopediaBanner = ({
  title = "Ensiklopedia Desa",
  subtitle = "Direktori Desa Indonesia",
  description = "Temukan informasi lengkap tentang desa-desa di seluruh Indonesia — dari profil, potensi, hingga data geografis dan kependudukan.",
}: Props) => {
  return (
    <div className="relative w-full h-[22rem] md:h-[28rem] lg:h-[32rem]">
      <div className="absolute inset-0 w-full h-full">
        <Image
          fill
          alt="Ensiklopedia Desa Banner"
          className="object-cover"
          sizes="100vw"
          src="/images/apdesi-banner-1.webp"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      <div className="relative z-10 flex flex-col items-start justify-center h-full px-4 text-left text-white utils-container">
        <div className="absolute flex items-center gap-4 text-sm top-8 left-4">
          <Link href="/">
            <span className="text-white/60 hover:text-white">Beranda</span>
          </Link>
          <FaChevronRight className="text-white/60" />
          <span className="font-semibold">Ensiklopedia Desa</span>
        </div>

        <div className="flex flex-col gap-4">
          <span className="text-sm font-semibold tracking-widest text-orange-400 uppercase">
            {subtitle}
          </span>
          <h1 className="max-w-3xl text-3xl font-bold md:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-white/85">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EnsiklopediaBanner;
