"use client";

import { useEffect, useState, useCallback } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff, FiStar } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import GalleryFormModal from "./GalleryFormModal";
import { useConfirm } from "../ConfirmDialog";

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

export default function AdminGalleriesPage() {
  const [data, setData] = useState<GalleryItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState<{ open: boolean; item?: GalleryItem }>({ open: false });
  const { confirm, Dialog } = useConfirm();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data: res } = await adminApi.get(`admin/galleries?page=${page}&pageSize=15`);
      setData(res.data);
      setTotal(res.meta?.pagination?.total ?? 0);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { load(); }, [load]);

  const togglePublish = async (id: number, isPublished: boolean, title: string) => {
    const ok = await confirm({
      title: isPublished ? "Batalkan Terbit?" : "Terbitkan Galeri?",
      message: isPublished
        ? `Galeri "${title}" akan dikembalikan ke status draft.`
        : `Galeri "${title}" akan dipublikasikan ke website.`,
      type: "info",
      confirmLabel: isPublished ? "Ya, Jadikan Draft" : "Ya, Terbitkan",
    });
    if (!ok) return;
    await adminApi.put(`admin/galleries/${id}/${isPublished ? "unpublish" : "publish"}`);
    load();
  };

  const remove = async (id: number, title: string) => {
    const ok = await confirm({
      title: "Hapus Galeri?",
      message: `Item galeri "${title}" akan dihapus permanen.`,
      type: "danger",
      confirmLabel: "Ya, Hapus",
    });
    if (!ok) return;
    await adminApi.delete(`admin/galleries/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Galeri</h1>
          <p className="text-sm text-gray-500">{total} total item</p>
        </div>
        <button
          onClick={() => setModal({ open: true })}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90"
        >
          <FiPlus size={16} /> Tambah Galeri
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-400">Memuat...</div>
        ) : data.length === 0 ? (
          <div className="p-10 text-center text-gray-400">Belum ada data galeri</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Judul</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Lokasi</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Tanggal</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Banner?</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">{item.title}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{item.location}</td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{item.date?.slice(0, 10)}</td>
                  <td className="px-4 py-3">
                    {item.isHeader ? <FiStar size={14} className="text-yellow-500" /> : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${item.publishedAt ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {item.publishedAt ? "Terbit" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => togglePublish(item.id, !!item.publishedAt, item.title)} className="text-gray-400 hover:text-primary transition-colors" title={item.publishedAt ? "Batalkan terbit" : "Terbitkan"}>
                        {item.publishedAt ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                      </button>
                      <button onClick={() => setModal({ open: true, item })} className="text-gray-400 hover:text-blue-600 transition-colors">
                        <FiEdit2 size={16} />
                      </button>
                      <button onClick={() => remove(item.id, item.title)} className="text-gray-400 hover:text-red-600 transition-colors">
                        <FiTrash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {total > 15 && (
        <div className="flex justify-center gap-2 mt-4">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 rounded border text-sm disabled:opacity-40">Sebelumnya</button>
          <span className="px-3 py-1 text-sm text-gray-600">Hal. {page}</span>
          <button disabled={page * 15 >= total} onClick={() => setPage(p => p + 1)} className="px-3 py-1 rounded border text-sm disabled:opacity-40">Berikutnya</button>
        </div>
      )}

      {Dialog}
      {modal.open && (
        <GalleryFormModal
          item={modal.item}
          onClose={() => setModal({ open: false })}
          onSaved={() => { setModal({ open: false }); load(); }}
        />
      )}
    </div>
  );
}
