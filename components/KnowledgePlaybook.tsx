"use client";

import { useMemo, useRef, useState } from "react";
import { PosterButton } from "@/components/PosterButton";
import { KNOWLEDGE_MODULES, knowledgeSearchText } from "@/lib/knowledge";
import type { KnowledgeApplyTarget } from "@/lib/types";

interface KnowledgePlaybookProps {
  onCopy: (keyword: string) => void;
  onApply: (
    target: KnowledgeApplyTarget,
    applyId: string | undefined,
    keyword: string,
  ) => void;
  onOpenPoster: (src: string, alt: string) => void;
}

export function KnowledgePlaybook({
  onCopy,
  onApply,
  onOpenPoster,
}: KnowledgePlaybookProps) {
  const [activeId, setActiveId] = useState(KNOWLEDGE_MODULES[0].id);
  const [query, setQuery] = useState("");
  const contentRef = useRef<HTMLDivElement>(null);

  const trimmedQuery = query.trim();

  const matches = useMemo(() => {
    const q = trimmedQuery.toLowerCase();
    if (!q) return KNOWLEDGE_MODULES;
    return KNOWLEDGE_MODULES.filter((module) =>
      knowledgeSearchText(module).includes(q),
    );
  }, [trimmedQuery]);

  const visible = trimmedQuery
    ? matches
    : KNOWLEDGE_MODULES.filter((module) => module.id === activeId);

  const selectModule = (moduleId: string) => {
    setActiveId(moduleId);
    setQuery("");
    if (contentRef.current && contentRef.current.getBoundingClientRect().top < 0) {
      contentRef.current.scrollIntoView({ block: "start" });
    }
  };

  return (
    <section id="knowledge" className="min-w-0 overflow-x-clip">
      <div className="grid min-w-0 border-b border-[#111] md:grid-cols-[120px_1fr] lg:grid-cols-[160px_1fr]">
        <div className="border-b border-[#111] px-4 py-4 text-5xl font-bold leading-none tracking-[-0.08em] sm:text-6xl md:border-b-0 md:border-r md:py-6 lg:text-[7rem]">
          03
        </div>
        <div className="flex min-w-0 flex-col justify-end px-4 py-4 md:py-6">
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Filmmaking Knowledge
          </div>
          <h2 className="mt-2 max-w-3xl text-3xl font-bold uppercase leading-[0.95] tracking-tight text-balance sm:text-4xl lg:text-6xl">
            Playbook Lengkap
            <br />
            01 sampai 08
          </h2>
        </div>
      </div>

      <div className="grid min-w-0 border-b border-[#111] lg:grid-cols-[240px_minmax(0,1fr)]">
        <nav
          aria-label="Index Modul"
          className="no-scrollbar sticky top-[var(--header-h)] z-20 flex min-w-0 overflow-x-auto border-b border-[#111] bg-white lg:hidden"
        >
          {KNOWLEDGE_MODULES.map((module) => {
            const matched = matches.some((item) => item.id === module.id);
            const isActive = module.id === activeId && !trimmedQuery;
            const isDimmed = Boolean(trimmedQuery) && !matched;
            return (
              <button
                key={module.id}
                type="button"
                data-module={module.id}
                aria-pressed={isActive}
                className={`min-h-[48px] shrink-0 whitespace-nowrap border-r border-[#111] px-4 text-left text-xs font-semibold uppercase tracking-[0.06em] last:border-r-0 ${
                  isActive
                    ? "bg-[#111] text-white"
                    : "bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#f4f4f4]"
                } ${isDimmed ? "opacity-35" : ""}`}
                onClick={(event) => {
                  event.currentTarget.scrollIntoView({
                    block: "nearest",
                    inline: "nearest",
                  });
                  selectModule(module.id);
                }}
              >
                <span className="mr-1.5 font-mono">{module.number}.</span>
                {module.title}
              </button>
            );
          })}
        </nav>

        <aside
          aria-label="Index Modul"
          className="hidden border-[#111] bg-white lg:sticky lg:top-[var(--header-h)] lg:block lg:max-h-[calc(100dvh-var(--header-h))] lg:self-start lg:overflow-y-auto"
        >
          <div className="border-b border-[#111] px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Index Modul
          </div>
          {KNOWLEDGE_MODULES.map((module) => {
            const matched = matches.some((item) => item.id === module.id);
            const isActive = module.id === activeId && !trimmedQuery;
            const isDimmed = Boolean(trimmedQuery) && !matched;
            return (
              <button
                key={module.id}
                type="button"
                data-module={module.id}
                aria-pressed={isActive}
                className={`grid w-full min-w-0 grid-cols-[48px_minmax(0,1fr)] border-b border-[#111] text-left ${
                  isActive
                    ? "bg-[#111] text-white"
                    : "bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#f4f4f4]"
                } ${isDimmed ? "opacity-35" : ""}`}
                onClick={() => selectModule(module.id)}
              >
                <span
                  className={`flex items-center border-r px-3 py-3 font-mono text-sm ${
                    isActive ? "border-white/25" : "border-[#111]"
                  }`}
                >
                  {module.number}.
                </span>
                <span className="min-w-0 px-3 py-3 text-xs font-semibold uppercase leading-snug">
                  {module.title}
                </span>
              </button>
            );
          })}
        </aside>

        <div
          ref={contentRef}
          className="min-w-0 scroll-mt-[calc(var(--header-h)+50px)] lg:scroll-mt-[var(--header-h)] lg:border-l lg:border-[#111]"
        >
          <div className="flex min-w-0 items-stretch border-b border-[#111] bg-white">
            <input
              type="text"
              role="searchbox"
              aria-label="Cari kata kunci di 8 modul"
              className="min-h-[44px] min-w-0 flex-1 rounded-none bg-white px-3 py-2.5 text-sm outline-none placeholder:text-[#4a4a4a] focus:bg-[#f6f6f6]"
              placeholder="Cari kata kunci di 8 modul"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            {query ? (
              <button
                type="button"
                aria-label="Hapus pencarian knowledge"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border-l border-[#111] bg-white text-lg leading-none text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                onClick={() => setQuery("")}
              >
                <span aria-hidden="true">×</span>
              </button>
            ) : null}
          </div>

          {visible.length === 0 ? (
            <div className="flex flex-col items-start gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm">Tidak ada modul yang cocok.</p>
              <button
                type="button"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap border border-[#111] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                onClick={() => setQuery("")}
              >
                Reset pencarian
              </button>
            </div>
          ) : (
            visible.map((module) => (
              <article
                key={module.id}
                className="min-w-0 border-b border-[#111] last:border-b-0"
              >
                <div className="grid min-w-0 border-b border-[#111] md:grid-cols-[120px_minmax(0,1fr)]">
                  <div className="border-b border-[#111] px-4 py-4 text-4xl font-bold leading-none sm:text-5xl md:border-b-0 md:border-r md:py-5 lg:text-6xl">
                    {module.number}
                  </div>
                  <div className="min-w-0 px-4 py-4 md:py-5">
                    <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
                      Knowledge {module.number}
                    </div>
                    <h3 className="mt-1 text-2xl font-bold uppercase tracking-tight text-balance sm:text-3xl">
                      {module.title}
                    </h3>
                  </div>
                </div>
                <div className="min-w-0 space-y-4 px-4 py-5">
                  {module.intro.map((paragraph) => (
                    <p key={paragraph} className="break-words text-sm leading-7">
                      {paragraph}
                    </p>
                  ))}
                  <div className="break-words border border-[#111] px-4 py-3 text-sm leading-6">
                    {module.callout}
                  </div>
                  {module.note ? (
                    <p className="break-words text-sm leading-6 text-[#333]">
                      {module.note}
                    </p>
                  ) : null}
                </div>
                {module.poster ? (
                  <div className="min-w-0 border-t border-[#111] p-4">
                    <div className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
                      Referensi Visual
                    </div>
                    <div className="w-full max-w-md lg:max-w-xl">
                      <PosterButton
                        src={module.poster}
                        alt={module.posterAlt ?? module.title}
                        onOpen={onOpenPoster}
                      />
                    </div>
                  </div>
                ) : null}
                {module.sections.map((section, sectionIndex) => (
                  <div
                    key={`${module.id}-${sectionIndex}`}
                    className="min-w-0 border-t border-[#111] px-4 py-5"
                  >
                    {section.heading ? (
                      <h4 className="text-xl font-bold uppercase tracking-tight text-balance">
                        {section.heading}
                      </h4>
                    ) : null}
                    {section.paragraphs?.map((paragraph) => (
                      <p
                        key={paragraph}
                        className="mt-3 break-words text-sm leading-7"
                      >
                        {paragraph}
                      </p>
                    ))}
                    {section.numbered ? (
                      <ol className="mt-3 space-y-2">
                        {section.numbered.map((item, index) => (
                          <li
                            key={item}
                            className="grid min-w-0 grid-cols-[48px_minmax(0,1fr)] border border-[#111]"
                          >
                            <div className="border-r border-[#111] px-3 py-2 font-mono text-sm">
                              {String(index + 1).padStart(2, "0")}.
                            </div>
                            <div className="min-w-0 break-words px-3 py-2 text-sm leading-6">
                              {item}
                            </div>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {section.bullets ? (
                      <ul className="mt-3 space-y-2">
                        {section.bullets.map((item, index) => (
                          <li
                            key={item}
                            className="grid min-w-0 grid-cols-[48px_minmax(0,1fr)] border border-[#111]"
                          >
                            <div className="border-r border-[#111] px-3 py-2 font-mono text-sm">
                              {String(index + 1).padStart(2, "0")}.
                            </div>
                            <div className="min-w-0 break-words px-3 py-2 text-sm leading-6">
                              {item}
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {section.code ? (
                      <pre className="mono-block mt-3 max-w-full overflow-x-auto border border-[#111] p-3">
                        {section.code}
                      </pre>
                    ) : null}
                    {section.tables?.map((table, tableIndex) => {
                      const hasActions = table.rows.some((row) => row.keyword);
                      return (
                        <div key={`${module.id}-table-${tableIndex}`} className="min-w-0">
                          <p className="mt-4 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#4a4a4a] md:hidden">
                            Geser tabel ke samping untuk melihat semua kolom
                          </p>
                          <div
                            className="table-wrap mt-2 md:mt-4"
                            tabIndex={0}
                            role="region"
                            aria-label={
                              section.heading
                                ? `Tabel ${section.heading}`
                                : `Tabel ${module.title}`
                            }
                          >
                            <table className="studio-table">
                              <thead>
                                <tr>
                                  {table.headers.map((header) => (
                                    <th key={header}>{header}</th>
                                  ))}
                                  {hasActions ? <th>Aksi</th> : null}
                                </tr>
                              </thead>
                              <tbody>
                                {table.rows.map((row, rowIndex) => (
                                  <tr key={`${row.cells.join("|")}-${rowIndex}`}>
                                    {row.cells.map((cell, cellIndex) => (
                                      <td
                                        key={`${cell}-${cellIndex}`}
                                        className={
                                          cellIndex === row.cells.length - 1 &&
                                          row.keyword
                                            ? "keyword-cell"
                                            : ""
                                        }
                                      >
                                        {cell}
                                      </td>
                                    ))}
                                    {row.keyword ? (
                                      <td>
                                        <div className="flex flex-col gap-2">
                                          <button
                                            type="button"
                                            className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap border border-[#111] bg-white px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                                            onClick={() =>
                                              onCopy(row.keyword ?? "")
                                            }
                                          >
                                            Copy
                                          </button>
                                          {row.applyTarget ? (
                                            <button
                                              type="button"
                                              className="inline-flex min-h-[40px] items-center justify-center whitespace-nowrap border border-[#111] bg-white px-3 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                                              onClick={() =>
                                                onApply(
                                                  row.applyTarget!,
                                                  row.applyId,
                                                  row.keyword ?? "",
                                                )
                                              }
                                            >
                                              Masuk ke Builder →
                                            </button>
                                          ) : null}
                                        </div>
                                      </td>
                                    ) : hasActions ? (
                                      <td />
                                    ) : null}
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
