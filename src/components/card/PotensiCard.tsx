import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardBody, CardFooter, CardHeader, Chip } from "@heroui/react";
import { GiFarmer, GiFishingBoat, GiForestCamp, GiHandSaw } from "react-icons/gi";
import { FaIndustry, FaRoad, FaLeaf, FaMask } from "react-icons/fa";
import { MdTour } from "react-icons/md";

import { DesaPotensi, PotensiType } from "@/types/desa";

type PotensiCardProps = {
  potensi: DesaPotensi;
};

type PotensiMeta = {
  label: string;
  color: "success" | "primary" | "secondary" | "warning" | "danger" | "default";
  icon: React.ReactNode;
  bgClass: string;
};

const POTENSI_MAP: Record<PotensiType, PotensiMeta> = {
  PERTANIAN: {
    label: "Pertanian",
    color: "success",
    icon: <GiFarmer size={14} />,
    bgClass: "bg-green-100 text-green-700",
  },
  PARIWISATA: {
    label: "Pariwisata",
    color: "primary",
    icon: <MdTour size={14} />,
    bgClass: "bg-blue-100 text-blue-700",
  },
  PERIKANAN: {
    label: "Perikanan",
    color: "secondary",
    icon: <GiFishingBoat size={14} />,
    bgClass: "bg-cyan-100 text-cyan-700",
  },
  PERKEBUNAN: {
    label: "Perkebunan",
    color: "success",
    icon: <GiForestCamp size={14} />,
    bgClass: "bg-lime-100 text-lime-700",
  },
  KERAJINAN: {
    label: "Kerajinan",
    color: "warning",
    icon: <GiHandSaw size={14} />,
    bgClass: "bg-orange-100 text-orange-700",
  },
  INDUSTRI: {
    label: "Industri",
    color: "default",
    icon: <FaIndustry size={14} />,
    bgClass: "bg-gray-100 text-gray-700",
  },
  BUDAYA: {
    label: "Budaya",
    color: "secondary",
    icon: <FaMask size={14} />,
    bgClass: "bg-purple-100 text-purple-700",
  },
  INFRASTRUKTUR: {
    label: "Infrastruktur",
    color: "default",
    icon: <FaRoad size={14} />,
    bgClass: "bg-slate-100 text-slate-700",
  },
  LAINNYA: {
    label: "Lainnya",
    color: "default",
    icon: <FaLeaf size={14} />,
    bgClass: "bg-neutral-100 text-neutral-700",
  },
};

const PotensiCard: React.FC<PotensiCardProps> = ({ potensi }) => {
  const imageUrl = potensi.thumbnail?.url || "/images/desa-placeholder.webp";
  const meta = POTENSI_MAP[potensi.type] ?? POTENSI_MAP["LAINNYA"];

  return (
    <Card
      className="flex flex-col h-full gap-0 transition-transform group rounded-2xl hover:-translate-y-1"
      shadow="md"
    >
      <CardHeader className="relative p-0">
        <div className="relative w-full overflow-hidden h-44 md:h-48 rounded-t-2xl">
          <Image
            alt={potensi.title}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            src={imageUrl}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

          <div className="absolute top-3 left-3">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${meta.bgClass}`}
            >
              {meta.icon}
              {meta.label}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardBody className="flex flex-col gap-2 p-4">
        <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary line-clamp-2">
          {potensi.title}
        </h3>

        <Chip color={meta.color} size="sm" variant="flat">
          {meta.label}
        </Chip>
      </CardBody>

      {potensi.desa && (
        <CardFooter className="px-4 pb-4 pt-0 border-t border-gray-100">
          <Link
            href={`/ensiklopedia/${potensi.desa.slug}`}
            className="text-xs text-primary hover:underline font-medium"
          >
            {potensi.desa.name}
          </Link>
        </CardFooter>
      )}
    </Card>
  );
};

export { POTENSI_MAP };
export default PotensiCard;
