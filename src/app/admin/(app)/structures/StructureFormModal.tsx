"use client";

import { useState } from "react";
import { FiX } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import ImageUploader from "../ImageUploader";

interface StructureItem {
  id: number;
  name: string;
  position: string;
  quote?: string;
  level: "DPP" | "DPD" | "DPC";
  region?: string | null;
  order: number;
  publishedAt: string | null;
  photo?: { id: number; url: string } | null;
}

interface Props {
  item?: StructureItem;
  onClose: () => void;
  onSaved: () => void;
}

export default function StructureFormModal({ item, onClose, onSaved }: Props) {
  const isEdit = !!item;
  const [form, setForm] = useState({
    name: item?.name ?? "",
    position: item?.position ?? "",
    quote: item?.quote ?? "",
    level: item?.level ?? "DPP",
    region: item?.region ?? "",
    order: item?.order ? String(item.order) : "1",
    publishedAt: item?.publishedAt ? item.publishedAt.slice(0, 16) : "",
  });
  const [photoId, setPhotoId] = useState<number | null>(item?.photo?.id ?? null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(item?.photo?.url ?? null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload: any = {
        name: form.name,
        position: form.position,
        quote: form.quote || "",
        level: form.level,
        region: form.region || null,
        order: Number(form.order),
        photoId: photoId ?? null,
        publishedAt: form.publishedAt ? new Date(form.publishedAt).toISOString() : null,
      };
      if (isEdit) {
        await adminApi.put(`admin/structures/${item!.id}`, payload);
      } else {
        await adminApi.post("admin/structures", payload);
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
          <h2 className="text-base font-bold text-gray-900">{isEdit ? "Edit Anggota" : "Tambah Anggota"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama *</label>
            <input required value={form.name} onChange={set("name")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jabatan *</label>
            <input required value={form.position} onChange={set("position")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kutipan / Motto</label>
            <textarea rows={2} value={form.quote} onChange={set("quote")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Level *</label>
              <select value={form.level} onChange={set("level")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                <option value="DPP">DPP – Dewan Pimpinan Pusat</option>
                <option value="DPD">DPD – Dewan Pimpinan Daerah</option>
                <option value="DPC">DPC – Dewan Pimpinan Cabang</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Urutan *</label>
              <input required type="number" min={1} value={form.order} onChange={set("order")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>
          {(form.level === "DPD" || form.level === "DPC") && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Wilayah (Provinsi / Kab/Kota)</label>
              <input value={form.region} onChange={set("region")} placeholder="Contoh: Jawa Barat / Kab. Bogor" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          )}

          <ImageUploader
            label="Foto Anggota"
            value={photoId}
            previewUrl={photoUrl}
            onChange={(id, url) => { setPhotoId(id); setPhotoUrl(url); }}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Terbit</label>
            <input type="datetime-local" value={form.publishedAt} onChange={set("publishedAt")} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={saving} className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 disabled:opacity-60">
              {saving ? "Menyimpan..." : "Simpan"}
            </button>
            <button type="button" onClick={onClose} className="flex-1 border border-gray-300 py-2 rounded-lg text-sm hover:bg-gray-50">
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
