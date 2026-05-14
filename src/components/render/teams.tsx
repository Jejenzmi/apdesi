"use client";

import { Suspense, useEffect, useState } from "react";
import { Image, useDisclosure } from "@heroui/react";
import { FiArrowRight } from "react-icons/fi";
import { useSearchParams, useRouter, usePathname } from "next/navigation";

import InteractiveControls from "@/components/pagination";
import ProfilModal from "@/components/modal/ProfilModal";
import { Member, Members, OrgLevel } from "@/types/member";
import axios from "@/config/axios";
import { Pagination } from "@/types";

const LEVELS: { key: OrgLevel; label: string; desc: string }[] = [
  { key: "DPP", label: "DPP", desc: "Dewan Pimpinan Pusat" },
  { key: "DPD", label: "DPD", desc: "Dewan Pimpinan Daerah" },
  { key: "DPC", label: "DPC", desc: "Dewan Pimpinan Cabang" },
];

export default function TeamSection() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [data, setData] = useState<Member[]>([]);
  const [pagination, setPagination] = useState<Pagination>({
    page: 0, pageCount: 0, pageSize: 0, total: 0,
  });

  const activeLevel = (searchParams.get("level") as OrgLevel) || "DPP";
  const page = Number(searchParams.get("page")) || 1;

  const getData = async () => {
    try {
      const { data: res }: { data: Members } = await axios.get(
        `structures?pageSize=12&page=${page}&level=${activeLevel}`
      );
      setData(res.data);
      setPagination(res.meta.pagination);
    } catch (err: any) {
      throw new Error(`HTTP error! Status: ${err?.status ?? "unknown"}`);
    }
  };

  useEffect(() => {
    getData();
  }, [page, activeLevel]);

  const setLevel = (level: OrgLevel) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("level", level);
    params.delete("page");
    router.push(`${pathname}?${params.toString()}`);
  };

  const activeInfo = LEVELS.find((l) => l.key === activeLevel);

  return (
    <div className="flex flex-col gap-8">
      {/* Tab selector */}
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-2 p-1 bg-gray-100 rounded-full">
          {LEVELS.map((lvl) => (
            <button
              key={lvl.key}
              onClick={() => setLevel(lvl.key)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeLevel === lvl.key
                  ? "bg-primary text-white shadow-md"
                  : "text-gray-600 hover:text-primary"
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500">{activeInfo?.desc}</p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {data.map((member) => (
          <div
            key={member.id}
            className="relative flex flex-col items-end justify-end w-full overflow-hidden text-white shadow-lg cursor-pointer h-72 group rounded-2xl"
            role="button"
            tabIndex={0}
            onClick={() => { setSelectedMember(member); onOpen(); }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                setSelectedMember(member); onOpen();
              }
            }}
          >
            <div className="absolute inset-0 -z-10 bg-gradient-to-br opacity-90 from-primary to-[#6F1111]" />
            <div className="absolute inset-0 flex justify-center w-full h-full overflow-hidden -z-10">
              <Image
                alt={member.name}
                className="object-cover object-center w-full h-full transition-transform duration-500 opacity-60 group-hover:scale-105"
                src={member.photo?.url || "/images/desa-placeholder.webp"}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent -z-10" />

            <div className="relative z-10 w-full p-4 text-left transition-all duration-300 group-hover:bg-black/20 backdrop-blur-sm">
              {/* Badge DPD/DPC region */}
              {member.region && (
                <span className="inline-block mb-1 px-2 py-0.5 text-[10px] font-semibold bg-white/20 rounded-full">
                  {member.region}
                </span>
              )}
              <h3 className="text-sm font-semibold leading-tight line-clamp-2">{member.name}</h3>
              <p className="text-xs text-white/80">{member.position}</p>
              <div className="flex justify-end mt-2">
                <div className="flex items-center justify-center w-8 h-8 text-white transition-transform duration-300 -rotate-45 rounded-full bg-white/30 hover:scale-110 group-hover:rotate-0">
                  <FiArrowRight size={16} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {data.length === 0 && (
        <div className="flex flex-col items-center gap-3 py-16 text-center text-gray-400">
          <p className="text-4xl">🏛️</p>
          <p className="text-lg font-semibold">Belum ada data {activeLevel}</p>
        </div>
      )}

      <Suspense fallback={<div>Memuat pagination...</div>}>
        {pagination.pageCount > 1 && (
          <InteractiveControls pagination={pagination} />
        )}
      </Suspense>

      <ProfilModal
        isOpen={isOpen}
        member={selectedMember}
        onOpenChange={onOpenChange}
      />
    </div>
  );
}
