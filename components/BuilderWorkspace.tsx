"use client";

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
  stripFence,
} from "@/lib/prompt";
import {
  addBuilderScene,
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
  setBuilderStep,
  subscribeBuilder,
  undoBuilderReset,
  type ClearableGlobalField,
} from "@/lib/store";
import type { BuilderStepId, PreviewTab } from "@/lib/types";

const STEP_INDEX: Record<BuilderStepId, number> = {
  format: 1,
  subject: 2,
  production: 3,
  scenes: 4,
};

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
  const [mobilePane, setMobilePane] = useState<"editor" | "preview">("editor");
  const [copied, setCopied] = useState(false);
  const [resetArmed, setResetArmed] = useState(false);

  const copiedTimerRef = useRef<number | null>(null);
  const resetTimerRef = useRef<number | null>(null);
  const copyActiveRef = useRef<() => Promise<void>>(async () => {});

  const formMarkdown = useMemo(() => compileIndonesianForm(state), [state]);
  const englishMarkdown = useMemo(() => compileEnglishPrompt(state), [state]);
  const activeMarkdown = tab === "form" ? formMarkdown : englishMarkdown;
  const activeStepNumber = STEP_INDEX[state.activeStep] ?? 1;

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  async function copyActive() {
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
      if ((event.metaKey || event.ctrlKey) && event.key === "Enter") {
        event.preventDefault();
        void copyActiveRef.current();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function downloadMarkdown() {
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
        if (undoBuilderReset()) {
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

  function switchMobilePane(nextPane: "editor" | "preview") {
    setMobilePane(nextPane);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <section
      id="builder"
      className="min-w-0 bg-white pb-[calc(6rem+env(safe-area-inset-bottom,0px))] lg:pb-0"
    >
      <div className="border-b border-[#111] bg-white px-4 py-3 sm:py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-[#4a4a4a]">
              01 · AI Video Prompt Builder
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
              className={`inline-flex min-h-[44px] items-center justify-center whitespace-nowrap border border-[#111] px-3 text-[0.68rem] font-semibold uppercase tracking-[0.06em] ${
                resetArmed
                  ? "bg-[#111] text-white"
                  : "bg-white text-[#111] [@media(hover:hover)]:hover:bg-[#111] [@media(hover:hover)]:hover:text-white"
              }`}
            >
              {resetArmed ? "Yakin Reset Semua?" : "Reset Semua"}
            </button>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Tampilan workspace"
        className="sticky top-[var(--header-h)] z-30 grid h-[48px] grid-cols-2 border-b border-[#111] bg-white lg:hidden"
      >
        <button
          type="button"
          aria-pressed={mobilePane === "editor"}
          onClick={() => switchMobilePane("editor")}
          className={`relative flex min-h-[44px] items-center justify-center gap-2 border-r border-[#111] px-3 text-xs font-bold uppercase tracking-[0.06em] ${
            mobilePane === "editor"
              ? "bg-[#111] text-white after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-current"
              : "bg-white text-[#111]"
          }`}
        >
          <span>Editor</span>
          <span className="font-mono text-[0.62rem] font-medium tabular-nums opacity-85">
            Step {activeStepNumber}/4
          </span>
        </button>

        <button
          type="button"
          aria-pressed={mobilePane === "preview"}
          onClick={() => switchMobilePane("preview")}
          className={`relative flex min-h-[44px] items-center justify-center gap-2 px-3 text-xs font-bold uppercase tracking-[0.06em] ${
            mobilePane === "preview"
              ? "bg-[#111] text-white after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:border-b-[3px] after:border-current"
              : "bg-white text-[#111]"
          }`}
        >
          <span>Live Preview</span>
          <span className="border border-current px-1 py-0.5 font-mono text-[0.6rem] leading-none">
            {tab === "form" ? "ID" : "EN"}
          </span>
        </button>
      </div>

      <div className="grid min-w-0 lg:min-h-[calc(100dvh-var(--header-h))] lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)]">
        <div
          className={`${
            mobilePane === "editor" ? "flex" : "hidden"
          } min-w-0 flex-col border-b border-[#111] lg:flex lg:border-b-0 lg:border-r`}
        >
          <PromptBuilder
            state={state}
            onChange={setBuilderState}
            onStepChange={setBuilderStep}
            onClearField={handleClearField}
            onClearStep={handleClearStep}
            onClearScene={handleClearScene}
            onOpenPreview={() => switchMobilePane("preview")}
            onLoadLuxury={() => {
              setBuilderState(luxuryKpopPreset());
              notify("Preset Luxury K-Pop dimuat");
            }}
            onLoadEthereal={() => {
              setBuilderState(etherealLuxuryPreset());
              notify("Preset Ethereal Luxury dimuat");
            }}
            onRandom={() => {
              setBuilderState(randomVibeState());
              notify("Vibe acak disusun");
            }}
            onAddScene={addBuilderScene}
            onRemoveScene={removeBuilderScene}
            onDuplicateScene={duplicateBuilderScene}
            onMoveScene={moveBuilderScene}
          />
        </div>

        {mobilePane === "preview" ? (
          <div className="flex min-h-[calc(100dvh-var(--header-h)-110px)] min-w-0 flex-col lg:hidden">
            <LivePreview
              tab={tab}
              formMarkdown={formMarkdown}
              englishMarkdown={englishMarkdown}
              copied={copied}
              onTab={setTab}
              onCopy={() => void copyActive()}
              onDownload={downloadMarkdown}
            />
          </div>
        ) : null}

        <aside className="hidden min-w-0 lg:block">
          <div className="sticky-pane overflow-hidden">
            <LivePreview
              tab={tab}
              formMarkdown={formMarkdown}
              englishMarkdown={englishMarkdown}
              copied={copied}
              onTab={setTab}
              onCopy={() => void copyActive()}
              onDownload={downloadMarkdown}
            />
          </div>
        </aside>
      </div>

      <div
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[#111] bg-white lg:hidden"
        style={{
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
          paddingLeft: "env(safe-area-inset-left, 0px)",
          paddingRight: "env(safe-area-inset-right, 0px)",
        }}
      >
        <button
          type="button"
          onClick={() =>
            switchMobilePane(mobilePane === "editor" ? "preview" : "editor")
          }
          className="flex min-h-[56px] items-center justify-center border-r border-[#111] bg-white px-3 text-xs font-bold uppercase tracking-[0.06em]"
        >
          {mobilePane === "editor" ? "Lihat Preview" : "Kembali ke Editor"}
        </button>
        <button
          type="button"
          onClick={() => void copyActive()}
          className={`flex min-h-[56px] items-center justify-center px-3 text-xs font-bold uppercase tracking-[0.06em] ${
            copied ? "bg-white text-[#111]" : "bg-[#111] text-white"
          }`}
        >
          {copied ? "Tersalin ✓" : "Copy Prompt"}
        </button>
      </div>
    </section>
  );
}
