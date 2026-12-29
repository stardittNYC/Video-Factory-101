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
  PACING_OPTIONS,
  SFX_OPTIONS,
  SHOT_SIZES,
  TRANSITION_OPTIONS,
  VIBE_OPTIONS,
  findOption,
} from "./knowledge-options";
import { durationSeconds } from "./guardrails";
import type { BuilderState, KeywordOption, SceneDraft } from "./types";

export function normalizeOutputValue(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function optionText(
  id: string,
  options: KeywordOption[],
  prefer: "label" | "keyword",
) {
  const option = findOption(options, id);
  if (!option) return "";
  return prefer === "keyword" ? option.keyword : option.label;
}

export function combinePresetAndCustom(
  id: string,
  custom: string,
  options: KeywordOption[],
  prefer: "label" | "keyword" = "label",
) {
  const preset = normalizeOutputValue(optionText(id, options, prefer));
  const extra = normalizeOutputValue(custom);
  if (preset && extra) {
    if (preset.toLowerCase() === extra.toLowerCase()) return preset;
    return `${preset}, ${extra}`;
  }
  return preset || extra;
}

function padLine(label: string, value: string) {
  return `${label.padEnd(13, " ")} : ${value}`.trimEnd();
}

function normalizeKey(value: string) {
  return normalizeOutputValue(value)
    .toLowerCase()
    .replace(/[.,;:!?]/g, "")
    .replace(/\bwajib\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const EXTRA_COVER: Record<string, string[]> = {
  "plain-fabric": [
    "kain polos",
    "tanpa logo",
    "motif brand",
    "no logos",
    "plain unpatterned",
  ],
  "safe-fingers": ["jari", "fingers away", "safe posing"],
  "consistent-face": [
    "wajah dan rambut",
    "facial identity",
    "signature hairstyle",
  ],
  "no-text": ["tanpa teks", "watermark", "no on-screen text", "no captions"],
};

function extraClauseCovered(clause: string, chipIds: string[]) {
  const key = normalizeKey(clause);
  if (!key) return true;
  return chipIds.some((id) => {
    const chip = EXTRA_CHIPS.find((item) => item.id === id);
    if (!chip) return false;
    const label = normalizeKey(chip.label);
    const keyword = normalizeKey(chip.keyword);
    if (key === label || key === keyword) return true;
    if (label.includes(key) || key.includes(label)) return true;
    return (EXTRA_COVER[id] ?? []).some((phrase) => key.includes(phrase));
  });
}

export function uniqueExtraParts(
  chipIds: string[],
  custom: string,
  prefer: "label" | "keyword",
) {
  const chips = chipIds
    .map((id) => EXTRA_CHIPS.find((chip) => chip.id === id))
    .filter((chip): chip is (typeof EXTRA_CHIPS)[number] => Boolean(chip));
  const chipTexts = chips.map((chip) =>
    prefer === "keyword" ? chip.keyword : chip.label,
  );
  const clauses = normalizeOutputValue(custom)
    .split(/[,.]/)
    .map((part) => part.trim())
    .filter(Boolean)
    .filter((part) => !extraClauseCovered(part, chipIds));
  return [...chipTexts, ...clauses];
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
    normalizeOutputValue(scene.detail),
  ]
    .map((part) => (part ? normalizeOutputValue(part) : ""))
    .filter(Boolean);
  return padLine(`Scene ${index + 1}`, parts.join(", "));
}

export function hasMeaningfulBuilderContent(state: BuilderState) {
  if (state.duration !== "10 detik" || state.ratio !== "9:16") return true;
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
  if (fields.some((value) => normalizeOutputValue(value))) return true;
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
    ].some((value) => normalizeOutputValue(value)),
  );
}

export function compileIndonesianForm(state: BuilderState) {
  const extra = uniqueExtraParts(state.extraChipIds, state.extraCustom, "label").join(
    ", ",
  );

  const lines = [
    padLine("Durasi", state.duration),
    padLine("Rasio", state.ratio),
    padLine(
      "Vibe Utama",
      combinePresetAndCustom(state.vibeId, state.vibeCustom, VIBE_OPTIONS),
    ),
    padLine(
      "Karakter",
      combinePresetAndCustom(
        state.characterId,
        state.characterCustom,
        CHARACTER_OPTIONS,
      ),
    ),
    padLine(
      "Rambut",
      combinePresetAndCustom(state.hairId, state.hairCustom, HAIR_OPTIONS),
    ),
    padLine(
      "Kamera",
      combinePresetAndCustom(
        state.cameraId,
        state.cameraCustom,
        GLOBAL_CAMERA_OPTIONS,
      ),
    ),
    padLine(
      "Musik",
      combinePresetAndCustom(state.musicId, state.musicCustom, MUSIC_OPTIONS),
    ),
    "",
    ...state.scenes.map((scene, index) => sceneIndonesian(scene, index)),
    padLine(
      "Transisi",
      combinePresetAndCustom(
        state.transitionId,
        state.transitionCustom,
        TRANSITION_OPTIONS,
      ),
    ),
    padLine("Catatan Extra", extra),
  ];

  return lines.join("\n");
}

function ratioPhrase(ratio: BuilderState["ratio"]) {
  if (ratio === "16:9") return "widescreen 16:9 frame";
  return "vertical 9:16 frame";
}

function sceneWindow(index: number, count: number, seconds: number) {
  const slice = seconds / count;
  const start = (index * slice).toFixed(1);
  const end = ((index + 1) * slice).toFixed(1);
  return `${start}s to ${end}s`;
}

function englishPerScene(duration: BuilderState["duration"]) {
  switch (duration) {
    case "5 detik":
      return "1.7 to 2.5s";
    case "6 detik":
      return "2 to 3s";
    case "8 detik":
      return "2 to 2.7s";
    case "10 detik":
      return "2 to 3.3s";
    case "15 detik":
      return "3 to 3.8s";
  }
}

function stripTerminalPunctuation(value: string) {
  return value.replace(/[.!?]+$/g, "").trim();
}

function joinEnglishPhrases(parts: string[]) {
  const cleaned = parts
    .map((part) => stripTerminalPunctuation(normalizeOutputValue(part)))
    .filter(Boolean);
  if (cleaned.length === 0) return "";
  return `${cleaned.join(", ")}.`;
}

function englishifyKnownTerms(value: string) {
  let next = normalizeOutputValue(value)
    .replace(/\bdi detik ke (\d+)\b/gi, "at $1s")
    .replace(/\b(\d+(?:[.,]\d+)?)\s*detik\b/gi, "$1s")
    .replace(/\bsampai\b/gi, "to");
  for (const option of [...SFX_OPTIONS, ...PACING_OPTIONS]) {
    const label = option.label;
    const keyword = option.keyword;
    if (!label) continue;
    const pattern = new RegExp(label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
    next = next.replace(pattern, keyword);
  }
  return next;
}

function englishCustom(
  id: string,
  custom: string,
  options: KeywordOption[],
) {
  return combinePresetAndCustom(id, englishifyKnownTerms(custom), options, "keyword");
}

export function compileEnglishPrompt(state: BuilderState) {
  if (!hasMeaningfulBuilderContent(state)) return "";

  const seconds = durationSeconds(state.duration);
  const vibe = englishCustom(state.vibeId, state.vibeCustom, VIBE_OPTIONS);
  const character = englishCustom(
    state.characterId,
    state.characterCustom,
    CHARACTER_OPTIONS,
  );
  const hair = englishCustom(state.hairId, state.hairCustom, HAIR_OPTIONS);
  const camera = englishCustom(
    state.cameraId,
    state.cameraCustom,
    GLOBAL_CAMERA_OPTIONS,
  );
  const music = englishCustom(state.musicId, state.musicCustom, MUSIC_OPTIONS);
  const transition = englishCustom(
    state.transitionId,
    state.transitionCustom,
    TRANSITION_OPTIONS,
  );

  const extraKeywords = uniqueExtraParts(
    state.extraChipIds,
    state.extraCustom,
    "keyword",
  );

  const sceneBlocks = state.scenes.map((scene, index) => {
    const look = getLookbook(scene.lookbookId);
    const shot = findOption(SHOT_SIZES, scene.shotSizeId);
    const angle = findOption(ANGLE_LENS_COMBOS, scene.angleLensId);
    const move = findOption(CAMERA_MOVEMENTS, scene.movementId);
    const light = findOption(LIGHTING_OPTIONS, scene.lightingId);
    const block = findOption(BLOCKING_OPTIONS, scene.blockingId);
    const detail = englishifyKnownTerms(scene.detail);
    const body = joinEnglishPhrases([
      look ? `${look.name}. ${look.direction}` : "",
      shot ? shot.keyword : "",
      angle ? angle.keyword : "",
      move ? `${move.keyword}, one camera move only` : "One camera move only",
      light ? light.keyword : "",
      block ? `${block.keyword}, one primary action only` : "One primary action only",
      detail ? `Action and styling: ${englishifyKnownTerms(detail)}` : "",
      "centered composition, readable face, natural secondary motion in hair and fabric",
    ]);
    return `Scene ${index + 1} (${sceneWindow(index, state.scenes.length, seconds)}): ${body}`;
  });

  const continuity =
    "Keep the protagonist's facial identity, proportions, and signature hairstyle consistent across scenes. Change outfit, environment, lighting, pose, and camera angle without making her feel like a different person.";

  const pacing = [
    `${seconds}-second clip with ${state.scenes.length} scenes, about ${englishPerScene(state.duration)} each.`,
    "Follow 1 scene = 1 action + 1 camera move + 1 physical transition.",
    "Natural real-time motion synced to the beat.",
    "Do not overload a short scene with stacked gestures.",
  ].join(" ");

  const audio = joinEnglishPhrases([
    music || "instrumental fashion score",
    "instrumental only, no vocals, no lyrics",
    "all visual transitions and poses synchronized with the music",
  ]);

  const blocks = [
    `${seconds}-second ${ratioPhrase(state.ratio)} cinematic AI fashion video.`,
    vibe ? `Main vibe: ${stripTerminalPunctuation(vibe)}.` : "",
    character ? `Character: ${stripTerminalPunctuation(character)}.` : "",
    hair ? `Hair: ${stripTerminalPunctuation(hair)}.` : "",
    camera ? `Camera language: ${stripTerminalPunctuation(camera)}.` : "",
    pacing,
    "",
    ...sceneBlocks,
    "",
    transition
      ? `Transitions: ${stripTerminalPunctuation(transition)}. Use a motivated physical transition that covers the lens.`
      : "Use a motivated physical transition that covers the lens between scenes.",
    `Audio: ${audio}`,
    `Continuity: ${continuity}`,
    extraKeywords.length
      ? `Safe render rules: ${joinEnglishPhrases(extraKeywords)}`
      : "Safe render rules: plain fabric with no logos, safe posing with fingers away from the lens, consistent face and hair, no text or watermark.",
  ];

  return blocks
    .filter((line, index, all) => line !== "" || all[index - 1] !== "")
    .join("\n");
}

export function stripFence(markdown: string) {
  return markdown.replace(/^```txt\n/, "").replace(/\n```$/, "");
}
