"use client";

interface PosterButtonProps {
  src: string;
  alt: string;
  onOpen: (src: string, alt: string) => void;
}

export function PosterButton({ src, alt, onOpen }: PosterButtonProps) {
  return (
    <button
      type="button"
      className="block w-full border border-[#111] bg-white p-0"
      onClick={() => onOpen(src, alt)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="poster-frame" />
      <div className="border-t border-[#111] px-3 py-2 text-left text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
        Klik untuk zoom
      </div>
    </button>
  );
}
