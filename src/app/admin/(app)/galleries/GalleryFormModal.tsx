"use client";

import { useState } from "react";
import { FiX } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import ImageUploader from "../ImageUploader";

interface GalleryItem {
  id: number;
  title: string;
  description?: string | null;
  location: string;
  date: string;
  isHeader: boolean;
  publishedAt: string | null;
  media?: { id: number; url: string } | null;
}

interface Props {
  item?: GalleryItem;
  onClose: () => void;
  onSaved: () => void;
}

export default function GalleryFormModal({ item, onClose, onSaved }: Props) {
  const isEdit = !!item;
  const [form, setForm] = useState({
    title: item?.title ?? "",
    description: item?.description ?? "",
    location: item?.location ?? "",
    date: item?.date?.slice(0, 10) ?? "",
    isHeader: item?.isHeader ?? false,
    publishedAt: item?.publishedAt ? item.publishedAt.slice(0, 16) : "",
  });
  const [mediaId, setMediaId] = useState<number | null>(item?.media?.id ?? null);
  const [mediaUrl, setMediaUrl] = useState<string | null>(item?.media?.url ?? null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload: any = {
        title: form.title,
        description: form.description || null,
        location: form.location,
        date: form.date,
        isHeader: form.isHeader,
        mediaId: mediaId ?? null,
        publishedAt: form.publishedAt ? new Date(form.publishedAt).toISOString() : null,
      };
      if (isEdit) {
        await adminApi.put(`admin/galleries/${item!.id}`, payload);
      } else {
        await adminApi.post("admin/galleries", payload);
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
          <h2 className="text-base font-bold text-gray-900">{isEdit ? "Edit Galeri" : "Tambah Galeri"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Judul *</label>
            <input required value={form.title} onChange={set("title")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi (ditampilkan di banner)</label>
            <textarea rows={2} value={form.description} onChange={set("description")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi *</label>
              <input required value={form.location} onChange={set("location")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal *</label>
              <input required type="date" value={form.date} onChange={set("date")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
          </div>

          <ImageUploader
            label="Foto Galeri"
            value={mediaId}
            previewUrl={mediaUrl}
            onChange={(id, url) => { setMediaId(id); setMediaUrl(url); }}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Terbit</label>
            <input type="datetime-local" value={form.publishedAt} onChange={set("publishedAt")} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isHeader} onChange={(e) => setForm(f => ({ ...f, isHeader: e.target.checked }))} className="w-4 h-4 accent-primary" />
            <span className="text-sm text-gray-700">Tampilkan sebagai Header/Banner Utama</span>
          </label>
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
