"use client";

import { useEffect, useState, useCallback } from "react";
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import StructureFormModal from "./StructureFormModal";
import { useConfirm } from "../ConfirmDialog";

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

const LEVELS = ["DPP", "DPD", "DPC"] as const;

export default function AdminStructuresPage() {
  const [data, setData] = useState<StructureItem[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState<{ open: boolean; item?: StructureItem }>({ open: false });
  const { confirm, Dialog } = useConfirm();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data: res } = await adminApi.get(`admin/structures?page=${page}&pageSize=20`);
      setData(res.data);
      setTotal(res.meta?.pagination?.total ?? 0);
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => { load(); }, [load]);

  const togglePublish = async (id: number, isPublished: boolean, name: string) => {
    const ok = await confirm({
      title: isPublished ? "Batalkan Terbit?" : "Terbitkan Anggota?",
      message: isPublished
        ? `Data "${name}" akan dikembalikan ke status draft.`
        : `Data "${name}" akan ditampilkan di halaman struktur organisasi.`,
      type: "info",
      confirmLabel: isPublished ? "Ya, Jadikan Draft" : "Ya, Terbitkan",
    });
    if (!ok) return;
    await adminApi.put(`admin/structures/${id}/${isPublished ? "unpublish" : "publish"}`);
    load();
  };

  const remove = async (id: number, name: string) => {
    const ok = await confirm({
      title: "Hapus Anggota?",
      message: `"${name}" akan dihapus dari struktur organisasi secara permanen.`,
      type: "danger",
      confirmLabel: "Ya, Hapus",
    });
    if (!ok) return;
    await adminApi.delete(`admin/structures/${id}`);
    load();
  };

  const levelBadge = (level: string) => {
    const map: Record<string, string> = {
      DPP: "bg-blue-100 text-blue-700",
      DPD: "bg-purple-100 text-purple-700",
      DPC: "bg-green-100 text-green-700",
    };
    return map[level] ?? "bg-gray-100 text-gray-700";
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Struktur Organisasi</h1>
          <p className="text-sm text-gray-500">{total} total anggota</p>
        </div>
        <button
          onClick={() => setModal({ open: true })}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90"
        >
          <FiPlus size={16} /> Tambah Anggota
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-400">Memuat...</div>
        ) : data.length === 0 ? (
          <div className="p-10 text-center text-gray-400">Belum ada data struktur</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Nama</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden sm:table-cell">Jabatan</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Level</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden lg:table-cell">Wilayah</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600 hidden md:table-cell">Urutan</th>
                <th className="text-left px-4 py-3 font-semibold text-gray-600">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {data.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{item.name}</td>
                  <td className="px-4 py-3 text-gray-500 hidden sm:table-cell">{item.position}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${levelBadge(item.level)}`}>{item.level}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 hidden lg:table-cell">{item.region || "—"}</td>
                  <td className="px-4 py-3 text-gray-500 hidden md:table-cell">{item.order}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${item.publishedAt ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {item.publishedAt ? "Terbit" : "Draft"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => togglePublish(item.id, !!item.publishedAt, item.name)} className="text-gray-400 hover:text-primary transition-colors" title={item.publishedAt ? "Batalkan terbit" : "Terbitkan"}>
                        {item.publishedAt ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                      </button>
                      <button onClick={() => setModal({ open: true, item })} className="text-gray-400 hover:text-blue-600 transition-colors">
                        <FiEdit2 size={16} />
                      </button>
                      <button onClick={() => remove(item.id, item.name)} className="text-gray-400 hover:text-red-600 transition-colors">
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

      {total > 20 && (
        <div className="flex justify-center gap-2 mt-4">
          <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1 rounded border text-sm disabled:opacity-40">Sebelumnya</button>
          <span className="px-3 py-1 text-sm text-gray-600">Hal. {page}</span>
          <button disabled={page * 20 >= total} onClick={() => setPage(p => p + 1)} className="px-3 py-1 rounded border text-sm disabled:opacity-40">Berikutnya</button>
        </div>
      )}

      {Dialog}
      {modal.open && (
        <StructureFormModal
          item={modal.item}
          onClose={() => setModal({ open: false })}
          onSaved={() => { setModal({ open: false }); load(); }}
        />
      )}
    </div>
  );
}
