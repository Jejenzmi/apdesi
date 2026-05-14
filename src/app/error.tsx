"use client";

import { useEffect } from "react";
import { FiAlertCircle, FiRefreshCw } from "react-icons/fi";
import { Button } from "@heroui/react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error(error); // eslint-disable-line no-console
    }
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center h-screen p-4 bg-gray-50">
      <FiAlertCircle className="w-16 h-16 mb-4 text-primary" />

      <h2 className="mb-2 text-2xl font-bold text-gray-800">
        Something went wrong!
      </h2>

      <p className="mb-6 text-center text-gray-600">
        Oops! Terjadi kesalahan. Silakan coba lagi.
      </p>

      <Button
        className="flex items-center gap-2 text-white bg-secondary hover:bg-secondary/90"
        onClick={reset}
      >
        <FiRefreshCw className="w-5 h-5" />
        Coba Lagi
      </Button>
    </div>
  );
}
