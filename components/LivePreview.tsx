"use client";

import { Check, Copy, Download } from "lucide-react";
import { useId, useRef, type KeyboardEvent } from "react";
import type { PreviewTab } from "@/lib/types";

export interface LivePreviewProps {
  tab: PreviewTab;
  formMarkdown: string;
  englishMarkdown: string;
  copied: boolean;
  empty?: boolean;
  showCopy?: boolean;
  onTab: (tab: PreviewTab) => void;
  onCopy: () => void;
  onDownload: () => void;
}

const PREVIEW_TABS: ReadonlyArray<{
  id: PreviewTab;
  shortLabel: string;
  fullLabel: string;
  badge: string;
}> = [
  {
    id: "form",
    shortLabel: "Form ID",
    fullLabel: "Form ID",
    badge: "ID",
  },
  {
    id: "english",
    shortLabel: "Prompt EN",
    fullLabel: "Prompt EN",
    badge: "EN",
  },
];

export function LivePreview({
  tab,
  formMarkdown,
  englishMarkdown,
  copied,
  empty = false,
  showCopy = true,
  onTab,
  onCopy,
  onDownload,
}: LivePreviewProps) {
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = tab === "form" ? formMarkdown : englishMarkdown;
  const activeTabMeta = PREVIEW_TABS.find((item) => item.id === tab) ?? PREVIEW_TABS[0];
  const lineCount = empty || !active ? 0 : active.split("\n").length;

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % PREVIEW_TABS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + PREVIEW_TABS.length) % PREVIEW_TABS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = PREVIEW_TABS.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    onTab(PREVIEW_TABS[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-x-hidden bg-white">
      <div
        role="tablist"
        aria-label="Format output prompt"
        className="cell-grid shrink-0 grid-cols-2"
      >
        {PREVIEW_TABS.map((item, index) => {
          const isActive = tab === item.id;
          return (
            <button
              key={item.id}
              ref={(node) => {
                tabRefs.current[index] = node;
              }}
              id={`${baseId}-tab-${item.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={item.fullLabel}
              tabIndex={isActive ? 0 : -1}
              onClick={() => onTab(item.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`seg-btn relative min-w-0 ${
                isActive
                  ? "is-active after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-current"
                  : ""
              }`}
            >
              {item.shortLabel}
            </button>
          );
        })}
      </div>

      <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#111] px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
        <span className="min-w-0">Preview Markdown Live</span>
        <span className="shrink-0 font-mono text-[0.65rem] tabular-nums text-[#4a4a4a]">
          {empty ? activeTabMeta.badge : `${activeTabMeta.badge} ${lineCount} baris`}
        </span>
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${tab}`}
        className="flex min-h-0 min-w-0 flex-1 flex-col"
      >
        {empty ? (
          <div className="flex min-h-0 min-w-0 flex-1 items-start p-4 text-sm leading-6 text-[var(--mute)]">
            Pilih preset atau isi Format untuk mulai
          </div>
        ) : (
          <pre
            tabIndex={0}
            aria-label={activeTabMeta.fullLabel}
            className="mono-block min-h-0 min-w-0 flex-1 overflow-auto p-4 [overflow-wrap:anywhere]"
          >
            {active}
          </pre>
        )}
      </div>

      <div
        className={`grid shrink-0 border-t border-[#111] bg-white ${
          showCopy ? "grid-cols-[minmax(0,1fr)_auto]" : "grid-cols-1"
        }`}
      >
        {showCopy ? (
          <button
            type="button"
            className="builder-copy flex min-h-[56px] min-w-0 items-center justify-between gap-3 px-4 py-3.5 text-left"
            onClick={onCopy}
            disabled={empty}
          >
            <span className="min-w-0">
              <span className="block text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                Salin tab aktif
              </span>
              <span className="mt-0.5 inline-flex items-center gap-2 text-lg font-bold uppercase tracking-tight">
                {copied ? (
                  <Check size={18} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Copy size={18} strokeWidth={1.75} aria-hidden="true" />
                )}
                {copied ? "Tersalin" : "Copy"}
              </span>
            </span>
          </button>
        ) : null}
        <button
          type="button"
          className={`inline-flex min-h-[56px] items-center justify-center gap-2 whitespace-nowrap bg-white px-4 text-xs font-semibold uppercase tracking-[0.08em] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white ${
            showCopy ? "border-l border-[#111]" : ""
          }`}
          onClick={onDownload}
          disabled={empty}
        >
          <Download size={16} strokeWidth={1.75} aria-hidden="true" />
          Download .md
        </button>
      </div>

      <div className="shrink-0 border-t border-[#111] px-4 py-3 text-xs leading-5 text-[#333]">
        Tekan Cmd atau Ctrl plus Enter untuk menyalin tab aktif.
      </div>
    </div>
  );
}
