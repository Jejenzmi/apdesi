import React from "react";
import { Metadata } from "next";

import { getGisMapFeatures, getMultipleSettings } from '@/app/action';

import GisBanner from "@/components/banner/GisBanner";
import GisMapWrapper from "@/components/map/GisMapWrapper";
import AosInit from "@/components/aos";
import { GisFeature } from "@/types/desa";

export const metadata: Metadata = {
  title: "Peta Desa",
  description:
    "Visualisasi peta interaktif seluruh desa di Indonesia beserta fitur-fitur geografis, infrastruktur, dan potensi wilayah berbasis GIS.",
};

export default async function GisPage() {
  let features: GisFeature[] = [];

  const [bannerSettings] = await Promise.all([
    getMultipleSettings(["banner_gis_title", "banner_gis_subtitle", "banner_gis_description"]),
  ]);

  try {
    const result = await getGisMapFeatures();
    features = result?.data ?? [];
  } catch {
    features = [];
  }

  return (
    <div className="relative flex flex-col gap-8 overflow-hidden lg:gap-12">
      <AosInit>
        <section className="relative overflow-x-hidden">
          <GisBanner
            title={bannerSettings.banner_gis_title || undefined}
            subtitle={bannerSettings.banner_gis_subtitle || undefined}
            description={bannerSettings.banner_gis_description || undefined}
          />
        </section>

        <section className="flex flex-col gap-10 px-4 pb-12 utils-container">
          <div
            className="flex flex-col items-center justify-between w-full gap-6 text-center lg:flex-row"
            data-aos="fade-up"
          >
            <h1
              className="w-64 text-2xl font-semibold text-gray-800"
              data-aos="fade-right"
            >
              Peta Desa Interaktif
            </h1>
            <div className="w-full h-0.5 bg-primary" data-aos="fade" />
          </div>

          {/* Map */}
          <div data-aos="fade-up" data-aos-delay="100">
            <GisMapWrapper features={features} height="600px" />
          </div>

          {/* Features list */}
          {features.length > 0 && (
            <div className="flex flex-col gap-6" data-aos="fade-up" data-aos-delay="200">
              <h2 className="text-xl font-semibold text-gray-800">
                Daftar Fitur Geografis
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                  <div
                    key={feature.id}
                    className="flex flex-col gap-2 p-4 border border-gray-200 rounded-2xl hover:border-primary/40 hover:bg-primary/5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: feature.color || "#e53e3e" }}
                      />
                      <h3 className="font-semibold text-gray-800 line-clamp-1">
                        {feature.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 rounded-full capitalize">
                        {feature.featureType}
                      </span>
                      {feature.desa && (
                        <span className="text-xs text-primary font-medium">
                          {feature.desa.name}
                        </span>
                      )}
                    </div>

                    {feature.description && (
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {feature.description}
                      </p>
                    )}

                    {feature.latitude != null && feature.longitude != null && (
                      <p className="text-xs text-gray-400">
                        {feature.latitude.toFixed(4)}, {feature.longitude.toFixed(4)}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {features.length === 0 && (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <div className="text-6xl">🗺️</div>
              <h3 className="text-xl font-semibold text-gray-700">
                Belum Ada Data Peta
              </h3>
              <p className="text-gray-500 max-w-md">
                Data fitur geografis belum tersedia. Silakan cek kembali nanti.
              </p>
            </div>
          )}
        </section>
      </AosInit>
    </div>
  );
}
