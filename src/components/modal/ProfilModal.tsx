"use client";

import { Modal, ModalContent, ModalBody, cn, Image } from "@heroui/react";
import { MdFormatQuote } from "react-icons/md";

import { Member } from "@/types/member";

interface ProfilModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  member: Member | null;
}

export default function ProfilModal({
  isOpen,
  onOpenChange,
  member,
}: ProfilModalProps) {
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
      isOpen={isOpen}
      size="3xl"
      onOpenChange={onOpenChange} // callback terakhir
    >
      <ModalContent>
        <ModalBody className="p-4">
          <div className="flex flex-col items-center gap-6 lg:flex-row lg:items-start">
            <div className="relative flex-shrink-0 p-2 overflow-hidden rounded-xl">
              <div className="relative z-10 flex items-center justify-center p-2">
                <Image
                  alt={member?.name}
                  className="object-cover w-64 h-64 rounded-xl sm:w-72 sm:h-72 lg:w-80 lg:h-80"
                  src={member?.photo?.url || "/images/desa-placeholder.webp"}
                />
              </div>
            </div>

            <div className="flex flex-col max-w-full gap-3 text-left lg:max-w-xl">
              <p className="text-sm text-gray-600 sm:text-base">
                {member?.position}
              </p>
              <p className="text-xl font-bold sm:text-2xl text-highlight">
                {member?.name}
              </p>

              <div className="w-16 h-0.5 bg-gray-200 mt-2 mb-2" />

              <div className="flex justify-start">
                <MdFormatQuote className="text-4xl text-gray-400 rotate-180 sm:text-5xl" />
              </div>

              <p className="text-lg font-medium leading-snug text-gray-800 sm:text-xl">
                {member?.quote}
              </p>
            </div>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
