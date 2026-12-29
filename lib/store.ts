import { PACING_OPTIONS, SFX_OPTIONS, findOption } from "./knowledge-options";
import {
  clearSceneFields,
  cloneScene,
  createEmptyState,
  DEFAULT_OPEN_SECTIONS,
  emptyScene,
  normalizeBuilderState,
  STORAGE_KEY,
} from "./state";
import type {
  BuilderState,
  BuilderStepId,
  KnowledgeApplyTarget,
  SectionOpenState,
} from "./types";

export type ClearableGlobalField =
  | "vibe"
  | "character"
  | "hair"
  | "camera"
  | "music"
  | "transition"
  | "extra";

const listeners = new Set<() => void>();
const SERVER_STATE = createEmptyState(3);

let clientState: BuilderState | null = null;
let lastUndoSnapshot: BuilderState | null = null;

function persist(state: BuilderState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage write errors so in-memory updates remain usable.
  }
}

function readStoredState(): BuilderState {
  if (typeof window === "undefined") return createEmptyState(3);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState(3);
    const parsed = JSON.parse(raw) as unknown;
    const next = normalizeBuilderState(parsed);
    persist(next);
    return next;
  } catch {
    // Fall back to a clean studio state.
  }
  return createEmptyState(3);
}

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribeBuilder(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getBuilderSnapshot() {
  if (typeof window === "undefined") return SERVER_STATE;
  if (!clientState) clientState = readStoredState();
  return clientState;
}

export function getBuilderServerSnapshot() {
  return SERVER_STATE;
}

export function setBuilderState(
  next: BuilderState | ((current: BuilderState) => BuilderState),
) {
  const current = getBuilderSnapshot();
  const resolved = typeof next === "function" ? next(current) : next;
  const normalized = normalizeBuilderState(resolved);
  if (normalized === current) return;
  clientState = normalized;
  persist(clientState);
  emit();
}

export function setBuilderStep(step: BuilderStepId): void {
  setBuilderState((current) => ({
    ...current,
    activeStep: step,
    openSections: { ...current.openSections, [step]: true },
  }));
}

export function setSectionOpen(
  section: BuilderStepId,
  open: boolean,
): void {
  setBuilderState((current) => {
    if (current.openSections[section] === open) return current;
    return {
      ...current,
      openSections: { ...current.openSections, [section]: open },
    };
  });
}

export function setCameraDetailsOpen(open: boolean): void {
  setBuilderState((current) =>
    current.cameraDetailsOpen === open
      ? current
      : { ...current, cameraDetailsOpen: open },
  );
}

export function clearBuilderField(field: ClearableGlobalField): void {
  setBuilderState((current) => {
    switch (field) {
      case "vibe":
        return { ...current, vibeId: "", vibeCustom: "" };
      case "character":
        return { ...current, characterId: "", characterCustom: "" };
      case "hair":
        return { ...current, hairId: "", hairCustom: "" };
      case "camera":
        return { ...current, cameraId: "", cameraCustom: "" };
      case "music":
        return { ...current, musicId: "", musicCustom: "" };
      case "transition":
        return { ...current, transitionId: "", transitionCustom: "" };
      case "extra":
        return { ...current, extraChipIds: [], extraCustom: "" };
    }
  });
}

export function clearBuilderStep(step: BuilderStepId): void {
  setBuilderState((current) => {
    switch (step) {
      case "format":
        return { ...current, duration: "10 detik", ratio: "9:16" };
      case "subject":
        return {
          ...current,
          vibeId: "",
          vibeCustom: "",
          characterId: "",
          characterCustom: "",
          hairId: "",
          hairCustom: "",
        };
      case "production":
        return {
          ...current,
          cameraId: "",
          cameraCustom: "",
          musicId: "",
          musicCustom: "",
          transitionId: "",
          transitionCustom: "",
          extraChipIds: [],
          extraCustom: "",
        };
      case "scenes":
        return {
          ...current,
          scenes: current.scenes.map((scene) =>
            scene.id === (current.activeSceneId || current.scenes[0]?.id)
              ? clearSceneFields(scene)
              : scene,
          ),
        };
    }
  });
}

export function clearSceneById(id: string): void {
  setBuilderState((current) => {
    if (!current.scenes.some((scene) => scene.id === id)) return current;
    return {
      ...current,
      scenes: current.scenes.map((scene) =>
        scene.id === id ? clearSceneFields(scene) : scene,
      ),
    };
  });
}

function rememberUndoSnapshot() {
  lastUndoSnapshot = getBuilderSnapshot();
}

export function undoLastBuilderChange(): boolean {
  if (!lastUndoSnapshot) return false;
  const snapshot = lastUndoSnapshot;
  lastUndoSnapshot = null;
  setBuilderState(snapshot);
  return true;
}

export function resetBuilderAll(): void {
  rememberUndoSnapshot();
  setBuilderState({
    ...createEmptyState(3),
    openSections: { ...DEFAULT_OPEN_SECTIONS },
  });
}

export function undoBuilderReset(): boolean {
  return undoLastBuilderChange();
}

export function applyBuilderPreset(next: BuilderState): void {
  rememberUndoSnapshot();
  setBuilderState(next);
}

export function addBuilderScene(): void {
  setBuilderState((current) => {
    if (current.scenes.length >= 5) return current;
    const scene = emptyScene();
    return {
      ...current,
      scenes: [...current.scenes, scene],
      activeSceneId: scene.id,
      openSections: { ...current.openSections, scenes: true },
    };
  });
}

export function removeBuilderScene(id: string): boolean {
  const current = getBuilderSnapshot();
  if (current.scenes.length <= 1) return false;
  const removedIndex = current.scenes.findIndex((scene) => scene.id === id);
  if (removedIndex < 0) return false;
  rememberUndoSnapshot();
  const scenes = current.scenes.filter((scene) => scene.id !== id);
  const activeSceneId =
    current.activeSceneId === id
      ? ""
      : current.activeSceneId;
  setBuilderState({
    ...current,
    scenes,
    activeSceneId,
  });
  return true;
}

export function duplicateBuilderScene(id: string): void {
  setBuilderState((current) => {
    if (current.scenes.length >= 5) return current;
    const index = current.scenes.findIndex((scene) => scene.id === id);
    if (index < 0) return current;
    const copy = cloneScene(current.scenes[index]);
    const scenes = [...current.scenes];
    scenes.splice(index + 1, 0, copy);
    return {
      ...current,
      scenes,
      activeSceneId: copy.id,
      openSections: { ...current.openSections, scenes: true },
    };
  });
}

export function moveBuilderScene(id: string, direction: -1 | 1): void {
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

export function applyLookbookToActiveScene(lookbookId: string): {
  clearedOutfit: boolean;
} {
  const current = getBuilderSnapshot();
  const targetId = current.activeSceneId || current.scenes[0]?.id || "";
  const target = current.scenes.find((scene) => scene.id === targetId);
  const clearedOutfit = Boolean(target?.detail.trim());
  if (clearedOutfit) rememberUndoSnapshot();
  setBuilderState({
    ...current,
    activeStep: "scenes",
    openSections: { ...current.openSections, scenes: true },
    activeSceneId: targetId,
    scenes: current.scenes.map((scene) =>
      scene.id === targetId
        ? {
            ...scene,
            lookbookId,
            detail: clearedOutfit ? "" : scene.detail,
          }
        : scene,
    ),
  });
  return { clearedOutfit };
}

export function applyKnowledgeToBuilder(
  target: KnowledgeApplyTarget,
  applyId: string | undefined,
  keyword: string,
): BuilderStepId {
  const isSceneTarget =
    target === "shotSize" ||
    target === "angleLens" ||
    target === "movement" ||
    target === "lighting" ||
    target === "blocking";
  const targetStep: BuilderStepId = isSceneTarget ? "scenes" : "production";

  setBuilderState((current) => {
    const openSections: SectionOpenState = {
      ...current.openSections,
      [targetStep]: true,
    };

    if (isSceneTarget) {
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
        activeStep: targetStep,
        openSections,
        cameraDetailsOpen: true,
        scenes: current.scenes.map((scene) =>
          scene.id === (current.activeSceneId || current.scenes[0]?.id) &&
          applyId
            ? { ...scene, [field]: applyId }
            : scene,
        ),
      };
    }
    if (target === "transition" && applyId) {
      return {
        ...current,
        activeStep: targetStep,
        openSections,
        transitionId: applyId,
      };
    }
    if (target === "music" && applyId) {
      return { ...current, activeStep: targetStep, openSections, musicId: applyId };
    }
    if (target === "camera" && applyId) {
      return {
        ...current,
        activeStep: targetStep,
        openSections,
        cameraId: applyId,
      };
    }
    if (target === "sfx" || target === "music") {
      const sfx = findOption(SFX_OPTIONS, applyId ?? "");
      const addition = sfx?.label || keyword;
      const musicCustom = current.musicCustom.includes(addition)
        ? current.musicCustom
        : [current.musicCustom.trim(), addition].filter(Boolean).join(", ");
      return {
        ...current,
        activeStep: "production",
        openSections: { ...current.openSections, production: true },
        musicCustom,
      };
    }
    if (target === "pacing") {
      const pacing = findOption(PACING_OPTIONS, applyId ?? "");
      const addition = pacing?.label || keyword;
      const targetId = current.activeSceneId || current.scenes[0]?.id || "";
      return {
        ...current,
        activeStep: "scenes",
        openSections: { ...current.openSections, scenes: true },
        activeSceneId: targetId,
        scenes: current.scenes.map((scene) => {
          if (scene.id !== targetId) return scene;
          if (scene.detail.includes(addition)) return scene;
          return {
            ...scene,
            detail: [scene.detail.trim(), addition].filter(Boolean).join(", "),
          };
        }),
      };
    }
    const extra = current.extraCustom.includes(keyword)
      ? current.extraCustom
      : [current.extraCustom, keyword].filter(Boolean).join(". ");
    return {
      ...current,
      activeStep: targetStep,
      openSections,
      extraCustom: extra,
    };
  });

  if (target === "pacing") return "scenes";
  if (target === "sfx" || target === "music") return "production";
  return targetStep;
}
