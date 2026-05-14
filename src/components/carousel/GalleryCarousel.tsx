"use client";

import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Button } from "@heroui/react";

import GalleryCard from "@/components/card/GalleryCard";
import { Gallery } from "@/types/gallery";

export default function InfoCarousel({ galeri }: { galeri: Gallery[] }) {
  const sliderRef = useRef<Slider>(null);
  const [, setCurrentSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow,
    slidesToScroll: 1,
    swipe: true,
    autoplay: true,
    autoplaySpeed: 3000,
    draggable: true,
    afterChange: (index: number) => setCurrentSlide(index),
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, slidesToScroll: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, slidesToScroll: 1 },
      },
    ],
  };

  const handleResize = () => {
    const width = window.innerWidth;

    if (width < 768) setSlidesToShow(1);
    else if (width < 1024) setSlidesToShow(2);
    else setSlidesToShow(3);
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="relative flex flex-col w-full gap-6">
      <Slider ref={sliderRef} {...settings}>
        {galeri.map((slide) => (
          <div key={slide.id} className="px-3">
            <GalleryCard slide={slide} />
          </div>
        ))}
      </Slider>

      <div className="flex flex-col items-center justify-between w-full gap-6 px-4 text-center lg:flex-row lg:text-left">
        <div className="flex items-center justify-center gap-4">
          <Button
            isIconOnly
            className="text-white border-white hover:bg-white/10"
            radius="full"
            variant="bordered"
            onClick={() => sliderRef.current?.slickPrev()}
          >
            <FaArrowLeft />
          </Button>
          <Button
            isIconOnly
            className="text-white border-white hover:bg-white/10"
            radius="full"
            variant="bordered"
            onClick={() => sliderRef.current?.slickNext()}
          >
            <FaArrowRight />
          </Button>
        </div>

        <div className="max-w-xl mx-auto lg:mx-0">
          <p className="text-sm leading-relaxed text-gray-200 md:text-base lg:text-lg">
            Dokumentasi berbagai kegiatan, sosialisasi, dan inovasi digital yang
            <span className="hidden lg:inline">
              <br />
            </span>
            dilaksanakan oleh APDESI Merah Putih.
          </p>
          <p className="hidden mt-2 text-xs text-gray-400">
            Menampilkan <strong>{slidesToShow}</strong> slide per layar saat ini
          </p>
        </div>
      </div>
    </div>
  );
}
