import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardBody, CardFooter, CardHeader, Chip } from "@heroui/react";
import { FaUsers, FaMapMarkedAlt } from "react-icons/fa";

import { DesaEntry } from "@/types/desa";

type DesaCardProps = {
  desa: DesaEntry;
};

const DesaCard: React.FC<DesaCardProps> = ({ desa }) => {
  const imageUrl = desa.thumbnail?.url || "/images/desa-placeholder.webp";

  return (
    <Link href={`/ensiklopedia/${desa.slug}`} className="block h-full">
      <Card
        className="flex flex-col h-full gap-0 transition-transform group rounded-2xl hover:-translate-y-1"
        shadow="md"
      >
        <CardHeader className="relative p-0">
          <div className="relative w-full overflow-hidden h-44 md:h-48 rounded-t-2xl">
            <Image
              alt={desa.name}
              className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              src={imageUrl}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </CardHeader>

        <CardBody className="flex flex-col gap-3 p-4">
          <div className="flex flex-wrap gap-2">
            <Chip color="primary" size="sm" variant="flat">
              {desa.province}
            </Chip>
            <Chip color="secondary" size="sm" variant="flat">
              {desa.regency}
            </Chip>
          </div>

          <h3 className="text-lg font-semibold text-gray-800 group-hover:text-primary line-clamp-2">
            {desa.name}
          </h3>

          <p className="text-sm text-gray-500">{desa.district}</p>
        </CardBody>

        <CardFooter className="flex items-center gap-4 px-4 pb-4 pt-0 border-t border-gray-100">
          {desa.population != null && (
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <FaUsers className="text-primary" />
              <span>{desa.population.toLocaleString("id-ID")} jiwa</span>
            </div>
          )}
          {desa.area != null && (
            <div className="flex items-center gap-1.5 text-xs text-gray-600">
              <FaMapMarkedAlt className="text-primary" />
              <span>{desa.area.toLocaleString("id-ID")} km²</span>
            </div>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
};

export default DesaCard;
