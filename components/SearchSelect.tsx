"use client";

import { ChevronDown, X } from "lucide-react";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import type { KeywordOption } from "@/lib/types";

export interface SearchSelectProps {
  label: string;
  value: string;
  options: KeywordOption[];
  placeholder?: string;
  preview?: string;
  clearable?: boolean;
  onChange: (id: string) => void;
}

interface MenuPosition {
  top: number;
  left: number;
  width: number;
  maxHeight: number;
  openUp: boolean;
}

export function SearchSelect({
  label,
  value,
  options,
  placeholder = "Pilih opsi",
  preview,
  clearable = true,
  onChange,
}: SearchSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState<MenuPosition | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const labelId = useId();
  const valueId = useId();
  const listboxId = useId();
  const selected = options.find((item) => item.id === value);
  const showClear = clearable !== false && Boolean(value);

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

  const updateMenuPosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const gap = 0;
    const viewportPad = 8;
    const spaceBelow = window.innerHeight - rect.bottom - viewportPad;
    const spaceAbove = rect.top - viewportPad;
    const desired = Math.min(288, Math.round(window.innerHeight * 0.45));
    const openUp = spaceBelow < 180 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(
      140,
      Math.min(desired, openUp ? spaceAbove - gap : spaceBelow - gap),
    );
    setMenu({
      top: openUp ? rect.top - gap : rect.bottom + gap,
      left: rect.left,
      width: rect.width + (showClear ? 44 : 0),
      maxHeight,
      openUp,
    });
  }, [showClear]);

  useLayoutEffect(() => {
    if (!open) return;
    updateMenuPosition();
    function onReposition() {
      updateMenuPosition();
    }
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [open, updateMenuPosition]);

  useEffect(() => {
    function onPointer(event: PointerEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) return;
      if (menuRef.current?.contains(target)) return;
      setOpen(false);
    }
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, []);

  useEffect(() => {
    if (!open) return;
    if (window.matchMedia?.("(pointer: fine)").matches) {
      searchInputRef.current?.focus();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function handleClear() {
    onChange("");
    setOpen(false);
    setQuery("");
  }

  const dropdown =
    open && menu && typeof document !== "undefined"
      ? createPortal(
          <div
            ref={menuRef}
            className={`${
              document.body.classList.contains("builder-theme")
                ? "builder-theme"
                : ""
            } fixed z-[70] overflow-y-auto overscroll-contain border border-[#111] bg-white shadow-[4px_4px_0_#111]`}
            style={{
              top: menu.openUp ? undefined : menu.top,
              bottom: menu.openUp
                ? window.innerHeight - menu.top
                : undefined,
              left: menu.left,
              width: menu.width,
              maxHeight: menu.maxHeight,
            }}
          >
            <input
              ref={searchInputRef}
              type="text"
              aria-label={`Cari ${label}`}
              className="sticky top-0 z-10 min-h-[44px] w-full rounded-none border-0 border-b border-[#111] bg-white px-3 py-2.5 text-sm outline-none placeholder:text-[#4a4a4a] focus:bg-[#f6f6f6] focus-visible:-outline-offset-2"
              value={query}
              placeholder="Cari"
              onChange={(event) => setQuery(event.target.value)}
            />
            {showClear ? (
              <button
                type="button"
                className="flex min-h-[44px] w-full items-center justify-between border-b border-[#111] bg-white px-3 py-2 text-left text-sm font-medium [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                onClick={handleClear}
              >
                <span>Kosongkan pilihan</span>
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            ) : null}
            {groups.length === 0 ? (
              <div id={listboxId} role="status" className="px-3 py-3 text-sm">
                Tidak ada hasil.
              </div>
            ) : (
              <div id={listboxId} role="listbox" aria-labelledby={labelId}>
                {groups.map(([group, items], groupIndex) => {
                  const groupId = `${listboxId}-group-${groupIndex}`;
                  return (
                    <div key={group} role="group" aria-labelledby={groupId}>
                      <div
                        id={groupId}
                        className="border-b border-[#111] bg-[#f4f4f4] px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.08em]"
                      >
                        {group}
                      </div>
                      {items.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={item.id === value}
                          className={`block min-h-[44px] w-full border-b border-[#111] px-3 py-2 text-left text-sm [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white ${
                            item.id === value
                              ? "bg-[#111] text-white [.builder-theme_&]:bg-[var(--accent)] [.builder-theme_&]:text-white"
                              : ""
                          }`}
                          onClick={() => {
                            onChange(item.id);
                            setOpen(false);
                            setQuery("");
                          }}
                        >
                          <div className="font-medium">{item.label}</div>
                          {item.detail ? (
                            <div className="mt-1 text-xs opacity-80">
                              {item.detail}
                            </div>
                          ) : null}
                        </button>
                      ))}
                    </div>
                  );
                })}
              </div>
            )}
          </div>,
          document.body,
        )
      : null;

  return (
    <div ref={rootRef} className="relative">
      <div
        id={labelId}
        className="mb-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em]"
      >
        {label}
      </div>
      <div className="flex items-stretch">
        <button
          ref={triggerRef}
          type="button"
          aria-labelledby={`${labelId} ${valueId}`}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={open ? listboxId : undefined}
          className="studio-input flex min-h-[44px] min-w-0 flex-1 items-center justify-between gap-3 text-left"
          onClick={() => setOpen((current) => !current)}
        >
          <span
            id={valueId}
            className={
              selected ? "min-w-0 break-words" : "min-w-0 break-words text-[#666]"
            }
          >
            {selected?.label ?? placeholder}
          </span>
          <ChevronDown size={16} strokeWidth={1.75} aria-hidden="true" />
        </button>
        {showClear ? (
          <button
            type="button"
            aria-label={`Hapus ${label}`}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-l-0 border-[#111] bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
            onClick={handleClear}
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        ) : null}
      </div>
      {preview ? (
        <p className="mt-2 text-sm leading-6 text-[#333]">{preview}</p>
      ) : null}
      {dropdown}
    </div>
  );
}
