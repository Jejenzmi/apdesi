"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { adminApi } from "@/lib/adminApi";
import ImageUploader from "./ImageUploader";

interface Category { id: number; name: string }

function contentToText(content: any): string {
  if (!content) return "";
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((block: any) => {
        const kids = block.children ?? block.content ?? [];
        return kids.map((c: any) => c.text ?? "").join("");
      })
      .join("\n");
  }
  if (typeof content === "object") {
    if (Array.isArray(content.content)) return contentToText(content.content);
    if (typeof content.text === "string") return content.text;
  }
  return "";
}

interface Props {
  articleId?: number;
}

export default function ArticleForm({ articleId }: Props) {
  const router = useRouter();
  const isEdit = !!articleId;

  const [form, setForm] = useState({
    title: "", slug: "", excerpt: "", content: "",
    categoryId: "", publishedAt: "",
  });
  const [thumbnailId, setThumbnailId] = useState<number | null>(null);
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    adminApi.get("categories").then(({ data }) => setCategories(data.data ?? [])).catch(() => {});
    if (isEdit) {
      setLoading(true);
      adminApi.get(`admin/articles/${articleId}`)
        .then(({ data }) => {
          const a = data.data ?? data;
          setForm({
            title: a.title ?? "",
            slug: a.slug ?? "",
            excerpt: a.excerpt ?? "",
            content: contentToText(a.content),
            categoryId: a.category?.id ? String(a.category.id) : "",
            publishedAt: a.publishedAt ? a.publishedAt.slice(0, 16) : "",
          });
          if (a.thumbnail?.id) {
            setThumbnailId(a.thumbnail.id);
            setThumbnailUrl(a.thumbnail.url ?? null);
          }
        })
        .finally(() => setLoading(false));
    }
  }, [articleId, isEdit]);

  const set = (key: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const payload: any = {
        title: form.title,
        slug: form.slug || undefined,
        excerpt: form.excerpt,
        content: form.content
          ? form.content
              .split("\n")
              .filter((l) => l.trim())
              .map((line) => ({
                type: "paragraph",
                children: [{ type: "text", text: line }],
              }))
          : undefined,
        categoryId: form.categoryId ? Number(form.categoryId) : null,
        thumbnailId: thumbnailId ?? null,
        publishedAt: form.publishedAt ? new Date(form.publishedAt).toISOString() : null,
      };
      if (isEdit) {
        await adminApi.put(`admin/articles/${articleId}`, payload);
      } else {
        await adminApi.post("admin/articles", payload);
      }
      router.push("/admin/articles");
    } catch (err: any) {
      setError(err.response?.data?.message || "Gagal menyimpan artikel");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-400">Memuat...</div>;

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-3xl">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Judul *</label>
        <input required value={form.title} onChange={set("title")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Slug (opsional — otomatis dari judul)</label>
        <input value={form.slug} onChange={set("slug")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" placeholder="contoh: nama-artikel" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Ringkasan (50–300 karakter) *</label>
        <textarea required rows={3} value={form.excerpt} onChange={set("excerpt")} minLength={50} maxLength={300} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
        <p className="text-xs text-gray-400 mt-0.5">{form.excerpt.length}/300</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Isi Artikel</label>
        <textarea rows={12} value={form.content} onChange={set("content")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary resize-y font-mono" placeholder="Tulis isi artikel di sini..." />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
        <select value={form.categoryId} onChange={set("categoryId")} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
          <option value="">— Tanpa Kategori —</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <ImageUploader
        label="Thumbnail Artikel"
        value={thumbnailId}
        previewUrl={thumbnailUrl}
        onChange={(id, url) => { setThumbnailId(id); setThumbnailUrl(url); }}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal Terbit (kosongkan untuk draft)</label>
        <input type="datetime-local" value={form.publishedAt} onChange={set("publishedAt")} className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary" />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <div className="flex gap-3">
        <button type="submit" disabled={saving} className="bg-primary text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 disabled:opacity-60">
          {saving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Buat Artikel"}
        </button>
        <button type="button" onClick={() => router.push("/admin/articles")} className="px-5 py-2 rounded-lg text-sm border border-gray-300 hover:bg-gray-50">
          Batal
        </button>
      </div>
    </form>
  );
}
