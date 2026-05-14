"use client";

import { useCallback } from "react";

/**
 * Custom hook untuk scroll ke element tertentu dengan offset
 * @param id string - id element target
 * @param offset number - jarak offset dari top (default: 0)
 */
export const useScroll = (id: string, offset: number = 0) => {
  const scrollToElement = useCallback(() => {
    const element = document.getElementById(id);

    if (element) {
      const top = element.offsetTop - offset;

      window.scrollTo({ top, behavior: "smooth" });
    }
  }, [id, offset]);

  return scrollToElement;
};
