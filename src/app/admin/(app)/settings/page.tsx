"use client";

import { useEffect, useState } from "react";
import { FiSave, FiPlus, FiTrash2 } from "react-icons/fi";
import { adminApi } from "@/lib/adminApi";
import { useConfirm } from "../ConfirmDialog";

interface Setting { key: string; value: string }

const SETTING_GROUPS = [
  {
    group: "Umum",
    keys: [
      { key: "marquee", label: "Teks Berjalan (Marquee)", hint: "Ditampilkan di header atas website" },
      { key: "site_name", label: "Nama Situs", hint: "Nama organisasi / website" },
      { key: "site_description", label: "Deskripsi Situs", hint: "Tagline / deskripsi singkat" },
    ],
  },
  {
    group: "Footer",
    keys: [
      { key: "footer_org_name", label: "Nama Organisasi", hint: "Ditampilkan di footer bawah logo" },
      { key: "footer_address", label: "Alamat", hint: "Alamat kantor" },
      { key: "footer_phone", label: "Nomor Telepon / WhatsApp", hint: "Bisa berisi beberapa nomor, pisahkan dengan |" },
      { key: "footer_email", label: "Email", hint: "Alamat email resmi" },
      { key: "footer_copyright", label: "Teks Hak Cipta", hint: "Contoh: © 2025 | APDESI Merah Putih" },
    ],
  },
  {
    group: "Media Sosial",
    keys: [
      { key: "social_facebook", label: "Facebook URL", hint: "URL halaman Facebook" },
      { key: "social_instagram", label: "Instagram URL", hint: "URL profil Instagram" },
      { key: "social_youtube", label: "YouTube URL", hint: "URL kanal YouTube" },
      { key: "social_twitter", label: "Twitter / X URL", hint: "URL profil Twitter/X" },
      { key: "social_tiktok", label: "TikTok URL", hint: "URL profil TikTok" },
    ],
  },
  {
    group: "Banner Halaman — Tentang Kami",
    keys: [
      { key: "banner_profil_title", label: "Judul Banner", hint: "Judul besar di banner halaman Tentang Kami" },
      { key: "banner_profil_description", label: "Deskripsi Banner", hint: "Teks deskripsi di bawah judul" },
    ],
  },
  {
    group: "Banner Halaman — Struktur Organisasi",
    keys: [
      { key: "banner_organisasi_title", label: "Judul Banner", hint: "Judul besar di banner halaman Organisasi" },
      { key: "banner_organisasi_description", label: "Deskripsi Banner", hint: "Teks deskripsi di bawah judul" },
    ],
  },
  {
    group: "Banner Halaman — Galeri",
    keys: [
      { key: "banner_galeri_title", label: "Judul Banner", hint: "Judul besar di banner halaman Galeri" },
      { key: "banner_galeri_description", label: "Deskripsi Banner", hint: "Teks deskripsi di bawah judul" },
    ],
  },
  {
    group: "Banner Halaman — Ensiklopedia Desa",
    keys: [
      { key: "banner_ensiklopedia_title", label: "Judul Banner", hint: "Judul besar" },
      { key: "banner_ensiklopedia_subtitle", label: "Sub-judul", hint: "Label kecil di atas judul (huruf kapital oranye)" },
      { key: "banner_ensiklopedia_description", label: "Deskripsi Banner", hint: "Teks deskripsi" },
    ],
  },
  {
    group: "Banner Halaman — Peta Desa (GIS)",
    keys: [
      { key: "banner_gis_title", label: "Judul Banner", hint: "Judul besar" },
      { key: "banner_gis_subtitle", label: "Sub-judul", hint: "Label kecil di atas judul" },
      { key: "banner_gis_description", label: "Deskripsi Banner", hint: "Teks deskripsi" },
    ],
  },
  {
    group: "Banner Halaman — Potensi Desa",
    keys: [
      { key: "banner_potensi_title", label: "Judul Banner", hint: "Judul besar" },
      { key: "banner_potensi_subtitle", label: "Sub-judul", hint: "Label kecil di atas judul" },
      { key: "banner_potensi_description", label: "Deskripsi Banner", hint: "Teks deskripsi" },
    ],
  },
  {
    group: "Beranda — Seksi Partner",
    keys: [
      { key: "homepage_partner_heading", label: "Judul Seksi", hint: "Contoh: Didukung Oleh" },
      { key: "homepage_partner_description", label: "Deskripsi Seksi", hint: "Teks di bawah judul" },
      { key: "homepage_partner_1_name", label: "Nama Partner 1", hint: "Contoh: Kementrian Dalam Negeri" },
      { key: "homepage_partner_2_name", label: "Nama Partner 2", hint: "Contoh: Kementrian Desa & PDT" },
    ],
  },
  {
    group: "Beranda — Seksi Berita",
    keys: [
      { key: "homepage_news_heading", label: "Judul Seksi Berita", hint: "Contoh: Berita Desa Terkini" },
      { key: "homepage_news_description", label: "Deskripsi Seksi Berita", hint: "Teks di bawah judul" },
    ],
  },
  {
    group: "Beranda — Seksi Galeri",
    keys: [
      { key: "homepage_gallery_heading", label: "Judul Seksi Galeri", hint: "Contoh: Galeri Kegiatan" },
    ],
  },
];

const ALL_KNOWN_KEYS = SETTING_GROUPS.flatMap((g) => g.keys.map((k) => k.key));

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState<string | null>(null);
  const [messages, setMessages] = useState<Record<string, string>>({});
  const [newKey, setNewKey] = useState("");
  const [newValue, setNewValue] = useState("");
  const { confirm, Dialog } = useConfirm();

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await adminApi.get("admin/settings");
      setSettings(data.data ?? []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleSave = async (key: string, value: string) => {
    setSaving(key);
    setMessages((m) => ({ ...m, [key]: "" }));
    try {
      await adminApi.put(`admin/settings/${key}`, { value });
      setMessages((m) => ({ ...m, [key]: "✓ Tersimpan" }));
      load();
    } catch {
      setMessages((m) => ({ ...m, [key]: "✗ Gagal menyimpan" }));
    } finally {
      setSaving(null);
    }
  };

  const handleDelete = async (key: string) => {
    const ok = await confirm({
      title: "Hapus Pengaturan?",
      message: `Pengaturan "${key}" akan dihapus permanen.`,
      type: "danger",
      confirmLabel: "Ya, Hapus",
    });
    if (!ok) return;
    await adminApi.delete(`admin/settings/${key}`);
    load();
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKey.trim()) return;
    await adminApi.put(`admin/settings/${newKey.trim()}`, { value: newValue });
    setNewKey("");
    setNewValue("");
    load();
  };

  const getValue = (key: string) => settings.find((s) => s.key === key)?.value ?? "";

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Pengaturan Situs</h1>
        <p className="text-sm text-gray-500">Kelola teks dan konten yang tampil di seluruh halaman</p>
      </div>

      {loading ? (
        <div className="p-10 text-center text-gray-400">Memuat...</div>
      ) : (
        <div className="space-y-8">
          {SETTING_GROUPS.map(({ group, keys }) => (
            <div key={group}>
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-1">{group}</h2>
              <div className="space-y-3">
                {keys.map(({ key, label, hint }) => (
                  <SettingRow
                    key={key}
                    label={label}
                    hint={hint}
                    defaultValue={getValue(key)}
                    saving={saving === key}
                    message={messages[key]}
                    onSave={(value) => handleSave(key, value)}
                  />
                ))}
              </div>
            </div>
          ))}

          {/* Extra settings not in known list */}
          {settings.filter((s) => !ALL_KNOWN_KEYS.includes(s.key)).length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 px-1">Lainnya</h2>
              <div className="space-y-3">
                {settings
                  .filter((s) => !ALL_KNOWN_KEYS.includes(s.key))
                  .map((s) => (
                    <div key={s.key} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-800 font-mono">{s.key}</p>
                          <input
                            defaultValue={s.value}
                            onBlur={(e) => {
                              if (e.target.value !== s.value) handleSave(s.key, e.target.value);
                            }}
                            className="mt-1 w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                        </div>
                        <button onClick={() => handleDelete(s.key)} className="mt-6 text-gray-400 hover:text-red-600">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Add new setting */}
          <div className="bg-white rounded-2xl shadow-sm border border-dashed border-gray-300 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <FiPlus size={15} /> Tambah Pengaturan Baru
            </h3>
            <form onSubmit={handleAdd} className="flex gap-3">
              <input
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                placeholder="Kunci (contoh: footer_text)"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary font-mono"
              />
              <input
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                placeholder="Nilai"
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button type="submit" className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90">
                Tambah
              </button>
            </form>
          </div>
        </div>
      )}
      {Dialog}
    </div>
  );
}

function SettingRow({
  label, hint, defaultValue, saving, message, onSave,
}: {
  label: string; hint: string; defaultValue: string;
  saving: boolean; message?: string; onSave: (v: string) => void;
}) {
  const [value, setValue] = useState(defaultValue);

  useEffect(() => { setValue(defaultValue); }, [defaultValue]);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <label className="block text-sm font-semibold text-gray-800 mb-0.5">{label}</label>
      <p className="text-xs text-gray-400 mb-2">{hint}</p>
      <div className="flex gap-3">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button
          onClick={() => onSave(value)}
          disabled={saving}
          className="flex items-center gap-1.5 bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 disabled:opacity-60 whitespace-nowrap"
        >
          <FiSave size={14} /> {saving ? "..." : "Simpan"}
        </button>
      </div>
      {message && <p className={`text-xs mt-1 ${message.startsWith("✓") ? "text-green-600" : "text-red-600"}`}>{message}</p>}
    </div>
  );
}
