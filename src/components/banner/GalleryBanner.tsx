"use client";

import React from "react";
import { IoArrowDownCircleOutline } from "react-icons/io5";
import Image from "next/image";
import { FaChevronRight } from "react-icons/fa6";
import Link from "next/link";

import Button from "@/components/button";
import { useScroll } from "@/hooks/useScroll";

interface Props {
  title?: string;
  description?: string;
}

const GalleryBanner = ({
  title = "Galeri Kegiatan dan Publikasi APDESI Merah Putih",
  description = "Mengabadikan setiap langkah kami dalam mewujudkan APDESI Merah Putih yang informatif, transparan, dan berdaya melalui teknologi.",
}: Props) => {
  const scrollTo = useScroll("galeri-content", 120);

  return (
    <div className="relative w-full lg:h-[50rem]">
      <div className="absolute inset-0 w-full h-full">
        <Image
          fill
          alt="Galeri APDESI Merah Putih"
          className="object-cover"
          sizes="100vw"
          src="/images/apdesi-banner-1.webp"
        />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center h-[40rem] lg:h-full md:h-[35rem] sm:h-[30rem] px-4 text-center text-white utils-container">
        <div className="absolute flex items-center w-full gap-4 text-sm top-1/6 left-4">
          <Link href="/">
            <h1 className="text-white/60 hover:text-white">Beranda</h1>
          </Link>
          <h2>
            <FaChevronRight />
          </h2>
          <p className="font-semibold">Galeri</p>
        </div>

        <h1 className="max-w-4xl text-3xl font-semibold md:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="max-w-3xl mt-4 text-base md:text-lg lg:text-xl">
          {description}
        </p>

        <Button
          isIconOnly
          aria-label="Scroll Down"
          className="w-12 h-12 p-2 mt-8 text-3xl text-white transition animate-bounce bg-white/20 hover:bg-white/30"
          radius="full"
          onClick={scrollTo}
        >
          <IoArrowDownCircleOutline size={40} />
        </Button>
      </div>
    </div>
  );
};

export default GalleryBanner;
