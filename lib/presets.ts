import { ALL_LOOKBOOKS, LOOKBOOK_CATEGORIES } from "./lookbooks";
import {
  createSceneId,
  DEFAULT_OPEN_SECTIONS,
  emptyScene,
} from "./state";
import type { BuilderState, SceneDraft } from "./types";

function scene(partial: Partial<SceneDraft>): SceneDraft {
  return { ...emptyScene(), ...partial, id: createSceneId() };
}

export function luxuryKpopPreset(): BuilderState {
  const scenes = [
    scene({
      lookbookId: "hot-pink-y2k",
      shotSizeId: "mcu",
      angleLensId: "high-14mm",
      movementId: "locked-off",
      lightingId: "soft-key",
      blockingId: "wink-smirk",
      detail:
        "studio pink terang, jaket cropped pink polos, rok mini, kacamata rimless, prism flare pelangi, condong ke kamera lalu kedip",
    }),
    scene({
      lookbookId: "electric-blue",
      shotSizeId: "full-body",
      angleLensId: "low-angle",
      movementId: "tracking",
      lightingId: "glossy-floor",
      blockingId: "runway",
      detail:
        "studio biru elektrik, jaket kulit biru oversized, celana pendek mini, boots, jalan runway ke kamera dengan efek bayangan motion echo",
    }),
    scene({
      lookbookId: "chrome-silver",
      shotSizeId: "ms",
      angleLensId: "eye-50mm",
      movementId: "orbit",
      lightingId: "rim-light",
      blockingId: "spin-180",
      detail:
        "ruang cermin metalik, outfit couture silver, putaran tajam 180 derajat dengan garis cahaya putih di tepi tubuh",
    }),
    scene({
      lookbookId: "lavender-dream",
      shotSizeId: "mcu",
      angleLensId: "eye-85mm",
      movementId: "orbit",
      lightingId: "soft-key",
      blockingId: "shoulder-glance",
      detail:
        "studio lavender berkabut dengan bola kaca melayang, gaun mini satin lavender, kamera mengorbit, senyum lembut dan lirikan bahu",
    }),
    scene({
      lookbookId: "black-laser",
      shotSizeId: "cu",
      angleLensId: "low-angle",
      movementId: "push-in",
      lightingId: "haze-lasers",
      blockingId: "eye-contact",
      detail:
        "panggung hitam dengan sinar laser neon dan pita cahaya di lengan, gaun couture kulit hitam, push in cepat ke wajah lalu efek kaca pecah radial dan layar hitam di detik ke 10",
    }),
  ];

  return {
    duration: "10 detik",
    ratio: "9:16",
    vibeId: "luxury-kpop",
    vibeCustom: "",
    characterId: "kpop-icon",
    characterCustom: "",
    hairId: "layer-curtain",
    hairCustom: "",
    cameraId: "kpop-dynamic",
    cameraCustom: "",
    musicId: "jersey-club",
    musicCustom: "",
    transitionId: "liquid-glass",
    transitionCustom:
      "Cairan kaca meleleh, pecahan cermin berlian, cipratan merkuri cair, partikel cahaya meredup ke gelap, lalu pecahan cermin akhir",
    extraChipIds: ["plain-fabric", "safe-fingers", "consistent-face", "no-text"],
    extraCustom: "Wajah dan rambut wajib konsisten di semua scene, tanpa teks, tanpa logo atau motif brand",
    scenes,
    activeSceneId: scenes[0].id,
    activeStep: "format",
    openSections: { ...DEFAULT_OPEN_SECTIONS },
    cameraDetailsOpen: false,
  };
}

export function etherealLuxuryPreset(): BuilderState {
  const scenes = [
    scene({
      lookbookId: "angelcore",
      shotSizeId: "cu",
      angleLensId: "eye-85mm",
      movementId: "locked-off",
      lightingId: "soft-key",
      blockingId: "eye-contact",
      detail:
        "studio putih gading berkabut lembut dengan cahaya key light hangat, gaun sutra putih polos, close up 85mm, tatapan tenang lalu head tilt lembut",
    }),
    scene({
      lookbookId: "ice-queen",
      shotSizeId: "full-body",
      angleLensId: "low-35mm",
      movementId: "tracking",
      lightingId: "rim-light",
      blockingId: "runway",
      detail:
        "ruang kristal biru es dengan rim light dingin dan pantulan lantai kaca glossy, mantel couture satin biru es dan perak polos, low angle tracking 35mm saat berjalan percaya diri ke depan",
    }),
    scene({
      lookbookId: "celestial",
      shotSizeId: "ms",
      angleLensId: "35mm",
      movementId: "orbit",
      lightingId: "backlight",
      blockingId: "shoulder-glance",
      detail:
        "panggung biru tengah malam dengan debu bintang emas melayang dan backlight bulan sabit, gaun couture beludru hitam polos dengan aksen emas, kamera mengorbit 24mm lalu push in ke lirikan bahu tajam",
    }),
  ];

  return {
    duration: "10 detik",
    ratio: "9:16",
    vibeId: "ethereal-luxury",
    vibeCustom: "",
    characterId: "ethereal-icon",
    characterCustom: "",
    hairId: "wave-curtain",
    hairCustom: "",
    cameraId: "ethereal-progression",
    cameraCustom: "",
    musicId: "dreamy-ambient",
    musicCustom:
      "Instrumental cinematic dark pop 108 BPM, synth megah, ketukan drum dalam, riser halus, tanpa vokal",
    transitionId: "light-flash",
    transitionCustom:
      "Kain sutra putih tipis menyapu lensa ke biru es, lalu pusaran kristal es berkilau berubah menjadi cahaya tengah malam, ditutup dentuman bass ke layar hitam",
    extraChipIds: ["plain-fabric", "consistent-face", "no-text"],
    extraCustom:
      "Wajah dan rambut konsisten di semua scene, semua kain polos tanpa logo atau teks, fokus pada ekspresi wajah dan gerakan kain",
    scenes,
    activeSceneId: scenes[0].id,
    activeStep: "format",
    openSections: { ...DEFAULT_OPEN_SECTIONS },
    cameraDetailsOpen: false,
  };
}

function pick<T>(items: T[]) {
  return items[Math.floor(Math.random() * items.length)];
}

export function randomVibeState(): BuilderState {
  const category = pick(LOOKBOOK_CATEGORIES);
  const pool = [...category.styles];
  const count = 3 + Math.floor(Math.random() * 2);
  const chosen = pool.sort(() => Math.random() - 0.5).slice(0, count);

  const shotCycle = ["mcu", "full-body", "ms", "cu", "ws"];
  const angleCycle = ["eye-85mm", "low-35mm", "high-angle", "eye-50mm", "dutch-tilt"];
  const moveCycle = ["locked-off", "tracking", "orbit", "push-in", "pull-back"];
  const lightCycle = ["soft-key", "rim-light", "hard-dramatic", "backlight", "glossy-floor"];
  const blockCycle = ["eye-contact", "runway", "spin-180", "shoulder-glance", "hair-flip"];

  const scenes = chosen.map((look, index) =>
    scene({
      lookbookId: look.id,
      shotSizeId: shotCycle[index % shotCycle.length],
      angleLensId: angleCycle[index % angleCycle.length],
      movementId: moveCycle[index % moveCycle.length],
      lightingId: lightCycle[index % lightCycle.length],
      blockingId: blockCycle[index % blockCycle.length],
      detail: look.direction,
    }),
  );

  const musicByCategory: Record<string, string> = {
    "kpop-futuristic": "jersey-club",
    "luxury-high-fashion": "luxury-house",
    "y2k-streetwear-pop": "jersey-club",
    "dreamy-ethereal-fantasy": "dreamy-ambient",
    "cinematic-music-video": "dark-techno",
  };

  const vibeByCategory: Record<string, string> = {
    "kpop-futuristic": "luxury-kpop",
    "luxury-high-fashion": "quiet-luxury",
    "y2k-streetwear-pop": "y2k-pop",
    "dreamy-ethereal-fantasy": "ethereal-luxury",
    "cinematic-music-video": "cyber-night",
  };

  return {
    duration: "10 detik",
    ratio: "9:16",
    vibeId: vibeByCategory[category.id] ?? "luxury-kpop",
    vibeCustom: "",
    characterId: "kpop-icon",
    characterCustom: "",
    hairId: pick(["layer-curtain", "wave-curtain", "sleek-straight"]),
    hairCustom: "",
    cameraId: pick(["kpop-dynamic", "ethereal-progression", "35mm"]),
    cameraCustom: "",
    musicId: musicByCategory[category.id] ?? "jersey-club",
    musicCustom: "",
    transitionId: pick([
      "liquid-glass",
      "mirror-shards",
      "light-flash",
      "prism-flare",
      "whip-wipe",
    ]),
    transitionCustom: "",
    extraChipIds: ["plain-fabric", "safe-fingers", "consistent-face", "no-text"],
    extraCustom: "",
    scenes,
    activeSceneId: scenes[0].id,
    activeStep: "format",
    openSections: { ...DEFAULT_OPEN_SECTIONS },
    cameraDetailsOpen: false,
  };
}

export function lookbookExists(id: string) {
  return ALL_LOOKBOOKS.some((item) => item.id === id);
}
