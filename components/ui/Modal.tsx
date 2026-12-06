"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";

/** Accessible modal built on native <dialog>. Esc closes it; focus returns to the opener. */
export function Modal({
  open,
  onClose,
  label,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      opener.current = document.activeElement;
      d.showModal();
      document.body.style.overflow = "hidden";
    } else if (!open && d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const handle = () => {
      document.body.style.overflow = "";
      (opener.current as HTMLElement | null)?.focus?.();
      onClose();
    };
    d.addEventListener("close", handle);
    return () => d.removeEventListener("close", handle);
  }, [onClose]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      className={`m-auto max-h-[92vh] overflow-visible bg-transparent p-0`}
      style={{ width: wide ? "min(94vw, 64rem)" : "min(94vw, 44rem)" }}
    >
      {open && (
        <div className="relative max-h-[92vh] overflow-auto bg-white shadow-2xl">
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="absolute right-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center bg-white/95 text-teal-deep shadow-md transition hover:bg-cream"
            aria-label="Close"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
