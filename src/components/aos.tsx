// components/AosInit.tsx
"use client";

import React, { PropsWithChildren } from "react";

import useAOS from "@/hooks/useAos";

export default function AosInit({ children }: PropsWithChildren) {
  // useAOS dipanggil di client side
  useAOS();

  return <>{children}</>;
}
