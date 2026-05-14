"use client";

import React, { useRef, useState } from "react";
import Slider from "react-slick";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import { Button } from "@heroui/react";
import { FiArrowRightCircle } from "react-icons/fi";
import { MdFormatQuote } from "react-icons/md";
import { BsBoxes } from "react-icons/bs";
import Link from "next/link";
import Image from "next/image";

import { Member } from "@/types/member";

const TeamCarousel = ({ struktur }: { struktur: Member[] }) => {
  const sliderRef = useRef<Slider>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const limit = struktur.length;

  const nextSlide = (currentSlide + 1) % limit;

  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    swipe: false,
    autoplay: true,
    autoplaySpeed: 3000,
    draggable: false,
    afterChange: (i: number) => setCurrentSlide(i),
  };

  return (
    <div className="relative">
      <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <h2
            className="text-2xl font-bold text-gray-800"
            data-aos="fade-right"
          >
            <span className="text-black">#Tim</span>
            <span className="text-primary">APDESIMerahPutih</span>
          </h2>
        </div>

        <div className="flex items-center gap-4" data-aos="fade">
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

        <div
          className="flex items-center gap-4 text-center md:items-end md:text-right"
          data-aos="fade-left"
        >
          <p>Struktur organisasi APDESI Merah Putih</p>
          <span className="text-primary">
            <BsBoxes size={32} />
          </span>
        </div>
      </div>

      <Slider ref={sliderRef} {...settings}>
        {struktur.map((item, index) => (
          <div key={item.id} className="w-full py-8">
            <div className="grid items-end justify-between grid-cols-1 gap-9 md:grid-cols-12">
              <div className="flex md:col-span-5">
                <div className="relative flex items-center justify-center overflow-hidden text-center text-white w-[520px] h-[384px] rounded-xl bg-gradient-to-br from-primary to-secondary">
                  <Image
                    fill
                    alt={item.name}
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    src={item.photo?.url || "/images/desa-placeholder.webp"}
                  />
                </div>
              </div>

              <div className="flex flex-col items-center gap-10 text-center lg:items-start md:col-span-5 md:text-left">
                <p className="text-5xl rotate-180">
                  <MdFormatQuote />
                </p>

                <p className="text-2xl font-medium leading-snug text-gray-800 md:text-3xl">
                  {item.quote}
                </p>

                <div className="flex items-center gap-2">
                  <p className="font-semibold text-primary">{item.name}</p>
                  <span>|</span>
                  <p>{item.position}</p>
                </div>

                <div className="flex items-end justify-center w-full text-right lg:justify-end">
                  <span className="text-4xl font-bold text-highlight">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  /
                  <span className="text-lg">
                    {String(struktur.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <div className="lg:items-end md:col-span-2">
                <div className="flex flex-col items-center gap-8">
                  <Link href="/struktur-organisasi">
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

                  <div className="relative items-center justify-center hidden h-40 overflow-hidden text-center text-white w-46 lg:flex rounded-xl bg-gradient-to-br from-primary to-secondary">
                    <Image
                      fill
                      alt={struktur[nextSlide].name}
                      className="object-cover"
                      sizes="200px"
                      src={struktur[nextSlide].photo?.url || "/images/desa-placeholder.webp"}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TeamCarousel;
