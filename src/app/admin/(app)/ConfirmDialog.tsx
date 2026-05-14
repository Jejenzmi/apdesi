"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiAlertTriangle, FiTrash2, FiLogOut, FiHelpCircle, FiX } from "react-icons/fi";

interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  type?: "danger" | "warning" | "info";
}

interface DialogProps extends ConfirmOptions {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ICON_MAP = {
  danger: { Icon: FiTrash2, bg: "bg-red-100", color: "text-red-600", btn: "bg-red-600 hover:bg-red-700" },
  warning: { Icon: FiLogOut, bg: "bg-orange-100", color: "text-orange-600", btn: "bg-orange-500 hover:bg-orange-600" },
  info: { Icon: FiHelpCircle, bg: "bg-blue-100", color: "text-blue-600", btn: "bg-blue-600 hover:bg-blue-700" },
};

export function ConfirmDialog({ open, title, message, confirmLabel = "Ya, Lanjutkan", cancelLabel = "Batal", type = "danger", onConfirm, onCancel }: DialogProps) {
  const { Icon, bg, color, btn } = ICON_MAP[type];
  const confirmRef = useRef<HTMLButtonElement>(null);

  // Auto-focus confirm button + Escape to cancel
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
      if (e.key === "Enter") onConfirm();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, onCancel, onConfirm]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCancel}
          />

          {/* Dialog */}
          <div className="fixed inset-0 z-[61] flex items-center justify-center p-4">
            <motion.div
              className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 400, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top accent line */}
              <div className={`h-1 w-full ${type === "danger" ? "bg-red-500" : type === "warning" ? "bg-orange-500" : "bg-blue-500"}`} />

              <div className="p-6">
                {/* Close */}
                <button onClick={onCancel} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100">
                  <FiX size={16} />
                </button>

                {/* Icon + Title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${bg}`}>
                    <Icon size={20} className={color} />
                  </div>
                  <div className="pt-0.5">
                    <h3 className="font-bold text-gray-900 text-base leading-tight">{title}</h3>
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">{message}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3 mt-6">
                  <button
                    onClick={onCancel}
                    className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    {cancelLabel}
                  </button>
                  <button
                    ref={confirmRef}
                    onClick={onConfirm}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${btn}`}
                  >
                    {confirmLabel}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

// ── Hook ──────────────────────────────────────────────────────────────────────

interface ConfirmState extends ConfirmOptions {
  resolve: (value: boolean) => void;
}

export function useConfirm() {
  const [state, setState] = useState<ConfirmState | null>(null);

  const confirm = useCallback((opts: ConfirmOptions): Promise<boolean> =>
    new Promise((resolve) => setState({ ...opts, resolve }))
  , []);

  const handleConfirm = useCallback(() => {
    state?.resolve(true);
    setState(null);
  }, [state]);

  const handleCancel = useCallback(() => {
    state?.resolve(false);
    setState(null);
  }, [state]);

  const Dialog = (
    <ConfirmDialog
      open={!!state}
      title={state?.title ?? ""}
      message={state?.message ?? ""}
      confirmLabel={state?.confirmLabel}
      cancelLabel={state?.cancelLabel}
      type={state?.type}
      onConfirm={handleConfirm}
      onCancel={handleCancel}
    />
  );

  return { confirm, Dialog };
}
