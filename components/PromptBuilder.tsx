"use client";

import { useId, useRef, type KeyboardEvent } from "react";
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
} from "@/lib/knowledge-options";
import { getLookbook, LOOKBOOK_CATEGORIES } from "@/lib/lookbooks";
import { clearSceneFields } from "@/lib/state";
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
const RATIOS: RatioLabel[] = ["9:16", "16:9", "1:1", "4:5"];

const STEPS: ReadonlyArray<{
  id: BuilderStepId;
  number: string;
  label: string;
  clearLabel: string;
}> = [
  { id: "format", number: "01", label: "Format", clearLabel: "Clear Format" },
  { id: "subject", number: "02", label: "Subjek", clearLabel: "Clear Subjek" },
  {
    id: "production",
    number: "03",
    label: "Produksi",
    clearLabel: "Clear Produksi",
  },
  { id: "scenes", number: "04", label: "Scene", clearLabel: "Clear Scene Ini" },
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
  onReset?: () => void;
  onStepChange?: (step: BuilderStepId) => void;
  onClearField?: (field: ClearableGlobalField) => void;
  onClearStep?: (step: BuilderStepId) => void;
  onClearScene?: (id: string) => void;
  onOpenPreview?: () => void;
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

function formatSceneWindow(
  index: number,
  count: number,
  totalSeconds: number,
): string {
  const slice = totalSeconds / Math.max(count, 1);
  const start = (index * slice).toFixed(1);
  const end = ((index + 1) * slice).toFixed(1);
  return `${start}–${end}s`;
}

export function PromptBuilder({
  state,
  onChange,
  onLoadLuxury,
  onLoadEthereal,
  onRandom,
  onStepChange,
  onClearField,
  onClearStep,
  onClearScene,
  onOpenPreview,
  onAddScene,
  onRemoveScene,
  onDuplicateScene,
  onMoveScene,
}: PromptBuilderProps) {
  const baseId = useId();
  const extraInputId = useId();
  const sceneDetailId = useId();
  const stepRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeStep: BuilderStepId = STEPS.some(
    (step) => step.id === state.activeStep,
  )
    ? state.activeStep
    : "format";
  const activeStepIndex = STEPS.findIndex((step) => step.id === activeStep);
  const activeStepMeta = STEPS[activeStepIndex] ?? STEPS[0];

  const totalSeconds = durationSeconds(state.duration);
  const guardrail = getGuardrail(state.duration, state.scenes.length);

  const rawSceneIndex = state.scenes.findIndex(
    (scene) => scene.id === state.activeSceneId,
  );
  const activeSceneIndex = rawSceneIndex >= 0 ? rawSceneIndex : 0;
  const activeScene = state.scenes[activeSceneIndex] ?? state.scenes[0];
  const activeLook = activeScene
    ? getLookbook(activeScene.lookbookId)
    : undefined;
  const activeSceneFilled = activeScene ? countSceneFilled(activeScene) : 0;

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

  const filledSceneCount = state.scenes.filter(
    (scene) => countSceneFilled(scene) > 0,
  ).length;

  const hasExtraValue =
    state.extraChipIds.length > 0 || Boolean(state.extraCustom);

  const stepBadges: Record<BuilderStepId, string> = {
    format: `${totalSeconds}s · ${state.ratio}`,
    subject: `${subjectFilled}/3`,
    production: `${productionFilled}/4`,
    scenes: `${filledSceneCount}/${state.scenes.length}`,
  };

  const canClearActiveStep =
    activeStep === "format"
      ? state.duration !== "10 detik" || state.ratio !== "9:16"
      : activeStep === "subject"
        ? Boolean(
            state.vibeId ||
              state.vibeCustom ||
              state.characterId ||
              state.characterCustom ||
              state.hairId ||
              state.hairCustom,
          )
        : activeStep === "production"
          ? Boolean(
              state.cameraId ||
                state.cameraCustom ||
                state.musicId ||
                state.musicCustom ||
                state.transitionId ||
                state.transitionCustom ||
                hasExtraValue,
            )
          : activeSceneFilled > 0;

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

  function selectStep(step: BuilderStepId) {
    if (onStepChange) {
      onStepChange(step);
      return;
    }
    patch({ activeStep: step });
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
        if (!activeScene) return;
        patch({
          scenes: state.scenes.map((scene) =>
            scene.id === activeScene.id ? clearSceneFields(scene) : scene,
          ),
        });
        return;
    }
  }

  function handleClearScene(id: string) {
    if (onClearScene) {
      onClearScene(id);
      return;
    }
    patch({
      scenes: state.scenes.map((scene) =>
        scene.id === id ? clearSceneFields(scene) : scene,
      ),
    });
  }

  function handleStepKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % STEPS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + STEPS.length) % STEPS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = STEPS.length - 1;
    }
    if (nextIndex === null) return;
    event.preventDefault();
    selectStep(STEPS[nextIndex].id);
    stepRefs.current[nextIndex]?.focus();
  }

  function selectAdjacentScene(direction: -1 | 1) {
    const nextIndex = activeSceneIndex + direction;
    const target = state.scenes[nextIndex];
    if (!target) return;
    patch({ activeSceneId: target.id });
  }

  const prevStep = activeStepIndex > 0 ? STEPS[activeStepIndex - 1] : null;
  const nextStep =
    activeStepIndex < STEPS.length - 1 ? STEPS[activeStepIndex + 1] : null;

  return (
    <div className="flex min-w-0 flex-1 flex-col bg-white">
      <div
        role="tablist"
        aria-label="Langkah Prompt Builder"
        className="grid grid-cols-2 border-b border-[#111] bg-white sm:sticky sm:top-[calc(var(--header-h)+48px)] sm:z-20 sm:grid-cols-4 lg:top-[var(--header-h)]"
      >
        {STEPS.map((step, index) => {
          const isActive = step.id === activeStep;
          const borderClasses =
            index === 0
              ? "border-r border-b sm:border-b-0 border-[#111]"
              : index === 1
                ? "border-b sm:border-r sm:border-b-0 border-[#111]"
                : index === 2
                  ? "border-r border-[#111]"
                  : "";
          return (
            <button
              key={step.id}
              ref={(node) => {
                stepRefs.current[index] = node;
              }}
              id={`${baseId}-step-${step.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              tabIndex={isActive ? 0 : -1}
              onClick={() => selectStep(step.id)}
              onKeyDown={(event) => handleStepKeyDown(event, index)}
              className={`relative flex min-h-[48px] min-w-0 flex-col justify-between gap-1 px-3 py-2.5 text-left ${borderClasses} ${
                isActive
                  ? "bg-[#111] text-white after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-current"
                  : "bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#f4f4f4]"
              }`}
            >
              <span className="flex w-full items-center justify-between gap-1.5">
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.08em] opacity-75">
                  {step.number}
                </span>
                <span className="shrink-0 whitespace-nowrap font-mono text-[0.62rem] tabular-nums opacity-90">
                  {stepBadges[step.id]}
                </span>
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.04em]">
                {step.label}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`${baseId}-step-${activeStep}`}
        className="flex min-w-0 flex-1 flex-col"
      >
        {activeStep === "format" ? (
          <div className="flex flex-col">
            <section className="border-b border-[#111] p-4">
              <div className="mb-3">
                <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-balance">
                  Quick Start Presets
                </h2>
                <p className="mt-1 text-xs leading-5 text-[#4a4a4a] text-pretty">
                  Muat preset studio siap pakai atau acak kombinasi visual baru.
                </p>
              </div>
              <div className="grid grid-cols-1 border-t border-l border-[#111] sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <button
                  type="button"
                  className="flex min-h-[52px] flex-col items-start justify-center gap-0.5 border-r border-b border-[#111] bg-white px-3.5 py-3 text-left text-[0.72rem] leading-tight uppercase tracking-[0.04em] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                  onClick={onLoadLuxury}
                >
                  <span className="font-bold">Luxury K-Pop</span>
                  <span className="font-mono text-[0.62rem] font-normal tracking-normal opacity-75">
                    5 scene · 10s
                  </span>
                </button>
                <button
                  type="button"
                  className="flex min-h-[52px] flex-col items-start justify-center gap-0.5 border-r border-b border-[#111] bg-white px-3.5 py-3 text-left text-[0.72rem] leading-tight uppercase tracking-[0.04em] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                  onClick={onLoadEthereal}
                >
                  <span className="font-bold">Ethereal Luxury</span>
                  <span className="font-mono text-[0.62rem] font-normal tracking-normal opacity-75">
                    3 scene · 10s
                  </span>
                </button>
                <button
                  type="button"
                  className="flex min-h-[52px] flex-col items-start justify-center gap-0.5 border-r border-b border-[#111] bg-white px-3.5 py-3 text-left text-[0.72rem] leading-tight uppercase tracking-[0.04em] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                  onClick={onRandom}
                >
                  <span className="font-bold">Acak Vibe</span>
                  <span className="font-mono text-[0.62rem] font-normal tracking-normal opacity-75">
                    Kombinasi baru
                  </span>
                </button>
              </div>
            </section>

            {/* Stacked vertically across split-pane widths so all 5 duration buttons stay spacious (>= 115px each) without wrapping or clipping. */}
            <section className="grid grid-cols-1 border-b border-[#111]">
              <div className="border-b border-[#111] p-4">
                <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                  Durasi
                </div>
                <div className="cell-grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5">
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

              <div className="p-4">
                <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                  Rasio
                </div>
                <div className="cell-grid grid-cols-4">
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
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            <section className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-balance">
                  Guardrail Render Studio
                </h2>
                <span className="border border-[#111] px-2 py-0.5 font-mono text-[0.62rem] tabular-nums uppercase">
                  {state.scenes.length} scene · {guardrail.perScene}/scene
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-pretty">
                {guardrail.recommendation} Saat ini {state.scenes.length} scene,
                sekitar {guardrail.perScene} per scene.
              </p>
              {guardrail.notice ? (
                <div className="mt-3 border border-[#111] bg-[#111] px-3.5 py-3 text-sm leading-6 text-white">
                  {guardrail.notice}
                </div>
              ) : (
                <div className="mt-3 border border-[#111] bg-white px-3.5 py-3 text-sm leading-6">
                  Jumlah scene masih di dalam rentang ideal studio.
                </div>
              )}
              <div className="mt-3 grid grid-cols-3 border-t border-l border-[#111]">
                <div className="border-r border-b border-[#111] px-3 py-2.5">
                  <div className="text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-[#4a4a4a]">
                    Ideal
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums">
                    {guardrail.idealMin}–{guardrail.idealMax} scene
                  </div>
                </div>
                <div className="border-r border-b border-[#111] px-3 py-2.5">
                  <div className="text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-[#4a4a4a]">
                    Batas Aman
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums">
                    Maks {guardrail.hardMax}
                  </div>
                </div>
                <div className="border-r border-b border-[#111] px-3 py-2.5">
                  <div className="text-[0.6rem] font-semibold uppercase tracking-[0.08em] text-[#4a4a4a]">
                    Pacing
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-semibold tabular-nums">
                    {guardrail.perScene}
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : null}

        {activeStep === "subject" ? (
          <div className="grid gap-4 p-4">
            <p className="text-xs leading-5 text-[#4a4a4a] text-pretty">
              Tentukan nuansa utama, karakter, dan gaya rambut agar konsisten di
              seluruh scene.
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
              onChangeCustom={(characterCustom) => patch({ characterCustom })}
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

        {activeStep === "production" ? (
          <div className="grid gap-4 p-4">
            <p className="text-xs leading-5 text-[#4a4a4a] text-pretty">
              Atur bahasa kamera global, musik, transisi antar scene, dan aturan
              render aman.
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
              onChangeCustom={(transitionCustom) => patch({ transitionCustom })}
              onClearAll={() => handleClearField("transition")}
            />

            <div className="border border-[#111] bg-white p-3.5 sm:p-4">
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
                    className="-my-2 -mr-1.5 inline-flex min-h-[44px] min-w-[44px] items-center justify-center px-2 text-[0.65rem] font-semibold uppercase tracking-[0.06em] underline underline-offset-4 [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white [@media(hover:hover)]:hover:no-underline"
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
                  <textarea
                    id={extraInputId}
                    className="studio-textarea min-w-0 flex-1 text-sm"
                    placeholder="Catatan extra tambahan"
                    value={state.extraCustom}
                    onChange={(event) =>
                      patch({ extraCustom: event.target.value })
                    }
                  />
                  {state.extraCustom ? (
                    <button
                      type="button"
                      aria-label="Hapus Catatan Extra custom"
                      onClick={() => patch({ extraCustom: "" })}
                      className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-l-0 border-[#111] bg-white text-base leading-none [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                    >
                      <span aria-hidden="true">×</span>
                    </button>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {activeStep === "scenes" && activeScene ? (
          <div className="flex flex-col">
            <div className="border-b border-[#111] bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                    Scene Deck
                  </div>
                  <div className="mt-0.5 text-xs text-[#4a4a4a]">
                    Scene {activeSceneIndex + 1} dari {state.scenes.length} ·{" "}
                    <span className="font-mono tabular-nums">
                      {formatSceneWindow(
                        activeSceneIndex,
                        state.scenes.length,
                        totalSeconds,
                      )}
                    </span>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {state.scenes.length > 1 ? (
                    <div className="flex items-stretch">
                      <button
                        type="button"
                        aria-label="Scene sebelumnya"
                        disabled={activeSceneIndex === 0}
                        onClick={() => selectAdjacentScene(-1)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#111] bg-white text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        aria-label="Scene berikutnya"
                        disabled={activeSceneIndex >= state.scenes.length - 1}
                        onClick={() => selectAdjacentScene(1)}
                        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-l-0 border-[#111] bg-white text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
                      >
                        →
                      </button>
                    </div>
                  ) : null}
                  <button
                    type="button"
                    className="inline-flex min-h-[44px] items-center justify-center border border-[#111] bg-white px-3 text-[0.68rem] font-semibold uppercase tracking-[0.06em] disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
                    onClick={onAddScene}
                    disabled={state.scenes.length >= 5}
                  >
                    + Tambah
                  </button>
                </div>
              </div>

              <div
                className="mt-3 flex flex-wrap gap-2"
                role="group"
                aria-label="Pilih scene aktif"
              >
                {state.scenes.map((scene, index) => {
                  const isCurrent = scene.id === activeScene.id;
                  const look = getLookbook(scene.lookbookId);
                  const filled = countSceneFilled(scene);
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      aria-pressed={isCurrent}
                      onClick={() => patch({ activeSceneId: scene.id })}
                      className={`flex min-h-[48px] w-[calc(50%-0.25rem)] min-w-0 flex-col justify-between border border-[#111] px-2.5 py-2 text-left sm:w-auto sm:min-w-[140px] sm:max-w-[200px] sm:flex-1 ${
                        isCurrent
                          ? "bg-[#111] text-white"
                          : "bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#f4f4f4]"
                      }`}
                    >
                      <span className="flex w-full items-center justify-between gap-1.5 font-mono text-[0.62rem] tabular-nums">
                        <span className="font-semibold">
                          {String(index + 1).padStart(2, "0")} ·{" "}
                          {formatSceneWindow(
                            index,
                            state.scenes.length,
                            totalSeconds,
                          )}
                        </span>
                        <span className="opacity-80">{filled}/7</span>
                      </span>
                      <span className="mt-1 block truncate text-[0.68rem] font-semibold uppercase tracking-[0.02em]">
                        {look?.name ?? "Belum dipilih"}
                      </span>
                    </button>
                  );
                })}
              </div>

              {guardrail.notice ? (
                <div className="mt-3 border border-[#111] bg-[#111] px-3 py-2 text-xs leading-5 text-white">
                  {guardrail.notice}
                </div>
              ) : null}
            </div>

            <div className="p-4">
              <article className="border border-[#111] bg-white">
                <div className="border-b border-[#111] p-3.5 sm:p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-mono text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#4a4a4a] tabular-nums">
                        Scene {String(activeSceneIndex + 1).padStart(2, "0")} ·{" "}
                        {formatSceneWindow(
                          activeSceneIndex,
                          state.scenes.length,
                          totalSeconds,
                        )}{" "}
                        · {activeSceneFilled}/7 terisi
                      </div>
                      <h2 className="mt-1 text-lg font-bold uppercase leading-tight tracking-tight text-balance">
                        {activeLook?.name ?? "Lookbook belum dipilih"}
                      </h2>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      disabled={activeSceneIndex === 0}
                      onClick={() => onMoveScene(activeScene.id, -1)}
                      className="inline-flex min-h-[44px] items-center justify-center border border-[#111] bg-white px-3 text-[0.68rem] font-semibold uppercase tracking-[0.06em] disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
                    >
                      ← Geser
                    </button>
                    <button
                      type="button"
                      disabled={activeSceneIndex >= state.scenes.length - 1}
                      onClick={() => onMoveScene(activeScene.id, 1)}
                      className="inline-flex min-h-[44px] items-center justify-center border border-[#111] bg-white px-3 text-[0.68rem] font-semibold uppercase tracking-[0.06em] disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
                    >
                      Geser →
                    </button>
                    <button
                      type="button"
                      disabled={state.scenes.length >= 5}
                      onClick={() => onDuplicateScene(activeScene.id)}
                      className="inline-flex min-h-[44px] items-center justify-center border border-[#111] bg-white px-3 text-[0.68rem] font-semibold uppercase tracking-[0.06em] disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
                    >
                      Duplikat
                    </button>
                    <button
                      type="button"
                      disabled={activeSceneFilled === 0}
                      onClick={() => handleClearScene(activeScene.id)}
                      className="inline-flex min-h-[44px] items-center justify-center border border-[#111] bg-white px-3 text-[0.68rem] font-semibold uppercase tracking-[0.06em] disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
                    >
                      Clear Scene
                    </button>
                    <button
                      type="button"
                      disabled={state.scenes.length <= 1}
                      onClick={() => onRemoveScene(activeScene.id)}
                      className="inline-flex min-h-[44px] items-center justify-center border border-[#111] bg-white px-3 text-[0.68rem] font-semibold uppercase tracking-[0.06em] disabled:cursor-not-allowed disabled:opacity-35 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
                    >
                      Hapus
                    </button>
                  </div>
                </div>

                <div className="grid gap-4 p-3.5 sm:p-4">
                  <SearchSelect
                    label="Lookbook Style"
                    value={activeScene.lookbookId}
                    options={LOOKBOOK_OPTIONS}
                    preview={activeLook?.direction}
                    onChange={(lookbookId) =>
                      patchScene(activeScene.id, { lookbookId })
                    }
                  />

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <SearchSelect
                      label="Shot Size"
                      value={activeScene.shotSizeId}
                      options={SHOT_SIZES}
                      onChange={(shotSizeId) =>
                        patchScene(activeScene.id, { shotSizeId })
                      }
                    />
                    <SearchSelect
                      label="Camera Angle & Lens"
                      value={activeScene.angleLensId}
                      options={ANGLE_LENS_COMBOS}
                      onChange={(angleLensId) =>
                        patchScene(activeScene.id, { angleLensId })
                      }
                    />
                    <SearchSelect
                      label="Camera Movement"
                      value={activeScene.movementId}
                      options={CAMERA_MOVEMENTS}
                      onChange={(movementId) =>
                        patchScene(activeScene.id, { movementId })
                      }
                    />
                    <SearchSelect
                      label="Lighting & Atmosphere"
                      value={activeScene.lightingId}
                      options={LIGHTING_OPTIONS}
                      onChange={(lightingId) =>
                        patchScene(activeScene.id, { lightingId })
                      }
                    />
                    <SearchSelect
                      label="Blocking & Pose Aman"
                      value={activeScene.blockingId}
                      options={BLOCKING_OPTIONS}
                      onChange={(blockingId) =>
                        patchScene(activeScene.id, { blockingId })
                      }
                    />
                    <div>
                      <label
                        htmlFor={sceneDetailId}
                        className="mb-1 block text-[0.68rem] font-semibold uppercase tracking-[0.08em]"
                      >
                        Outfit, set, atau aksi
                      </label>
                      <div className="flex items-stretch">
                        <input
                          id={sceneDetailId}
                          type="text"
                          className="studio-input min-w-0 flex-1 text-sm"
                          value={activeScene.detail}
                          placeholder="Detail singkat outfit, set, dan aksi"
                          onChange={(event) =>
                            patchScene(activeScene.id, {
                              detail: event.target.value,
                            })
                          }
                        />
                        {activeScene.detail ? (
                          <button
                            type="button"
                            aria-label="Hapus detail scene"
                            onClick={() =>
                              patchScene(activeScene.id, { detail: "" })
                            }
                            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center border border-l-0 border-[#111] bg-white text-base leading-none [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
                          >
                            <span aria-hidden="true">×</span>
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        ) : null}
      </div>

      <footer className="mt-auto border-t border-[#111] bg-white lg:sticky lg:bottom-0 lg:z-10">
        <div className="flex flex-col sm:grid sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-stretch">
          <div className="flex items-center justify-between gap-2 border-b border-[#111] px-4 py-2 sm:order-2 sm:justify-center sm:border-b-0 sm:px-3">
            <span className="font-mono text-[0.68rem] font-semibold uppercase tracking-[0.06em] tabular-nums text-[#4a4a4a]">
              Step {activeStepIndex + 1} / {STEPS.length}
            </span>
            <button
              type="button"
              disabled={!canClearActiveStep}
              onClick={() => handleClearStep(activeStep)}
              className="inline-flex min-h-[44px] items-center justify-center px-2.5 text-[0.65rem] font-semibold uppercase tracking-[0.06em] underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-35 disabled:no-underline [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white [@media(hover:hover)]:hover:enabled:no-underline"
            >
              {activeStepMeta.clearLabel}
            </button>
          </div>

          <div className="grid grid-cols-2 sm:contents">
            <button
              type="button"
              disabled={!prevStep}
              onClick={() => prevStep && selectStep(prevStep.id)}
              className="inline-flex min-h-[52px] items-center justify-center border-r border-[#111] bg-white px-4 text-xs font-semibold uppercase tracking-[0.06em] whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-35 sm:order-1 [@media(hover:hover)]:hover:enabled:bg-[#111] [@media(hover:hover)]:hover:enabled:text-white"
            >
              ← Sebelumnya
            </button>

            {nextStep ? (
              <button
                type="button"
                onClick={() => selectStep(nextStep.id)}
                className="inline-flex min-h-[52px] items-center justify-center bg-white px-4 text-xs font-semibold uppercase tracking-[0.06em] whitespace-nowrap sm:order-3 sm:border-l sm:border-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
              >
                Berikutnya →
              </button>
            ) : onOpenPreview ? (
              <>
                <button
                  type="button"
                  onClick={onOpenPreview}
                  className="inline-flex min-h-[52px] items-center justify-center bg-[#111] px-4 text-xs font-semibold uppercase tracking-[0.06em] whitespace-nowrap text-white sm:order-3 sm:border-l sm:border-[#111] lg:hidden [@media(hover:hover)]:hover:bg-[#333]"
                >
                  Lihat Preview →
                </button>
                <button
                  type="button"
                  disabled
                  className="hidden min-h-[52px] cursor-not-allowed items-center justify-center bg-white px-4 text-xs font-semibold uppercase tracking-[0.06em] whitespace-nowrap opacity-35 sm:order-3 sm:border-l sm:border-[#111] lg:inline-flex"
                >
                  Siap Render
                </button>
              </>
            ) : (
              <button
                type="button"
                disabled
                className="inline-flex min-h-[52px] cursor-not-allowed items-center justify-center bg-white px-4 text-xs font-semibold uppercase tracking-[0.06em] whitespace-nowrap opacity-35 sm:order-3 sm:border-l sm:border-[#111]"
              >
                Siap Render
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
