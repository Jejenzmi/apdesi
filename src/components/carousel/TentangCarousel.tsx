"use client";

import React, { useRef } from "react";
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Button } from "@heroui/react";
import { FiArrowRightCircle } from "react-icons/fi";
import Link from "next/link";

import { RendererTentang } from "../render/tentang";

export default function TextCarousel({ content }: { content: any }) {
  const sliderRef = useRef<any>(null);

  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="relative flex flex-col w-full gap-6 lg:gap-8">
      <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="w-full h-1 rounded-full bg-primary/20 lg:w-full">
          <div
            className="h-1 transition-all duration-500 rounded-full bg-primary"
            style={{ width: `${100}%` }}
          />
        </div>

        <div className="flex items-center gap-2 mt-2 lg:gap-4 lg:mt-0">
          <Button
            isIconOnly
            color="primary"
            radius="full"
            variant="bordered"
            onClick={() => sliderRef.current?.slickPrev()}
          >
            <FaArrowLeft />
          </Button>
          <Button
            isIconOnly
            color="primary"
            radius="full"
            variant="bordered"
            onClick={() => sliderRef.current?.slickNext()}
          >
            <FaArrowRight />
          </Button>
        </div>
      </div>

      <Slider ref={sliderRef} {...settings}>
        <RendererTentang content={[content?.text[0]]} />
      </Slider>

      <div className="flex justify-center lg:justify-start">
        <Link href="/tentang-kami">
          <Button
            className="w-fit"
            color="primary"
            endContent={<FiArrowRightCircle size={16} />}
            radius="full"
            variant="bordered"
          >
            Lihat Selengkapnya
          </Button>
        </Link>
      </div>
    </div>
  );
}
