import type { Metadata } from "next";
import AdminGuard from "./AdminGuard";
import AdminSidebar from "./AdminSidebar";

export const metadata: Metadata = {
  title: { default: "Admin Panel", template: "%s | Admin APDESI" },
};

export default function AdminAppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminGuard>
      <div className="flex min-h-screen bg-gray-50 font-sans">
        <AdminSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <div className="bg-white border-b border-gray-200 px-6 lg:px-8 py-3 flex items-center justify-between sticky top-0 z-30">
            <div className="flex items-center gap-2 ml-10 lg:ml-0">
              <span className="w-1 h-5 rounded-full bg-primary inline-block" />
              <span className="text-sm font-semibold text-gray-700">Panel Admin APDESI Merah Putih</span>
            </div>
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary/70 hover:text-primary transition-colors hidden sm:block"
            >
              Lihat Website →
            </a>
          </div>
          <main className="flex-1 p-6 lg:p-8 overflow-auto">{children}</main>
        </div>
      </div>
    </AdminGuard>
  );
}
