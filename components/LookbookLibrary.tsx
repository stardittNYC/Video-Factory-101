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
    <section id="lookbook" className="border-t border-[#111]">
      <div className="grid border-b border-[#111] md:grid-cols-[180px_1fr]">
        <div className="border-b border-[#111] px-4 py-6 text-[7rem] font-bold leading-none tracking-[-0.08em] md:border-b-0 md:border-r md:text-[8.5rem]">
          02
        </div>
        <div className="flex flex-col justify-end px-4 py-6">
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Lookbook Reference Library
          </div>
          <h2 className="mt-2 max-w-3xl text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
            5 Kategori
            <br />
            42 Gaya
          </h2>
        </div>
      </div>

      <div className="grid border-b border-[#111] md:grid-cols-2">
        {LOOKBOOK_INTRO.map((text) => (
          <p
            key={text}
            className="border-b border-[#111] px-4 py-5 text-sm leading-7 md:border-b-0 md:border-r md:last:border-r-0"
          >
            {text}
          </p>
        ))}
      </div>

      <div className="grid border-b border-[#111] md:grid-cols-[1fr_280px]">
        <div className="cell-grid grid-cols-2 border-b border-[#111] sm:grid-cols-3 md:border-b-0 md:border-r">
          <button
            type="button"
            className={`seg-btn ${categoryId === "all" ? "is-active" : ""}`}
            onClick={() => setCategoryId("all")}
          >
            Semua
          </button>
          {LOOKBOOK_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              className={`seg-btn ${categoryId === category.id ? "is-active" : ""}`}
              onClick={() => setCategoryId(category.id)}
            >
              {category.number} {category.name}
            </button>
          ))}
        </div>
        <input
          className="studio-input border-0"
          placeholder="Cari lookbook atau arah visual"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      {visible.map((category) => (
        <div key={category.id} className="border-b border-[#111]">
          <div className="grid min-w-0 md:grid-cols-[280px_minmax(0,1fr)]">
            <div className="border-b border-[#111] p-4 md:sticky md:top-24 md:self-start md:border-b-0 md:border-r">
              <PosterButton
                src={category.poster}
                alt={category.posterAlt}
                onOpen={onOpenPoster}
              />
            </div>
            <div>
              <div className="border-b border-[#111] px-4 py-4">
                <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
                  Kategori {category.number}
                </div>
                <h3 className="mt-1 text-3xl font-bold uppercase tracking-tight">
                  {category.name}
                </h3>
              </div>
              {category.styles.map((style, index) => (
                <div
                  key={style.id}
                  className="grid border-b border-[#111] last:border-b-0 md:grid-cols-[72px_1fr_auto]"
                >
                  <div className="border-b border-[#111] px-4 py-4 font-mono text-sm md:border-b-0 md:border-r">
                    {String(index + 1).padStart(2, "0")}.
                  </div>
                  <div className="px-4 py-4">
                    <div className="text-lg font-semibold uppercase">{style.name}</div>
                    <p className="mt-1 text-sm leading-6 text-[#333]">{style.direction}</p>
                  </div>
                  <div className="flex items-center border-t border-[#111] px-4 py-3 md:border-l md:border-t-0">
                    <button
                      type="button"
                      className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.08em]"
                      onClick={() => onUseLookbook(style.id, style.name)}
                    >
                      Pakai di Scene
                      <span className="circle-btn">→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}

      <div className="grid border-b border-[#111] md:grid-cols-2">
        <div className="min-w-0 border-b border-[#111] p-4 md:border-b-0 md:border-r">
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Building a Cohesive Lookbook
          </div>
          <ol className="mt-4 space-y-2">
            {LOOKBOOK_BUILD_STEPS.map((step, index) => (
              <li key={step.title} className="grid grid-cols-[48px_1fr] border border-[#111]">
                <div className="border-r border-[#111] px-3 py-2 font-mono text-sm">
                  {String(index + 1).padStart(2, "0")}.
                </div>
                <div className="px-3 py-2 text-sm">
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
          <p className="mt-3 text-sm leading-6">{LOOKBOOK_TRANSFORM_EXAMPLE.intro}</p>
          <div className="table-wrap mt-4">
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
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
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
