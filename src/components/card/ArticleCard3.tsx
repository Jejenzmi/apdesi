"use client";

import React from "react";
import { Button } from "@heroui/react";
import { FaRegCalendarAlt, FaArrowRight } from "react-icons/fa";
import Link from "next/link";

interface AricleCard3Props {
  id: number | string;
  slug: string;
  title: string;
  description: string;
  category: { name: string }[];
  date: string;
}

const AricleCard3: React.FC<AricleCard3Props> = ({
  id,
  slug,
  title,
  description,
  category,
  date,
}) => {
  return (
    <div
      key={id}
      className="flex items-end justify-between bg-white border border-gray-100 shadow-md hover:shadow-lg rounded-xl"
    >
      <div className="flex flex-col gap-2 p-4 transition-all">
        <Link key={id} href={`/berita/${slug}`}>
          <h3 className="text-base font-semibold text-gray-800 line-clamp-2 hover:text-primary">
            {title}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 line-clamp-2">{description}</p>

        <div className="flex items-center justify-start gap-4 text-sm text-gray-600">
          <div className="flex items-center gap-2">
            <span className="text-xl leading-none text-orange-400">•</span>
            <p className="font-semibold text-orange-400">{category[0]?.name}</p>
          </div>
          <div className="flex items-center gap-1 text-gray-400">
            <FaRegCalendarAlt className="text-xs text-primary" />
            <p className="text-xs">{date}</p>
          </div>
        </div>
      </div>

      <Link key={id} href={`/berita/${slug}`}>
        <Button
          isIconOnly
          className="m-4 text-white bg-gradient-to-tr from-primary to-secondary"
          radius="full"
        >
          <FaArrowRight size={16} />
        </Button>
      </Link>
    </div>
  );
};

export default AricleCard3;
