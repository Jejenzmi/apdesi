"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@heroui/react";

import PotensiCard from "@/components/card/PotensiCard";
import InteractiveControls from "@/components/pagination";
import { DesaPotensi, DesaPotensiList, PotensiType } from "@/types/desa";
import { Pagination } from "@/types";
import axios from "@/config/axios";

type Props = {
  initialData: DesaPotensiList;
};

const POTENSI_TYPES: { label: string; value: PotensiType | "" }[] = [
  { label: "Semua", value: "" },
  { label: "Pertanian", value: "PERTANIAN" },
  { label: "Pariwisata", value: "PARIWISATA" },
  { label: "Perikanan", value: "PERIKANAN" },
  { label: "Perkebunan", value: "PERKEBUNAN" },
  { label: "Kerajinan", value: "KERAJINAN" },
  { label: "Industri", value: "INDUSTRI" },
  { label: "Budaya", value: "BUDAYA" },
  { label: "Infrastruktur", value: "INFRASTRUKTUR" },
  { label: "Lainnya", value: "LAINNYA" },
];

export default function PotensiSection({ initialData }: Props) {
  const searchParams = useSearchParams();
  const [data, setData] = useState<DesaPotensi[]>(initialData.data ?? []);
  const [pagination, setPagination] = useState<Pagination>(
    initialData.meta?.pagination ?? {
      page: 1,
      pageCount: 1,
      pageSize: 12,
      total: 0,
    }
  );
  const [activeType, setActiveType] = useState<PotensiType | "">("");

  const page = Number(searchParams.get("page")) || 1;

  const getData = async () => {
    try {
      const params = new URLSearchParams();
      params.set("pageSize", "12");
      params.set("page", String(page));
      if (activeType) params.set("type", activeType);

      const { data: res }: { data: DesaPotensiList } = await axios.get(
        `potensi?${params.toString()}`
      );

      setData(res.data ?? []);
      setPagination(res.meta.pagination);
    } catch (err: any) {
      throw new Error(`HTTP error! Status: ${err?.status ?? "unknown"}`);
    }
  };

  useEffect(() => {
    getData();
  }, [page, activeType]);

  return (
    <div className="flex flex-col gap-8">
      {/* Type filter tabs */}
      <div className="flex flex-wrap gap-2" data-aos="fade-up">
        {POTENSI_TYPES.map((t) => (
          <Button
            key={t.value}
            size="sm"
            radius="full"
            variant={activeType === t.value ? "solid" : "bordered"}
            color={activeType === t.value ? "primary" : "default"}
            onClick={() => setActiveType(t.value)}
          >
            {t.label}
          </Button>
        ))}
      </div>

      {/* Grid */}
      {data.length > 0 ? (
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {data.map((potensi) => (
            <PotensiCard key={potensi.id} potensi={potensi} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 py-16 text-center">
          <div className="text-6xl">🌾</div>
          <h3 className="text-xl font-semibold text-gray-700">
            Tidak Ada Data Potensi
          </h3>
          <p className="text-gray-500">
            {activeType
              ? `Belum ada data potensi untuk kategori ini.`
              : "Belum ada data potensi desa yang tersedia."}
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
