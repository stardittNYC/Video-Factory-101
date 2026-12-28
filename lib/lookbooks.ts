import type { LookbookCategory, LookbookStyle } from "./types";

export const LOOKBOOK_INTRO = [
  "Lookbook adalah arah visual terkurasi untuk pemotretan, kampanye fashion, atau video. Ia menggabungkan wardrobe, palet warna, makeup dan rambut, lokasi atau set, lighting, mood, posing, dan bahasa kamera.",
  "Pakai konsep ini sebagai titik awal kreatif. Nama lookbook menjelaskan arah estetika, bukan aturan kaku. Konsep boleh dicampur selama arah visualnya tetap koheren.",
];

export const LOOKBOOK_BUILD_STEPS = [
  { title: "Wardrobe", detail: "siluet, garment, material, aksesori." },
  { title: "Color palette", detail: "warna dominan, aksen, dan kontras." },
  { title: "Beauty", detail: "makeup, gaya rambut, dan grooming." },
  { title: "Environment", detail: "studio, lokasi, set, dan properti." },
  { title: "Lighting", detail: "key light, fill, rim light, practicals, dan efek." },
  { title: "Mood and performance", detail: "ekspresi, pose, gerakan, dan attitude." },
  { title: "Camera language", detail: "lensa, framing, angle, movement, dan depth of field." },
  { title: "Post production", detail: "color grade, tekstur, VFX, dan transisi." },
];

export const LOOKBOOK_CONTINUITY =
  "Jaga identitas wajah, proporsi, dan gaya rambut signature protagonis tetap konsisten di semua scene. Ubah outfit, environment, lighting, pose, dan camera angle agar ada variasi tanpa membuat subjek terasa seperti orang yang berbeda.";

export const LOOKBOOK_TRANSFORM_EXAMPLE = {
  title: "Contoh transformasi K Pop luxury 10 detik",
  intro:
    "Urutan lima scene bisa memakai satu protagonis fiktif yang konsisten dan lima look yang berbeda.",
  rows: [
    ["0 sampai 2s", "Hot Pink Y2K", "Jaket cropped pink dan rok mini; studio hot pink glossy", "Playful dan iconic"],
    ["2 sampai 4s", "Electric Blue", "Jaket kulit biru oversized dan celana pendek mini; studio electric blue", "Futuristik dan bold"],
    ["4 sampai 6s", "Chrome Silver", "Couture silver metalik; environment chrome reflektif", "Ultra modern"],
    ["6 sampai 8s", "Lavender Dream", "Gaun mini satin lavender; studio lembut bercahaya", "Dreamy dan elegan"],
    ["8 sampai 10s", "Black Laser", "Couture hitam; panggung gelap dengan laser neon", "Powerful dan misterius"],
  ],
};

export const LOOKBOOK_POSTER_NOTE =
  "Poster K Pop Luxury Lookbook menyoroti sepuluh arah visual: Hot Pink Y2K, Electric Blue, Chrome Silver, Lavender, Black Laser, White Angel, Gold Glam, Neon Purple, Red Royal, dan Silk Beige. Katalog di bawah memperluas contoh itu menjadi lima kategori.";

function styles(
  categoryId: string,
  entries: Array<[string, string]>,
): LookbookStyle[] {
  return entries.map(([name, direction]) => ({
    id: slug(name),
    name,
    direction,
    categoryId,
  }));
}

function slug(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const LOOKBOOK_CATEGORIES: LookbookCategory[] = [
  {
    id: "kpop-futuristic",
    number: "01",
    name: "K-Pop & Futuristic",
    poster: "/posters/lookbooks/01-kpop-futuristic.png",
    posterAlt: "Poster lookbook K Pop Futuristic",
    styles: styles("kpop-futuristic", [
      ["Hot Pink Y2K", "Saturated hot pink, glossy finishes, playful early-2000s styling, futuristic accessories."],
      ["Electric Blue", "Vivid electric or cobalt blue, bold street-luxury styling, energetic studio lighting."],
      ["Chrome Silver", "Reflective metallic surfaces, silver couture, mirror effects, ultra-modern styling."],
      ["Lavender Dream", "Soft lavender, satin, translucent details, dreamy and elegant atmosphere."],
      ["Black Laser", "Black couture, dark stage, intersecting neon laser beams, powerful and mysterious mood."],
      ["Cyber Purple", "Neon violet, cyber-inspired accessories, futuristic nightlife atmosphere."],
      ["Holographic", "Iridescent, rainbow-shifting materials and prismatic reflections."],
      ["Liquid Chrome", "Melted-metal visual effects, fluid reflective surfaces, sculptural metallic styling."],
    ]),
  },
  {
    id: "luxury-high-fashion",
    number: "02",
    name: "Luxury & High Fashion",
    poster: "/posters/lookbooks/02-luxury-high-fashion.png",
    posterAlt: "Poster lookbook Luxury High Fashion",
    styles: styles("luxury-high-fashion", [
      ["Old Money", "Timeless tailoring, refined silhouettes, heritage-inspired elegance."],
      ["Quiet Luxury", "Understated premium materials, restrained colors, minimal visible branding."],
      ["Black Luxury", "Sophisticated black styling, dramatic shadows, exclusive editorial mood."],
      ["Gold Glam", "Gold metallics, jewelry, warm highlights, rich and radiant styling."],
      ["Red Royal", "Deep red, regal silhouettes, dramatic and luxurious presentation."],
      ["White Angel", "White and ivory, feather-like textures, ethereal lighting, pure and elevated mood."],
      ["Silk Beige", "Champagne, cream, beige silk, soft textures, understated sophistication."],
      ["Parisian Chic", "Effortless tailoring, classic wardrobe pieces, polished but relaxed styling."],
      ["Haute Couture", "Artisanal, sculptural, experimental garments and high-fashion editorial presentation."],
    ]),
  },
  {
    id: "y2k-streetwear-pop",
    number: "03",
    name: "Y2K, Streetwear & Pop",
    poster: "/posters/lookbooks/03-y2k-streetwear-pop.png",
    posterAlt: "Poster lookbook Y2K Streetwear Pop",
    styles: styles("y2k-streetwear-pop", [
      ["Y2K Princess", "Early-2000s pop fashion, playful accessories, glossy details."],
      ["Coquette", "Ribbons, bows, lace, delicate details, romantic femininity."],
      ["Baddie Glam", "Confident silhouettes, statement styling, bold beauty and attitude."],
      ["Streetwear", "Oversized pieces, sneakers, layered urban styling."],
      ["Sporty Chic", "Athletic-inspired pieces styled with polished fashion elements."],
      ["Denim Fever", "Denim-led outfits, denim-on-denim combinations, casual editorial energy."],
      ["Preppy Girl", "Blazers, pleated skirts, polished collegiate styling."],
      ["Kawaii Pop", "Cute shapes, playful colors, youthful pop styling."],
      ["Hip-Hop Luxury", "Streetwear silhouettes elevated with premium accessories and materials."],
    ]),
  },
  {
    id: "dreamy-ethereal-fantasy",
    number: "04",
    name: "Dreamy, Ethereal & Fantasy",
    poster: "/posters/lookbooks/04-dreamy-ethereal-fantasy.png",
    posterAlt: "Poster lookbook Dreamy Ethereal Fantasy",
    styles: styles("dreamy-ethereal-fantasy", [
      ["Angelcore", "Angelic white styling, soft glow, celestial or heavenly atmosphere."],
      ["Fairycore", "Flowers, delicate textures, nature-inspired details, magical mood."],
      ["Mermaidcore", "Pearlescence, aquatic colors, shimmering textures, underwater-inspired styling."],
      ["Dark Fantasy", "Gothic details, dramatic shadows, mysterious and fantastical mood."],
      ["Celestial", "Stars, moons, cosmic motifs, deep-space palettes and luminous accents."],
      ["Ice Queen", "Ice blue, silver, crystal-like details, cool and pristine lighting."],
      ["Dreamcore", "Surreal, atmospheric, uncanny or dreamlike environments."],
      ["Royal Fantasy", "Regal silhouettes, ornate details, fantasy royalty and couture styling."],
    ]),
  },
  {
    id: "cinematic-music-video",
    number: "05",
    name: "Cinematic Music Video",
    poster: "/posters/lookbooks/05-cinematic-music-video.png",
    posterAlt: "Poster lookbook Cinematic Music Video",
    styles: styles("cinematic-music-video", [
      ["Neon Pop", "Saturated neon colors, energetic lighting, glossy pop-video styling."],
      ["Cyberpunk", "Futuristic urban settings, neon signage, high-contrast night atmosphere."],
      ["Industrial Chrome", "Metallic industrial sets, reflective surfaces, mechanical textures."],
      ["Laser Performance", "Dark performance stage, volumetric laser beams, dramatic stage lighting."],
      ["Retro Disco", "Disco-ball reflections, glitter, rhythmic lighting, vintage dance-floor energy."],
      ["Glitchcore", "Digital distortion, glitch-inspired transitions, fragmented visual effects."],
      ["Vaporwave", "Retro-futuristic pastel colors, nostalgic digital imagery, surreal atmosphere."],
      ["Sci-Fi Couture", "High-fashion silhouettes in futuristic environments with cinematic production design."],
    ]),
  },
];

export const ALL_LOOKBOOKS: LookbookStyle[] = LOOKBOOK_CATEGORIES.flatMap(
  (category) => category.styles,
);

export function getLookbook(id: string) {
  return ALL_LOOKBOOKS.find((item) => item.id === id);
}

export function getLookbookCategory(id: string) {
  return LOOKBOOK_CATEGORIES.find((item) => item.id === id);
}
