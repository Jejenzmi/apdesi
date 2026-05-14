"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import GalleryCard from "@/components/card/GalleryCard";
import GalleryModal from "@/components/modal/GalleryModal";
import InteractiveControls from "@/components/pagination";
import { Pagination } from "@/types";
import { Galleries, Gallery } from "@/types/gallery";
import axios from "@/config/axios";

export default function GallerySection() {
  const [selectedItem, setSelectedItem] = React.useState<Gallery | null>(null);

  const searchParams = useSearchParams();
  const [data, setData] = useState<Gallery[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    page: 0,
    pageCount: 0,
    pageSize: 0,
    total: 0,
  });

  const handleCardClick = (item: Gallery) => {
    setSelectedItem(item);
  };

  const closeModal = () => setSelectedItem(null);

  const page = Number(searchParams.get("page")) || 1;

  const getData = async () => {
    try {
      const { data }: { data: Galleries } = await axios.get(
        `galleries?pageSize=6&page=${page}`,
      );

      setData(data.data);
      setPagination(data.meta.pagination);
    } catch (err: any) {
      throw new Error(`HTTP error! Status: ${err?.status ?? "unknown"}`);
    }
  };

  useEffect(() => {
    getData();
  }, [page]);

  return (
    <Suspense fallback={<div>Memuat data...</div>}>
      <div className="flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((item) => (
            <button
              key={item.id}
              className="block text-left"
              onClick={() => handleCardClick(item)}
            >
              <GalleryCard isHover={false} showButton={false} slide={item} />
            </button>
          ))}
        </div>

        <div className="flex justify-center gap-4">
          <InteractiveControls pagination={pagination} />
        </div>

        <GalleryModal selectedItem={selectedItem} onClose={closeModal} />
      </div>
    </Suspense>
  );
}
