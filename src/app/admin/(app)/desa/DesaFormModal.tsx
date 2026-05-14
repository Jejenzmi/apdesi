"use client";

import { useState, useEffect } from "react";
import { FiX } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import ImageUploader from "../ImageUploader";

interface Desa {
  id: number;
  name: string;
  slug?: string;
  province: string;
  regency: string;
  district: string;
  postalCode?: string | null;
  population?: number | null;
  area?: number | null;
  foundedYear?: number | null;
  villageHead?: string | null;
  description?: any | null;
  latitude?: number | null;
  longitude?: number | null;
  publishedAt: string | null;
  thumbnail?: { id: number; url: string } | null;
}

function blocksToText(blocks: any): string {
  if (!blocks || !Array.isArray(blocks)) return "";
  return blocks.map((b: any) => b.children?.map((c: any) => c.text ?? "").join("") ?? "").join("\n");
}

function textToBlocks(text: string): any[] | null {
  const trimmed = text.trim();
  if (!trimmed) return null;
  return trimmed.split("\n").map((line) => ({
    type: "paragraph",
    children: [{ type: "text", text: line }],
  }));
}

interface Props {
  item?: Desa;
  onClose: () => void;
  onSaved: () => void;
}

export default function DesaFormModal({ item, onClose, onSaved }: Props) {
  const isEdit = !!item;
  const [form, setForm] = useState({
    name: item?.name ?? "",
    slug: item?.slug ?? "",
    province: item?.province ?? "",
    regency: item?.regency ?? "",
    district: item?.district ?? "",
    postalCode: item?.postalCode ?? "",
    population: item?.population ? String(item.population) : "",
    area: item?.area ? String(item.area) : "",
    foundedYear: item?.foundedYear ? String(item.foundedYear) : "",
    villageHead: item?.villageHead ?? "",
    latitude: item?.latitude ? String(item.latitude) : "",
    longitude: item?.longitude ? String(item.longitude) : "",
    publishedAt: item?.publishedAt ? item.publishedAt.slice(0, 16) : "",
  });
  const [description, setDescription] = useState<string>(blocksToText(item?.description));
  const [thumbnailId, setThumbnailId] = useState<number | null>(item?.thumbnail?.id ?? null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(item?.thumbnail?.url ?? null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit || !item?.id) return;
    adminApi.get(`admin/desa/${item.id}`).then(({ data: res }) => {
      const d = res.data ?? res;
      if (d.description) setDescription(blocksToText(d.description));
      if (d.thumbnail) { setThumbnailId(d.thumbnail.id); setThumbnailUrl(d.thumbnail.url); }
      setForm((f) => ({
        ...f,
        postalCode: d.postalCode ?? f.postalCode,
        area: d.area ? String(d.area) : f.area,
        foundedYear: d.foundedYear ? String(d.foundedYear) : f.foundedYear,
      }));
    }).catch(() => {});
  }, [isEdit, item?.id]);

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload: any = {
        name: form.name,
        slug: form.slug || undefined,
        province: form.province,
        regency: form.regency,
        district: form.district,
        postalCode: form.postalCode || undefined,
        population: form.population ? Number(form.population) : undefined,
        area: form.area ? Number(form.area) : undefined,
        foundedYear: form.foundedYear ? Number(form.foundedYear) : undefined,
        villageHead: form.villageHead || undefined,
        description: textToBlocks(description),
        latitude: form.latitude ? Number(form.latitude) : undefined,
        longitude: form.longitude ? Number(form.longitude) : undefined,
        thumbnailId: thumbnailId ?? undefined,
        publishedAt: form.publishedAt ? new Date(form.publishedAt).toISOString() : null,
      };
      if (isEdit) {
        await adminApi.put(`admin/desa/${item!.id}`, payload);
      } else {
        await adminApi.post("admin/desa", payload);
      }
      onSaved();
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menyimpan");
    } finally {
      setSaving(false);
    }
  };

  const Field = ({ label, id, ...props }: { label: string; id: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input {...props} id={id} value={form[id as keyof typeof form] as string} onChange={set(id)} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-base font-bold text-gray-900">{isEdit ? "Edit Desa" : "Tambah Desa"}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><FiX size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <Field label="Nama Desa *" id="name" required />
            </div>
            <Field label="Slug (opsional)" id="slug" placeholder="nama-desa-otomatis" />
            <Field label="Kepala Desa" id="villageHead" />
          </div>

          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-1">Lokasi Administratif</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Provinsi *" id="province" required />
            <Field label="Kab/Kota *" id="regency" required />
            <Field label="Kecamatan *" id="district" required />
            <Field label="Kode Pos" id="postalCode" />
          </div>

          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-1">Data Desa</p>
          <div className="grid grid-cols-3 gap-3">
            <Field label="Jumlah Penduduk" id="population" type="number" />
            <Field label="Luas (ha)" id="area" type="number" step="0.01" />
            <Field label="Tahun Berdiri" id="foundedYear" type="number" min="1900" max="2099" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Deskripsi Desa</label>
            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tuliskan informasi umum tentang desa ini..."
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
            />
            <p className="text-xs text-gray-400 mt-1">Gunakan baris baru untuk membuat paragraf baru.</p>
          </div>

          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-1">Koordinat (opsional)</p>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Latitude" id="latitude" type="number" step="any" />
            <Field label="Longitude" id="longitude" type="number" step="any" />
          </div>

          <ImageUploader
            label="Foto Thumbnail Desa"
            value={thumbnailId}
            previewUrl={thumbnailUrl}
            onChange={(id, url) => { setThumbnailId(id); setThumbnailUrl(url); }}
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Terbit</label>
            <input type="datetime-local" value={form.publishedAt} onChange={set("publishedAt")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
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
