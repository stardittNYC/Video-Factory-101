"use client";

import { useMemo, useState } from "react";
import { PosterButton } from "@/components/PosterButton";
import {
  LOOKBOOK_BUILD_STEPS,
  LOOKBOOK_CATEGORIES,
  LOOKBOOK_CONTINUITY,
  LOOKBOOK_INTRO,
  LOOKBOOK_POSTER_NOTE,
  LOOKBOOK_TRANSFORM_EXAMPLE,
} from "@/lib/lookbooks";

interface LookbookLibraryProps {
  onUseLookbook: (lookbookId: string, name: string) => void;
  onOpenPoster: (src: string, alt: string) => void;
}

export function LookbookLibrary({
  onUseLookbook,
  onOpenPoster,
}: LookbookLibraryProps) {
  const [categoryId, setCategoryId] = useState("all");
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LOOKBOOK_CATEGORIES.filter(
      (category) => categoryId === "all" || category.id === categoryId,
    )
      .map((category) => ({
        ...category,
        styles: category.styles.filter((style) => {
          if (!q) return true;
          return [style.name, style.direction, category.name]
            .join(" ")
            .toLowerCase()
            .includes(q);
        }),
      }))
      .filter((category) => category.styles.length > 0);
  }, [categoryId, query]);

  return (
    <section id="lookbook" className="min-w-0 overflow-x-clip">
      <div className="grid min-w-0 border-b border-[#111] md:grid-cols-[120px_1fr] lg:grid-cols-[160px_1fr]">
        <div className="border-b border-[#111] px-4 py-4 text-5xl font-bold leading-none tracking-[-0.08em] sm:text-6xl md:border-b-0 md:border-r md:py-6 lg:text-[7rem]">
          02
        </div>
        <div className="flex min-w-0 flex-col justify-end px-4 py-4 md:py-6">
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Lookbook Reference Library
          </div>
          <h2 className="mt-2 max-w-3xl text-3xl font-bold uppercase leading-[0.95] tracking-tight text-balance sm:text-4xl lg:text-6xl">
            5 Kategori
            <br />
            42 Gaya
          </h2>
        </div>
      </div>

      <div className="grid min-w-0 border-b border-[#111] md:grid-cols-2">
        {LOOKBOOK_INTRO.map((text) => (
          <p
            key={text}
            className="min-w-0 border-b border-[#111] px-4 py-5 text-sm leading-7 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0"
          >
            {text}
          </p>
        ))}
      </div>

      <div className="grid min-w-0 grid-cols-1 border-b border-[#111] lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="grid min-w-0 grid-cols-2 gap-px border-b border-[#111] bg-[#111] sm:grid-cols-3 lg:border-b-0 lg:border-r">
          <button
            type="button"
            aria-pressed={categoryId === "all"}
            className={`flex min-h-[44px] min-w-0 items-center justify-center px-3 py-2.5 text-center text-[0.72rem] font-semibold uppercase leading-[1.2] tracking-[0.04em] ${
              categoryId === "all"
                ? "bg-[#111] text-white"
                : "bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
            }`}
            onClick={() => setCategoryId("all")}
          >
            Semua
          </button>
          {LOOKBOOK_CATEGORIES.map((category) => {
            const isActive = categoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                className={`flex min-h-[44px] min-w-0 items-center justify-center px-3 py-2.5 text-center text-[0.72rem] font-semibold uppercase leading-[1.2] tracking-[0.04em] ${
                  isActive
                    ? "bg-[#111] text-white"
                    : "bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                }`}
                onClick={() => setCategoryId(category.id)}
              >
                {category.number} {category.name}
              </button>
            );
          })}
        </div>
        <div className="flex min-w-0 items-stretch bg-white">
          <input
            type="text"
            role="searchbox"
            aria-label="Cari lookbook atau arah visual"
            className="min-h-[44px] min-w-0 flex-1 rounded-none bg-white px-3 py-2.5 text-sm outline-none placeholder:text-[#4a4a4a] focus:bg-[#f6f6f6]"
            placeholder="Cari lookbook atau arah visual"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query ? (
            <button
              type="button"
              aria-label="Hapus pencarian lookbook"
              className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border-l border-[#111] bg-white text-lg leading-none text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
              onClick={() => setQuery("")}
            >
              <span aria-hidden="true">×</span>
            </button>
          ) : null}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-start gap-4 border-b border-[#111] px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm">Tidak ada gaya lookbook yang cocok.</p>
          <button
            type="button"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap border border-[#111] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
            onClick={() => {
              setQuery("");
              setCategoryId("all");
            }}
          >
            Reset pencarian
          </button>
        </div>
      ) : (
        visible.map((category) => (
          <div key={category.id} className="min-w-0 border-b border-[#111]">
            <div className="grid min-w-0 lg:grid-cols-[260px_minmax(0,1fr)]">
              <div className="min-w-0 border-b border-[#111] p-4 lg:sticky lg:top-[calc(var(--header-h)+1rem)] lg:self-start lg:border-b-0">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:block">
                  <div className="w-full max-w-[200px] shrink-0 lg:max-w-none">
                    <PosterButton
                      src={category.poster}
                      alt={category.posterAlt}
                      onOpen={onOpenPoster}
                    />
                  </div>
                  <div className="min-w-0 lg:hidden">
                    <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
                      Kategori {category.number}
                    </div>
                    <h3 className="mt-1 text-2xl font-bold uppercase tracking-tight text-balance sm:text-3xl">
                      {category.name}
                    </h3>
                    <div className="mt-2 font-mono text-xs text-[#4a4a4a]">
                      {String(category.styles.length).padStart(2, "0")} gaya
                    </div>
                  </div>
                </div>
              </div>
              <div className="min-w-0 lg:border-l lg:border-[#111]">
                <div className="hidden border-b border-[#111] px-4 py-4 lg:block">
                  <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
                    Kategori {category.number}
                  </div>
                  <h3 className="mt-1 text-3xl font-bold uppercase tracking-tight text-balance">
                    {category.name}
                  </h3>
                </div>
                {category.styles.map((style, index) => (
                  <div
                    key={style.id}
                    className="grid min-w-0 border-b border-[#111] last:border-b-0 lg:grid-cols-[56px_minmax(0,1fr)_auto]"
                  >
                    <div className="border-b border-[#111] px-4 py-2.5 font-mono text-sm lg:border-b-0 lg:border-r lg:py-4">
                      {String(index + 1).padStart(2, "0")}.
                    </div>
                    <div className="min-w-0 px-4 py-4">
                      <div className="text-lg font-semibold uppercase leading-snug">
                        {style.name}
                      </div>
                      <p className="mt-1 break-words text-sm leading-6 text-[#333]">
                        {style.direction}
                      </p>
                    </div>
                    <div className="flex items-center border-t border-[#111] px-4 py-2.5 lg:border-l lg:border-t-0 lg:py-3">
                      <button
                        type="button"
                        className="flex min-h-[44px] items-center gap-3 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.08em]"
                        onClick={() => onUseLookbook(style.id, style.name)}
                      >
                        Pakai di Scene
                        <span className="circle-btn" aria-hidden="true">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))
      )}

      <div className="grid min-w-0 border-b border-[#111] xl:grid-cols-2">
        <div className="min-w-0 border-b border-[#111] p-4 xl:border-b-0 xl:border-r">
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Building a Cohesive Lookbook
          </div>
          <ol className="mt-4 space-y-2">
            {LOOKBOOK_BUILD_STEPS.map((step, index) => (
              <li
                key={step.title}
                className="grid min-w-0 grid-cols-[48px_minmax(0,1fr)] border border-[#111]"
              >
                <div className="border-r border-[#111] px-3 py-2 font-mono text-sm">
                  {String(index + 1).padStart(2, "0")}.
                </div>
                <div className="min-w-0 break-words px-3 py-2 text-sm">
                  <strong>{step.title}:</strong> {step.detail}
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 p-4">
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            {LOOKBOOK_TRANSFORM_EXAMPLE.title}
          </div>
          <p className="mt-3 text-sm leading-6">
            {LOOKBOOK_TRANSFORM_EXAMPLE.intro}
          </p>
          <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#4a4a4a] sm:hidden">
            Geser tabel ke samping untuk melihat semua kolom
          </p>
          <div
            className="table-wrap mt-2 sm:mt-4"
            tabIndex={0}
            role="region"
            aria-label={LOOKBOOK_TRANSFORM_EXAMPLE.title}
          >
            <table className="studio-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Scene</th>
                  <th>Wardrobe and environment</th>
                  <th>Mood</th>
                </tr>
              </thead>
              <tbody>
                {LOOKBOOK_TRANSFORM_EXAMPLE.rows.map((row) => (
                  <tr key={row[1]}>
                    {row.map((cell, cellIndex) => (
                      <td key={`${cell}-${cellIndex}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-6">
            <strong>Continuity tip:</strong> {LOOKBOOK_CONTINUITY}
          </p>
          <p className="mt-3 text-sm leading-6">{LOOKBOOK_POSTER_NOTE}</p>
        </div>
      </div>
    </section>
  );
}
