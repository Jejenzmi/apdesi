"use client";

import { useEffect } from "react";

export default function AccessibilityWidget() {
  useEffect(() => {
    const voiceScript = document.createElement("script");

    voiceScript.src =
      `https://code.responsivevoice.org/responsivevoice.js?key=${process.env.NEXT_PUBLIC_RESPONSIVE_VOICE_KEY ?? ""}`;
    voiceScript.defer = true;
    document.body.appendChild(voiceScript);

    return () => {
      document.body.removeChild(voiceScript);
    };
  }, []);

  return null;
}
