"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import { useConfirm } from "../ConfirmDialog";

interface Article {
  id: number;
  title: string;
  slug: string;
  publishedAt: string | null;
  createdAt: string;
  author?: { username: string } | null;
  category?: { name: string } | null;
}

export default function AdminArticlesPage() {
  const [data, setData] = useState<Article[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const { confirm, Dialog } = useConfirm();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data: res } = await adminApi.get(`admin/articles?page=${page}&pageSize=15`);
      setData(res.data);
      setTotal(res.meta?.pagination?.total ?? 0);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { load(); }, [load]);

  const togglePublish = async (id: number, isPublished: boolean, title: string) => {
    const ok = await confirm({
      title: isPublished ? "Batalkan Terbit?" : "Terbitkan Artikel?",
      message: isPublished
        ? `Artikel "${title}" akan dikembalikan ke status draft.`
        : `Artikel "${title}" akan dipublikasikan ke website.`,
      type: "info",
      confirmLabel: isPublished ? "Ya, Jadikan Draft" : "Ya, Terbitkan",
    });
    if (!ok) return;
    await adminApi.put(`admin/articles/${id}/${isPublished ? "unpublish" : "publish"}`);
    load();
  };

  const remove = async (id: number, title: string) => {
    const ok = await confirm({
      title: "Hapus Artikel?",
      message: `Artikel "${title}" akan dihapus permanen dan tidak dapat dipulihkan.`,
      type: "danger",
      confirmLabel: "Ya, Hapus",
    });
    if (!ok) return;
    await adminApi.delete(`admin/articles/${id}`);
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Artikel</h1>
          <p className="text-sm text-gray-500">{total} total artikel</p>
        </div>
        <Link
          href="/admin/articles/new"
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90"
        >
          <FiPlus size={16} /> Tambah Artikel
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-400">Memuat...</div>
        ) : data.length === 0 ? (
          <div className="p-10 text-center text-gray-400">Belum ada artikel</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Judul</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Kategori</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Penulis</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900 max-w-xs truncate">{item.title}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{item.category?.name || "—"}</td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{item.author?.username || "—"}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${item.publishedAt ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {item.publishedAt ? "Terbit" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <button
                        onClick={() => togglePublish(item.id, !!item.publishedAt, item.title)}
                        title={item.publishedAt ? "Batalkan terbit" : "Terbitkan"}
                        className="text-gray-400 hover:text-primary transition-colors"
                      >
                        {item.publishedAt ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                      </button>
                      <Link href={`/admin/articles/${item.id}`} className="text-gray-400 hover:text-blue-600 transition-colors">
                        <FiEdit2 size={16} />
                      </Link>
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
    </div>
  );
}
