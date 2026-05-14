"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
import { AiOutlineSignature } from "react-icons/ai";
import {
  FaChevronRight,
  FaEye,
  FaFacebookF,
  FaInstagram,
  FaLink,
  FaXTwitter,
} from "react-icons/fa6";

import { Renderer } from "../render/detail-berita";

// import ArticleCard2 from "@/components/card/ArticleCard2";
// import ARTICLE_DATA from "@/data/article.json";

import AosInit from "@/components/aos";
import { Article } from "@/types/blog";

export default function BeritaDetailContent({ article }: { article: Article }) {
  const [copied, setCopied] = useState(false);
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCurrentUrl(window.location.href);
    }
  }, []);

  const handleShare = (platform: string) => {
    const encodedTitle = encodeURIComponent(article.title);
    const encodedUrl = encodeURIComponent(currentUrl);

    let shareUrl = "";

    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;
        break;
      case "instagram":
        alert("Instagram tidak mendukung share langsung melalui web.");

        return;
    }
    window.open(shareUrl, "_blank");
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert("Gagal menyalin tautan.");
    }
  };

  const socials = [
    { icon: <FaFacebookF />, platform: "facebook" },
    { icon: <FaXTwitter />, platform: "twitter" },
    { icon: <FaInstagram />, platform: "instagram" },
  ];

  return (
    <section className="flex flex-col gap-10 overflow-hidden">
      <AosInit>
        <div className="relative w-full lg:h-[40rem]">
          <div className="absolute inset-0 w-full h-full">
            <Image
              fill
              alt={article.title}
              className="object-cover"
              sizes="100vw"
              src={article.thumbnail?.url || "/images/desa-placeholder.webp"}
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>

          <div className="relative z-10 flex flex-col items-center justify-center h-[40rem] lg:h-full md:h-[35rem] sm:h-[30rem] px-4 text-center text-white utils-container">
            <div className="absolute flex items-center w-full gap-4 text-sm top-1/6 left-4">
              <Link className="text-white/60 hover:text-white" href="/">
                Beranda
              </Link>
              <FaChevronRight />
              <Link className="text-white/60 hover:text-white" href="/berita">
                Berita
              </Link>
              <FaChevronRight />
              <p className="font-semibold line-clamp-1">{article.title}</p>
            </div>

            <div className="flex flex-col items-center gap-6">
              <h1 className="max-w-4xl text-3xl font-semibold md:text-4xl max-md:line-clamp-2 lg:text-5xl">
                {article.title}
              </h1>

              <p className="max-w-3xl text-base md:text-lg lg:text-xl text-white/90 max-md:line-clamp-2">
                {article.excerpt || "Tidak ada deskripsi untuk artikel ini."}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 text-base text-white">
                <div className="flex items-center gap-2">
                  <span className="text-3xl leading-none text-orange-400">
                    •
                  </span>
                  <p className="font-semibold text-orange-400">
                    Berita Terkini
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <AiOutlineSignature className="text-xl text-white" />
                  <p>APDESI Merah Putih</p>
                </div>

                <div className="flex items-center gap-2">
                  <FaEye className="text-xl text-white" />
                  <p>{article.views} Melihat</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Konten Artikel */}
        <div className="flex flex-col gap-8 px-4 utils-container">
          <div className="w-full h-full flex items-center justify-center">
            <div className="px-[20px] md:max-w-[748px] lg:max-w-[1004px] w-full xl:max-w-[1240px]  h-full">
              <Renderer content={article.content || []} />
            </div>
          </div>
        </div>

        {/* Share & Artikel Terkait */}
        <div className="flex flex-col gap-4 px-4 utils-container">
          <h1 className="text-xl font-semibold">Bagikan</h1>
          <div className="flex items-center gap-4">
            {socials.map((social, index) => (
              <Button
                key={index}
                isIconOnly
                className="text-white bg-gradient-to-br from-primary to-secondary hover:opacity-90"
                radius="md"
                onClick={() => handleShare(social.platform)}
              >
                {social.icon}
              </Button>
            ))}

            <Button
              isIconOnly
              className="text-white bg-gradient-to-br from-primary to-secondary hover:opacity-90"
              radius="md"
              onClick={handleCopyLink}
            >
              <FaLink />
            </Button>

            {copied && (
              <span className="text-base text-success animate-fade-in">
                Link disalin!
              </span>
            )}
          </div>
        </div>

        {/* <section className="flex flex-col gap-10 px-4 py-4 utils-container">
          <div className="flex flex-col items-center justify-between w-full gap-6 text-center lg:flex-row lg:text-left">
            <h1 className="text-xl font-semibold text-gray-800 lg:text-2xl w-80">
              Berita Terkait Lainnya
            </h1>
            <div className="w-full h-0.5 bg-primary" />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <ArticleCard2 data={ARTICLE_DATA} limit={3} />
          </div>
        </section> */}
      </AosInit>
    </section>
  );
}
