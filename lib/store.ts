import {
  clearSceneFields,
  cloneScene,
  createEmptyState,
  STORAGE_KEY,
} from "./state";
import type {
  BuilderState,
  BuilderStepId,
  KnowledgeApplyTarget,
} from "./types";

export type ClearableGlobalField =
  | "vibe"
  | "character"
  | "hair"
  | "camera"
  | "music"
  | "transition"
  | "extra";

const VALID_STEPS: readonly BuilderStepId[] = [
  "format",
  "subject",
  "production",
  "scenes",
];

const listeners = new Set<() => void>();
const SERVER_STATE = createEmptyState(3);

let clientState: BuilderState | null = null;
let lastResetSnapshot: BuilderState | null = null;

function isBuilderStepId(value: unknown): value is BuilderStepId {
  return (
    typeof value === "string" &&
    VALID_STEPS.includes(value as BuilderStepId)
  );
}

function readStoredState(): BuilderState {
  if (typeof window === "undefined") return createEmptyState(3);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState(3);
    const parsed = JSON.parse(raw) as Partial<BuilderState> | null;
    if (parsed && Array.isArray(parsed.scenes) && parsed.scenes.length > 0) {
      const activeStep: BuilderStepId = isBuilderStepId(parsed.activeStep)
        ? parsed.activeStep
        : "format";
      const activeSceneId = parsed.scenes.some(
        (scene) => scene?.id === parsed.activeSceneId,
      )
        ? (parsed.activeSceneId as string)
        : parsed.scenes[0].id;
      return {
        ...(parsed as BuilderState),
        activeStep,
        activeSceneId,
      };
    }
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
  if (resolved === current) return;
  clientState = resolved;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(clientState));
    } catch {
      // Ignore storage write errors so in-memory updates remain usable.
    }
  }
  emit();
}

export function setBuilderStep(step: BuilderStepId): void {
  setBuilderState((current) =>
    current.activeStep === step ? current : { ...current, activeStep: step },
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
            scene.id === current.activeSceneId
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

export function resetBuilderAll(): void {
  lastResetSnapshot = getBuilderSnapshot();
  setBuilderState(createEmptyState(3));
}

export function undoBuilderReset(): boolean {
  if (!lastResetSnapshot) return false;
  const snapshot = lastResetSnapshot;
  lastResetSnapshot = null;
  setBuilderState(snapshot);
  return true;
}

export function addBuilderScene(): void {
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

export function removeBuilderScene(id: string): void {
  setBuilderState((current) => {
    if (current.scenes.length <= 1) return current;
    const removedIndex = current.scenes.findIndex((scene) => scene.id === id);
    if (removedIndex < 0) return current;
    const scenes = current.scenes.filter((scene) => scene.id !== id);
    const activeSceneId =
      current.activeSceneId === id
        ? scenes[Math.min(removedIndex, scenes.length - 1)].id
        : current.activeSceneId;
    return {
      ...current,
      scenes,
      activeSceneId,
    };
  });
}

export function duplicateBuilderScene(id: string): void {
  setBuilderState((current) => {
    if (current.scenes.length >= 5) return current;
    const index = current.scenes.findIndex((scene) => scene.id === id);
    if (index < 0) return current;
    const copy = cloneScene(current.scenes[index]);
    const scenes = [...current.scenes];
    scenes.splice(index + 1, 0, copy);
    return { ...current, scenes, activeSceneId: copy.id };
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

export function applyLookbookToActiveScene(lookbookId: string): void {
  setBuilderState((current) => ({
    ...current,
    activeStep: "scenes",
    scenes: current.scenes.map((scene) =>
      scene.id === current.activeSceneId ? { ...scene, lookbookId } : scene,
    ),
  }));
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
        scenes: current.scenes.map((scene) =>
          scene.id === current.activeSceneId && applyId
            ? { ...scene, [field]: applyId }
            : scene,
        ),
      };
    }
    if (target === "transition" && applyId) {
      return { ...current, activeStep: targetStep, transitionId: applyId };
    }
    if (target === "music" && applyId) {
      return { ...current, activeStep: targetStep, musicId: applyId };
    }
    if (target === "camera" && applyId) {
      return { ...current, activeStep: targetStep, cameraId: applyId };
    }
    const extra = current.extraCustom.includes(keyword)
      ? current.extraCustom
      : [current.extraCustom, keyword].filter(Boolean).join(". ");
    return { ...current, activeStep: targetStep, extraCustom: extra };
  });

  return targetStep;
}
