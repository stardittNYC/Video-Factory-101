import type {
  BuilderState,
  DurationLabel,
  RatioLabel,
  SceneDraft,
  SectionOpenState,
} from "./types";

export const STORAGE_KEY = "video-factory-101-builder";

export const DEFAULT_OPEN_SECTIONS: SectionOpenState = {
  format: false,
  subject: false,
  production: false,
  scenes: false,
};

const VALID_DURATIONS: readonly DurationLabel[] = [
  "5 detik",
  "6 detik",
  "8 detik",
  "10 detik",
  "15 detik",
];

export function createSceneId() {
  return `scene-${Math.random().toString(36).slice(2, 9)}`;
}

export function emptyScene(id = createSceneId()): SceneDraft {
  return {
    id,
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
  const scenes = Array.from({ length: sceneCount }, (_, index) =>
    emptyScene(`scene-${index + 1}`),
  );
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
    activeSceneId: "",
    activeStep: "format",
    openSections: { ...DEFAULT_OPEN_SECTIONS },
    cameraDetailsOpen: false,
  };
}

export function clearSceneFields(scene: SceneDraft): SceneDraft {
  return { ...emptyScene(), id: scene.id };
}

export function cloneScene(scene: SceneDraft): SceneDraft {
  return { ...scene, id: createSceneId() };
}

export function normalizeRatio(value: unknown): RatioLabel {
  return value === "16:9" ? "16:9" : "9:16";
}

export function normalizeDuration(value: unknown): DurationLabel {
  return VALID_DURATIONS.includes(value as DurationLabel)
    ? (value as DurationLabel)
    : "10 detik";
}

export function normalizeOpenSections(value: unknown): SectionOpenState {
  if (!value || typeof value !== "object") {
    return { ...DEFAULT_OPEN_SECTIONS };
  }
  const source = value as Partial<SectionOpenState>;
  return {
    format: source.format === true,
    subject: source.subject === true,
    production: source.production === true,
    scenes: source.scenes === true,
  };
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function asOutputString(value: unknown): string {
  return asString(value).replace(/\s*\n+\s*/g, " ");
}

export function hasUserInput(state: BuilderState): boolean {
  if (state.duration !== "10 detik" || state.ratio !== "9:16") return true;
  if (state.scenes.length !== 3) return true;
  const fields = [
    state.vibeId,
    state.vibeCustom,
    state.characterId,
    state.characterCustom,
    state.hairId,
    state.hairCustom,
    state.cameraId,
    state.cameraCustom,
    state.musicId,
    state.musicCustom,
    state.transitionId,
    state.transitionCustom,
    state.extraCustom,
  ];
  if (fields.some((value) => value.trim())) return true;
  if (state.extraChipIds.length > 0) return true;
  return state.scenes.some((scene) =>
    [
      scene.lookbookId,
      scene.shotSizeId,
      scene.angleLensId,
      scene.movementId,
      scene.lightingId,
      scene.blockingId,
      scene.detail,
    ].some((value) => value.trim()),
  );
}

function normalizeScene(value: unknown): SceneDraft | null {
  if (!value || typeof value !== "object") return null;
  const scene = value as Partial<SceneDraft>;
  const id = asString(scene.id) || createSceneId();
  return {
    id,
    lookbookId: asString(scene.lookbookId),
    shotSizeId: asString(scene.shotSizeId),
    angleLensId: asString(scene.angleLensId),
    movementId: asString(scene.movementId),
    lightingId: asString(scene.lightingId),
    blockingId: asString(scene.blockingId),
    detail: asOutputString(scene.detail),
  };
}

export function normalizeBuilderState(value: unknown): BuilderState {
  const fallback = createEmptyState(3);
  if (!value || typeof value !== "object") return fallback;

  const parsed = value as Partial<BuilderState> & { ratio?: unknown };
  const scenes = Array.isArray(parsed.scenes)
    ? parsed.scenes
        .map((scene) => normalizeScene(scene))
        .filter((scene): scene is SceneDraft => scene !== null)
        .slice(0, 5)
    : [];

  if (scenes.length === 0) return fallback;

  const activeSceneId =
    typeof parsed.activeSceneId === "string" &&
    (parsed.activeSceneId === "" ||
      scenes.some((scene) => scene.id === parsed.activeSceneId))
      ? parsed.activeSceneId
      : "";

  const extraChipIds = Array.isArray(parsed.extraChipIds)
    ? [
        ...new Set(
          parsed.extraChipIds.filter((id): id is string => typeof id === "string"),
        ),
      ]
    : [];

  return {
    duration: normalizeDuration(parsed.duration),
    ratio: normalizeRatio(parsed.ratio),
    vibeId: asString(parsed.vibeId),
    vibeCustom: asOutputString(parsed.vibeCustom),
    characterId: asString(parsed.characterId),
    characterCustom: asOutputString(parsed.characterCustom),
    hairId: asString(parsed.hairId),
    hairCustom: asOutputString(parsed.hairCustom),
    cameraId: asString(parsed.cameraId),
    cameraCustom: asOutputString(parsed.cameraCustom),
    musicId: asString(parsed.musicId),
    musicCustom: asOutputString(parsed.musicCustom),
    transitionId: asString(parsed.transitionId),
    transitionCustom: asOutputString(parsed.transitionCustom),
    extraChipIds,
    extraCustom: asOutputString(parsed.extraCustom),
    scenes,
    activeSceneId,
    activeStep:
      parsed.activeStep === "subject" ||
      parsed.activeStep === "production" ||
      parsed.activeStep === "scenes"
        ? parsed.activeStep
        : "format",
    openSections: normalizeOpenSections(parsed.openSections),
    cameraDetailsOpen: parsed.cameraDetailsOpen === true,
  };
}
