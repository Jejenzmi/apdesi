"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@heroui/react";
import { IoCalendarOutline } from "react-icons/io5";
import { FiArrowRightCircle } from "react-icons/fi";
import { FaArrowRight } from "react-icons/fa6";
import Link from "next/link";

import { Gallery } from "@/types/gallery";

interface GalleryCardProps {
  slide: Gallery;
  isHover?: boolean;
  showButton?: boolean;
}

export default function GalleryCard({
  slide,
  isHover = true,
  showButton = true,
}: GalleryCardProps) {
  return (
    <div className="relative overflow-hidden shadow-lg group rounded-2xl">
      <div className="h-[470px]">
        <Image
          fill
          alt={slide.title}
          className="object-cover w-full transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          src={slide.media?.url || "/images/desa-placeholder.webp"}
        />
      </div>

      <div
        className={`absolute bottom-0 w-full p-6 transition-all duration-500 ${
          isHover ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        } group-hover:opacity-0 group-hover:translate-y-4`}
      >
        <div className="flex flex-col gap-2 p-4 pt-32 text-white backdrop-blur-md bg-black/20 rounded-xl w-full mask-t-from-50%">
          <div className="flex items-start justify-between gap-4 text-left">
            <div className="flex flex-col justify-between gap-10">
              <h3 className="text-2xl font-semibold">{slide.title}</h3>
              <div className="relative flex items-center gap-2 p-1">
                <IoCalendarOutline />
                <p className="text-xs">
                  {slide.location}, {slide.date}
                </p>
              </div>
            </div>
            <Button
              isIconOnly
              className="text-white -rotate-45 bg-gradient-to-tr from-primary to-secondary"
              radius="full"
            >
              <FaArrowRight size={20} />
            </Button>
          </div>
        </div>
      </div>

      <div
        className={`absolute bottom-0 w-full h-full p-6 transition-all duration-500 ${
          isHover ? "opacity-0 translate-y-4" : "opacity-0 translate-y-4"
        } group-hover:opacity-100 group-hover:translate-y-0`}
      >
        <div className="gap-2 p-6 pt-40 h-full text-white backdrop-blur-md bg-black/20 rounded-xl w-full mask-t-from-50%">
          <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
            <h3 className="text-2xl font-semibold">{slide.title}</h3>
            <div className="relative flex items-center gap-2 p-1">
              <IoCalendarOutline />
              <p className="text-xs">
                {slide.location}, {slide.date}
              </p>
            </div>
            {showButton && (
              <Link href="/galeri">
                <Button
                  className="px-5 text-white bg-gradient-to-r from-primary to-secondary"
                  endContent={<FiArrowRightCircle size={18} />}
                  radius="full"
                >
                  Lihat Kegiatan
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
