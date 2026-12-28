import type { DurationLabel, GuardrailAdvice } from "./types";

const RULES: Record<
  DurationLabel,
  Omit<GuardrailAdvice, "duration" | "exceeded" | "notice">
> = {
  "5 detik": {
    seconds: 5,
    idealMin: 2,
    idealMax: 3,
    hardMax: 3,
    perScene: "1.7 sampai 2.5 detik",
    recommendation:
      "Untuk 5 detik, pakai 2 sampai 3 scene. Tiap scene cukup 1 aksi dan 1 gerakan kamera.",
  },
  "6 detik": {
    seconds: 6,
    idealMin: 2,
    idealMax: 3,
    hardMax: 3,
    perScene: "2 sampai 3 detik",
    recommendation:
      "Untuk 6 detik, idealnya 2 sampai 3 scene. Pas untuk transformasi before after atau 3 pose editorial cepat.",
  },
  "8 detik": {
    seconds: 8,
    idealMin: 3,
    idealMax: 4,
    hardMax: 4,
    perScene: "2 sampai 2.7 detik",
    recommendation:
      "Untuk 8 detik, pakai 3 sampai 4 scene. Jaga tiap scene tetap ringkas agar ending tidak terpotong.",
  },
  "10 detik": {
    seconds: 10,
    idealMin: 3,
    idealMax: 4,
    hardMax: 5,
    perScene: "2 sampai 3.3 detik",
    recommendation:
      "Untuk 10 detik, idealnya 3 sampai 4 scene. Maksimal 5 scene hanya jika tiap scene berisi 1 aksi.",
  },
  "15 detik": {
    seconds: 15,
    idealMin: 4,
    idealMax: 5,
    hardMax: 5,
    perScene: "3 sampai 3.8 detik",
    recommendation:
      "Untuk 15 detik, pakai 4 sampai 5 scene. Masih ada ruang untuk intro, transisi, dan finale.",
  },
};

export function getGuardrail(
  duration: DurationLabel,
  sceneCount: number,
): GuardrailAdvice {
  const rule = RULES[duration];
  const exceeded = sceneCount > rule.idealMax;
  let notice: string | null = null;

  if (sceneCount > rule.hardMax) {
    notice = `Jumlah scene melewati batas aman. ${rule.recommendation}`;
  } else if (exceeded && duration === "10 detik" && sceneCount === 5) {
    notice =
      "5 scene untuk 10 detik masih mungkin, tetapi tiap scene wajib sangat ringkas: 1 aksi, 1 gerakan kamera, 1 transisi.";
  } else if (exceeded) {
    notice = `Jumlah scene di atas rentang ideal. ${rule.recommendation}`;
  } else if (sceneCount < rule.idealMin) {
    notice = `Jumlah scene masih di bawah rentang ideal. ${rule.recommendation}`;
  }

  return {
    duration,
    ...rule,
    exceeded,
    notice,
  };
}

export function durationSeconds(duration: DurationLabel) {
  return RULES[duration].seconds;
}
