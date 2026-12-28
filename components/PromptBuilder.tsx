"use client";

import type { ReactNode } from "react";
import { SearchSelect } from "@/components/SearchSelect";
import { getGuardrail } from "@/lib/guardrails";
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
import type { BuilderState, DurationLabel, RatioLabel, SceneDraft } from "@/lib/types";

const DURATIONS: DurationLabel[] = [
  "6 detik",
  "10 detik",
  "5 detik",
  "8 detik",
  "15 detik",
];
const RATIOS: RatioLabel[] = ["9:16", "16:9", "1:1", "4:5"];

const LOOKBOOK_OPTIONS = LOOKBOOK_CATEGORIES.flatMap((category) =>
  category.styles.map((style) => ({
    id: style.id,
    label: style.name,
    keyword: style.direction,
    detail: style.direction,
    group: `${category.number}  ${category.name}`,
  })),
);

interface PromptBuilderProps {
  state: BuilderState;
  onChange: (next: BuilderState) => void;
  onLoadLuxury: () => void;
  onLoadEthereal: () => void;
  onRandom: () => void;
  onReset: () => void;
  onAddScene: () => void;
  onRemoveScene: (id: string) => void;
  onDuplicateScene: (id: string) => void;
  onMoveScene: (id: string, direction: -1 | 1) => void;
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
        {label}
      </div>
      {children}
    </label>
  );
}

export function PromptBuilder({
  state,
  onChange,
  onLoadLuxury,
  onLoadEthereal,
  onRandom,
  onReset,
  onAddScene,
  onRemoveScene,
  onDuplicateScene,
  onMoveScene,
}: PromptBuilderProps) {
  const guardrail = getGuardrail(state.duration, state.scenes.length);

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

  return (
    <div className="flex flex-col">
      <div className="cell-grid grid-cols-2 border-b-0 md:grid-cols-4">
        <button type="button" className="seg-btn" onClick={onLoadLuxury}>
          Load Preset: Luxury K-Pop
        </button>
        <button type="button" className="seg-btn" onClick={onLoadEthereal}>
          Load Preset: Ethereal Luxury
        </button>
        <button type="button" className="seg-btn" onClick={onRandom}>
          Acak Vibe
        </button>
        <button type="button" className="seg-btn" onClick={onReset}>
          Reset
        </button>
      </div>

      <div className="grid border-b border-[#111] md:grid-cols-2">
        <div className="border-b border-[#111] p-4 md:border-b-0 md:border-r">
          <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
            Durasi
          </div>
          <div className="cell-grid grid-cols-2 sm:grid-cols-5">
            {DURATIONS.map((item) => (
              <button
                key={item}
                type="button"
                className={`seg-btn whitespace-nowrap ${state.duration === item ? "is-active" : ""}`}
                onClick={() => patch({ duration: item })}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
        <div className="p-4">
          <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
            Rasio
          </div>
          <div className="cell-grid grid-cols-4">
            {RATIOS.map((item) => (
              <button
                key={item}
                type="button"
                className={`seg-btn whitespace-nowrap ${state.ratio === item ? "is-active" : ""}`}
                onClick={() => patch({ ratio: item })}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="border-b border-[#111] p-4">
        <div className="text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
          Guardrail Render Studio
        </div>
        <p className="mt-2 text-sm leading-6">
          {guardrail.recommendation} Saat ini {state.scenes.length} scene, sekitar{" "}
          {guardrail.perScene} per scene.
        </p>
        {guardrail.notice ? (
          <div className="mt-3 border border-[#111] bg-[#111] px-3 py-3 text-sm leading-6 text-white">
            {guardrail.notice}
          </div>
        ) : (
          <div className="mt-3 border border-[#111] px-3 py-3 text-sm leading-6">
            Jumlah scene masih di dalam rentang ideal studio.
          </div>
        )}
      </div>

      <div className="grid gap-4 border-b border-[#111] p-4">
        <SearchSelect
          label="Vibe Utama"
          value={state.vibeId}
          options={VIBE_OPTIONS}
          onChange={(vibeId) => patch({ vibeId })}
        />
        <input
          className="studio-input"
          placeholder="Atau tulis vibe custom"
          value={state.vibeCustom}
          onChange={(event) => patch({ vibeCustom: event.target.value })}
        />
        <SearchSelect
          label="Karakter"
          value={state.characterId}
          options={CHARACTER_OPTIONS}
          onChange={(characterId) => patch({ characterId })}
        />
        <input
          className="studio-input"
          placeholder="Atau tulis karakter custom"
          value={state.characterCustom}
          onChange={(event) => patch({ characterCustom: event.target.value })}
        />
        <SearchSelect
          label="Rambut"
          value={state.hairId}
          options={HAIR_OPTIONS}
          onChange={(hairId) => patch({ hairId })}
        />
        <input
          className="studio-input"
          placeholder="Atau tulis rambut custom"
          value={state.hairCustom}
          onChange={(event) => patch({ hairCustom: event.target.value })}
        />
        <SearchSelect
          label="Kamera"
          value={state.cameraId}
          options={GLOBAL_CAMERA_OPTIONS}
          onChange={(cameraId) => patch({ cameraId })}
        />
        <input
          className="studio-input"
          placeholder="Atau tulis kamera custom"
          value={state.cameraCustom}
          onChange={(event) => patch({ cameraCustom: event.target.value })}
        />
        <SearchSelect
          label="Musik"
          value={state.musicId}
          options={MUSIC_OPTIONS}
          onChange={(musicId) => patch({ musicId })}
        />
        <input
          className="studio-input"
          placeholder="Atau tulis musik custom"
          value={state.musicCustom}
          onChange={(event) => patch({ musicCustom: event.target.value })}
        />
        <SearchSelect
          label="Transisi"
          value={state.transitionId}
          options={TRANSITION_OPTIONS}
          onChange={(transitionId) => patch({ transitionId })}
        />
        <input
          className="studio-input"
          placeholder="Atau tulis transisi custom"
          value={state.transitionCustom}
          onChange={(event) => patch({ transitionCustom: event.target.value })}
        />
      </div>

      <div className="border-b border-[#111] p-4">
        <div className="mb-2 text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
          Catatan Extra
        </div>
        <div className="flex flex-wrap gap-2">
          {EXTRA_CHIPS.map((chip) => (
            <button
              key={chip.id}
              type="button"
              className={`chip ${state.extraChipIds.includes(chip.id) ? "is-active" : ""}`}
              onClick={() => toggleChip(chip.id)}
            >
              {chip.label}
            </button>
          ))}
        </div>
        <textarea
          className="studio-textarea mt-3"
          placeholder="Catatan extra tambahan"
          value={state.extraCustom}
          onChange={(event) => patch({ extraCustom: event.target.value })}
        />
      </div>

      <div className="flex items-center justify-between border-b border-[#111] px-4 py-3">
        <div>
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
            Scene Builder
          </div>
          <div className="text-sm">Scene 1 sampai Scene 5</div>
        </div>
        <button
          type="button"
          className="border border-[#111] px-3 py-2 text-xs font-semibold uppercase tracking-[0.08em] disabled:opacity-40"
          onClick={onAddScene}
          disabled={state.scenes.length >= 5}
        >
          Tambah Scene
        </button>
      </div>

      {state.scenes.map((scene, index) => {
        const look = getLookbook(scene.lookbookId);
        const active = scene.id === state.activeSceneId;
        return (
          <article
            key={scene.id}
            className={`border-b border-[#111] ${active ? "bg-[#fafafa]" : ""}`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#111] px-4 py-3">
              <button
                type="button"
                className="text-left"
                onClick={() => patch({ activeSceneId: scene.id })}
              >
                <div className="text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
                  Scene {String(index + 1).padStart(2, "0")}
                  {active ? "  ·  Aktif" : ""}
                </div>
                <div className="text-lg font-semibold uppercase">
                  {look?.name ?? "Lookbook belum dipilih"}
                </div>
              </button>
              <div className="cell-grid grid-cols-4">
                <button
                  type="button"
                  className="seg-btn"
                  onClick={() => onMoveScene(scene.id, -1)}
                >
                  Naik
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  onClick={() => onMoveScene(scene.id, 1)}
                >
                  Turun
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  onClick={() => onDuplicateScene(scene.id)}
                >
                  Duplikat
                </button>
                <button
                  type="button"
                  className="seg-btn"
                  onClick={() => onRemoveScene(scene.id)}
                >
                  Hapus
                </button>
              </div>
            </div>
            <div className="grid gap-4 p-4">
              <SearchSelect
                label="Lookbook Style"
                value={scene.lookbookId}
                options={LOOKBOOK_OPTIONS}
                preview={look?.direction}
                onChange={(lookbookId) => patchScene(scene.id, { lookbookId })}
              />
              <SearchSelect
                label="Shot Size"
                value={scene.shotSizeId}
                options={SHOT_SIZES}
                onChange={(shotSizeId) => patchScene(scene.id, { shotSizeId })}
              />
              <SearchSelect
                label="Camera Angle & Lens"
                value={scene.angleLensId}
                options={ANGLE_LENS_COMBOS}
                onChange={(angleLensId) => patchScene(scene.id, { angleLensId })}
              />
              <SearchSelect
                label="Camera Movement"
                value={scene.movementId}
                options={CAMERA_MOVEMENTS}
                onChange={(movementId) => patchScene(scene.id, { movementId })}
              />
              <SearchSelect
                label="Lighting & Atmosphere"
                value={scene.lightingId}
                options={LIGHTING_OPTIONS}
                onChange={(lightingId) => patchScene(scene.id, { lightingId })}
              />
              <SearchSelect
                label="Blocking & Pose Aman"
                value={scene.blockingId}
                options={BLOCKING_OPTIONS}
                onChange={(blockingId) => patchScene(scene.id, { blockingId })}
              />
              <Field label="Outfit, set, atau aksi">
                <input
                  className="studio-input"
                  value={scene.detail}
                  placeholder="Detail singkat outfit, set, dan aksi"
                  onChange={(event) =>
                    patchScene(scene.id, { detail: event.target.value })
                  }
                />
              </Field>
            </div>
          </article>
        );
      })}
    </div>
  );
}
