"use client";

import { useEffect, useState } from "react";
import { FiSave, FiEye, FiEyeOff } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";

type SingleTypeKey = "tentang" | "visi" | "misi" | "tugas-pokok";

const TYPES: { key: SingleTypeKey; label: string; desc: string }[] = [
  { key: "tentang", label: "Tentang APDESI", desc: "Halaman Tentang Kami" },
  { key: "visi", label: "Visi", desc: "Visi organisasi" },
  { key: "misi", label: "Misi", desc: "Misi organisasi" },
  { key: "tugas-pokok", label: "Tugas Pokok", desc: "Tugas pokok APDESI" },
];

interface SingleTypeData {
  text?: any;
  publishedAt?: string | null;
}

export default function AdminSingleTypesPage() {
  const [active, setActive] = useState<SingleTypeKey>("tentang");
  const [data, setData] = useState<SingleTypeData | null>(null);
  const [textInput, setTextInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const loadData = async (key: SingleTypeKey) => {
    setLoading(true);
    setMessage("");
    try {
      const { data: res } = await adminApi.get(`admin/${key}`);
      setData(res);
      const raw = res?.text;
      if (typeof raw === "string") {
        setTextInput(raw);
      } else if (raw?.text) {
        setTextInput(raw.text);
      } else if (raw?.blocks) {
        setTextInput(raw.blocks.map((b: any) => b.data?.text || "").join("\n\n"));
      } else {
        setTextInput(raw ? JSON.stringify(raw, null, 2) : "");
      }
    } catch {
      setData(null);
      setTextInput("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(active); }, [active]);

  const handleSave = async () => {
    setSaving(true);
    setMessage("");
    try {
      await adminApi.put(`admin/${active}`, { text: textInput });
      setMessage("Berhasil disimpan!");
      loadData(active);
    } catch (err: any) {
      setMessage(err.response?.data?.message || "Gagal menyimpan");
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async () => {
    const isPublished = !!data?.publishedAt;
    try {
      await adminApi.put(`admin/${active}/${isPublished ? "unpublish" : "publish"}`);
      setMessage(isPublished ? "Dihapus dari publikasi" : "Berhasil diterbitkan!");
      loadData(active);
    } catch {
      setMessage("Gagal mengubah status terbit");
    }
  };

  const info = TYPES.find((t) => t.key === active)!;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Konten Statis</h1>
        <p className="text-sm text-gray-500">Kelola konten halaman Tentang, Visi, Misi, dan Tugas Pokok</p>
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {TYPES.map((t) => (
          <button
            key={t.key}
            onClick={() => setActive(t.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              active === t.key ? "bg-primary text-white" : "bg-white border border-gray-200 text-gray-700 hover:border-primary hover:text-primary"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-base font-bold text-gray-900">{info.label}</h2>
            <p className="text-xs text-gray-500">{info.desc}</p>
          </div>
          <div className="flex items-center gap-2">
            {data?.publishedAt ? (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold">Terbit</span>
            ) : (
              <span className="text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-semibold">Draft</span>
            )}
            <button
              onClick={handleTogglePublish}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-200 hover:border-primary hover:text-primary transition-colors"
            >
              {data?.publishedAt ? <><FiEyeOff size={13} /> Batalkan Terbit</> : <><FiEye size={13} /> Terbitkan</>}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="py-12 text-center text-gray-400">Memuat...</div>
        ) : (
          <>
            <textarea
              rows={16}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y"
              placeholder={`Tulis konten ${info.label} di sini...`}
            />
            {message && (
              <p className={`text-sm mt-2 ${message.startsWith("Gagal") ? "text-red-600" : "text-green-600"}`}>{message}</p>
            )}
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 disabled:opacity-60"
              >
                <FiSave size={15} /> {saving ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
