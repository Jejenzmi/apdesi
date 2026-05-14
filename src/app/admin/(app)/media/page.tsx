"use client";

import { useEffect, useState, useCallback } from "react";
import { FiUpload, FiTrash2, FiCopy, FiCheck } from "react-icons/fi";
import Image from "next/image";
import { adminApi } from "@/lib/adminApi";
import { useConfirm } from "../ConfirmDialog";

interface Media {
  id: number;
  name: string;
  url: string;
  mime: string;
  size: number;
  width?: number | null;
  height?: number | null;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [data, setData] = useState<Media[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState<number | null>(null);
  const { confirm, Dialog } = useConfirm();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data: res } = await adminApi.get(`admin/media?page=${page}&pageSize=24`);
      setData(res.data);
      setTotal(res.meta?.pagination?.total ?? 0);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { load(); }, [load]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const form = new FormData();
      form.append("file", file);
      await adminApi.post("admin/media/upload", form);
      load();
    } catch {
      alert("Upload gagal");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (id: number, name: string) => {
    const ok = await confirm({
      title: "Hapus Media?",
      message: `File "${name}" akan dihapus permanen.`,
      type: "danger",
      confirmLabel: "Ya, Hapus",
    });
    if (!ok) return;
    await adminApi.delete(`admin/media/${id}`);
    load();
  };

  const copyId = (id: number) => {
    navigator.clipboard.writeText(String(id));
    setCopied(id);
    setTimeout(() => setCopied(null), 1500);
  };

  const isImage = (mime: string) => mime.startsWith("image/");

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Media</h1>
          <p className="text-sm text-gray-500">{total} total file</p>
        </div>
        <label className={`flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer hover:bg-primary/90 ${uploading ? "opacity-60 pointer-events-none" : ""}`}>
          <FiUpload size={16} /> {uploading ? "Mengunggah..." : "Upload File"}
          <input type="file" className="hidden" onChange={handleUpload} accept="image/*,video/*,.pdf" />
        </label>
      </div>

      {loading ? (
        <div className="p-10 text-center text-gray-400">Memuat...</div>
      ) : data.length === 0 ? (
        <div className="p-10 text-center text-gray-400">Belum ada media</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {data.map((item) => (
            <div key={item.id} className="group relative bg-white border border-gray-100 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
                {isImage(item.mime) ? (
                  <Image
                    src={item.url}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 50vw, 17vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="text-center p-2">
                    <p className="text-xs text-gray-400 font-mono uppercase">{item.mime.split("/")[1]}</p>
                  </div>
                )}
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-700 truncate">{item.name}</p>
                <p className="text-[10px] text-gray-400">ID: {item.id} · {(item.size / 1024).toFixed(0)} KB</p>
              </div>
              <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => copyId(item.id)}
                  title="Salin ID"
                  className="bg-white/90 border border-gray-200 rounded-md p-1 text-gray-600 hover:text-primary shadow-sm"
                >
                  {copied === item.id ? <FiCheck size={12} /> : <FiCopy size={12} />}
                </button>
                <button
                  onClick={() => handleDelete(item.id, item.name)}
                  title="Hapus"
                  className="bg-white/90 border border-gray-200 rounded-md p-1 text-gray-600 hover:text-red-600 shadow-sm"
                >
                  <FiTrash2 size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {total > 24 && (
        <div className="flex justify-center gap-2 mt-6">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 rounded border text-sm disabled:opacity-40">Sebelumnya</button>
          <span className="px-3 py-1 text-sm text-gray-600">Hal. {page}</span>
          <button disabled={page * 24 >= total} onClick={() => setPage(p => p + 1)} className="px-3 py-1 rounded border text-sm disabled:opacity-40">Berikutnya</button>
        </div>
      )}

      {Dialog}
    </div>
  );
}
