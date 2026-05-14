"use client";

import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  cn,
  Image,
} from "@heroui/react";
import { FaRegFilePdf } from "react-icons/fa";

interface StrukturModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function StrukturModal({
  isOpen,
  onOpenChange,
}: StrukturModalProps) {
  const handleDownload = () => {
    const link = document.createElement("a");

    link.href = "/images/structure.png";
    link.download = "struktur-organisasi.png";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Modal
      classNames={{
        base: "bg-white shadow-lg text-black rounded-2xl",
        body: "py-6 px-6",
        header: "text-2xl font-semibold",
        closeButton: cn(
          "absolute z-10 flex items-center justify-center w-9 h-9 top-4 right-4 rounded-full",
          "bg-white/40 backdrop-blur-sm border-2 border-primary text-primary",
          "hover:bg-white/40 hover:scale-105 active:scale-95 transition-all duration-300",
          "cursor-pointer",
        ),
      }}
      isOpen={isOpen}
      radius="lg"
      scrollBehavior="inside"
      size="4xl"
      onOpenChange={onOpenChange}
    >
      <ModalContent>
        <>
          <ModalHeader>
            <h1 className="w-full text-xl font-bold text-center">
              Struktur Organisasi APDESI Merah Putih
            </h1>
          </ModalHeader>
          <ModalBody>
            <Image
              alt="Struktur Organisasi"
              className="object-contain w-full h-full rounded-lg"
              src="/images/structure.png"
            />
          </ModalBody>
          <ModalFooter className="flex justify-center">
            <Button
              color="secondary"
              radius="full"
              startContent={<FaRegFilePdf size={16} />}
              variant="bordered"
              onPress={handleDownload}
            >
              Unduh Struktur Organisasi
            </Button>
          </ModalFooter>
        </>
      </ModalContent>
    </Modal>
  );
}
