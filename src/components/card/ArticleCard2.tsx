"use client";

import { Card, CardHeader, CardBody, Image } from "@heroui/react";
import { FaRegCalendarAlt } from "react-icons/fa";
import Link from "next/link";

import { Article } from "@/types/blog";
import { formatDate } from "@/helpers/date";

type ArtikelCardProps = {
  data: Article[];
  limit?: number;
};

const SingleArticleCard: React.FC<ArtikelCardProps> = ({ data, limit }) => {
  const itemsToRender = limit ? data.slice(0, limit) : data;

  return (
    <>
      {itemsToRender.map((item) => (
        <Card
          key={item.id}
          className="relative flex flex-col h-full gap-4 p-0 pb-32 transition-transform border-0 shadow-none group rounded-2xl"
        >
          <CardHeader className="relative p-0">
            <div className="relative w-full overflow-hidden h-42 md:h-72 rounded-xl">
              <Image
                alt={item.title}
                className="object-fill w-full transition-transform duration-500 group-hover:scale-105"
                height="100%"
                src={item.thumbnail?.url || "/images/desa-placeholder.webp"}
                width="100%"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 to-transparent" />
            </div>
          </CardHeader>

          <CardBody className="absolute bottom-0 flex flex-col gap-3 -left-4">
            <div className="z-10 flex flex-col gap-2 p-4 ml-1 bg-white shadow h-50 rounded-xl min-h-40">
              <div className="flex items-center gap-4 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <span className="text-3xl leading-none text-orange-400">
                    •
                  </span>
                  <p className="font-semibold text-orange-400">Berita</p>
                </div>

                <div className="flex items-center gap-2">
                  <FaRegCalendarAlt className="" />
                  <p>{formatDate(item.publishedAt || "")}</p>
                </div>
              </div>

              <Link key={item.id} href={`/berita/${item.slug}`}>
                <h3 className="text-xl font-semibold text-gray-700 hover:text-primary line-clamp-2">
                  {item.title}
                </h3>
              </Link>
              <p className="text-base text-gray-700 line-clamp-2">
                {item.excerpt}
              </p>
            </div>
          </CardBody>
        </Card>
      ))}
    </>
  );
};

export default SingleArticleCard;
