"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { KnowledgePlaybook } from "@/components/KnowledgePlaybook";
import { Lightbox } from "@/components/Lightbox";
import { LivePreview } from "@/components/LivePreview";
import { LookbookLibrary } from "@/components/LookbookLibrary";
import { PromptBuilder } from "@/components/PromptBuilder";
import {
  etherealLuxuryPreset,
  luxuryKpopPreset,
  randomVibeState,
} from "@/lib/presets";
import { compileEnglishPrompt, compileIndonesianForm, stripFence } from "@/lib/prompt";
import { cloneScene, createEmptyState } from "@/lib/state";
import {
  getBuilderServerSnapshot,
  getBuilderSnapshot,
  setBuilderState,
  subscribeBuilder,
} from "@/lib/store";
import type { KnowledgeApplyTarget, PreviewTab } from "@/lib/types";

export function VideoFactoryApp() {
  const state = useSyncExternalStore(
    subscribeBuilder,
    getBuilderSnapshot,
    getBuilderServerSnapshot,
  );
  const [tab, setTab] = useState<PreviewTab>("form");
  const [copied, setCopied] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(
    null,
  );

  const formMarkdown = useMemo(() => compileIndonesianForm(state), [state]);
  const englishMarkdown = useMemo(() => compileEnglishPrompt(state), [state]);
  const activeMarkdown = tab === "form" ? formMarkdown : englishMarkdown;

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Enter" || event.shiftKey || event.metaKey || event.ctrlKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (target?.tagName === "TEXTAREA" || target?.isContentEditable) return;
      event.preventDefault();
      void copyActive();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // copyActive closes over the latest markdown.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeMarkdown]);

  async function copyText(text: string, message = "Tersalin ke clipboard") {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-9999px";
      document.body.appendChild(area);
      area.select();
      ok = document.execCommand("copy");
      area.remove();
    }
    if (!ok) {
      setToast("Clipboard tidak tersedia di browser ini");
      return;
    }
    setCopied(true);
    setToast(message);
    window.setTimeout(() => setCopied(false), 1600);
  }

  async function copyActive() {
    await copyText(stripFence(activeMarkdown), "Prompt tersalin");
  }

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
    setToast("File Markdown diunduh");
  }

  function notify(message: string) {
    setToast(message);
  }

  function scrollToBuilder() {
    document.getElementById("builder")?.scrollIntoView({ behavior: "smooth" });
  }

  function applyLookbook(lookbookId: string, name: string) {
    setBuilderState((current) => ({
      ...current,
      scenes: current.scenes.map((scene) =>
        scene.id === current.activeSceneId ? { ...scene, lookbookId } : scene,
      ),
    }));
    notify(`${name} masuk ke scene aktif`);
    scrollToBuilder();
  }

  function applyKnowledge(
    target: KnowledgeApplyTarget,
    applyId: string | undefined,
    keyword: string,
  ) {
    setBuilderState((current) => {
      if (
        target === "shotSize" ||
        target === "angleLens" ||
        target === "movement" ||
        target === "lighting" ||
        target === "blocking"
      ) {
        const field =
          target === "shotSize"
            ? "shotSizeId"
            : target === "angleLens"
              ? "angleLensId"
              : target === "movement"
                ? "movementId"
                : target === "lighting"
                  ? "lightingId"
                  : "blockingId";
        return {
          ...current,
          scenes: current.scenes.map((scene) =>
            scene.id === current.activeSceneId && applyId
              ? { ...scene, [field]: applyId }
              : scene,
          ),
        };
      }
      if (target === "transition" && applyId) {
        return { ...current, transitionId: applyId };
      }
      if (target === "music" && applyId) {
        return { ...current, musicId: applyId };
      }
      if (target === "camera" && applyId) {
        return { ...current, cameraId: applyId };
      }
      const extra = current.extraCustom.includes(keyword)
        ? current.extraCustom
        : [current.extraCustom, keyword].filter(Boolean).join(". ");
      return { ...current, extraCustom: extra };
    });
    notify("Teknik masuk ke builder");
    scrollToBuilder();
  }

  function addScene() {
    setBuilderState((current) => {
      if (current.scenes.length >= 5) return current;
      const scene = cloneScene({
        ...current.scenes[current.scenes.length - 1],
        lookbookId: "",
        detail: "",
      });
      return {
        ...current,
        scenes: [...current.scenes, scene],
        activeSceneId: scene.id,
      };
    });
  }

  function removeScene(id: string) {
    setBuilderState((current) => {
      if (current.scenes.length <= 1) return current;
      const scenes = current.scenes.filter((scene) => scene.id !== id);
      return {
        ...current,
        scenes,
        activeSceneId:
          current.activeSceneId === id ? scenes[0].id : current.activeSceneId,
      };
    });
  }

  function duplicateScene(id: string) {
    setBuilderState((current) => {
      if (current.scenes.length >= 5) return current;
      const source = current.scenes.find((scene) => scene.id === id);
      if (!source) return current;
      const copy = cloneScene(source);
      const index = current.scenes.findIndex((scene) => scene.id === id);
      const scenes = [...current.scenes];
      scenes.splice(index + 1, 0, copy);
      return { ...current, scenes, activeSceneId: copy.id };
    });
  }

  function moveScene(id: string, direction: -1 | 1) {
    setBuilderState((current) => {
      const index = current.scenes.findIndex((scene) => scene.id === id);
      const next = index + direction;
      if (index < 0 || next < 0 || next >= current.scenes.length) return current;
      const scenes = [...current.scenes];
      const [moved] = scenes.splice(index, 1);
      scenes.splice(next, 0, moved);
      return { ...current, scenes };
    });
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-white pb-20 text-[#111] lg:pb-0">
      <header className="sticky top-0 z-40 border-b border-[#111] bg-white">
        <div className="flex items-center justify-between border-b border-[#111] px-4 py-3">
          <a href="#builder" className="text-sm font-bold uppercase tracking-tight">
            Video Factory 101
          </a>
          <div className="text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
            Studio Raditya
          </div>
        </div>
        <nav className="grid grid-cols-3">
          {[
            ["#builder", "01 Builder"],
            ["#lookbook", "02 Lookbook"],
            ["#knowledge", "03 Knowledge"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="border-r border-[#111] px-2 py-3 text-center text-[0.68rem] font-semibold uppercase tracking-[0.06em] last:border-r-0 hover:bg-[#111] hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      <section id="builder">
        <div className="grid border-b border-[#111] md:grid-cols-[180px_1fr]">
          <div className="border-b border-[#111] px-4 py-6 text-[7rem] font-bold leading-none tracking-[-0.08em] md:border-b-0 md:border-r md:text-[8.5rem]">
            01
          </div>
          <div className="flex flex-col justify-end px-4 py-6">
            <div className="text-[0.68rem] font-semibold uppercase tracking-[0.12em]">
              AI Video Prompt Builder
            </div>
            <h1 className="mt-2 max-w-4xl text-4xl font-bold uppercase leading-[0.95] tracking-tight md:text-6xl">
              Susun prompt
              <br />
              siap render
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7">
              Workspace studio untuk merakit form Bahasa Indonesia dan prompt Inggris
              dari lookbook, shot, lensa, lighting, blocking, transisi, dan musik.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(320px,0.95fr)]">
          <div className="min-w-0 border-b border-[#111] lg:border-b-0 lg:border-r">
            <PromptBuilder
              state={state}
              onChange={setBuilderState}
              onLoadLuxury={() => {
                setBuilderState(luxuryKpopPreset());
                notify("Preset Luxury K Pop dimuat");
              }}
              onLoadEthereal={() => {
                setBuilderState(etherealLuxuryPreset());
                notify("Preset Ethereal Luxury dimuat");
              }}
              onRandom={() => {
                setBuilderState(randomVibeState());
                notify("Vibe acak disusun");
              }}
              onReset={() => {
                setBuilderState(createEmptyState(3));
                notify("Builder direset");
              }}
              onAddScene={addScene}
              onRemoveScene={removeScene}
              onDuplicateScene={duplicateScene}
              onMoveScene={moveScene}
            />
          </div>
          <aside className="min-w-0 lg:sticky lg:top-[92px] lg:h-[calc(100vh-92px)] lg:overflow-hidden">
            <LivePreview
              tab={tab}
              formMarkdown={formMarkdown}
              englishMarkdown={englishMarkdown}
              copied={copied}
              onTab={setTab}
              onCopy={() => void copyActive()}
              onDownload={downloadMarkdown}
            />
          </aside>
        </div>
      </section>

      <div className="grid grid-cols-[auto_1fr_auto] items-center border-y border-[#111]">
        <div className="px-4 py-5 text-5xl font-bold leading-none">*</div>
        <div className="border-x border-[#111] px-4 py-5 text-sm uppercase tracking-[0.08em]">
          Lookbook, knowledge, dan prompt builder dalam satu grid studio
        </div>
        <div className="px-4 py-5 text-5xl font-bold leading-none">*</div>
      </div>

      <LookbookLibrary
        onUseLookbook={applyLookbook}
        onOpenPoster={(src, alt) => setLightbox({ src, alt })}
      />

      <KnowledgePlaybook
        onCopy={(keyword) => void copyText(keyword, "Keyword tersalin")}
        onApply={applyKnowledge}
        onOpenPoster={(src, alt) => setLightbox({ src, alt })}
      />

      <footer className="grid border-t border-[#111] md:grid-cols-3">
        <div className="border-b border-[#111] px-4 py-5 text-sm md:border-b-0 md:border-r">
          Video Factory 101
        </div>
        <div className="border-b border-[#111] px-4 py-5 text-sm md:border-b-0 md:border-r">
          AI Video Prompt Builder dan Filmmaking Knowledge 01 sampai 08
        </div>
        <div className="px-4 py-5 text-sm">Studio Raditya</div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#111] bg-white lg:hidden">
        <button
          type="button"
          className="flex w-full items-center justify-between px-4 py-3"
          onClick={() => void copyActive()}
        >
          <span className="text-sm font-bold uppercase tracking-tight">
            {copied ? "Tersalin ✓" : "Generate & Copy"}
          </span>
          <span className={`circle-btn ${copied ? "is-active" : ""}`}>→</span>
        </button>
      </div>

      {toast ? (
        <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 border border-[#111] bg-[#111] px-4 py-3 text-sm text-white">
          {toast}
        </div>
      ) : null}

      {lightbox ? (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      ) : null}
    </div>
  );
}
