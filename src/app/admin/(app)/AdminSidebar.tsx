"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  FiHome, FiFileText, FiImage, FiUsers, FiSettings,
  FiMap, FiBook, FiList, FiLogOut, FiMenu, FiX,
} from "react-icons/fi";
import { useState } from "react";
import { clearAdminToken, getAdminUser } from "@/lib/adminApi";
import { useConfirm } from "./ConfirmDialog";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: FiHome, exact: true },
  { href: "/admin/articles", label: "Artikel", icon: FiFileText },
  { href: "/admin/galleries", label: "Galeri", icon: FiImage },
  { href: "/admin/structures", label: "Struktur Organisasi", icon: FiUsers },
  { href: "/admin/desa", label: "Ensiklopedia Desa", icon: FiMap },
  { href: "/admin/media", label: "Media", icon: FiBook },
  { href: "/admin/single-types", label: "Konten Statis", icon: FiList },
  { href: "/admin/settings", label: "Pengaturan Situs", icon: FiSettings },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const user = getAdminUser();
  const { confirm, Dialog } = useConfirm();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname.startsWith(href);

  const handleLogout = async () => {
    const ok = await confirm({
      title: "Keluar dari Admin?",
      message: "Sesi Anda akan diakhiri. Anda perlu login kembali untuk mengakses panel admin.",
      type: "warning",
      confirmLabel: "Ya, Keluar",
      cancelLabel: "Batal",
    });
    if (!ok) return;
    clearAdminToken();
    router.push("/admin/login");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-12 flex-shrink-0">
            <Image
              fill
              src="/images/apdesi-logo.webp"
              alt="Logo APDESI"
              sizes="36px"
              className="object-contain drop-shadow-md"
            />
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-tight">APDESI</p>
            <p className="text-[10px] text-white/50 uppercase tracking-widest leading-tight">Merah Putih</p>
            <p className="text-[9px] text-white/40 uppercase tracking-widest">Admin Panel</p>
          </div>
        </div>
        {user && (
          <div className="mt-3 px-2 py-1.5 bg-white/10 rounded-lg">
            <p className="text-[10px] text-white/50 uppercase tracking-wider">Login sebagai</p>
            <p className="text-xs text-white/80 font-medium truncate">{user.username || user.email}</p>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
        {NAV.map(({ href, label, icon: Icon, exact }) => (
          <Link
            key={href}
            href={href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 ${
              isActive(href, exact)
                ? "bg-white/20 text-white font-semibold shadow-sm"
                : "text-white/65 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Icon size={16} className="flex-shrink-0" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-2 py-3 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-white/50 hover:bg-white/10 hover:text-white transition-all duration-150"
        >
          <FiLogOut size={16} />
          Keluar
        </button>
      </div>
      {Dialog}
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed top-4 left-4 z-50 lg:hidden bg-[#8E1616] border border-red-900 rounded-lg p-2 shadow text-white"
      >
        {open ? <FiX size={20} /> : <FiMenu size={20} />}
      </button>

      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Mobile drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 shadow-2xl transition-transform duration-200 lg:hidden bg-gradient-to-b from-[#8E1616] to-[#4a0808] ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-60 flex-shrink-0 h-screen sticky top-0 bg-gradient-to-b from-[#8E1616] to-[#4a0808]">
        <SidebarContent />
      </aside>
    </>
  );
}
