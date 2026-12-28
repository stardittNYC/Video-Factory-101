"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { KeywordOption } from "@/lib/types";

interface SearchSelectProps {
  label: string;
  value: string;
  options: KeywordOption[];
  placeholder?: string;
  preview?: string;
  onChange: (id: string) => void;
}

export function SearchSelect({
  label,
  value,
  options,
  placeholder = "Pilih opsi",
  preview,
  onChange,
}: SearchSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = options.find((item) => item.id === value);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((item) =>
      [item.label, item.keyword, item.detail, item.group]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [options, query]);

  const groups = useMemo(() => {
    const map = new Map<string, KeywordOption[]>();
    for (const item of filtered) {
      const key = item.group ?? "Pilihan";
      const list = map.get(key) ?? [];
      list.push(item);
      map.set(key, list);
    }
    return [...map.entries()];
  }, [filtered]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointer);
    return () => document.removeEventListener("mousedown", onPointer);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <div className="mb-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
        {label}
      </div>
      <button
        type="button"
        className="studio-input flex items-center justify-between gap-3 text-left"
        onClick={() => setOpen((current) => !current)}
      >
        <span className={selected ? "" : "text-[#666]"}>
          {selected?.label ?? placeholder}
        </span>
        <span aria-hidden>▾</span>
      </button>
      {preview ? (
        <p className="mt-2 text-sm leading-6 text-[#333]">{preview}</p>
      ) : null}
      {open ? (
        <div className="absolute z-30 mt-0 max-h-72 w-full overflow-auto border border-[#111] bg-white">
          <input
            className="studio-input border-0 border-b border-[#111]"
            value={query}
            placeholder="Cari"
            onChange={(event) => setQuery(event.target.value)}
            autoFocus
          />
          {groups.length === 0 ? (
            <div className="px-3 py-3 text-sm">Tidak ada hasil.</div>
          ) : (
            groups.map(([group, items]) => (
              <div key={group}>
                <div className="border-b border-[#111] bg-[#f4f4f4] px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.08em]">
                  {group}
                </div>
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`block w-full border-b border-[#111] px-3 py-2 text-left text-sm hover:bg-[#111] hover:text-white ${
                      item.id === value ? "bg-[#111] text-white" : ""
                    }`}
                    onClick={() => {
                      onChange(item.id);
                      setOpen(false);
                      setQuery("");
                    }}
                  >
                    <div className="font-medium">{item.label}</div>
                    {item.detail ? (
                      <div className="mt-1 text-xs opacity-80">{item.detail}</div>
                    ) : null}
                  </button>
                ))}
              </div>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}
