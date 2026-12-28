"use client";

import type { PreviewTab } from "@/lib/types";

interface LivePreviewProps {
  tab: PreviewTab;
  formMarkdown: string;
  englishMarkdown: string;
  copied: boolean;
  onTab: (tab: PreviewTab) => void;
  onCopy: () => void;
  onDownload: () => void;
}

export function LivePreview({
  tab,
  formMarkdown,
  englishMarkdown,
  copied,
  onTab,
  onCopy,
  onDownload,
}: LivePreviewProps) {
  const active = tab === "form" ? formMarkdown : englishMarkdown;

  return (
    <div className="flex h-full flex-col">
      <div className="cell-grid grid-cols-2">
        <button
          type="button"
          className={`seg-btn ${tab === "form" ? "is-active" : ""}`}
          onClick={() => onTab("form")}
        >
          Form Bahasa Indonesia
        </button>
        <button
          type="button"
          className={`seg-btn ${tab === "english" ? "is-active" : ""}`}
          onClick={() => onTab("english")}
        >
          Prompt Inggris Siap Render
        </button>
      </div>
      <div className="border-b border-[#111] px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
        Preview Markdown Live
      </div>
      <pre className="mono-block flex-1 overflow-auto p-4">{active}</pre>
      <div className="grid grid-cols-[1fr_auto] border-t border-[#111]">
        <button
          type="button"
          className="flex items-center justify-between gap-3 px-4 py-4 text-left"
          onClick={onCopy}
        >
          <span>
            <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
              Generate
            </span>
            <span className="text-xl font-bold uppercase tracking-tight">
              {copied ? "Tersalin ✓" : "Generate & Copy"}
            </span>
          </span>
          <span className={`circle-btn ${copied ? "is-active" : ""}`}>→</span>
        </button>
        <button
          type="button"
          className="border-l border-[#111] px-4 text-xs font-semibold uppercase tracking-[0.08em]"
          onClick={onDownload}
        >
          Download .md
        </button>
      </div>
      <div className="border-t border-[#111] px-4 py-3 text-xs leading-5 text-[#333]">
        Tekan Enter untuk menyalin tab aktif, kecuali saat mengetik di kolom catatan
        multiline.
      </div>
    </div>
  );
}
