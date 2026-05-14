"use client";

import React, { useRef, useState } from "react";
import { Button } from "@heroui/react";
import { FaChevronLeft, FaChevronRight, FaCirclePlay } from "react-icons/fa6";
import { IoArrowDownCircleOutline } from "react-icons/io5";
import { motion, AnimatePresence } from "framer-motion";
import Slider from "react-slick";
import Image from "next/image";

import { BannerData, bannerVideo, IBanner } from "@/constants/carousel-data";
import { useScroll } from "@/hooks/useScroll";
import VideoModal from "@/components/modal/VideoModal";

const BannerCarousel = ({ data }: { data: IBanner[] }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    swipe: false,
    autoplay: true,
    autoplaySpeed: 5000,
    draggable: false,
    pauseOnHover: true,
    afterChange: (i: number) => setCurrentSlide(i),
  };

  const scrollTo = useScroll("about", 120);

  return (
    <>
      <div className="relative">
        <Slider ref={sliderRef} {...settings}>
          {data.map((slide, index) => (
            <div
              key={slide.id}
              className="relative w-full lg:h-[50rem]"
              style={{ minHeight: "15rem" }}
            >
              <div className="relative w-full h-[40rem] lg:h-full md:h-[35rem] sm:h-[30rem]">
                <Image
                  fill
                  alt={slide.title}
                  className="object-cover"
                  sizes="100vw"
                  src={slide.image}
                  unoptimized={typeof slide.image === "string"}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-black opacity-40" />
              </div>

              <div className="absolute inset-0 z-10 flex flex-col items-center justify-end h-full gap-4 px-4 pt-20 pb-40 text-center text-white lg:text-left lg:items-start md:gap-6 lg:gap-8 utils-container">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={index}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center text-center lg:items-start lg:text-left"
                    exit={{ opacity: 0, y: -10 }}
                    initial={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  >
                    <h2 className="max-w-full text-2xl font-semibold md:text-3xl lg:text-5xl md:max-w-2xl lg:max-w-3xl">
                      {slide.title}
                    </h2>
                    <p className="max-w-full mt-2 text-base md:text-lg lg:text-xl md:max-w-3xl lg:max-w-3xl">
                      {slide.description}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex flex-col items-center gap-2 lg:flex-row md:gap-4 lg:gap-6">
                  <div className="text-sm font-bold md:text-base lg:text-lg">
                    <span>{String(currentSlide + 1).padStart(2, "0")}</span>/
                    <span>{String(BannerData.length).padStart(2, "0")}</span>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      isIconOnly
                      className="w-10 h-10 text-white border-2 border-r-0 md:w-12 md:h-12 bg-white/30 border-white/50"
                      radius="full"
                      variant="bordered"
                      onClick={() => sliderRef.current?.slickPrev()}
                    >
                      <FaChevronLeft />
                    </Button>
                    <Button
                      isIconOnly
                      className="w-10 h-10 text-white border-2 border-r-0 md:w-12 md:h-12 bg-white/30 border-white/50"
                      radius="full"
                      variant="bordered"
                      onClick={() => sliderRef.current?.slickNext()}
                    >
                      <FaChevronRight />
                    </Button>
                  </div>
                </div>

                <Button
                  className="hidden mt-2 text-white bg-gradient-to-r from-primary to-secondary w-fit md:mt-4 lg:mt-6"
                  radius="full"
                  startContent={<IoArrowDownCircleOutline size={18} />}
                  onClick={scrollTo}
                >
                  Jelajahi Sekarang
                </Button>

                {/* <Card
                  isPressable
                  className="absolute rounded-none hidden bottom-2 md:bottom-4 border-r-0 lg:bottom-0 right-4 lg:flex flex-col gap-2 p-4 md:p-6 text-left text-white border-2 border-b-0 rounded-t-3xl border-white/60 bg-white/10 w-[90%] md:w-80 lg:w-90 cursor-pointer hover:bg-white/20 transition"
                  onPress={() => setIsOpen(true)}
                >
                  <FaCirclePlay size={28} />
                  <p className="text-sm font-semibold md:text-base lg:text-lg">
                    Perjalanan Menuju Pemerintahan Desa Digital
                  </p>
                  <p className="text-xs md:text-sm lg:text-sm">
                    Bersama APDESI Merah Putih, kami mendorong tata kelola
                    pemerintahan desa yang terbuka, transparan, dan terintegrasi
                    melalui inovasi digital.
                  </p>
                </Card> */}

                {/* <Button
                  className="flex text-white border bg-white/30 border-white/50 w-fit lg:hidden"
                  radius="full"
                  startContent={<FaCirclePlay size={20} />}
                  variant="bordered"
                  onClick={() => setIsOpen(true)}
                >
                  Putar Sekarang
                </Button> */}
              </div>
            </div>
          ))}
        </Slider>
      </div>

      <VideoModal
        isOpen={isOpen}
        videoUrl={bannerVideo}
        onOpenChange={setIsOpen}
      />
    </>
  );
};

export default BannerCarousel;
