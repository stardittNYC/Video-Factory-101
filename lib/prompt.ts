import { getLookbook } from "./lookbooks";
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
} from "./knowledge-options";
import { durationSeconds, getGuardrail } from "./guardrails";
import type { BuilderState, KeywordOption, SceneDraft } from "./types";

function resolveText(
  id: string,
  custom: string,
  options: KeywordOption[],
  prefer: "label" | "keyword" = "label",
) {
  if (custom.trim()) return custom.trim();
  const option = findOption(options, id);
  if (!option) return "";
  return prefer === "keyword" ? option.keyword : option.label;
}

function padLine(label: string, value: string) {
  return `${label.padEnd(13, " ")} : ${value}`.trimEnd();
}

function sceneIndonesian(scene: SceneDraft, index: number) {
  const look = getLookbook(scene.lookbookId);
  const parts = [
    look?.name,
    findOption(SHOT_SIZES, scene.shotSizeId)?.label,
    findOption(ANGLE_LENS_COMBOS, scene.angleLensId)?.label,
    findOption(CAMERA_MOVEMENTS, scene.movementId)?.label,
    findOption(LIGHTING_OPTIONS, scene.lightingId)?.label,
    findOption(BLOCKING_OPTIONS, scene.blockingId)?.label,
    scene.detail.trim(),
  ].filter(Boolean);
  return padLine(`Scene ${index + 1}`, parts.join(", "));
}

export function compileIndonesianForm(state: BuilderState) {
  const extra = [
    ...state.extraChipIds
      .map((id) => EXTRA_CHIPS.find((chip) => chip.id === id)?.label)
      .filter(Boolean),
    state.extraCustom.trim(),
  ]
    .filter(Boolean)
    .join(", ");

  const lines = [
    padLine("Durasi", state.duration),
    padLine("Rasio", state.ratio),
    padLine("Vibe Utama", resolveText(state.vibeId, state.vibeCustom, VIBE_OPTIONS)),
    padLine(
      "Karakter",
      resolveText(state.characterId, state.characterCustom, CHARACTER_OPTIONS),
    ),
    padLine("Rambut", resolveText(state.hairId, state.hairCustom, HAIR_OPTIONS)),
    padLine(
      "Kamera",
      resolveText(state.cameraId, state.cameraCustom, GLOBAL_CAMERA_OPTIONS),
    ),
    padLine("Musik", resolveText(state.musicId, state.musicCustom, MUSIC_OPTIONS)),
    "",
    ...state.scenes.map((scene, index) => sceneIndonesian(scene, index)),
    padLine(
      "Transisi",
      resolveText(state.transitionId, state.transitionCustom, TRANSITION_OPTIONS),
    ),
    padLine("Catatan Extra", extra),
  ];

  return lines.join("\n");
}

function ratioPhrase(ratio: BuilderState["ratio"]) {
  if (ratio === "9:16") return "vertical 9:16 frame";
  if (ratio === "16:9") return "widescreen 16:9 frame";
  if (ratio === "1:1") return "square 1:1 frame";
  return "portrait 4:5 frame";
}

function sceneWindow(index: number, count: number, seconds: number) {
  const slice = seconds / count;
  const start = (index * slice).toFixed(1);
  const end = ((index + 1) * slice).toFixed(1);
  return `${start}s to ${end}s`;
}

export function compileEnglishPrompt(state: BuilderState) {
  const seconds = durationSeconds(state.duration);
  const guardrail = getGuardrail(state.duration, state.scenes.length);
  const vibe = resolveText(state.vibeId, state.vibeCustom, VIBE_OPTIONS, "keyword")
    || resolveText(state.vibeId, state.vibeCustom, VIBE_OPTIONS);
  const character =
    resolveText(state.characterId, state.characterCustom, CHARACTER_OPTIONS, "keyword")
    || resolveText(state.characterId, state.characterCustom, CHARACTER_OPTIONS);
  const hair =
    resolveText(state.hairId, state.hairCustom, HAIR_OPTIONS, "keyword")
    || resolveText(state.hairId, state.hairCustom, HAIR_OPTIONS);
  const camera =
    resolveText(state.cameraId, state.cameraCustom, GLOBAL_CAMERA_OPTIONS, "keyword")
    || resolveText(state.cameraId, state.cameraCustom, GLOBAL_CAMERA_OPTIONS);
  const musicKeyword = resolveText(state.musicId, "", MUSIC_OPTIONS, "keyword");
  const music = [musicKeyword, state.musicCustom.trim()].filter(Boolean).join(". ")
    || resolveText(state.musicId, state.musicCustom, MUSIC_OPTIONS);
  const transitionKeyword = resolveText(
    state.transitionId,
    "",
    TRANSITION_OPTIONS,
    "keyword",
  );
  const transition = [transitionKeyword, state.transitionCustom.trim()]
    .filter(Boolean)
    .join(". ")
    || resolveText(state.transitionId, state.transitionCustom, TRANSITION_OPTIONS);

  const extraKeywords = [
    ...state.extraChipIds
      .map((id) => EXTRA_CHIPS.find((chip) => chip.id === id)?.keyword)
      .filter(Boolean),
    state.extraCustom.trim(),
  ].filter(Boolean);

  const sceneBlocks = state.scenes.map((scene, index) => {
    const look = getLookbook(scene.lookbookId);
    const shot = findOption(SHOT_SIZES, scene.shotSizeId);
    const angle = findOption(ANGLE_LENS_COMBOS, scene.angleLensId);
    const move = findOption(CAMERA_MOVEMENTS, scene.movementId);
    const light = findOption(LIGHTING_OPTIONS, scene.lightingId);
    const block = findOption(BLOCKING_OPTIONS, scene.blockingId);
    const lines = [
      `Scene ${index + 1} (${sceneWindow(index, state.scenes.length, seconds)}):`,
      look
        ? `${look.name}. ${look.direction}`
        : "Keep the established lookbook direction coherent.",
      shot ? shot.keyword : "",
      angle ? angle.keyword : "",
      move ? `${move.keyword}. One camera move only.` : "One camera move only.",
      light ? light.keyword : "",
      block ? `${block.keyword}. One primary action only.` : "One primary action only.",
      scene.detail.trim() ? `Action and styling: ${scene.detail.trim()}` : "",
      "centered composition, readable face, natural secondary motion in hair and fabric.",
    ].filter(Boolean);
    return lines.join(" ");
  });

  const continuity =
    "Keep the protagonist's facial identity, proportions, and signature hairstyle consistent across scenes. Change outfit, environment, lighting, pose, and camera angle without making her feel like a different person.";

  const pacing = [
    `${seconds}-second clip with ${state.scenes.length} scenes, about ${guardrail.perScene} each.`,
    "Follow 1 scene = 1 action + 1 camera move + 1 physical transition.",
    "natural real-time motion synced to the beat.",
    "Do not overload a short scene with stacked gestures.",
  ].join(" ");

  const audio = [
    music || "instrumental fashion score",
    "instrumental only, no vocals, no lyrics",
    "all visual transitions and poses synchronized with the music",
  ].join(". ");

  const blocks = [
    `${seconds}-second ${ratioPhrase(state.ratio)} cinematic AI fashion video.`,
    vibe ? `Main vibe: ${vibe}.` : "",
    character ? `Character: ${character}.` : "",
    hair ? `Hair: ${hair}.` : "",
    camera ? `Camera language: ${camera}.` : "",
    pacing,
    "",
    ...sceneBlocks,
    "",
    transition
      ? `Transitions: ${transition}. Use a motivated physical transition that covers the lens.`
      : "Use a motivated physical transition that covers the lens between scenes.",
    `Audio: ${audio}.`,
    `Continuity: ${continuity}`,
    extraKeywords.length
      ? `Safe render rules: ${extraKeywords.join(". ")}.`
      : "Safe render rules: plain fabric with no logos, safe posing with fingers away from the lens, consistent face and hair, no text or watermark.",
  ];

  return blocks.join("\n");
}

export function stripFence(markdown: string) {
  return markdown.replace(/^```txt\n/, "").replace(/\n```$/, "");
}
