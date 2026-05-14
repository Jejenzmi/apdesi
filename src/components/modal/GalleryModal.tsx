"use client";

import React from "react";
import Image from "next/image";
import { Modal, ModalContent, ModalBody, cn } from "@heroui/react";
import { IoCalendarOutline } from "react-icons/io5";

import { Gallery } from "@/types/gallery";

interface GalleryModalProps {
  selectedItem: Gallery | null;
  onClose: () => void;
}

export default function GalleryModal({
  selectedItem,
  onClose,
}: GalleryModalProps) {
  return (
    <Modal
      classNames={{
        base: "bg-white shadow-lg text-black rounded-2xl",
        body: "py-6 px-6",
        header: "text-2xl font-semibold",
        closeButton: cn(
          "absolute z-10 flex items-center justify-center w-9 h-9 top-4 right-4 rounded-full",
          "bg-white/40 backdrop-blur-sm border-2 border-gray-700 text-gray-700",
          "hover:bg-white/40 hover:scale-105 active:scale-95 transition-all duration-300",
          "cursor-pointer",
        ),
      }}
      isOpen={!!selectedItem}
      radius="lg"
      scrollBehavior="inside"
      size="4xl"
      onClose={onClose}
    >
      <ModalContent>
        {selectedItem && (
          <ModalBody className="relative p-0">
            <div className="object-cover w-full rounded-2xl h-130">
              <Image
                fill
                alt={selectedItem.title}
                className="rounded-2xl"
                src={selectedItem.media?.url || "/images/desa-placeholder.webp"}
              />
            </div>
            <div className="absolute bottom-0 w-full p-6">
              <div className="w-full h-full gap-2 p-6 text-white backdrop-blur-md bg-black/10 rounded-xl">
                <div className="flex flex-col items-start justify-start h-full gap-3 text-center">
                  <h3 className="text-2xl font-semibold">
                    {selectedItem.title}
                  </h3>
                  <div className="relative flex items-center gap-2 p-1">
                    <IoCalendarOutline />
                    <p className="text-sm">
                      {selectedItem.location}, {selectedItem.date}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ModalBody>
        )}
      </ModalContent>
    </Modal>
  );
}
