"use client";

import { Button } from "@heroui/react";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

import { Renderer } from "../render/detail-berita";

export default function VisiMisiCard({ visi, misi }: { visi: any; misi: any }) {
  const content = {
    visi: {
      text: visi,
      img: "/images/imagevisi.webp",
      alt: "Tim menyusun puzzle melambangkan Visi",
    },
    misi: {
      text: misi,
      img: "/images/imagemisi.jpg",
      alt: "Tim berdiskusi melambangkan Misi",
    },
  };

  const [activeTab, setActiveTab] = useState<"visi" | "misi">("visi");

  return (
    <section className="w-full overflow-hidden bg-gradient-to-r from-primary to-secondary">
      <div className="flex flex-col md:flex-row lg:h-140">
        <div className="relative z-10 flex flex-col justify-start w-full p-8 text-white md:w-7/12 md:p-16">
          <div className="flex gap-4 mb-12">
            <Button
              className={`py-1.5 px-6 rounded-xl font-bold transition-colors ${
                activeTab === "visi"
                  ? "bg-white text-red-700"
                  : "bg-transparent border-2 border-white text-white hover:bg-white/10"
              }`}
              onClick={() => setActiveTab("visi")}
            >
              Visi
            </Button>
            <Button
              className={`py-1.5 px-6 rounded-xl font-bold transition-colors ${
                activeTab === "misi"
                  ? "bg-white text-red-700"
                  : "bg-transparent border-2 border-white text-white hover:bg-white/10"
              }`}
              onClick={() => setActiveTab("misi")}
            >
              Misi
            </Button>
          </div>

          <div className="min-h-[120px] md:min-h-[240px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 30 }}
                initial={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <h2 className="mb-4 text-3xl font-bold">
                  {activeTab === "visi" ? "Visi" : "Misi"}
                </h2>
                <Renderer content={content[activeTab].text} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="w-full h-64 md:h-full md:w-5/12">
          <div className="relative h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0"
                exit={{ opacity: 0, scale: 1.05 }}
                initial={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
              >
                <Image
                  fill
                  alt={content[activeTab].alt}
                  className="object-cover w-full md:rounded-bl-full"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  src={content[activeTab].img}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
