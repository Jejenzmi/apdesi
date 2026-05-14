"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { GisFeature } from "@/types/desa";

// Fix Leaflet default icon issue in Next.js (CDN fallback for local missing icons)
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

type GisMapProps = {
  features: GisFeature[];
  center?: [number, number];
  zoom?: number;
  height?: string;
};

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const GisMap: React.FC<GisMapProps> = ({
  features,
  center = [-2.5, 118.0],
  zoom = 5,
  height = "500px",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Prevent double-init (React StrictMode remounts in dev)
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    const map = L.map(containerRef.current).setView(center, zoom);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    features.forEach((feature) => {
      if (feature.latitude != null && feature.longitude != null) {
        const marker = L.marker([feature.latitude, feature.longitude]);
        const parts: string[] = [
          `<strong style="font-size:13px">${escapeHtml(feature.name)}</strong>`,
        ];
        if (feature.featureType)
          parts.push(
            `<span style="font-size:11px;color:#6b7280;text-transform:capitalize">${escapeHtml(feature.featureType)}</span>`
          );
        if (feature.description)
          parts.push(`<p style="font-size:11px;margin:2px 0">${escapeHtml(feature.description)}</p>`);
        if (feature.desa)
          parts.push(
            `<span style="font-size:11px;font-weight:600;color:#e53e3e">${escapeHtml(feature.desa.name)}</span>`
          );
        marker.bindPopup(
          `<div style="display:flex;flex-direction:column;gap:2px">${parts.join("")}</div>`
        );
        marker.addTo(map);
      }

      if (feature.geoJson) {
        L.geoJSON(feature.geoJson, {
          style: { color: feature.color || "#e53e3e", weight: 2 },
        }).addTo(map);
      }
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [center?.[0], center?.[1], zoom, features]);

  return (
    <div
      ref={containerRef}
      style={{ height, width: "100%" }}
      className="rounded-xl z-0"
    />
  );
};

export default GisMap;
