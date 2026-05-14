"use client";

import React from "react";
import { Pagination } from "@heroui/react";
import { useRouter, useSearchParams } from "next/navigation";

import { Pagination as IPagination } from "@/types";

const InteractiveControls = ({ pagination }: { pagination: IPagination }) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get("page")) || 1;

  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams);

    params.set("page", page.toString());

    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="flex flex-wrap items-center justify-center w-full gap-4">
      <Pagination
        showControls
        page={currentPage}
        radius="full"
        total={pagination.pageCount}
        onChange={handlePageChange}
      />
      {/* <Select
        aria-label="Gallery Filters"
        className="max-w-40"
        labelPlacement="outside"
        placeholder="Menampilkan"
        radius="full"
      >
        <SelectItem key="9">9</SelectItem>
        <SelectItem key="18">18</SelectItem>
        <SelectItem key="28">28</SelectItem>
      </Select> */}
      <h1 className="text-base">dari {pagination.total} data</h1>
    </div>
  );
};

export default InteractiveControls;
