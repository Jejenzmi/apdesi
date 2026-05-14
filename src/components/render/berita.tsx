"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import ArticleCard2 from "@/components/card/ArticleCard2";
import InteractiveControls from "@/components/pagination";
import { Article, Articles } from "@/types/blog";
import { Pagination } from "@/types";
import axios from "@/config/axios";

export default function ArticleSection() {
  const searchParams = useSearchParams();
  const [data, setData] = useState<Article[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    page: 0,
    pageCount: 0,
    pageSize: 0,
    total: 0,
  });

  const page = Number(searchParams.get("page")) || 1;

  const getData = async () => {
    try {
      const { data }: { data: Articles } = await axios.get(
        `articles?pageSize=6&page=${page}`,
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
    <div className="flex flex-col gap-8">
      <div
        className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <ArticleCard2 data={data} limit={9} />
      </div>

      <div className="flex justify-center gap-4">
        <Suspense fallback={<div>Memuat data...</div>}>
          <InteractiveControls pagination={pagination} />
        </Suspense>
      </div>
    </div>
  );
}
