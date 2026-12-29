"use client";

import { ChevronUp, RotateCcw } from "lucide-react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { LivePreview } from "@/components/LivePreview";
import { PromptBuilder } from "@/components/PromptBuilder";
import { useStudio } from "@/components/StudioContext";
import { durationSeconds } from "@/lib/guardrails";
import {
  etherealLuxuryPreset,
  luxuryKpopPreset,
  randomVibeState,
} from "@/lib/presets";
import {
  compileEnglishPrompt,
  compileIndonesianForm,
  hasMeaningfulBuilderContent,
  stripFence,
} from "@/lib/prompt";
import { hasUserInput } from "@/lib/state";
import {
  addBuilderScene,
  applyBuilderPreset,
  clearBuilderField,
  clearBuilderStep,
  clearSceneById,
  duplicateBuilderScene,
  getBuilderServerSnapshot,
  getBuilderSnapshot,
  moveBuilderScene,
  removeBuilderScene,
  resetBuilderAll,
  setBuilderState,
  setCameraDetailsOpen,
  setSectionOpen,
  subscribeBuilder,
  undoLastBuilderChange,
  type ClearableGlobalField,
} from "@/lib/store";
import type { BuilderStepId, PreviewTab } from "@/lib/types";

const FIELD_CLEAR_MESSAGES: Record<ClearableGlobalField, string> = {
  vibe: "Vibe dibersihkan",
  character: "Karakter dibersihkan",
  hair: "Rambut dibersihkan",
  camera: "Kamera dibersihkan",
  music: "Musik dibersihkan",
  transition: "Transisi dibersihkan",
  extra: "Catatan extra dibersihkan",
};

const STEP_CLEAR_MESSAGES: Record<BuilderStepId, string> = {
  format: "Format dikembalikan ke default",
  subject: "Subjek dibersihkan",
  production: "Produksi dibersihkan",
  scenes: "Scene aktif dibersihkan",
};

export function BuilderWorkspace() {
  const state = useSyncExternalStore(
    subscribeBuilder,
    getBuilderSnapshot,
    getBuilderServerSnapshot,
  );
  const { notify, copyText } = useStudio();

  const [tab, setTab] = useState<PreviewTab>("form");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);
  const [armedPreset, setArmedPreset] = useState<
    "luxury" | "ethereal" | "random" | null
  >(null);

  const copiedTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const presetTimerRef = useRef<number | null>(null);
  const copyActiveRef = useRef<() => Promise<void>>(async () => {});
  const dragStartY = useRef<number | null>(null);
  const sheetDraggedRef = useRef(false);

  const previewEmpty = !hasMeaningfulBuilderContent(state);
  const formMarkdown = useMemo(() => compileIndonesianForm(state), [state]);
  const englishMarkdown = useMemo(() => compileEnglishPrompt(state), [state]);
  const activeMarkdown = tab === "form" ? formMarkdown : englishMarkdown;

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      if (presetTimerRef.current !== null) {
        window.clearTimeout(presetTimerRef.current);
      }
    };
  }, []);

  async function copyActive() {
    if (!hasMeaningfulBuilderContent(getBuilderSnapshot())) return;
    const ok = await copyText(stripFence(activeMarkdown), "Prompt tersalin");
    if (!ok) return;
    setCopied(true);
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
    }
    copiedTimerRef.current = window.setTimeout(() => {
      setCopied(false);
      copiedTimerRef.current = null;
    }, 1600);
  }

  useEffect(() => {
    copyActiveRef.current = copyActive;
  });

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key !== "Enter") return;
      const target = event.target;
      if (
        target instanceof HTMLTextAreaElement &&
        !event.metaKey &&
        !event.ctrlKey
      ) {
        return;
      }
      event.preventDefault();
      void copyActiveRef.current();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function downloadMarkdown() {
    if (previewEmpty) return;
    const blob = new Blob([stripFence(activeMarkdown)], {
      type: "text/markdown;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download =
      tab === "form" ? "video-factory-form.md" : "video-factory-prompt.md";
    link.click();
    URL.revokeObjectURL(url);
    notify("File Markdown diunduh");
  }

  function handleResetClick() {
    if (!resetArmed) {
      setResetArmed(true);
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
      resetTimerRef.current = window.setTimeout(() => {
        setResetArmed(false);
        resetTimerRef.current = null;
      }, 3000);
      return;
    }

    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    setResetArmed(false);
    resetBuilderAll();
    notify("Builder direset", {
      label: "Undo",
      onClick: () => {
        if (undoLastBuilderChange()) {
          notify("Perubahan dikembalikan");
        }
      },
    });
  }

  function clearPresetArm() {
    if (presetTimerRef.current !== null) {
      window.clearTimeout(presetTimerRef.current);
      presetTimerRef.current = null;
    }
    setArmedPreset(null);
  }

  function applyPreset(
    kind: "luxury" | "ethereal" | "random",
    build: () => ReturnType<typeof luxuryKpopPreset>,
    message: string,
  ) {
    const current = getBuilderSnapshot();
    if (hasUserInput(current) && armedPreset !== kind) {
      setArmedPreset(kind);
      if (presetTimerRef.current !== null) {
        window.clearTimeout(presetTimerRef.current);
      }
      presetTimerRef.current = window.setTimeout(() => {
        setArmedPreset(null);
        presetTimerRef.current = null;
      }, 3000);
      return;
    }
    clearPresetArm();
    applyBuilderPreset({
      ...build(),
      openSections: current.openSections,
      activeSceneId: "",
      cameraDetailsOpen: current.cameraDetailsOpen,
    });
    notify(message, {
      label: "Undo",
      onClick: () => {
        if (undoLastBuilderChange()) {
          notify("Perubahan dikembalikan");
        }
      },
    });
  }

  function handleClearField(field: ClearableGlobalField) {
    clearBuilderField(field);
    notify(FIELD_CLEAR_MESSAGES[field]);
  }

  function handleClearStep(step: BuilderStepId) {
    clearBuilderStep(step);
    notify(STEP_CLEAR_MESSAGES[step]);
  }

  function handleClearScene(id: string) {
    clearSceneById(id);
    notify("Scene dibersihkan");
  }

  function onSheetPointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    dragStartY.current = event.clientY;
    sheetDraggedRef.current = false;
  }

  function onSheetPointerUp(event: React.PointerEvent<HTMLButtonElement>) {
    if (dragStartY.current === null) return;
    const delta = event.clientY - dragStartY.current;
    dragStartY.current = null;
    if (delta < -28) {
      sheetDraggedRef.current = true;
      setSheetOpen(true);
      return;
    }
    if (delta > 28) {
      sheetDraggedRef.current = true;
      setSheetOpen(false);
    }
  }

  function onSheetClick() {
    if (sheetDraggedRef.current) {
      sheetDraggedRef.current = false;
      return;
    }
    setSheetOpen((open) => !open);
  }

  return (
    <section id="builder" className="builder-theme min-w-0">
      <div className="grid min-w-0 lg:min-h-[calc(100dvh-var(--header-h))] lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
        <div className="min-w-0 border-b border-[#111] lg:border-b-0 lg:border-r">
          <div className="border-b border-[#111] bg-white px-4 py-3 sm:py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#4a4a4a]">
                  01 AI Video Prompt Builder
                </div>
                <h1 className="mt-0.5 text-xl font-bold uppercase leading-tight tracking-tight text-balance sm:text-2xl">
                  Susun prompt siap render
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-stretch font-mono text-[0.68rem] font-semibold uppercase tracking-[0.04em] tabular-nums">
                  <span className="border border-[#111] bg-white px-2.5 py-2">
                    {durationSeconds(state.duration)}s
                  </span>
                  <span className="border border-l-0 border-[#111] bg-white px-2.5 py-2">
                    {state.ratio}
                  </span>
                  <span className="border border-l-0 border-[#111] bg-white px-2.5 py-2">
                    {state.scenes.length} scene
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleResetClick}
                  aria-live="polite"
                  className={`danger-btn ${resetArmed ? "is-armed" : ""}`}
                >
                  <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
                  {resetArmed ? "Yakin Reset Semua?" : "Reset Semua"}
                </button>
              </div>
            </div>
          </div>
          <PromptBuilder
            state={state}
            onChange={setBuilderState}
            onClearField={handleClearField}
            onClearStep={handleClearStep}
            onClearScene={handleClearScene}
            onToggleSection={setSectionOpen}
            onToggleCameraDetails={setCameraDetailsOpen}
            armedPreset={armedPreset}
            onLoadLuxury={() =>
              applyPreset("luxury", luxuryKpopPreset, "Preset Luxury K Pop dimuat")
            }
            onLoadEthereal={() =>
              applyPreset(
                "ethereal",
                etherealLuxuryPreset,
                "Preset Ethereal Luxury dimuat",
              )
            }
            onRandom={() =>
              applyPreset("random", randomVibeState, "Vibe acak disusun")
            }
            onAddScene={addBuilderScene}
            onRemoveScene={(id) => {
              if (!removeBuilderScene(id)) return;
              notify("Scene dihapus", {
                label: "Undo",
                onClick: () => {
                  if (undoLastBuilderChange()) {
                    notify("Perubahan dikembalikan");
                  }
                },
              });
            }}
            onDuplicateScene={duplicateBuilderScene}
            onMoveScene={moveBuilderScene}
          />
        </div>

        <aside className="hidden min-w-0 lg:block">
          <div className="sticky-pane overflow-hidden">
            <LivePreview
              tab={tab}
              formMarkdown={formMarkdown}
              englishMarkdown={englishMarkdown}
              copied={copied}
              empty={previewEmpty}
              onTab={setTab}
              onCopy={() => void copyActive()}
              onDownload={downloadMarkdown}
            />
          </div>
        </aside>
      </div>

      <div className="lg:hidden">
        {sheetOpen ? (
          <button
            type="button"
            aria-label="Tutup preview"
            className="fixed inset-0 z-40 bg-[#111]/35"
            onClick={() => setSheetOpen(false)}
          />
        ) : null}

        <div
          className={`fixed inset-x-0 bottom-0 z-50 flex flex-col border-t border-[#111] bg-white ${
            sheetOpen
              ? "h-[min(86dvh,calc(100dvh-var(--header-h)-8px))]"
              : "h-[calc(var(--sheet-peek)+env(safe-area-inset-bottom,0px))]"
          }`}
          style={{
            paddingBottom: "env(safe-area-inset-bottom, 0px)",
          }}
        >
          <button
            type="button"
            aria-expanded={sheetOpen}
            aria-controls="builder-preview-sheet"
            onPointerDown={onSheetPointerDown}
            onPointerUp={onSheetPointerUp}
            onClick={onSheetClick}
            className="flex min-h-[64px] w-full shrink-0 flex-col items-center justify-center gap-1 bg-white px-4"
          >
            <span className="h-1 w-10 bg-[#111]" aria-hidden="true" />
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.06em]">
              <ChevronUp
                size={16}
                strokeWidth={1.75}
                aria-hidden="true"
                className={sheetOpen ? "rotate-180" : ""}
              />
              Live Preview
              <span className="border border-current px-1 py-0.5 font-mono text-[0.6rem] leading-none">
                {tab === "form" ? "ID" : "EN"}
              </span>
            </span>
          </button>

          {sheetOpen ? (
            <div
              id="builder-preview-sheet"
              className="flex min-h-0 min-w-0 flex-1 flex-col"
            >
              <LivePreview
                tab={tab}
                formMarkdown={formMarkdown}
                englishMarkdown={englishMarkdown}
                copied={copied}
                empty={previewEmpty}
                onTab={setTab}
                onCopy={() => void copyActive()}
                onDownload={downloadMarkdown}
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
