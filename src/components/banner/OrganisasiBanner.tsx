import React from "react";
import Link from "next/link";
import { FaChevronRight, FaPlayCircle } from "react-icons/fa";
import Image from "next/image";

interface Props {
  title?: string;
  description?: string;
}

const OrganisasiBanner = ({
  title = "#TimAPDESIMerahPutih",
  description = "Susunan dan pembagian tugas dalam lingkungan APDESI Merah Putih yang mendukung pelaksanaan fungsi desa secara efektif dan terkoordinasi.",
}: Props) => {
  return (
    <section className="relative py-10 overflow-hidden text-white bg-gradient-to-b from-primary to-[#6F1111]">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          fill
          alt="Background Galeri"
          className="object-cover w-full h-full opacity-50"
          sizes="100vw"
          src="/images/bg-footer-2.png"
        />
      </div>

      <div className="relative z-10 flex flex-col justify-end gap-10 px-4 utils-container h-[32rem]">
        <div className="absolute flex items-center w-full gap-4 text-sm top-1/6 left-4">
          <Link href="/">
            <h1 className="text-white/60 hover:text-white">Beranda</h1>
          </Link>
          <FaChevronRight />
          <p className="font-semibold">Struktur Organisasi</p>
        </div>

        <div className="flex flex-col items-center justify-between w-full gap-4 text-center lg:flex-row">
          <h1 className="max-w-4xl text-3xl font-semibold md:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="max-w-xl mt-4 text-base lg:text-right md:text-lg lg:text-xl">
            {description}
          </p>
        </div>

        <div className="w-full h-0.5 bg-gradient-to-r from-white to-secondary" />

        <div className="flex flex-wrap items-center justify-center w-full gap-4 lg:justify-between">
          <div className="flex items-center gap-4">
            <FaPlayCircle />
            <h1 className="text-base">Jelajahi Profil Kami</h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrganisasiBanner;
