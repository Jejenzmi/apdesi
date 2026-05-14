"use client";

import Link from "next/link";
import { IoChevronDown } from "react-icons/io5";

export default function NavItem({
  menu,
  isAtTop,
  activeMenu,
  setActiveMenu,
  checkIsActive,
  pathname,
}: any) {
  let timeoutId: any;

  const handleMouseEnter = () => {
    clearTimeout(timeoutId);
    setActiveMenu(menu.name);
  };

  const handleMouseLeave = () => {
    timeoutId = setTimeout(() => setActiveMenu(null), 150);
  };

  const isActive = checkIsActive(menu);

  return (
    <div
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex items-center gap-1 cursor-pointer group">
        <Link
          className={`flex items-center transition-colors duration-300 ${
            isActive
              ? isAtTop
                ? "text-white font-semibold"
                : "text-primary font-semibold"
              : isAtTop
                ? "text-gray-300 hover:text-white"
                : "text-gray-700 hover:text-primary"
          }`}
          href={menu.path}
        >
          {menu.name}
        </Link>

        {menu.submenu && (
          <IoChevronDown
            className={`text-sm transition-transform duration-300 ${
              activeMenu === menu.name ? "rotate-180" : ""
            } ${
              isActive
                ? isAtTop
                  ? "text-white"
                  : "text-primary"
                : isAtTop
                  ? "text-white"
                  : "text-gray-700"
            }`}
          />
        )}
      </div>

      {menu.submenu && (
        <div
          className={`absolute -left-12 mt-2 w-44 rounded-lg shadow-lg bg-white transition-all duration-300 ${
            activeMenu === menu.name
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-2 pointer-events-none"
          }`}
        >
          {menu.submenu.map((sub: any) => {
            const isSubActive = pathname.startsWith(sub.path);

            return (
              <Link
                key={sub.name}
                className={`block px-4 py-2 text-sm rounded-lg transition ${
                  isSubActive
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-primary hover:bg-gray-200"
                }`}
                href={sub.path}
              >
                {sub.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
