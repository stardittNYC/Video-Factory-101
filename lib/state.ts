import type { BuilderState, SceneDraft } from "./types";

export const STORAGE_KEY = "video-factory-101-builder";

export function createSceneId() {
  return `scene-${Math.random().toString(36).slice(2, 9)}`;
}

export function emptyScene(): SceneDraft {
  return {
    id: createSceneId(),
    lookbookId: "",
    shotSizeId: "",
    angleLensId: "",
    movementId: "",
    lightingId: "",
    blockingId: "",
    detail: "",
  };
}

export function createEmptyState(sceneCount = 3): BuilderState {
  const scenes = Array.from({ length: sceneCount }, () => emptyScene());
  return {
    duration: "10 detik",
    ratio: "9:16",
    vibeId: "",
    vibeCustom: "",
    characterId: "",
    characterCustom: "",
    hairId: "",
    hairCustom: "",
    cameraId: "",
    cameraCustom: "",
    musicId: "",
    musicCustom: "",
    transitionId: "",
    transitionCustom: "",
    extraChipIds: [],
    extraCustom: "",
    scenes,
    activeSceneId: scenes[0]?.id ?? "",
    activeStep: "format",
  };
}

export function clearSceneFields(scene: SceneDraft): SceneDraft {
  return { ...emptyScene(), id: scene.id };
}

export function cloneScene(scene: SceneDraft): SceneDraft {
  return { ...scene, id: createSceneId() };
}
