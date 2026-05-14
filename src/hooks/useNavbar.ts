"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export function useNavbarLogic() {
  const pathname = usePathname();

  const [isAtTop, setIsAtTop] = useState(true);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      if (window.innerWidth >= 1024) setIsAtTop(window.scrollY < 10);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
        setSearchQuery("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const checkIsActive = (menu: any) => {
    if (menu.path === "/") {
      return pathname === "/";
    }

    if (menu.submenu) {
      return menu.submenu.some((sub: any) => pathname.startsWith(sub.path));
    }

    return pathname === menu.path || pathname.startsWith(menu.path);
  };

  return {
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
  };
}
