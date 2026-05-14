"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { FiUploadCloud, FiX } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";

interface Props {
  label?: string;
  value: number | null;
  previewUrl?: string | null;
  onChange: (mediaId: number | null, url: string | null) => void;
}

const ACCEPT = ".jpg,.jpeg,.png";
const ACCEPT_MIME = ["image/jpeg", "image/png"];

export default function ImageUploader({ label, value, previewUrl, onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(previewUrl ?? null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);

  const upload = async (file: File) => {
    if (!ACCEPT_MIME.includes(file.type)) {
      setError("Hanya file JPG/JPEG/PNG yang diperbolehkan");
      return;
    }

    setUploading(true);
    setError("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const { data } = await adminApi.post("admin/media/upload", formData);
      const media = data.data ?? data;
      setPreview(media.url);
      onChange(media.id, media.url);
    } catch {
      setError("Upload gagal. Coba lagi.");
    } finally {
      setUploading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) upload(file);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) upload(file);
  };

  const handleRemove = () => {
    setPreview(null);
    onChange(null, null);
  };

  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      )}

      {preview ? (
        /* ── Preview ── */
        <div className="relative w-full aspect-video max-h-48 rounded-xl overflow-hidden border border-gray-200 bg-gray-50 group">
          <Image
            src={preview}
            alt="Preview"
            fill
            sizes="(max-width: 640px) 100vw, 50vw"
            className="object-cover"
          />
          <button
            type="button"
            onClick={handleRemove}
            className="absolute top-2 right-2 bg-black/60 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
            title="Hapus foto"
          >
            <FiX size={14} />
          </button>
          <div className="absolute bottom-0 inset-x-0 bg-black/40 text-white text-[10px] text-center py-1 opacity-0 group-hover:opacity-100 transition-opacity">
            Klik × untuk ganti foto
          </div>
        </div>
      ) : (
        /* ── Drop zone ── */
        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center gap-2 w-full py-8 rounded-xl border-2 border-dashed cursor-pointer transition-colors ${
            dragging
              ? "border-primary bg-primary/5"
              : "border-gray-300 bg-gray-50 hover:border-primary hover:bg-primary/5"
          } ${uploading ? "pointer-events-none opacity-60" : ""}`}
        >
          {uploading ? (
            <>
              <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <p className="text-xs text-gray-500">Mengunggah...</p>
            </>
          ) : (
            <>
              <FiUploadCloud size={28} className="text-gray-400" />
              <p className="text-sm font-medium text-gray-600">Klik atau seret foto ke sini</p>
              <p className="text-xs text-gray-400">JPG, JPEG, PNG</p>
            </>
          )}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={handleFileChange}
      />

      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
