"use client";

import Image from "next/image";
import Link from "next/link";
import { Button, Input } from "@heroui/react";
import { IoMenuOutline, IoCloseOutline } from "react-icons/io5";
import { RiSearchEyeLine } from "react-icons/ri";
import { useEffect, useRef, useState } from "react";

import MenuItem from "./NavItem";

import { DataNavbar } from "@/constants/landing-data";
import { useNavbarLogic } from "@/hooks/useNavbar";
import axios from "@/config/axios";
import { Article, Articles } from "@/types/blog";
import { formatDate } from "@/helpers/date";

export default function Navbar() {
  const {
    pathname,
    isAtTop,
    activeMenu,
    isMobileOpen,
    isSearchOpen,
    searchQuery,
    searchRef,
    setActiveMenu,
    setIsMobileOpen,
    setIsSearchOpen,
    setSearchQuery,
    checkIsActive,
  } = useNavbarLogic();
  const [data, setData] = useState<Article[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getData = async (query: string) => {
    try {
      const { data }: { data: Articles } = await axios.get(
        `articles?pageSize=3&search=${encodeURIComponent(query)}`
      );
      setData(data.data);
    } catch {
      // silently fail on search errors
    }
  };

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      getData(searchQuery.slice(0, 100));
    }, 300);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchQuery]);

  return (
    <header
      className={`sticky top-0 left-0 z-50 w-full transition-all duration-500 ${
        isAtTop ? "bg-white/90 lg:bg-transparent" : "bg-white/90 lg:shadow-md"
      }`}
    >
      <div className="flex items-center justify-between h-20 px-4 mx-auto utils-container">
        <div className="flex items-center space-x-3">
          <div className="relative w-12 h-16">
            <Image
              fill
              alt="Logo Purwakarta"
              className="object-contain"
              sizes="80px"
              src="/images/apdesi-logo.webp"
            />
          </div>

          <div
            className={`flex flex-col text-lg ${
              isAtTop ? "lg:text-white" : "text-gray-700"
            }`}
          >
            <span className="font-semibold">DPP APDESI</span>
            <span className="text-base font-semibold">
              <span className="text-primary">MERAH</span> PUTIH
            </span>
          </div>
        </div>

        <nav
          className={`hidden lg:flex items-center gap-6 px-6 py-2 rounded-full transition ${
            isAtTop ? "bg-white/10 backdrop-blur-md" : "bg-transparent"
          }`}
        >
          {DataNavbar.map((menu) => (
            <MenuItem
              key={menu.name}
              activeMenu={activeMenu}
              checkIsActive={checkIsActive}
              isAtTop={isAtTop}
              menu={menu}
              pathname={pathname}
              setActiveMenu={setActiveMenu}
            />
          ))}
        </nav>

        <div ref={searchRef} className="relative flex items-center gap-3">
          <Button
            className="hidden lg:flex"
            color="primary"
            radius="full"
            startContent={<RiSearchEyeLine size={16} />}
            onClick={() => setIsSearchOpen(!isSearchOpen)}
          >
            Cari Berita
          </Button>

          {isSearchOpen && (
            <div className="absolute right-0 z-50 p-4 bg-white border shadow-lg top-14 rounded-2xl w-80">
              <Input
                isClearable
                className="mb-3"
                placeholder="Ketik judul berita..."
                value={searchQuery}
                variant="bordered"
                onChange={(e) => setSearchQuery(e.target.value)}
                onClear={() => setSearchQuery("")}
              />

              <div className="space-y-2 overflow-y-auto max-h-60">
                {data.length > 0 ? (
                  data.map((item) => (
                    <Link
                      key={item.id}
                      className="block p-2 text-sm border rounded-lg hover:bg-primary/10 hover:text-primary"
                      href={`/berita/${item.slug}`}
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearchQuery("");
                      }}
                    >
                      <p className="font-semibold  line-clamp-2">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formatDate(item.publishedAt || "")}
                      </p>
                    </Link>
                  ))
                ) : (
                  <p className="py-2 text-center text-gray-500">
                    Tidak ada hasil.
                  </p>
                )}
              </div>
            </div>
          )}

          <Button
            isIconOnly
            className="bg-transparent lg:hidden"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
          >
            {isMobileOpen ? (
              <IoCloseOutline size={28} />
            ) : (
              <IoMenuOutline size={28} />
            )}
          </Button>
        </div>
      </div>

      {isMobileOpen && (
        <div className="fixed inset-0 z-40 top-20 bg-white/90 backdrop-blur-md lg:hidden">
          <div className="flex flex-col w-full gap-3 px-6 py-4">
            {DataNavbar.map((menu) => {
              const isActive = checkIsActive(menu);

              return (
                <div
                  key={menu.name}
                  className={`flex flex-col p-2 border rounded-xl ${
                    isActive
                      ? "border-primary bg-primary/10"
                      : "border-gray-400"
                  }`}
                >
                  <Link
                    className={`font-medium text-md ${
                      isActive ? "text-primary" : "text-gray-800"
                    }`}
                    href={menu.path}
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {menu.name}
                  </Link>

                  {menu.submenu && (
                    <div className="flex flex-col gap-1 ml-4">
                      {menu.submenu.map((sub: any) => (
                        <Link
                          key={sub.name}
                          className={`py-1 ${
                            pathname.startsWith(sub.path)
                              ? "text-primary font-semibold"
                              : "text-gray-600"
                          }`}
                          href={sub.path}
                          onClick={() => setIsMobileOpen(false)}
                        >
                          • {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
