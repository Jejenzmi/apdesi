"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import ArticleForm from "../../ArticleForm";

export default function EditArticlePage() {
  const { id } = useParams<{ id: string }>();
  return (
    <div>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/admin/articles" className="text-sm text-gray-500 hover:text-primary">← Artikel</Link>
        <span className="text-gray-300">/</span>
        <h1 className="text-xl font-bold text-gray-900">Edit Artikel</h1>
      </div>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <ArticleForm articleId={Number(id)} />
      </div>
    </div>
  );
}
