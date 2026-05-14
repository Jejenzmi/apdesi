"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@heroui/react";
import { RiSearchLine } from "react-icons/ri";

import DesaCard from "@/components/card/DesaCard";
import InteractiveControls from "@/components/pagination";
import { DesaEntry, DesaEntries } from "@/types/desa";
import { Pagination } from "@/types";
import axios from "@/config/axios";

type Props = {
  initialData: DesaEntries;
};

export default function EnsiklopediaSection({ initialData }: Props) {
  const searchParams = useSearchParams();
  const [data, setData] = useState<DesaEntry[]>(initialData.data ?? []);
  const [pagination, setPagination] = useState<Pagination>(
    initialData.meta?.pagination ?? {
      page: 1,
      pageCount: 1,
      pageSize: 12,
      total: 0,
    }
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [searchInput, setSearchInput] = useState("");

  const page = Number(searchParams.get("page")) || 1;

  const getData = async () => {
    try {
      const params = new URLSearchParams();
      params.set("pageSize", "12");
      params.set("page", String(page));
      if (searchQuery) params.set("search", searchQuery);

      const { data: res }: { data: DesaEntries } = await axios.get(
        `desa?${params.toString()}`
      );

      setData(res.data ?? []);
      setPagination(res.meta.pagination);
    } catch (err: any) {
      throw new Error(`HTTP error! Status: ${err?.status ?? "unknown"}`);
    }
  };

  useEffect(() => {
    getData();
  }, [page, searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(searchInput);
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Search bar */}
      <form onSubmit={handleSearch} className="flex items-center gap-3 max-w-xl">
        <Input
          isClearable
          placeholder="Cari nama desa, kecamatan, atau kabupaten..."
          value={searchInput}
          variant="bordered"
          radius="full"
          startContent={<RiSearchLine className="text-gray-400" />}
          onChange={(e) => setSearchInput(e.target.value)}
          onClear={() => {
            setSearchInput("");
            setSearchQuery("");
          }}
          className="w-full"
        />
      </form>

      {/* Grid */}
      {data.length > 0 ? (
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {data.map((desa) => (
            <DesaCard key={desa.id} desa={desa} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <div className="text-6xl">🏘️</div>
          <h3 className="text-xl font-semibold text-gray-700">
            Tidak Ada Data Desa
          </h3>
          <p className="text-gray-500">
            {searchQuery
              ? `Tidak ditemukan hasil untuk "${searchQuery}".`
              : "Belum ada data desa yang tersedia."}
          </p>
        </div>
      )}

      {/* Pagination */}
      {pagination.pageCount > 1 && (
        <div className="flex justify-center gap-4">
          <Suspense fallback={<div>Memuat...</div>}>
            <InteractiveControls pagination={pagination} />
          </Suspense>
        </div>
      )}
    </div>
  );
}
