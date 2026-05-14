"use client";

import React from "react";
import { Modal, ModalContent, ModalBody, cn } from "@heroui/react";

interface VideoModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  videoUrl: string;
}

export default function VideoModal({
  isOpen,
  onOpenChange,
  videoUrl,
}: VideoModalProps) {
  const videoId = videoUrl.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/,
  )?.[1];

  return (
    <Modal
      backdrop="blur"
      className="bg-black/80"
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
      isOpen={isOpen}
      size="5xl"
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        <ModalBody className="p-0">
          <div className="relative w-full aspect-video">
            {videoId ? (
              <iframe
                allowFullScreen
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                className="w-full h-full rounded-xl"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
                title="Video"
              />
            ) : (
              <p className="p-6 text-center text-white">
                URL video tidak valid.
              </p>
            )}
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
