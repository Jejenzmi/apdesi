"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRightLong, FaChevronRight, FaEye } from "react-icons/fa6";
import { FaRegCalendarAlt } from "react-icons/fa";
import { LuDot } from "react-icons/lu";

import Button from "@/components/button";
import { Article } from "@/types/blog";
import { formatDate } from "@/helpers/date";

const BeritaBanner = ({ berita }: { berita: Article[] }) => {
  const latestArticle = berita[0];
  const nextArticles = berita.slice(1, 3);

  return (
    <div className="relative w-full lg:h-[50rem]">
      <div className="absolute inset-0 w-full h-full">
        <Image
          fill
          alt={latestArticle.title}
          className="object-cover"
          sizes="100vw"
          src={latestArticle.thumbnail?.url || "/images/desa-placeholder.webp"}
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 flex flex-col items-start justify-center h-[40rem] lg:h-full md:h-[35rem] sm:h-[30rem] px-4 text-left text-white utils-container">
        <div className="absolute flex items-center w-full gap-4 text-sm top-1/6 left-4">
          <Link href="/">
            <h1 className="text-white/60 hover:text-white">Beranda</h1>
          </Link>
          <h2>
            <FaChevronRight />
          </h2>
          <p className="font-semibold">Berita</p>
        </div>

        <div className="flex flex-col items-center gap-6 text-center lg:text-left lg:items-start">
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white lg:text-base">
            <div className="flex items-center gap-2">
              <span className="text-3xl leading-none text-orange-400">
                <LuDot />
              </span>
              <p className="font-semibold text-orange-400">Berita Terbaru</p>
            </div>

            <div className="flex items-center gap-2">
              <FaRegCalendarAlt className="text-xl text-white" />
              <p>{formatDate(latestArticle.publishedAt || "")}</p>
            </div>

            <div className="flex items-center gap-2">
              <FaEye className="text-xl text-white" />
              <p>{latestArticle.views} Melihat</p>
            </div>
          </div>

          <h1 className="max-w-4xl text-3xl font-semibold md:text-4xl lg:text-5xl line-clamp-2">
            {latestArticle.title}
          </h1>

          <p className="max-w-3xl text-base md:text-lg lg:text-xl text-white/90 line-clamp-2">
            {latestArticle.excerpt || "Tidak ada deskripsi untuk artikel ini."}
          </p>

          <Link href={`/berita/${latestArticle.slug}`}>
            <Button
              className="mt-2 text-white bg-gradient-to-r from-primary to-secondary w-fit md:mt-4 lg:mt-6"
              endContent={<FaArrowRightLong size={12} />}
              radius="full"
            >
              Baca Selengkapnya
            </Button>
          </Link>
        </div>

        <div className="absolute flex-col hidden gap-2 p-4 text-left text-white transition bg-white border-2 border-b-0 border-r-0 rounded-none cursor-pointer bottom-2 md:bottom-4 lg:bottom-0 right-4 lg:flex rounded-t-2xl border-white/60 w-fit shadow-[0_-2px_10px_rgba(255,255,255,0.8)]">
          <div className="grid w-full grid-cols-2 gap-4 divide-gray-400 divide-x-1">
            {nextArticles.map((item) => (
              <Link
                key={item.id}
                className="flex items-center justify-center gap-4 hover:opacity-80"
                href={`/berita/${item.slug}`}
              >
                <div className="relative w-16 h-16 overflow-hidden rounded-lg">
                  <Image
                    fill
                    alt={item.title}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    src={item.thumbnail?.url || "/images/desa-placeholder.webp"}
                  />
                </div>
                <div className="flex flex-col text-sm text-gray-700 w-44">
                  <div className="flex items-center gap-2 text-gray-500">
                    <FaRegCalendarAlt />
                    <p>{formatDate(item.publishedAt || "")}</p>
                  </div>
                  <p className="font-medium line-clamp-2">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeritaBanner;
