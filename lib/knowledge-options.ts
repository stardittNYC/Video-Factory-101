import type { KeywordOption } from "./types";

export const SHOT_SIZES: KeywordOption[] = [
  {
    id: "ecu",
    label: "Extreme Close Up (ECU)",
    keyword: "extreme close-up on her eyes, tight macro framing",
    detail: "Hanya mata, bibir, atau detail aksesori kecil. Sangat intens, intim, dramatis.",
    group: "Shot Size",
  },
  {
    id: "cu",
    label: "Close Up (CU)",
    keyword: "tight close-up portrait, full face filling the frame",
    detail: "Wajah penuh sampai leher. Menangkap ekspresi dan menjaga konsistensi wajah.",
    group: "Shot Size",
  },
  {
    id: "mcu",
    label: "Medium Close Up (MCU)",
    keyword: "medium close-up from chest up, editorial beauty framing",
    detail: "Dada dan bahu ke atas. Nyaman untuk tatapan, makeup, dan gaya rambut.",
    group: "Shot Size",
  },
  {
    id: "ms",
    label: "Medium Shot (MS)",
    keyword: "medium shot from waist up, balanced fashion framing",
    detail: "Pinggang ke atas. Seimbang antara wajah, gestur, dan atasan.",
    group: "Shot Size",
  },
  {
    id: "full-body",
    label: "Full Body Shot",
    keyword: "full-body head-to-toe shot, showing complete outfit and boots",
    detail: "Seluruh tubuh dari kepala sampai sepatu. Wajib untuk siluet outfit lengkap.",
    group: "Shot Size",
  },
  {
    id: "ws",
    label: "Wide Shot (WS)",
    keyword: "expansive wide shot, subject centered in vast minimalist studio",
    detail: "Subjek terlihat kecil di ruangan luas. Memperkenalkan lokasi dan atmosfer.",
    group: "Shot Size",
  },
];

export const CAMERA_ANGLES: KeywordOption[] = [
  {
    id: "eye-level",
    label: "Eye Level",
    keyword: "eye-level camera angle, straight-on balanced framing",
    detail: "Sejajar mata. Natural, ramah, jujur.",
    group: "Camera Angle",
  },
  {
    id: "high-angle",
    label: "High Angle",
    keyword: "steep high-angle shot looking down as she gazes up at the lens",
    detail: "Di atas kepala melihat ke bawah. Playful, manis, estetik Y2K.",
    group: "Camera Angle",
  },
  {
    id: "low-angle",
    label: "Low Angle / Worm's Eye",
    keyword: "dramatic worm's-eye low-angle shot from floor level looking up",
    detail: "Sangat rendah dekat lantai. Subjek tampak tinggi dan berwibawa.",
    group: "Camera Angle",
  },
  {
    id: "dutch-tilt",
    label: "Dutch Tilt",
    keyword: "stylish 25-degree Dutch tilt, dynamic diagonal horizon",
    detail: "Kamera dimiringkan 15 sampai 30 derajat. Enerjik dan edgy.",
    group: "Camera Angle",
  },
];

export const LENSES: KeywordOption[] = [
  {
    id: "14mm",
    label: "14mm sampai 16mm (Ultra Wide)",
    keyword: "14mm ultra-wide lens, exaggerated perspective distortion",
    detail: "Perspektif dramatis. Cocok untuk video musik K Pop energik.",
    group: "Lens",
  },
  {
    id: "35mm",
    label: "35mm (Classic Cinema)",
    keyword: "35mm cinematic film lens, natural perspective",
    detail: "Natural seperti mata manusia. Lingkungan dan subjek seimbang.",
    group: "Lens",
  },
  {
    id: "50mm",
    label: "50mm (Standard)",
    keyword: "50mm prime lens, clean natural facial proportions",
    detail: "Proporsi wajah akurat, minim distorsi.",
    group: "Lens",
  },
  {
    id: "85mm",
    label: "85mm (Portrait Telephoto)",
    keyword: "85mm telephoto portrait lens, shallow depth of field, creamy bokeh",
    detail: "Wajah proporsional, latar terkompresi dengan bokeh lembut.",
    group: "Lens",
  },
];

export const ANGLE_LENS_COMBOS: KeywordOption[] = [
  ...CAMERA_ANGLES,
  ...LENSES,
  {
    id: "high-14mm",
    label: "High Angle + 14mm Ultra Wide",
    keyword:
      "steep high-angle shot looking down as she gazes up at the lens, 14mm ultra-wide lens, exaggerated perspective distortion",
    group: "Kombinasi",
  },
  {
    id: "low-35mm",
    label: "Low Angle + 35mm Classic Cinema",
    keyword:
      "dramatic worm's-eye low-angle shot from floor level looking up, 35mm cinematic film lens, natural perspective",
    group: "Kombinasi",
  },
  {
    id: "eye-85mm",
    label: "Eye Level + 85mm Portrait",
    keyword:
      "eye-level camera angle, straight-on balanced framing, 85mm telephoto portrait lens, shallow depth of field, creamy bokeh",
    group: "Kombinasi",
  },
  {
    id: "dutch-14mm",
    label: "Dutch Tilt + 14mm Ultra Wide",
    keyword:
      "stylish 25-degree Dutch tilt, dynamic diagonal horizon, 14mm ultra-wide lens, exaggerated perspective distortion",
    group: "Kombinasi",
  },
  {
    id: "eye-50mm",
    label: "Eye Level + 50mm Standard",
    keyword:
      "eye-level camera angle, straight-on balanced framing, 50mm prime lens, clean natural facial proportions",
    group: "Kombinasi",
  },
];

export const CAMERA_MOVEMENTS: KeywordOption[] = [
  {
    id: "push-in",
    label: "Push In (Dolly In)",
    keyword: "smooth rapid dolly push-in toward her face",
    detail: "Kamera meluncur mendekati wajah. Intensitas dan klimaks.",
    group: "Camera Movement",
  },
  {
    id: "pull-back",
    label: "Pull Back (Dolly Out)",
    keyword: "slow cinematic dolly pull-back revealing the full set",
    detail: "Kamera mundur. Membuka outfit penuh atau panggung besar.",
    group: "Camera Movement",
  },
  {
    id: "tracking",
    label: "Tracking Shot",
    keyword: "fast low-angle tracking shot moving with her stride",
    detail: "Kamera mengikuti subjek yang berjalan. Pas untuk runway.",
    group: "Camera Movement",
  },
  {
    id: "orbit",
    label: "Smooth Orbit",
    keyword: "smooth cinematic orbital camera movement circling around her",
    detail: "Kamera mengelilingi subjek 90 sampai 360 derajat.",
    group: "Camera Movement",
  },
  {
    id: "whip-pan",
    label: "Whip Pan",
    keyword: "ultra-fast horizontal whip-pan with heavy motion blur",
    detail: "Kamera menoleh sangat cepat hingga berbayang.",
    group: "Camera Movement",
  },
  {
    id: "handheld",
    label: "Handheld",
    keyword: "subtle organic handheld camera motion, intimate feel",
    detail: "Goyangan organik halus. Intim dan candid.",
    group: "Camera Movement",
  },
  {
    id: "locked-off",
    label: "Locked Off (Static)",
    keyword: "locked-off static tripod shot, zero camera shake",
    detail: "Kamera diam di tripod. Tenang dan simetris.",
    group: "Camera Movement",
  },
];

export const LIGHTING_OPTIONS: KeywordOption[] = [
  {
    id: "soft-key",
    label: "Soft Key Light",
    keyword: "soft diffused beauty key light wrapping evenly across her face",
    detail: "Cahaya utama besar dan lembut. Kulit glowing.",
    group: "Lighting",
  },
  {
    id: "hard-dramatic",
    label: "Hard Dramatic Light",
    keyword: "high-contrast hard spotlight casting crisp dramatic shadows",
    detail: "Cahaya tajam dengan bayangan pekat.",
    group: "Lighting",
  },
  {
    id: "rim-light",
    label: "Rim Light",
    keyword: "crisp bright rim light outlining her hair and shoulders",
    detail: "Cahaya tipis dari belakang samping yang menggaris tepi tubuh.",
    group: "Lighting",
  },
  {
    id: "backlight",
    label: "Backlight Silhouette",
    keyword: "intense studio backlight creating a glowing hair halo silhouette",
    detail: "Cahaya sangat terang tepat di belakang subjek.",
    group: "Lighting",
  },
  {
    id: "haze-lasers",
    label: "Volumetric Haze & Lasers",
    keyword: "soft atmospheric haze with intersecting volumetric neon laser beams",
    detail: "Kabut tipis yang menangkap berkas laser.",
    group: "Lighting",
  },
  {
    id: "glossy-floor",
    label: "Glossy Floor Reflections",
    keyword: "high-gloss black mirror studio floor with crisp light reflections",
    detail: "Lantai mengilap seperti cermin.",
    group: "Lighting",
  },
];

export const BLOCKING_OPTIONS: KeywordOption[] = [
  {
    id: "eye-contact",
    label: "Eye Contact & Head Tilt",
    keyword: "magnetic direct eye contact with an elegant subtle head tilt and soft smile",
    detail: "Aman dan kuat. Wajah tetap stabil.",
    group: "Aman & Kuat",
  },
  {
    id: "runway",
    label: "Runway Walk",
    keyword: "confident runway stride walking directly toward the camera, flowing hair",
    detail: "Langkah percaya diri ke arah kamera.",
    group: "Aman & Kuat",
  },
  {
    id: "spin-180",
    label: "180 Degree Spin",
    keyword: "graceful 180-degree spin with layered hair and satin skirt flaring outward",
    detail: "Putaran tubuh elegan dengan kibaran rambut dan gaun.",
    group: "Aman & Kuat",
  },
  {
    id: "shoulder-glance",
    label: "Over the Shoulder Glance",
    keyword: "poised three-quarter back view turning for an alluring over-the-shoulder glance",
    detail: "Pose klasik fashion, minim risiko distorsi tangan.",
    group: "Aman & Kuat",
  },
  {
    id: "hair-flip",
    label: "Hair Flip / Wind Motion",
    keyword: "gentle studio wind softly lifting her layered hair and silk fabric",
    detail: "Rambut dan kain tertiup angin halus.",
    group: "Aman & Kuat",
  },
  {
    id: "wink-smirk",
    label: "Wink & Confident Smirk",
    keyword: "playful subtle wink and confident smirk",
    detail: "Pengganti aman untuk blow a kiss dekat lensa.",
    group: "Pengganti Aman",
  },
  {
    id: "shoulder-pose",
    label: "Sharp Shoulder Pose",
    keyword: "sharp shoulder pose",
    detail: "Pengganti aman untuk finger snap dekat lensa 14mm.",
    group: "Pengganti Aman",
  },
  {
    id: "hands-sides",
    label: "Relaxed Hands at Sides",
    keyword: "relaxed hands at her sides",
    detail: "Pengganti aman untuk dua tangan memegang benda kecil.",
    group: "Pengganti Aman",
  },
  {
    id: "hand-hip",
    label: "One Hand on Hip",
    keyword: "one hand resting cleanly on her hip",
    detail: "Tangan tetap sederhana dan terbaca.",
    group: "Pengganti Aman",
  },
];

export const TRANSITION_OPTIONS: KeywordOption[] = [
  {
    id: "liquid-glass",
    label: "Liquid Glass Melt",
    keyword: "glossy liquid glass warps and melts the frame into the next scene",
    detail: "Y2K, Pop, Glossy Editorial.",
    group: "Transisi & VFX",
  },
  {
    id: "mirror-shards",
    label: "Flying Mirror Shards",
    keyword: "spinning diamond chrome mirror shards fly directly into the lens",
    detail: "Futuristic, Luxury K Pop, Cyber.",
    group: "Transisi & VFX",
  },
  {
    id: "mercury-splash",
    label: "Liquid Mercury Splash",
    keyword: "thick liquid mercury chrome splash floods the frame in bright white light",
    detail: "Chrome, Avant Garde, High Fashion.",
    group: "Transisi & VFX",
  },
  {
    id: "prism-flare",
    label: "Rainbow Prism Flare",
    keyword: "optical rainbow prism lens flare arcing across the lens",
    detail: "Dreamy, Luxury Pop, Beauty.",
    group: "Transisi & VFX",
  },
  {
    id: "shutter-echo",
    label: "Shutter Drag Echo",
    keyword: "stylish slow-shutter motion-echo trails behind her movement",
    detail: "Music Video, Club, High Energy.",
    group: "Transisi & VFX",
  },
  {
    id: "light-flash",
    label: "Volumetric Light Flash",
    keyword: "brilliant volumetric light flash blooms across the frame",
    detail: "Fantasy, Angelcore, Clean Commercial.",
    group: "Transisi & VFX",
  },
  {
    id: "whip-wipe",
    label: "Whip Pan Wipe",
    keyword: "rapid horizontal whip-pan motion blur wiping into the next set",
    detail: "Streetwear, Action, Editorial cepat.",
    group: "Transisi & VFX",
  },
];

export const MUSIC_OPTIONS: KeywordOption[] = [
  {
    id: "dreamy-ambient",
    label: "Ambient Synth Pop / Cinematic Strings · 80 sampai 100 BPM",
    keyword:
      "88 BPM dreamy ambient synth instrumental, airy pads, soft shimmer, no vocals",
    detail: "Dreamy, Ethereal & Fantasy. Lembut, melayang, magis.",
    group: "Genre & BPM",
  },
  {
    id: "luxury-house",
    label: "Minimalist Deep House / Sleek Electronic · 110 sampai 120 BPM",
    keyword:
      "116 BPM minimalist luxury runway deep house beat, crisp percussion, no vocals",
    detail: "Luxury & High Fashion. Elegan, dewasa.",
    group: "Genre & BPM",
  },
  {
    id: "jersey-club",
    label: "Jersey Club / Energetic Dance Pop · 128 sampai 138 BPM",
    keyword:
      "132 BPM instrumental Jersey Club dance-pop, punchy triplet kicks, deep sub-bass, no vocals",
    detail: "K Pop Glossy & Y2K Pop. Lincah dan penuh hentakan.",
    group: "Genre & BPM",
  },
  {
    id: "dark-techno",
    label: "Dark Techno / Industrial Bass · 125 sampai 140 BPM",
    keyword:
      "134 BPM dark futuristic techno instrumental, metallic synths, heavy bass pulse, no vocals",
    detail: "Cyberpunk, Dark & Avant Garde. Tegas dan gelap.",
    group: "Genre & BPM",
  },
];

export const SFX_OPTIONS: KeywordOption[] = [
  {
    id: "metallic-riser",
    label: "Metallic Riser",
    keyword: "metallic electronic riser building into the transition",
    group: "SFX",
  },
  {
    id: "whoosh",
    label: "Whoosh / Whip Swish",
    keyword: "crisp airy whoosh sound synced to camera whip-pan",
    group: "SFX",
  },
  {
    id: "sub-bass",
    label: "Sub Bass Drop / Impact",
    keyword: "deep booming sub-bass impact on the final beat",
    group: "SFX",
  },
  {
    id: "shutter-clap",
    label: "Shutter Clap",
    keyword: "rhythmic camera shutter claps layered over the beat",
    group: "SFX",
  },
  {
    id: "glass-shatter",
    label: "Glass / Mirror Shatter",
    keyword: "crisp crystalline glass shatter synced to mirror shards",
    group: "SFX",
  },
  {
    id: "liquid-morph",
    label: "Liquid Morph / Splash",
    keyword: "glossy fluid morphing splash sound effect",
    group: "SFX",
  },
];

export const PACING_OPTIONS: KeywordOption[] = [
  {
    id: "real-time",
    label: "Real Time",
    keyword: "natural real-time motion synced to the beat",
    group: "Tempo",
  },
  {
    id: "slow-motion",
    label: "Slow Motion",
    keyword: "cinematic slow motion capturing flowing hair and fabric",
    group: "Tempo",
  },
  {
    id: "speed-ramp",
    label: "Speed Ramp",
    keyword: "controlled speed ramp accelerating into a sharp slow-motion pose",
    group: "Tempo",
  },
];

export const GLOBAL_CAMERA_OPTIONS: KeywordOption[] = [
  {
    id: "kpop-dynamic",
    label: "Lensa ultra wide 14mm, dinamis",
    keyword:
      "14mm ultra-wide lens, exaggerated perspective distortion, steep high-angle shot, dramatic worm's-eye tracking, smooth cinematic orbital camera movement, smooth rapid dolly push-in",
    detail: "High angle, worm's eye tracking, smooth orbit, push in cepat.",
    group: "Resep Studio",
  },
  {
    id: "ethereal-progression",
    label: "Progresi 85mm ke 35mm lalu 24mm",
    keyword:
      "85mm telephoto portrait lens close-up with creamy bokeh, then 35mm cinematic low-angle tracking, then smooth 24mm orbit and a final push-in",
    detail: "Close up bokeh, low angle tracking, smooth orbit, push in akhir.",
    group: "Resep Studio",
  },
  ...CAMERA_ANGLES.map((item) => ({ ...item, group: "Sudut Kamera" })),
  ...LENSES.map((item) => ({ ...item, group: "Lensa" })),
  ...CAMERA_MOVEMENTS.map((item) => ({ ...item, group: "Gerakan Kamera" })),
];

export const VIBE_OPTIONS: KeywordOption[] = [
  {
    id: "luxury-kpop",
    label: "Luxury K Pop fashion music video, glossy dan futuristik",
    keyword: "Luxury K-Pop fashion music video, glossy and futuristic",
  },
  {
    id: "ethereal-luxury",
    label: "Ethereal luxury fashion film, sinematik dan megah",
    keyword: "Ethereal luxury fashion film, cinematic and majestic",
  },
  {
    id: "y2k-pop",
    label: "Y2K pop editorial, glossy dan playful",
    keyword: "Y2K pop fashion editorial, glossy and playful",
  },
  {
    id: "quiet-luxury",
    label: "Quiet luxury lookbook, tenang dan mahal",
    keyword: "Quiet luxury fashion lookbook, restrained and expensive",
  },
  {
    id: "dark-fantasy",
    label: "Dark fantasy couture, misterius dan dramatis",
    keyword: "Dark fantasy couture film, mysterious and dramatic",
  },
  {
    id: "cyber-night",
    label: "Cyberpunk music video, neon dan kontras tinggi",
    keyword: "Cyberpunk music video, neon signage and high-contrast night",
  },
];

export const CHARACTER_OPTIONS: KeywordOption[] = [
  {
    id: "kpop-icon",
    label:
      "Model wanita Korea dewasa, wajah oval lembut, mata cokelat almond, bibir pink glossy, makeup natural glowing",
    keyword:
      "adult Korean female model, soft oval face, almond brown eyes, glossy pink lips, natural glowing makeup",
  },
  {
    id: "ethereal-icon",
    label:
      "Model wanita Korea dewasa, wajah oval lembut, mata cokelat almond, bibir pink satin natural, kulit glowing realistis",
    keyword:
      "adult Korean female model, soft oval face, almond brown eyes, natural satin pink lips, realistic glowing skin",
  },
  {
    id: "editorial-neutral",
    label:
      "Model wanita dewasa, fitur wajah tegas, tatapan editorial, makeup bersih dan kulit natural",
    keyword:
      "adult female fashion model, defined facial features, editorial gaze, clean makeup, natural skin texture",
  },
];

export const HAIR_OPTIONS: KeywordOption[] = [
  {
    id: "layer-curtain",
    label: "Panjang cokelat muda bervolume model layer dengan curtain bangs tipis",
    keyword: "long light-brown voluminous layered hair with thin curtain bangs",
  },
  {
    id: "wave-curtain",
    label: "Panjang cokelat muda bergelombang lembut dengan curtain bangs tipis",
    keyword: "long light-brown softly waved hair with thin curtain bangs",
  },
  {
    id: "sleek-straight",
    label: "Panjang lurus hitam berkilau, belahan tengah rapi",
    keyword: "long sleek glossy black hair with a clean center part",
  },
  {
    id: "soft-updo",
    label: "Sanggul rendah lembut dengan helai wajah yang jatuh natural",
    keyword: "soft low updo with natural face-framing strands",
  },
];

export const EXTRA_CHIPS = [
  {
    id: "plain-fabric",
    label: "Kain polos tanpa motif atau logo",
    keyword: "plain unpatterned fabric with no logos or brand motifs",
  },
  {
    id: "safe-fingers",
    label: "Pose aman hindari jari terlalu dekat lensa",
    keyword: "safe posing, keep fingers away from the lens, no close-up hand gestures",
  },
  {
    id: "consistent-face",
    label: "Wajah dan rambut konsisten di semua scene",
    keyword:
      "keep facial identity, proportions, and signature hairstyle consistent across every scene",
  },
  {
    id: "no-text",
    label: "Tanpa teks atau watermark",
    keyword: "no on-screen text, no watermark, no captions",
  },
] as const;

export function findOption(list: KeywordOption[], id: string) {
  return list.find((item) => item.id === id);
}
