"use client";

import { X } from "lucide-react";
import { useId } from "react";
import { AutoGrowTextarea } from "@/components/AutoGrowTextarea";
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
  const hasPreset = Boolean(value);
  const hasAnyValue = Boolean(value || customValue);
  const statusLabel = hasPreset && hasCustom
    ? "Preset + Custom"
    : hasCustom
      ? "Custom"
      : hasPreset
        ? "Preset"
        : null;

  function handleClearAll() {
    if (onClearAll) {
      onClearAll();
      return;
    }
    onChangeValue("");
    onChangeCustom("");
  }

  return (
    <div className="builder-card border border-[#111] bg-white p-3.5 sm:p-4">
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
            className="danger-text"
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
          <p className="mb-1.5 text-xs leading-5 text-[var(--mute)]">
            Tambahan, digabung setelah preset
          </p>
          <div className="field-shell relative">
            <AutoGrowTextarea
              id={customInputId}
              placeholder={customPlaceholder}
              value={customValue}
              onChange={(event) => onChangeCustom(event.target.value)}
              className={customValue ? "pr-12" : ""}
            />
            {customValue ? (
              <button
                type="button"
                aria-label={`Hapus ${label} custom`}
                onClick={() => onChangeCustom("")}
                className="field-clear absolute right-0 top-0 inline-flex items-center justify-center text-[#111]"
              >
                <X size={16} strokeWidth={1.75} aria-hidden="true" />
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
