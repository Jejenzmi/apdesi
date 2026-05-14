"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

export default function NavigationProgress() {
  const pathname = usePathname();
  const prevPathname = useRef(pathname);
  const [active, setActive] = useState(false);
  const [width, setWidth] = useState(0);
  const tickRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Intercept clicks on internal links to start the bar
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") ?? "";
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("mailto") ||
        href.startsWith("tel") ||
        href === pathname
      ) return;
      // kick off bar
      setActive(true);
      setWidth(15);
      if (tickRef.current) clearTimeout(tickRef.current);
      tickRef.current = setTimeout(() => setWidth(55), 300);
      tickRef.current = setTimeout(() => setWidth(75), 800);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [pathname]);

  // Complete when pathname actually changes
  useEffect(() => {
    if (prevPathname.current !== pathname) {
      if (tickRef.current) clearTimeout(tickRef.current);
      setWidth(100);
      const t = setTimeout(() => {
        setActive(false);
        setWidth(0);
      }, 450);
      prevPathname.current = pathname;
      return () => clearTimeout(t);
    }
  }, [pathname]);

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="fixed top-0 left-0 z-[9999] h-[3px] rounded-r-full"
          style={{
            background: "linear-gradient(90deg, #D52020, #ff6b6b, #D52020)",
            backgroundSize: "200% 100%",
          }}
          initial={{ width: "0%", opacity: 1 }}
          animate={{
            width: `${width}%`,
            backgroundPosition: ["0% 0%", "100% 0%"],
          }}
          exit={{ opacity: 0 }}
          transition={{ width: { duration: 0.4, ease: "easeOut" }, opacity: { duration: 0.3 } }}
        >
          {/* Glow tip */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-red-400/50 blur-md" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
