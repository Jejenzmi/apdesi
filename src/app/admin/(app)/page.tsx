"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiFileText, FiImage, FiUsers, FiMap, FiArrowRight, FiArrowUpRight,
} from "react-icons/fi";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from "recharts";
import { adminApi } from "@/lib/adminApi";
import { getAdminUser } from "@/lib/adminApi";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function getLast6Months() {
  const now = new Date();
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
    return { key: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`, label: MONTHS[d.getMonth()] };
  });
}

const PIE_COLORS = ["#D52020", "#e85d5d", "#f0a0a0", "#fcd5d5"];

export default function AdminDashboardPage() {
  const user = getAdminUser();
  const [totals, setTotals] = useState({ articles: 0, galleries: 0, structures: 0, desa: 0 });
  const [barData, setBarData] = useState<{ label: string; artikel: number }[]>([]);
  const [pieData, setPieData] = useState<{ name: string; value: number }[]>([]);
  const [recentArticles, setRecentArticles] = useState<{ id: number; title: string; publishedAt: string | null; createdAt: string; category?: { name: string } | null }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [artRes, galRes, strRes, desaRes, artAllRes] = await Promise.allSettled([
          adminApi.get("admin/articles?pageSize=1"),
          adminApi.get("admin/galleries?pageSize=1"),
          adminApi.get("admin/structures?pageSize=1"),
          adminApi.get("admin/desa?pageSize=1"),
          adminApi.get("admin/articles?pageSize=100&sort=createdAt&order=desc"),
        ]);

        const val = (r: PromiseSettledResult<any>) =>
          r.status === "fulfilled" ? (r.value.data?.meta?.pagination?.total ?? 0) : 0;

        const tArt = val(artRes);
        const tGal = val(galRes);
        const tStr = val(strRes);
        const tDesa = val(desaRes);
        setTotals({ articles: tArt, galleries: tGal, structures: tStr, desa: tDesa });

        // Pie chart
        setPieData([
          { name: "Artikel", value: tArt },
          { name: "Galeri", value: tGal },
          { name: "Struktur", value: tStr },
          { name: "Desa", value: tDesa },
        ].filter(d => d.value > 0));

        // Bar chart — articles per month
        const months = getLast6Months();
        const articles = artAllRes.status === "fulfilled" ? (artAllRes.value.data?.data ?? []) : [];
        const countByMonth: Record<string, number> = {};
        months.forEach(m => { countByMonth[m.key] = 0; });
        articles.forEach((a: any) => {
          const d = new Date(a.createdAt);
          const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
          if (countByMonth[k] !== undefined) countByMonth[k]++;
        });
        setBarData(months.map(m => ({ label: m.label, artikel: countByMonth[m.key] })));

        // Recent articles
        setRecentArticles((articles as any[]).slice(0, 6));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const stats = [
    { label: "Artikel", value: totals.articles, href: "/admin/articles", icon: FiFileText, bg: "bg-red-50", text: "text-primary" },
    { label: "Galeri", value: totals.galleries, href: "/admin/galleries", icon: FiImage, bg: "bg-orange-50", text: "text-orange-600" },
    { label: "Struktur Org.", value: totals.structures, href: "/admin/structures", icon: FiUsers, bg: "bg-rose-50", text: "text-rose-600" },
    { label: "Data Desa", value: totals.desa, href: "/admin/desa", icon: FiMap, bg: "bg-red-50/80", text: "text-red-700" },
  ];

  return (
    <div className="max-w-6xl space-y-6">
      {/* Welcome banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#D52020] to-[#6F1111] p-6 md:p-8 text-white shadow-lg">
        <div className="absolute inset-0 pointer-events-none">
          <Image fill src="/images/bg-footer.jpg" alt="" sizes="100vw" className="object-cover opacity-10" />
        </div>
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full border-[20px] border-white/5 pointer-events-none" />
        <div className="absolute right-4 -bottom-8 w-28 h-28 rounded-full border-[12px] border-white/5 pointer-events-none" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-white/60 mb-1">Selamat datang kembali</p>
          <h1 className="text-2xl md:text-3xl font-bold">
            {user?.username ? `Halo, ${user.username}!` : "Dashboard Admin"}
          </h1>
          <p className="text-sm text-white/70 mt-1 max-w-md">
            Panel pengelolaan konten APDESI Merah Putih.
          </p>
          <a href="/" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 mt-4 text-xs font-semibold bg-white/15 hover:bg-white/25 px-4 py-2 rounded-full transition-colors">
            Lihat Website <FiArrowRight size={12} />
          </a>
        </div>
        <div className="absolute right-6 bottom-3 opacity-10 pointer-events-none hidden md:block">
          <Image src="/images/apdesi-logo.webp" alt="" width={80} height={100} className="object-contain" />
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Link key={s.href} href={s.href}
            className="group bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/20 transition-all duration-200">
            <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl mb-3 ${s.bg}`}>
              <s.icon size={20} className={s.text} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{loading ? "—" : s.value}</p>
            <p className="text-sm text-gray-500 flex items-center gap-1">
              {s.label}
              <FiArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-all" />
            </p>
          </Link>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar chart — artikel per bulan */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm font-bold text-gray-800">Artikel per Bulan</h2>
              <p className="text-xs text-gray-400">6 bulan terakhir</p>
            </div>
            <Link href="/admin/articles" className="text-xs text-primary hover:underline flex items-center gap-1">
              Lihat semua <FiArrowUpRight size={12} />
            </Link>
          </div>
          {loading ? (
            <div className="h-48 flex items-center justify-center text-gray-300 text-sm">Memuat...</div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} barSize={28}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: "#9ca3af" }} axisLine={false} tickLine={false} width={24} />
                <Tooltip
                  cursor={{ fill: "#fef2f2" }}
                  contentStyle={{ borderRadius: 10, border: "1px solid #fde8e8", fontSize: 12 }}
                  formatter={(v: any) => [v, "Artikel"]}
                />
                <Bar dataKey="artikel" fill="#D52020" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Pie chart — distribusi konten */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="mb-5">
            <h2 className="text-sm font-bold text-gray-800">Distribusi Konten</h2>
            <p className="text-xs text-gray-400">Total seluruh data</p>
          </div>
          {loading || pieData.length === 0 ? (
            <div className="h-48 flex items-center justify-center text-gray-300 text-sm">
              {loading ? "Memuat..." : "Belum ada data"}
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="45%" innerRadius={52} outerRadius={76}
                  dataKey="value" paddingAngle={3}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: "1px solid #fde8e8", fontSize: 12 }}
                  formatter={(v: any, name: any) => [v, name]}
                />
                <Legend iconType="circle" iconSize={8}
                  formatter={(v) => <span className="text-xs text-gray-500">{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Recent articles */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-sm font-bold text-gray-800">Artikel Terbaru</h2>
          <Link href="/admin/articles" className="text-xs text-primary hover:underline flex items-center gap-1">
            Lihat semua <FiArrowUpRight size={12} />
          </Link>
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-300 text-sm">Memuat...</div>
        ) : recentArticles.length === 0 ? (
          <div className="p-8 text-center text-gray-400 text-sm">Belum ada artikel</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Judul</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider hidden md:table-cell">Kategori</th>
                <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentArticles.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50/50">
                  <td className="px-6 py-3 font-medium text-gray-800 max-w-xs truncate">{a.title}</td>
                  <td className="px-6 py-3 text-gray-400 hidden md:table-cell">{a.category?.name || "—"}</td>
                  <td className="px-6 py-3">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${a.publishedAt ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>
                      {a.publishedAt ? "Terbit" : "Draft"}
                    </span>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <Link href={`/admin/articles/${a.id}`} className="text-xs text-primary hover:underline">Edit</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
