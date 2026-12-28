"use client";

import { useMemo, useState } from "react";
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

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KNOWLEDGE_MODULES;
    return KNOWLEDGE_MODULES.filter((module) =>
      knowledgeSearchText(module).includes(q),
    );
  }, [query]);

  const visible = query.trim()
    ? matches
    : KNOWLEDGE_MODULES.filter((module) => module.id === activeId);

  return (
    <section id="knowledge" className="border-t border-[#111]">
      <div className="grid border-b border-[#111] md:grid-cols-[180px_1fr]">
        <div className="border-b border-[#111] px-4 py-6 text-[7rem] font-bold leading-none tracking-[-0.08em] md:border-b-0 md:border-r md:text-[8.5rem]">
          03
        </div>
        <div className="flex flex-col justify-end px-4 py-6">
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Filmmaking Knowledge
          </div>
          <h2 className="mt-2 max-w-3xl text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
            Playbook Lengkap
            <br />
            01 sampai 08
          </h2>
        </div>
      </div>

      <div className="grid min-w-0 border-b border-[#111] lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="border-b border-[#111] lg:border-b-0 lg:border-r">
          <div className="border-b border-[#111] px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
            Index Modul
          </div>
          {KNOWLEDGE_MODULES.map((module) => {
            const matched = matches.some((item) => item.id === module.id);
            return (
              <button
                key={module.id}
                type="button"
                data-module={module.id}
                className={`grid w-full grid-cols-[56px_1fr] border-b border-[#111] text-left ${
                  module.id === activeId && !query.trim()
                    ? "bg-[#111] text-white"
                    : ""
                } ${query.trim() && !matched ? "opacity-35" : ""}`}
                onClick={() => {
                  setActiveId(module.id);
                  setQuery("");
                }}
              >
                <span className="border-r border-[#111] px-3 py-3 font-mono text-sm">
                  {module.number}.
                </span>
                <span className="px-3 py-3 text-sm font-semibold uppercase">
                  {module.title}
                </span>
              </button>
            );
          })}
        </aside>
        <div className="min-w-0">
          <input
            className="studio-input border-0 border-b border-[#111]"
            placeholder="Cari kata kunci di 8 modul"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {visible.length === 0 ? (
            <div className="px-4 py-8 text-sm">Tidak ada modul yang cocok.</div>
          ) : (
            visible.map((module) => (
              <article key={module.id} className="border-b border-[#111] last:border-b-0">
                <div className="grid border-b border-[#111] md:grid-cols-[120px_1fr]">
                  <div className="border-b border-[#111] px-4 py-5 text-6xl font-bold leading-none md:border-b-0 md:border-r">
                    {module.number}
                  </div>
                  <div className="px-4 py-5">
                    <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
                      Knowledge {module.number}
                    </div>
                    <h3 className="mt-1 text-3xl font-bold uppercase tracking-tight">
                      {module.title}
                    </h3>
                  </div>
                </div>
                <div className="space-y-4 px-4 py-5">
                  {module.intro.map((paragraph) => (
                    <p key={paragraph} className="text-sm leading-7">
                      {paragraph}
                    </p>
                  ))}
                  <div className="border border-[#111] px-4 py-3 text-sm leading-6">
                    {module.callout}
                  </div>
                </div>
                {module.poster ? (
                  <div className="border-t border-[#111] p-4">
                    <div className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
                      Referensi Visual
                    </div>
                    <PosterButton
                      src={module.poster}
                      alt={module.posterAlt ?? module.title}
                      onOpen={onOpenPoster}
                    />
                  </div>
                ) : null}
                {module.sections.map((section, sectionIndex) => (
                  <div key={`${module.id}-${sectionIndex}`} className="border-t border-[#111] px-4 py-5">
                    {section.heading ? (
                      <h4 className="text-xl font-bold uppercase tracking-tight">
                        {section.heading}
                      </h4>
                    ) : null}
                    {section.paragraphs?.map((paragraph) => (
                      <p key={paragraph} className="mt-3 text-sm leading-7">
                        {paragraph}
                      </p>
                    ))}
                    {section.numbered ? (
                      <ol className="mt-3 space-y-2">
                        {section.numbered.map((item, index) => (
                          <li key={item} className="grid grid-cols-[48px_1fr] border border-[#111]">
                            <div className="border-r border-[#111] px-3 py-2 font-mono text-sm">
                              {String(index + 1).padStart(2, "0")}.
                            </div>
                            <div className="px-3 py-2 text-sm leading-6">{item}</div>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {section.bullets ? (
                      <ul className="mt-3 space-y-2">
                        {section.bullets.map((item, index) => (
                          <li key={item} className="grid grid-cols-[48px_1fr] border border-[#111]">
                            <div className="border-r border-[#111] px-3 py-2 font-mono text-sm">
                              {String(index + 1).padStart(2, "0")}.
                            </div>
                            <div className="px-3 py-2 text-sm leading-6">{item}</div>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {section.code ? (
                      <pre className="mono-block mt-3 overflow-auto border border-[#111] p-3">
                        {section.code}
                      </pre>
                    ) : null}
                    {section.tables?.map((table, tableIndex) => (
                      <div key={`${module.id}-table-${tableIndex}`} className="table-wrap mt-4">
                        <table className="studio-table">
                          <thead>
                            <tr>
                              {table.headers.map((header) => (
                                <th key={header}>{header}</th>
                              ))}
                              {table.rows.some((row) => row.keyword) ? (
                                <th>Aksi</th>
                              ) : null}
                            </tr>
                          </thead>
                          <tbody>
                            {table.rows.map((row) => (
                              <tr key={row.cells.join("|")}>
                                {row.cells.map((cell, cellIndex) => (
                                  <td
                                    key={`${cell}-${cellIndex}`}
                                    className={
                                      cellIndex === row.cells.length - 1 && row.keyword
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
                                        className="border border-[#111] px-2 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em]"
                                        onClick={() => onCopy(row.keyword ?? "")}
                                      >
                                        Copy
                                      </button>
                                      {row.applyTarget ? (
                                        <button
                                          type="button"
                                          className="border border-[#111] px-2 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em]"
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
                                ) : row.keyword === undefined &&
                                  table.rows.some((item) => item.keyword) ? (
                                  <td />
                                ) : null}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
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
