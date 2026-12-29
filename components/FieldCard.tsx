"use client";

import { useId } from "react";
import { SearchSelect } from "@/components/SearchSelect";
import type { KeywordOption } from "@/lib/types";

export interface FieldCardProps {
  label: string;
  value: string;
  customValue: string;
  options: KeywordOption[];
  placeholder?: string;
  customPlaceholder: string;
  onChangeValue: (id: string) => void;
  onChangeCustom: (text: string) => void;
  onClearAll?: () => void;
}

export function FieldCard({
  label,
  value,
  customValue,
  options,
  placeholder,
  customPlaceholder,
  onChangeValue,
  onChangeCustom,
  onClearAll,
}: FieldCardProps) {
  const customInputId = useId();
  const hasCustom = Boolean(customValue.trim());
  const hasAnyValue = Boolean(value || customValue);
  const statusLabel = hasCustom ? "Custom" : value ? "Preset" : null;

  function handleClearAll() {
    if (onClearAll) {
      onClearAll();
      return;
    }
    onChangeValue("");
    onChangeCustom("");
  }

  return (
    <div className="border border-[#111] bg-white p-3.5 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
            {label}
          </h3>
          {statusLabel ? (
            <span
              className={`border border-[#111] px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.06em] ${
                hasCustom ? "bg-[#111] text-white" : "bg-white text-[#111]"
              }`}
            >
              {statusLabel}
            </span>
          ) : null}
        </div>
        {hasAnyValue ? (
          <button
            type="button"
            aria-label={`Clear ${label}`}
            onClick={handleClearAll}
            className="-my-2 -mr-1.5 inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-[0.65rem] font-semibold uppercase tracking-[0.06em] underline underline-offset-4 [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:no-underline"
          >
            Clear
          </button>
        ) : null}
      </div>

      <div className="grid gap-3">
        <SearchSelect
          label="Preset"
          value={value}
          options={options}
          placeholder={placeholder}
          onChange={onChangeValue}
        />

        <div>
          <label
            htmlFor={customInputId}
            className="mb-1 block text-[0.65rem] font-medium uppercase tracking-[0.08em] text-[#4a4a4a]"
          >
            Custom
          </label>
          <div className="flex items-stretch">
            <input
              id={customInputId}
              type="text"
              className="studio-input min-w-0 flex-1 text-sm"
              placeholder={customPlaceholder}
              value={customValue}
              onChange={(event) => onChangeCustom(event.target.value)}
            />
            {customValue ? (
              <button
                type="button"
                aria-label={`Hapus ${label} custom`}
                onClick={() => onChangeCustom("")}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-l-0 border-[#111] bg-white text-base leading-none [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
              >
                <span aria-hidden="true">×</span>
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
