"use client";

import { useEffect } from "react";

interface LightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
}

export function Lightbox({ src, alt, onClose }: LightboxProps) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-white p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <div
        className="relative max-h-[92vh] max-w-[92vw] border border-[#111] bg-white"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="absolute right-0 top-0 border-b border-l border-[#111] bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em]"
          onClick={onClose}
        >
          Tutup
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={alt} className="max-h-[92vh] max-w-[92vw] object-contain" />
      </div>
    </div>
  );
}
