"use client";

import { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import ImageUploader from "../ImageUploader";
import { PotensiType } from "@/types/desa";

const POTENSI_TYPES: { value: PotensiType; label: string }[] = [
  { value: "PERTANIAN", label: "Pertanian" },
  { value: "PERKEBUNAN", label: "Perkebunan" },
  { value: "PERIKANAN", label: "Perikanan" },
  { value: "PARIWISATA", label: "Pariwisata" },
  { value: "KERAJINAN", label: "Kerajinan" },
  { value: "INDUSTRI", label: "Industri" },
  { value: "BUDAYA", label: "Budaya" },
  { value: "INFRASTRUKTUR", label: "Infrastruktur" },
  { value: "LAINNYA", label: "Lainnya" },
];

function blocksToText(blocks: any): string {
  if (!blocks || !Array.isArray(blocks)) return "";
  return blocks
    .map((b: any) => b.children?.map((c: any) => c.text ?? "").join("") ?? "")
    .join("\n");
}

function textToBlocks(text: string): any[] | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  return trimmed.split("\n").map((line) => ({
    type: "paragraph",
    children: [{ type: "text", text: line }],
  }));
}

interface Potensi {
  id: number;
  type: PotensiType;
  title: string;
  description?: any | null;
  publishedAt?: string | null;
  thumbnail?: { id: number; url: string } | null;
  desa?: { id: number; name: string } | null;
}

interface DesaOption {
  id: number;
  name: string;
}

interface Props {
  item?: Potensi;
  onClose: () => void;
  onSaved: () => void;
}

export default function PotensiFormModal({ item, onClose, onSaved }: Props) {
  const isEdit = !!item;
  const [type, setType] = useState<PotensiType>(item?.type ?? "PERTANIAN");
  const [title, setTitle] = useState(item?.title ?? "");
  const [description, setDescription] = useState(blocksToText(item?.description));
  const [desaId, setDesaId] = useState<number | "">(item?.desa?.id ?? "");
  const [publishedAt, setPublishedAt] = useState(item?.publishedAt ? item.publishedAt.slice(0, 16) : "");
  const [thumbnailId, setThumbnailId] = useState<number | null>(item?.thumbnail?.id ?? null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(item?.thumbnail?.url ?? null);
  const [desaOptions, setDesaOptions] = useState<DesaOption[]>([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    adminApi.get("admin/desa?pageSize=200&sort=name&order=asc").then(({ data: res }) => {
      setDesaOptions(res.data ?? []);
    }).catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!desaId) { setError("Pilih desa terlebih dahulu"); return; }
    setSaving(true);
    setError("");
    try {
      const payload = {
        type,
        title,
        description: textToBlocks(description),
        desaId: Number(desaId),
        thumbnailId: thumbnailId ?? undefined,
        publishedAt: publishedAt ? new Date(publishedAt).toISOString() : null,
      };
      if (isEdit) {
        await adminApi.put(`admin/potensi/${item!.id}`, payload);
      } else {
        await adminApi.post("admin/potensi", payload);
      }
      onSaved();
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menyimpan");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-bold text-gray-900">
            {isEdit ? "Edit Potensi Desa" : "Tambah Potensi Desa"}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <FiX size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Desa *</label>
            <select
              required
              value={desaId}
              onChange={(e) => setDesaId(e.target.value ? Number(e.target.value) : "")}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">-- Pilih Desa --</option>
              {desaOptions.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Potensi *</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as PotensiType)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {POTENSI_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Judul *</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="cth. Budidaya Padi Organik"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Jelaskan potensi ini secara singkat..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
            />
          </div>

          <ImageUploader
            label="Foto Potensi"
            value={thumbnailId}
            previewUrl={thumbnailUrl}
            onChange={(id, url) => { setThumbnailId(id); setThumbnailUrl(url); }}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Terbit</label>
            <input
              type="datetime-local"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 disabled:opacity-60"
            >
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 border border-gray-300 py-2 rounded-lg text-sm hover:bg-gray-50"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
