"use client";

import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Image,
  Chip,
} from "@heroui/react";
import { FaEye } from "react-icons/fa";
import { IoCalendarOutline } from "react-icons/io5";
import CountUp from "react-countup";
import Link from "next/link";
import { useEffect, useState } from "react";

import { Article } from "@/types/blog";
import { formatDate } from "@/helpers/date";

type ArtikelCardProps = {
  data: Article[];
  limit?: number;
};

const SingleArticleCard: React.FC<ArtikelCardProps> = ({ data, limit }) => {
  const [isLaptop, setIsLaptop] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsLaptop(window.innerWidth >= 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const itemsToRender = limit
    ? isLaptop
      ? data.slice(1, limit + 1)
      : data.slice(0, limit)
    : isLaptop
      ? data.slice(1)
      : data;

  return (
    <>
      {itemsToRender.map((item) => (
        <Card
          key={item.id}
          className="flex flex-col h-full gap-4 p-4 transition-transform group rounded-2xl"
          shadow="md"
        >
          <CardHeader className="relative p-0">
            <div className="relative w-full overflow-hidden h-42 md:h-50 rounded-xl">
              <Image
                alt={item.title}
                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                height="100%"
                src={item.thumbnail?.url || "/images/desa-placeholder.webp"}
                width="100%"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/50 to-transparent" />

              <div className="absolute bottom-0 z-10 right-5">
                <span className="flex items-center gap-1 p-2 text-xs text-white bg-white/30 rounded-t-xl">
                  <FaEye />{" "}
                  <CountUp duration={2} end={item.views || 0} start={0} />{" "}
                  Dilihat
                </span>
              </div>
            </div>
          </CardHeader>

          <CardBody className="flex flex-col gap-3 p-0">
            <div className="flex flex-wrap gap-2 text-primary">
              <Chip color="primary" size="sm" variant="flat">
                {item.category?.name}
              </Chip>
            </div>

            <Link key={item.id} href={`/berita/${item.slug}`}>
              <h3 className="text-lg font-semibold text-gray-700 hover:text-primary">
                {item.title}
              </h3>
            </Link>
          </CardBody>

          <CardFooter className="relative flex items-center gap-2 p-1">
            <IoCalendarOutline />
            <p className="text-xs italic text-default-400">
              {formatDate(item.publishedAt || "")}
            </p>
          </CardFooter>
        </Card>
      ))}
    </>
  );
};

export default SingleArticleCard;
