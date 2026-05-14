"use client";

import dynamic from "next/dynamic";

import { GisFeature } from "@/types/desa";

const GisMap = dynamic(() => import("./GisMap"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[500px] bg-gray-100 animate-pulse rounded-xl flex items-center justify-center">
      <span className="text-gray-400 text-sm">Memuat peta...</span>
    </div>
  ),
});

export default function GisMapWrapper(props: {
  features: GisFeature[];
  center?: [number, number];
  zoom?: number;
  height?: string;
}) {
  return <GisMap {...props} />;
}
