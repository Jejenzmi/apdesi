// components/Button.tsx
"use client";

import type { ComponentProps } from "react";

import React from "react";
import { Button as HeraButton } from "@heroui/react";
import clsx from "clsx";

export type ButtonProps = ComponentProps<typeof HeraButton> & {
  loading?: boolean;
  // optional override untuk start/end content jika mau behavior khusus saat loading
  startContent?: React.ReactNode;
  endContent?: React.ReactNode;
  // you can add other custom props here
};

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      loading,
      startContent,
      endContent,
      className,
      disabled,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled || !!loading;

    // default spinner (simple) — style bisa disesuaikan
    const Spinner = () => (
      <svg
        aria-hidden
        className="w-4 h-4 animate-spin"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          fill="currentColor"
        />
      </svg>
    );

    return (
      <HeraButton
        // HeraButton mungkin bukan button murni; jika perlu, sesuaikan tipe ref
        ref={ref as any}
        aria-busy={loading ? true : undefined}
        className={clsx(className)}
        disabled={isDisabled}
        {...(rest as any)}
      >
        <span className="flex items-center gap-2">
          {/* start content: tampilkan spinner jika loading dan tidak ada startContent */}
          {loading ? (startContent ?? <Spinner />) : startContent}
          <span>{children}</span>
          {/* end content: jika loading, bisa tetap tampilkan endContent atau spinner */}
          {endContent && !loading ? endContent : null}
        </span>
      </HeraButton>
    );
  },
);

Button.displayName = "Button";

export default Button;
