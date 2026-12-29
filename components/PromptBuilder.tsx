"use client";

import {
  ChevronDown,
  ChevronUp,
  Clapperboard,
  CopyPlus,
  Plus,
  RectangleHorizontal,
  RectangleVertical,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  UserRound,
  WandSparkles,
} from "lucide-react";
import { useId } from "react";
import { AutoGrowTextarea } from "@/components/AutoGrowTextarea";
import { FieldCard } from "@/components/FieldCard";
import { SearchSelect } from "@/components/SearchSelect";
import { durationSeconds, getGuardrail } from "@/lib/guardrails";
import {
  ANGLE_LENS_COMBOS,
  BLOCKING_OPTIONS,
  CAMERA_MOVEMENTS,
  CHARACTER_OPTIONS,
  EXTRA_CHIPS,
  GLOBAL_CAMERA_OPTIONS,
  HAIR_OPTIONS,
  LIGHTING_OPTIONS,
  MUSIC_OPTIONS,
  SHOT_SIZES,
  TRANSITION_OPTIONS,
  VIBE_OPTIONS,
  findOption,
} from "@/lib/knowledge-options";
import { getLookbook, LOOKBOOK_CATEGORIES } from "@/lib/lookbooks";
import type { ClearableGlobalField } from "@/lib/store";
import type {
  BuilderState,
  BuilderStepId,
  DurationLabel,
  RatioLabel,
  SceneDraft,
} from "@/lib/types";

const DURATIONS: DurationLabel[] = [
  "5 detik",
  "6 detik",
  "8 detik",
  "10 detik",
  "15 detik",
];
const RATIOS: RatioLabel[] = ["9:16", "16:9"];

const SECTIONS: ReadonlyArray<{
  id: BuilderStepId;
  number: string;
  label: string;
  clearLabel: string;
  icon: typeof SlidersHorizontal;
}> = [
  {
    id: "format",
    number: "01",
    label: "Format",
    clearLabel: "Clear Format",
    icon: SlidersHorizontal,
  },
  {
    id: "subject",
    number: "02",
    label: "Subjek",
    clearLabel: "Clear Subjek",
    icon: UserRound,
  },
  {
    id: "production",
    number: "03",
    label: "Produksi",
    clearLabel: "Clear Produksi",
    icon: Clapperboard,
  },
  {
    id: "scenes",
    number: "04",
    label: "Scene",
    clearLabel: "Clear Scene",
    icon: WandSparkles,
  },
];

const LOOKBOOK_OPTIONS = LOOKBOOK_CATEGORIES.flatMap((category) =>
  category.styles.map((style) => ({
    id: style.id,
    label: style.name,
    keyword: style.direction,
    detail: style.direction,
    group: `${category.number}  ${category.name}`,
  })),
);

export interface PromptBuilderProps {
  state: BuilderState;
  onChange: (next: BuilderState) => void;
  onLoadLuxury: () => void;
  onLoadEthereal: () => void;
  onRandom: () => void;
  armedPreset?: "luxury" | "ethereal" | "random" | null;
  onClearField?: (field: ClearableGlobalField) => void;
  onClearStep?: (step: BuilderStepId) => void;
  onClearScene?: (id: string) => void;
  onToggleSection?: (section: BuilderStepId, open: boolean) => void;
  onToggleCameraDetails?: (open: boolean) => void;
  onAddScene: () => void;
  onRemoveScene: (id: string) => void;
  onDuplicateScene: (id: string) => void;
  onMoveScene: (id: string, direction: -1 | 1) => void;
}

function countSceneFilled(scene: SceneDraft): number {
  return [
    scene.lookbookId,
    scene.shotSizeId,
    scene.angleLensId,
    scene.movementId,
    scene.lightingId,
    scene.blockingId,
    scene.detail.trim(),
  ].filter(Boolean).length;
}

function formatClock(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function formatSceneWindow(
  index: number,
  count: number,
  totalSeconds: number,
): string {
  const slice = totalSeconds / Math.max(count, 1);
  const start = index * slice;
  const end = (index + 1) * slice;
  return `${formatClock(start)} sampai ${formatClock(end)} detik`;
}

export function PromptBuilder({
  state,
  onChange,
  onLoadLuxury,
  onLoadEthereal,
  onRandom,
  armedPreset = null,
  onClearField,
  onClearStep,
  onClearScene,
  onToggleSection,
  onToggleCameraDetails,
  onAddScene,
  onRemoveScene,
  onDuplicateScene,
  onMoveScene,
}: PromptBuilderProps) {
  const extraInputId = useId();
  const sceneDetailId = useId();

  const totalSeconds = durationSeconds(state.duration);
  const guardrail = getGuardrail(state.duration, state.scenes.length);
  const expandedScene =
    state.scenes.find((scene) => scene.id === state.activeSceneId) ?? null;

  const subjectFilled = [
    state.vibeId || state.vibeCustom.trim(),
    state.characterId || state.characterCustom.trim(),
    state.hairId || state.hairCustom.trim(),
  ].filter(Boolean).length;

  const productionFilled = [
    state.cameraId || state.cameraCustom.trim(),
    state.musicId || state.musicCustom.trim(),
    state.transitionId || state.transitionCustom.trim(),
    state.extraChipIds.length > 0 || state.extraCustom.trim(),
  ].filter(Boolean).length;

  const hasExtraValue =
    state.extraChipIds.length > 0 || Boolean(state.extraCustom);

  const vibeSummary =
    state.vibeCustom.trim() ||
    findOption(VIBE_OPTIONS, state.vibeId)?.label ||
    "";

  const badges: Record<BuilderStepId, string> = {
    format: `${state.duration} · ${state.ratio}`,
    subject: vibeSummary || `${subjectFilled}/3 terisi`,
    production: `${productionFilled}/4 terisi`,
    scenes: `${state.scenes.length} scene`,
  };

  function canClearSection(step: BuilderStepId) {
    if (step === "format") {
      return state.duration !== "10 detik" || state.ratio !== "9:16";
    }
    if (step === "subject") {
      return Boolean(
        state.vibeId ||
          state.vibeCustom ||
          state.characterId ||
          state.characterCustom ||
          state.hairId ||
          state.hairCustom,
      );
    }
    if (step === "production") {
      return Boolean(
        state.cameraId ||
          state.cameraCustom ||
          state.musicId ||
          state.musicCustom ||
          state.transitionId ||
          state.transitionCustom ||
          hasExtraValue,
      );
    }
    return expandedScene ? countSceneFilled(expandedScene) > 0 : false;
  }

  function patch(partial: Partial<BuilderState>) {
    onChange({ ...state, ...partial });
  }

  function patchScene(id: string, partial: Partial<SceneDraft>) {
    onChange({
      ...state,
      scenes: state.scenes.map((scene) =>
        scene.id === id ? { ...scene, ...partial } : scene,
      ),
    });
  }

  function toggleChip(id: string) {
    const exists = state.extraChipIds.includes(id);
    patch({
      extraChipIds: exists
        ? state.extraChipIds.filter((chip) => chip !== id)
        : [...state.extraChipIds, id],
    });
  }

  function toggleSection(section: BuilderStepId) {
    const nextOpen = !state.openSections[section];
    if (onToggleSection) {
      onToggleSection(section, nextOpen);
      return;
    }
    patch({
      openSections: { ...state.openSections, [section]: nextOpen },
    });
  }

  function handleClearField(field: ClearableGlobalField) {
    if (onClearField) {
      onClearField(field);
      return;
    }
    switch (field) {
      case "vibe":
        patch({ vibeId: "", vibeCustom: "" });
        return;
      case "character":
        patch({ characterId: "", characterCustom: "" });
        return;
      case "hair":
        patch({ hairId: "", hairCustom: "" });
        return;
      case "camera":
        patch({ cameraId: "", cameraCustom: "" });
        return;
      case "music":
        patch({ musicId: "", musicCustom: "" });
        return;
      case "transition":
        patch({ transitionId: "", transitionCustom: "" });
        return;
      case "extra":
        patch({ extraChipIds: [], extraCustom: "" });
        return;
    }
  }

  function handleClearStep(step: BuilderStepId) {
    if (onClearStep) {
      onClearStep(step);
      return;
    }
    switch (step) {
      case "format":
        patch({ duration: "10 detik", ratio: "9:16" });
        return;
      case "subject":
        patch({
          vibeId: "",
          vibeCustom: "",
          characterId: "",
          characterCustom: "",
          hairId: "",
          hairCustom: "",
        });
        return;
      case "production":
        patch({
          cameraId: "",
          cameraCustom: "",
          musicId: "",
          musicCustom: "",
          transitionId: "",
          transitionCustom: "",
          extraChipIds: [],
          extraCustom: "",
        });
        return;
      case "scenes":
        if (!expandedScene) return;
        if (onClearScene) {
          onClearScene(expandedScene.id);
          return;
        }
        patchScene(expandedScene.id, {
          lookbookId: "",
          shotSizeId: "",
          angleLensId: "",
          movementId: "",
          lightingId: "",
          blockingId: "",
          detail: "",
        });
        return;
    }
  }

  function expandScene(id: string) {
    patch({
      activeSceneId: state.activeSceneId === id ? "" : id,
      openSections: { ...state.openSections, scenes: true },
    });
  }

  function toggleCameraDetails() {
    const next = !state.cameraDetailsOpen;
    if (onToggleCameraDetails) {
      onToggleCameraDetails(next);
      return;
    }
    patch({ cameraDetailsOpen: next });
  }

  return (
    <div className="builder-editor-pad flex min-w-0 flex-1 flex-col">
      {SECTIONS.map((section) => {
        const Icon = section.icon;
        const open = state.openSections[section.id];
        const canClear = canClearSection(section.id);
        return (
          <section
            key={section.id}
            id={`builder-${section.id}`}
            className="border-b border-[#111]"
          >
            <div className="flex min-h-[56px] items-stretch">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={`builder-${section.id}-body`}
                onClick={() => toggleSection(section.id)}
                className="flex min-h-[44px] min-w-0 flex-1 items-center gap-2 px-4 py-2 text-left [@media(hover:hover)]:hover:bg-[#f6f6f6]"
              >
                <Icon
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="font-mono text-[0.65rem] font-semibold tabular-nums text-[var(--mute)]">
                  {section.number}
                </span>
                <span className="shrink-0 text-sm font-bold uppercase tracking-[0.04em]">
                  {section.label}
                </span>
                <span className="ml-auto min-w-0 truncate text-right font-mono text-[0.65rem] tabular-nums text-[var(--mute)]">
                  {badges[section.id]}
                </span>
                <ChevronDown
                  size={16}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`section-chevron shrink-0 ${open ? "is-open" : ""}`}
                />
              </button>
              {open ? (
                <button
                  type="button"
                  disabled={!canClear}
                  onClick={() => handleClearStep(section.id)}
                  className="danger-btn min-w-[7.5rem] border-y-0 border-r-0"
                >
                  {section.clearLabel}
                </button>
              ) : null}
            </div>

            <div
              id={`builder-${section.id}-body`}
              className={`section-panel ${open ? "is-open" : ""}`}
              inert={!open}
            >
              <div className="section-panel-inner">
                {section.id === "format" ? (
                  <div className="flex flex-col">
                    <div className="border-t border-[#111] p-4">
                      <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                        Quick Start Presets
                      </h2>
                      <p className="mt-1 text-xs leading-5 text-[#4a4a4a]">
                        Muat preset studio siap pakai atau acak kombinasi visual
                        baru.
                      </p>
                      <div className="mt-3 grid grid-cols-1 border-t border-l border-[#111] sm:grid-cols-3">
                        <button
                          type="button"
                          className="flex min-h-[52px] flex-col items-start justify-center gap-0.5 border-r border-b border-[#111] bg-white px-3.5 py-3 text-left text-[0.72rem] leading-tight uppercase tracking-[0.04em] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                          onClick={onLoadLuxury}
                          aria-live="polite"
                        >
                          <span className="inline-flex items-center gap-1.5 font-bold">
                            <Sparkles
                              size={16}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            {armedPreset === "luxury"
                              ? "Yakin muat preset?"
                              : "Luxury K Pop"}
                          </span>
                          <span className="font-mono text-[0.62rem] font-normal tracking-normal opacity-75">
                            5 scene, 10s
                          </span>
                        </button>
                        <button
                          type="button"
                          className="flex min-h-[52px] flex-col items-start justify-center gap-0.5 border-r border-b border-[#111] bg-white px-3.5 py-3 text-left text-[0.72rem] leading-tight uppercase tracking-[0.04em] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                          onClick={onLoadEthereal}
                          aria-live="polite"
                        >
                          <span className="inline-flex items-center gap-1.5 font-bold">
                            <Sparkles
                              size={16}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            {armedPreset === "ethereal"
                              ? "Yakin muat preset?"
                              : "Ethereal Luxury"}
                          </span>
                          <span className="font-mono text-[0.62rem] font-normal tracking-normal opacity-75">
                            3 scene, 10s
                          </span>
                        </button>
                        <button
                          type="button"
                          className="flex min-h-[52px] flex-col items-start justify-center gap-0.5 border-r border-b border-[#111] bg-white px-3.5 py-3 text-left text-[0.72rem] leading-tight uppercase tracking-[0.04em] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                          onClick={onRandom}
                          aria-live="polite"
                        >
                          <span className="inline-flex items-center gap-1.5 font-bold">
                            <Shuffle
                              size={16}
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            {armedPreset === "random"
                              ? "Yakin muat preset?"
                              : "Acak Vibe"}
                          </span>
                          <span className="font-mono text-[0.62rem] font-normal tracking-normal opacity-75">
                            Kombinasi baru
                          </span>
                        </button>
                      </div>
                    </div>

                    <div className="border-t border-[#111] p-4">
                      <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                        Durasi
                      </div>
                      <div className="cell-grid grid-cols-5">
                        {DURATIONS.map((item) => {
                          const isActive = state.duration === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={isActive}
                              className={`seg-btn whitespace-nowrap ${
                                isActive ? "is-active" : ""
                              }`}
                              onClick={() => patch({ duration: item })}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="border-t border-[#111] p-4">
                      <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                        Rasio
                      </div>
                      <div className="cell-grid grid-cols-2">
                        {RATIOS.map((item) => {
                          const isActive = state.ratio === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              aria-pressed={isActive}
                              className={`seg-btn whitespace-nowrap ${
                                isActive ? "is-active" : ""
                              }`}
                              onClick={() => patch({ ratio: item })}
                            >
                              {item === "9:16" ? (
                                <RectangleVertical
                                  size={16}
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              ) : (
                                <RectangleHorizontal
                                  size={16}
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                              )}
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : null}

                {section.id === "subject" ? (
                  <div className="grid gap-4 border-t border-[#111] p-4">
                    <p className="text-xs leading-5 text-[#4a4a4a]">
                      Tentukan nuansa utama, karakter, dan gaya rambut agar
                      konsisten di seluruh scene.
                    </p>
                    <FieldCard
                      label="Vibe Utama"
                      value={state.vibeId}
                      customValue={state.vibeCustom}
                      options={VIBE_OPTIONS}
                      customPlaceholder="Atau tulis vibe custom"
                      onChangeValue={(vibeId) => patch({ vibeId })}
                      onChangeCustom={(vibeCustom) => patch({ vibeCustom })}
                      onClearAll={() => handleClearField("vibe")}
                    />
                    <FieldCard
                      label="Karakter"
                      value={state.characterId}
                      customValue={state.characterCustom}
                      options={CHARACTER_OPTIONS}
                      customPlaceholder="Atau tulis karakter custom"
                      onChangeValue={(characterId) => patch({ characterId })}
                      onChangeCustom={(characterCustom) =>
                        patch({ characterCustom })
                      }
                      onClearAll={() => handleClearField("character")}
                    />
                    <FieldCard
                      label="Rambut"
                      value={state.hairId}
                      customValue={state.hairCustom}
                      options={HAIR_OPTIONS}
                      customPlaceholder="Atau tulis rambut custom"
                      onChangeValue={(hairId) => patch({ hairId })}
                      onChangeCustom={(hairCustom) => patch({ hairCustom })}
                      onClearAll={() => handleClearField("hair")}
                    />
                  </div>
                ) : null}

                {section.id === "production" ? (
                  <div className="grid gap-4 border-t border-[#111] p-4">
                    <p className="text-xs leading-5 text-[#4a4a4a]">
                      Atur bahasa kamera global, musik, transisi antar scene,
                      dan aturan render aman.
                    </p>
                    <FieldCard
                      label="Kamera"
                      value={state.cameraId}
                      customValue={state.cameraCustom}
                      options={GLOBAL_CAMERA_OPTIONS}
                      customPlaceholder="Atau tulis kamera custom"
                      onChangeValue={(cameraId) => patch({ cameraId })}
                      onChangeCustom={(cameraCustom) => patch({ cameraCustom })}
                      onClearAll={() => handleClearField("camera")}
                    />
                    <FieldCard
                      label="Musik"
                      value={state.musicId}
                      customValue={state.musicCustom}
                      options={MUSIC_OPTIONS}
                      customPlaceholder="Atau tulis musik custom"
                      onChangeValue={(musicId) => patch({ musicId })}
                      onChangeCustom={(musicCustom) => patch({ musicCustom })}
                      onClearAll={() => handleClearField("music")}
                    />
                    <FieldCard
                      label="Transisi"
                      value={state.transitionId}
                      customValue={state.transitionCustom}
                      options={TRANSITION_OPTIONS}
                      customPlaceholder="Atau tulis transisi custom"
                      onChangeValue={(transitionId) => patch({ transitionId })}
                      onChangeCustom={(transitionCustom) =>
                        patch({ transitionCustom })
                      }
                      onClearAll={() => handleClearField("transition")}
                    />

                    <div className="builder-card border border-[#111] bg-white p-3.5 sm:p-4">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex min-w-0 flex-wrap items-center gap-2">
                          <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                            Catatan Extra
                          </h3>
                          {state.extraChipIds.length > 0 ? (
                            <span className="border border-[#111] bg-white px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.06em]">
                              {state.extraChipIds.length} chip
                            </span>
                          ) : null}
                          {state.extraCustom.trim() ? (
                            <span className="border border-[#111] bg-[#111] px-1.5 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.06em] text-white">
                              Custom
                            </span>
                          ) : null}
                        </div>
                        {hasExtraValue ? (
                          <button
                            type="button"
                            aria-label="Clear Catatan Extra"
                            onClick={() => handleClearField("extra")}
                            className="danger-text"
                          >
                            Clear
                          </button>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {EXTRA_CHIPS.map((chip) => {
                          const selected = state.extraChipIds.includes(chip.id);
                          return (
                            <button
                              key={chip.id}
                              type="button"
                              aria-pressed={selected}
                              className={`chip inline-flex min-h-[44px] items-center ${
                                selected ? "is-active" : ""
                              }`}
                              onClick={() => toggleChip(chip.id)}
                            >
                              {chip.label}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-3">
                        <label
                          htmlFor={extraInputId}
                          className="mb-1 block text-[0.65rem] font-medium uppercase tracking-[0.08em] text-[#4a4a4a]"
                        >
                          Custom
                        </label>
                        <div className="flex items-stretch">
                          <AutoGrowTextarea
                            id={extraInputId}
                            minHeightPx={72}
                            placeholder="Catatan extra tambahan"
                            value={state.extraCustom}
                            onChange={(event) =>
                              patch({ extraCustom: event.target.value })
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ) : null}

                {section.id === "scenes" ? (
                  <div className="border-t border-[#111]">
                    <div className="flex flex-wrap items-center justify-between gap-2 p-4">
                      <p className="text-xs leading-5 text-[#4a4a4a]">
                        Susun scene sebagai urutan waktu. Buka satu scene untuk
                        mengedit.
                      </p>
                      <button
                        type="button"
                        className="icon-btn"
                        onClick={onAddScene}
                        disabled={state.scenes.length >= 5}
                      >
                        <Plus size={16} strokeWidth={1.75} aria-hidden="true" />
                        Tambah
                      </button>
                    </div>

                    {guardrail.notice ? (
                      <div className="mx-4 mb-4 border border-[#111] bg-[#111] px-3.5 py-3 text-sm leading-6 text-white">
                        {guardrail.notice}
                      </div>
                    ) : (
                      <div className="mx-4 mb-4 border border-[#111] bg-white px-3.5 py-3 text-sm leading-6">
                        Jumlah scene masih di dalam rentang ideal studio.
                      </div>
                    )}

                    <ol className="border-t border-[#111]">
                      {state.scenes.map((scene, index) => {
                        const look = getLookbook(scene.lookbookId);
                        const expanded = expandedScene?.id === scene.id;
                        const filled = countSceneFilled(scene);
                        return (
                          <li
                            key={scene.id}
                            className="border-b border-[#111] last:border-b-0"
                          >
                            <div className="flex items-stretch">
                              <button
                                type="button"
                                aria-expanded={expanded}
                                onClick={() => expandScene(scene.id)}
                                className={`scene-row flex min-h-[56px] min-w-0 flex-1 items-center gap-3 px-4 py-3 text-left ${
                                  expanded
                                    ? "is-open bg-[#111] text-white"
                                    : "bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#f6f6f6]"
                                }`}
                              >
                                <span className="w-7 shrink-0 font-mono text-xs font-semibold tabular-nums">
                                  {String(index + 1).padStart(2, "0")}
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-sm font-semibold uppercase tracking-[0.02em]">
                                    {look?.name ?? "Belum dipilih"}
                                  </span>
                                  <span
                                    className={`mt-0.5 block font-mono text-[0.65rem] tabular-nums ${
                                      expanded ? "text-white/80" : "text-[#4a4a4a]"
                                    }`}
                                  >
                                    {formatSceneWindow(
                                      index,
                                      state.scenes.length,
                                      totalSeconds,
                                    )}
                                    {` ${filled}/7`}
                                  </span>
                                </span>
                              </button>
                              <div className="flex shrink-0 items-stretch border-l border-[#111]">
                                <button
                                  type="button"
                                  aria-label={`Naikkan scene ${index + 1}`}
                                  disabled={index === 0}
                                  onClick={() => onMoveScene(scene.id, -1)}
                                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border-r border-[#111] bg-white"
                                >
                                  <ChevronUp
                                    size={16}
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                  />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Turunkan scene ${index + 1}`}
                                  disabled={index >= state.scenes.length - 1}
                                  onClick={() => onMoveScene(scene.id, 1)}
                                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border-r border-[#111] bg-white"
                                >
                                  <ChevronDown
                                    size={16}
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                  />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Duplikat scene ${index + 1}`}
                                  disabled={state.scenes.length >= 5}
                                  onClick={() => onDuplicateScene(scene.id)}
                                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border-r border-[#111] bg-white"
                                >
                                  <CopyPlus
                                    size={16}
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                  />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Hapus scene ${index + 1}`}
                                  disabled={state.scenes.length <= 1}
                                  onClick={() => onRemoveScene(scene.id)}
                                  className="danger-text min-w-[44px] px-0"
                                >
                                  <Trash2
                                    size={16}
                                    strokeWidth={1.75}
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>
                            </div>

                            {expanded ? (
                              <div className="grid gap-4 border-t border-[#111] bg-white p-4">
                                <SearchSelect
                                  label="Lookbook Style"
                                  value={scene.lookbookId}
                                  options={LOOKBOOK_OPTIONS}
                                  preview={look?.direction}
                                  onChange={(lookbookId) =>
                                    patchScene(scene.id, { lookbookId })
                                  }
                                />

                                <div>
                                  <label
                                    htmlFor={`${sceneDetailId}-${scene.id}`}
                                    className="mb-1 block text-[0.68rem] font-semibold uppercase tracking-[0.08em]"
                                  >
                                    Outfit, set, atau aksi
                                  </label>
                                  <AutoGrowTextarea
                                    id={`${sceneDetailId}-${scene.id}`}
                                    minHeightPx={72}
                                    value={scene.detail}
                                    placeholder="Detail singkat outfit, set, dan aksi"
                                    onChange={(event) =>
                                      patchScene(scene.id, {
                                        detail: event.target.value,
                                      })
                                    }
                                  />
                                </div>

                                <div className="builder-card border border-[#111]">
                                  <button
                                    type="button"
                                    aria-expanded={state.cameraDetailsOpen}
                                    onClick={toggleCameraDetails}
                                    className="flex min-h-[48px] w-full items-center justify-between gap-2 px-3.5 text-left text-[0.68rem] font-semibold uppercase tracking-[0.08em] [@media(hover:hover)]:hover:bg-[#f6f6f6]"
                                  >
                                    <span>Detail kamera</span>
                                    {state.cameraDetailsOpen ? (
                                      <ChevronUp
                                        size={16}
                                        strokeWidth={1.75}
                                        aria-hidden="true"
                                      />
                                    ) : (
                                      <ChevronDown
                                        size={16}
                                        strokeWidth={1.75}
                                        aria-hidden="true"
                                      />
                                    )}
                                  </button>
                                  {state.cameraDetailsOpen ? (
                                    <div className="grid grid-cols-1 gap-4 border-t border-[#111] p-3.5 sm:grid-cols-2">
                                      <SearchSelect
                                        label="Shot Size"
                                        value={scene.shotSizeId}
                                        options={SHOT_SIZES}
                                        onChange={(shotSizeId) =>
                                          patchScene(scene.id, { shotSizeId })
                                        }
                                      />
                                      <SearchSelect
                                        label="Angle dan Lens"
                                        value={scene.angleLensId}
                                        options={ANGLE_LENS_COMBOS}
                                        onChange={(angleLensId) =>
                                          patchScene(scene.id, { angleLensId })
                                        }
                                      />
                                      <SearchSelect
                                        label="Camera Movement"
                                        value={scene.movementId}
                                        options={CAMERA_MOVEMENTS}
                                        onChange={(movementId) =>
                                          patchScene(scene.id, { movementId })
                                        }
                                      />
                                      <SearchSelect
                                        label="Lighting dan Atmosphere"
                                        value={scene.lightingId}
                                        options={LIGHTING_OPTIONS}
                                        onChange={(lightingId) =>
                                          patchScene(scene.id, { lightingId })
                                        }
                                      />
                                      <SearchSelect
                                        label="Blocking dan Pose Aman"
                                        value={scene.blockingId}
                                        options={BLOCKING_OPTIONS}
                                        onChange={(blockingId) =>
                                          patchScene(scene.id, { blockingId })
                                        }
                                      />
                                    </div>
                                  ) : null}
                                </div>

                                <button
                                  type="button"
                                  disabled={filled === 0}
                                  onClick={() => {
                                    if (onClearScene) {
                                      onClearScene(scene.id);
                                      return;
                                    }
                                    patchScene(scene.id, {
                                      lookbookId: "",
                                      shotSizeId: "",
                                      angleLensId: "",
                                      movementId: "",
                                      lightingId: "",
                                      blockingId: "",
                                      detail: "",
                                    });
                                  }}
                                  className="danger-btn w-fit"
                                >
                                  Clear Scene
                                </button>
                              </div>
                            ) : null}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
