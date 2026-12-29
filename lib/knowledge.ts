import type { KnowledgeModule } from "./types";

export const KNOWLEDGE_MODULES: KnowledgeModule[] = [
  {
    id: "shot-size",
    number: "01",
    title: "Shot Size & Framing",
    poster: "/posters/knowledge/01-shot-size-framing.png",
    posterAlt: "Poster cheat sheet Shot Size dan Framing",
    intro: [
      "Shot Size menentukan seberapa besar subjek terlihat di dalam layar, sedangkan Framing adalah cara menempatkan subjek dan ruang di sekelilingnya. Pilihan shot size langsung menentukan fokus penonton: apakah mereka memperhatikan ekspresi mata, detail outfit, atau kemegahan ruangan.",
    ],
    callout:
      "Aturan paling mudah: semakin dekat kameranya, semakin kuat emosinya. Semakin jauh kameranya, semakin banyak informasi outfit dan lingkungan yang terlihat.",
    sections: [
      {
        heading: "Panduan Jenis Shot",
        tables: [
          {
            headers: [
              "Jenis Shot",
              "Yang Terlihat di Frame",
              "Fungsi & Rasa",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "Extreme Close Up (ECU)",
                  "Hanya mata, bibir, atau detail aksesori kecil",
                  "Sangat intens, intim, dramatis, cocok untuk pembuka atau klimaks",
                  "extreme close-up on her eyes, tight macro framing",
                ],
                keyword: "extreme close-up on her eyes, tight macro framing",
                applyTarget: "shotSize",
                applyId: "ecu",
              },
              {
                cells: [
                  "Close Up (CU)",
                  "Wajah penuh sampai leher",
                  "Menangkap ekspresi, kedipan, senyum, dan menjaga konsistensi wajah",
                  "tight close-up portrait, full face filling the frame",
                ],
                keyword: "tight close-up portrait, full face filling the frame",
                applyTarget: "shotSize",
                applyId: "cu",
              },
              {
                cells: [
                  "Medium Close Up (MCU)",
                  "Dada dan bahu ke atas",
                  "Paling nyaman untuk tatapan langsung, makeup, dan gaya rambut",
                  "medium close-up from chest up, editorial beauty framing",
                ],
                keyword: "medium close-up from chest up, editorial beauty framing",
                applyTarget: "shotSize",
                applyId: "mcu",
              },
              {
                cells: [
                  "Medium Shot (MS)",
                  "Pinggang ke atas",
                  "Seimbang antara ekspresi wajah, gestur tangan, dan jaket atau atasan",
                  "medium shot from waist up, balanced fashion framing",
                ],
                keyword: "medium shot from waist up, balanced fashion framing",
                applyTarget: "shotSize",
                applyId: "ms",
              },
              {
                cells: [
                  "Full Body Shot",
                  "Seluruh tubuh dari kepala sampai sepatu",
                  "Wajib dipakai saat ingin memamerkan siluet outfit lengkap dan jalan runway",
                  "full-body head-to-toe shot, showing complete outfit and boots",
                ],
                keyword: "full-body head-to-toe shot, showing complete outfit and boots",
                applyTarget: "shotSize",
                applyId: "full-body",
              },
              {
                cells: [
                  "Wide Shot (WS)",
                  "Subjek terlihat kecil di tengah ruangan luas",
                  "Memperkenalkan lokasi, skala set, pencahayaan panggung, dan atmosfer",
                  "expansive wide shot, subject centered in vast minimalist studio",
                ],
                keyword: "expansive wide shot, subject centered in vast minimalist studio",
                applyTarget: "shotSize",
                applyId: "ws",
              },
            ],
          },
        ],
      },
      {
        heading: "Tips Praktis untuk AI Video (Format Vertikal 9:16)",
        bullets: [
          "Format 9:16 sangat ramah Full Body dan Close Up. Karena layarnya tinggi, tubuh manusia berdiri pas mengisi frame vertikal tanpa banyak ruang kosong di kiri kanan.",
          "Jangan gabungkan dua shot size yang bertabrakan dalam satu kalimat. Pilih satu saja per adegan, misalnya medium close-up lalu berubah ke full-body shot di adegan berikutnya.",
          "Kunci wajah di awal klip. Memulai video dengan Close Up atau Medium Close Up membantu model AI mengunci identitas wajah lebih kuat sebelum mundur ke shot yang lebih lebar.",
          "Beri ruang bernapas (Headroom). Untuk video fashion, tambahkan centered composition agar kepala model tidak terpotong di bagian atas layar.",
        ],
      },
    ],
  },
  {
    id: "camera-angle",
    number: "02",
    title: "Camera Angle & Lens",
    poster: "/posters/knowledge/02-camera-angle-lens.png",
    posterAlt: "Poster cheat sheet Camera Angle dan Lens",
    intro: [
      "Camera Angle (sudut kamera) mengatur posisi tinggi rendahnya kamera terhadap subjek, yang langsung membentuk rasa psikologis penonton. Sementara Lens (panjang fokal lensa) menentukan seberapa lebar ruang yang tertangkap, seberapa kuat distorsi perspektifnya, dan seberapa blur latar belakangnya.",
    ],
    callout:
      "Kombinasi sudut kamera dan lensa adalah pembeda paling cepat antara video yang terasa seperti rekaman HP biasa dengan video musik atau iklan fashion kelas atas.",
    sections: [
      {
        heading: "1. Sudut Kamera (Camera Angle)",
        tables: [
          {
            headers: [
              "Sudut Kamera",
              "Posisi Kamera",
              "Efek Psikologis & Mood",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "Eye Level",
                  "Sejajar dengan mata subjek",
                  "Natural, ramah, jujur, cocok untuk potret editorial yang elegan",
                  "eye-level camera angle, straight-on balanced framing",
                ],
                keyword: "eye-level camera angle, straight-on balanced framing",
                applyTarget: "angleLens",
                applyId: "eye-level",
              },
              {
                cells: [
                  "High Angle",
                  "Di atas kepala melihat ke bawah",
                  "Terlihat playful, manis, estetik Y2K, menonjolkan mata yang mendongak",
                  "steep high-angle shot looking down as she gazes up at the lens",
                ],
                keyword: "steep high-angle shot looking down as she gazes up at the lens",
                applyTarget: "angleLens",
                applyId: "high-angle",
              },
              {
                cells: [
                  "Low Angle / Worm's Eye",
                  "Sangat rendah dekat lantai melihat ke atas",
                  "Subjek tampak tinggi, dominan, berwibawa, seperti superstar di runway",
                  "dramatic worm's-eye low-angle shot from floor level looking up",
                ],
                keyword: "dramatic worm's-eye low-angle shot from floor level looking up",
                applyTarget: "angleLens",
                applyId: "low-angle",
              },
              {
                cells: [
                  "Dutch Tilt",
                  "Kamera dimiringkan 15 sampai 30 derajat",
                  "Penuh energi, edgy, futuristik, menciptakan ketegangan visual modern",
                  "stylish 25-degree Dutch tilt, dynamic diagonal horizon",
                ],
                keyword: "stylish 25-degree Dutch tilt, dynamic diagonal horizon",
                applyTarget: "angleLens",
                applyId: "dutch-tilt",
              },
            ],
          },
        ],
      },
      {
        heading: "2. Karakter Lensa (Focal Length)",
        tables: [
          {
            headers: [
              "Panjang Lensa",
              "Karakter Visual",
              "Paling Cocok Untuk",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "14mm sampai 16mm (Ultra Wide)",
                  "Perspektif dramatis, benda dekat terlihat besar, latar terasa jauh dan luas",
                  "Video musik K Pop energik, aksi runway, shot futuristik",
                  "14mm ultra-wide lens, exaggerated perspective distortion",
                ],
                keyword: "14mm ultra-wide lens, exaggerated perspective distortion",
                applyTarget: "angleLens",
                applyId: "14mm",
              },
              {
                cells: [
                  "35mm (Classic Cinema)",
                  "Natural seperti mata manusia menonton film, lingkungan dan subjek seimbang",
                  "Adegan cerita, jalan santai, editorial outdoor atau studio",
                  "35mm cinematic film lens, natural perspective",
                ],
                keyword: "35mm cinematic film lens, natural perspective",
                applyTarget: "angleLens",
                applyId: "35mm",
              },
              {
                cells: [
                  "50mm (Standard)",
                  "Proporsi wajah sangat akurat, minim distorsi, fokus tajam ke subjek",
                  "Lookbook fashion klasik, potret medium yang rapi",
                  "50mm prime lens, clean natural facial proportions",
                ],
                keyword: "50mm prime lens, clean natural facial proportions",
                applyTarget: "angleLens",
                applyId: "50mm",
              },
              {
                cells: [
                  "85mm (Portrait Telephoto)",
                  "Wajah sangat proporsional, latar belakang terkompresi dengan bokeh lembut",
                  "Beauty shot, vibe mewah dan dreamy, ekspresi wajah halus",
                  "85mm telephoto portrait lens, shallow depth of field, creamy bokeh",
                ],
                keyword:
                  "85mm telephoto portrait lens, shallow depth of field, creamy bokeh",
                applyTarget: "angleLens",
                applyId: "85mm",
              },
            ],
          },
        ],
      },
      {
        heading: "Tips Menghindari Distorsi Berlebihan di AI Video",
        bullets: [
          "Hati hati dengan tangan di lensa 14mm. Lensa ultra wide membuat jari yang terlalu dekat kamera mudah tampak memanjang atau bengkok. Jika memakai 14mm ultra-wide, fokuskan aksi pada wajah, bahu, atau langkah kaki.",
          "Jangan gabungkan 14mm dan creamy bokeh sekaligus. Lensa ultra wide secara alami punya ruang tajam yang luas, sedangkan bokeh tebal milik lensa 50mm atau 85mm. Pilih salah satu per scene agar hasilnya realistis.",
        ],
      },
    ],
  },
  {
    id: "camera-movement",
    number: "03",
    title: "Camera Movement",
    poster: "/posters/knowledge/03-camera-movement.png",
    posterAlt: "Poster cheat sheet Camera Movement",
    intro: [
      "Camera Movement adalah cara kamera berpindah di dalam ruang saat merekam. Kalau Shot Size dan Angle adalah fotonya, maka Camera Movement adalah nyawa yang mengatur energi, arah pandangan penonton, dan ritme video.",
    ],
    callout:
      "Aturan emas untuk AI video: 1 shot = 1 gerakan kamera yang jelas. Meminta kamera maju, mutar, lalu goyang sekaligus dalam 2 detik hanya akan membuat gerakan menjadi kacau.",
    sections: [
      {
        heading: "Katalog Gerakan Kamera",
        tables: [
          {
            headers: [
              "Gerakan Kamera",
              "Cara Kerja",
              "Energi & Mood",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "Push In (Dolly In)",
                  "Kamera meluncur lurus mendekati wajah atau subjek",
                  "Membangun intensitas, fokus dramatis, klimaks lagu",
                  "smooth rapid dolly push-in toward her face",
                ],
                keyword: "smooth rapid dolly push-in toward her face",
                applyTarget: "movement",
                applyId: "push-in",
              },
              {
                cells: [
                  "Pull Back (Dolly Out)",
                  "Kamera mundur menjauhi subjek",
                  "Membuka kejutan, memperlihatkan outfit penuh atau panggung besar",
                  "slow cinematic dolly pull-back revealing the full set",
                ],
                keyword: "slow cinematic dolly pull-back revealing the full set",
                applyTarget: "movement",
                applyId: "pull-back",
              },
              {
                cells: [
                  "Tracking Shot",
                  "Kamera bergerak sejajar mengikuti subjek yang berjalan",
                  "Dinamis, keren, sangat pas untuk jalan runway",
                  "fast low-angle tracking shot moving with her stride",
                ],
                keyword: "fast low-angle tracking shot moving with her stride",
                applyTarget: "movement",
                applyId: "tracking",
              },
              {
                cells: [
                  "Smooth Orbit",
                  "Kamera melingkar 90 sampai 360 derajat mengelilingi subjek",
                  "Mewah, sinematik, pamer siluet 360 derajat",
                  "smooth cinematic orbital camera movement circling around her",
                ],
                keyword: "smooth cinematic orbital camera movement circling around her",
                applyTarget: "movement",
                applyId: "orbit",
              },
              {
                cells: [
                  "Whip Pan",
                  "Kamera menoleh kiri atau kanan sangat cepat hingga berbayang",
                  "Transisi kilat penuh tenaga, sangat cocok dengan beat cepat",
                  "ultra-fast horizontal whip-pan with heavy motion blur",
                ],
                keyword: "ultra-fast horizontal whip-pan with heavy motion blur",
                applyTarget: "movement",
                applyId: "whip-pan",
              },
              {
                cells: [
                  "Handheld",
                  "Kamera digenggam tangan dengan goyangan organik halus",
                  "Intim, dokumenter, candid, raw, terasa hidup",
                  "subtle organic handheld camera motion, intimate feel",
                ],
                keyword: "subtle organic handheld camera motion, intimate feel",
                applyTarget: "movement",
                applyId: "handheld",
              },
              {
                cells: [
                  "Locked Off (Static)",
                  "Kamera diam sepenuhnya di atas tripod",
                  "Tenang, simetris, elegan; seluruh perhatian tertuju pada gerak subjek",
                  "locked-off static tripod shot, zero camera shake",
                ],
                keyword: "locked-off static tripod shot, zero camera shake",
                applyTarget: "movement",
                applyId: "locked-off",
              },
            ],
          },
        ],
      },
      {
        heading: "Cara Memilih Gerakan Sesuai Kecepatan Klip",
        bullets: [
          "Klip cepat (1.5 sampai 2 detik per scene): Gunakan satu gerakan tegas seperti push-in, tracking shot, atau whip-pan.",
          "Klip santai atau dreamy (3 sampai 5 detik per scene): Gunakan slow smooth orbit, gentle dolly pull-back, atau locked-off static agar kain dan rambut berkibar terlihat jelas.",
          "Jangan lupa sebutkan kecepatan geraknya. Kata seperti slow, smooth, steady, atau rapid membantu AI menentukan tempo kamera secara tepat.",
        ],
      },
    ],
  },
  {
    id: "lighting",
    number: "04",
    title: "Lighting & Atmosphere",
    poster: "/posters/knowledge/04-lighting-atmosphere.png",
    posterAlt: "Poster cheat sheet Lighting dan Atmosphere",
    intro: [
      'Jika ada satu hal yang paling menentukan apakah video terlihat "mahal" seperti iklan luxury atau terlihat datar seperti video biasa, jawabannya adalah Lighting & Atmosphere (pencahayaan dan atmosfer ruang). Cahaya membentuk dimensi wajah, kilau kain, warna, dan kedalaman panggung.',
    ],
    callout:
      'Hindari menulis kata abstrak seperti "expensive lighting" atau "good lighting". AI tidak tahu bentuk fisiknya. Selalu sebutkan arah cahaya, kelembutannya, dan permukaan yang memantulkannya.',
    sections: [
      {
        heading: "Teknik Pencahayaan & Elemen Atmosfer",
        tables: [
          {
            headers: [
              "Teknik / Elemen",
              "Penjelasan Sederhana",
              "Efek Visual",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "Soft Key Light",
                  "Cahaya utama besar dan lembut menyinari wajah",
                  "Kulit tampak halus, glowing, bayangan lembut, ideal untuk beauty dan luxury",
                  "soft diffused beauty key light wrapping evenly across her face",
                ],
                keyword: "soft diffused beauty key light wrapping evenly across her face",
                applyTarget: "lighting",
                applyId: "soft-key",
              },
              {
                cells: [
                  "Hard Dramatic Light",
                  "Cahaya terarah tajam dengan bayangan pekat",
                  "Kontras tinggi, misterius, editorial high fashion",
                  "high-contrast hard spotlight casting crisp dramatic shadows",
                ],
                keyword: "high-contrast hard spotlight casting crisp dramatic shadows",
                applyTarget: "lighting",
                applyId: "hard-dramatic",
              },
              {
                cells: [
                  "Rim Light",
                  "Cahaya tipis dari belakang samping yang menggaris tepi tubuh dan rambut",
                  "Memisahkan subjek dari latar gelap, membuat siluet langsung terlihat sinematik",
                  "crisp bright rim light outlining her hair and shoulders",
                ],
                keyword: "crisp bright rim light outlining her hair and shoulders",
                applyTarget: "lighting",
                applyId: "rim-light",
              },
              {
                cells: [
                  "Backlight Silhouette",
                  "Cahaya sangat terang tepat di belakang subjek",
                  "Dramatis, epik, menciptakan halo cahaya di sekeliling rambut",
                  "intense studio backlight creating a glowing hair halo silhouette",
                ],
                keyword: "intense studio backlight creating a glowing hair halo silhouette",
                applyTarget: "lighting",
                applyId: "backlight",
              },
              {
                cells: [
                  "Volumetric Haze & Lasers",
                  "Kabut tipis di udara yang menangkap berkas sinar lampu atau laser",
                  "Panggung terasa tiga dimensi, futuristik, dan penuh kedalaman",
                  "soft atmospheric haze with intersecting volumetric neon laser beams",
                ],
                keyword:
                  "soft atmospheric haze with intersecting volumetric neon laser beams",
                applyTarget: "lighting",
                applyId: "haze-lasers",
              },
              {
                cells: [
                  "Glossy Floor Reflections",
                  "Lantai hitam atau metalik mengilap seperti cermin",
                  "Menggandakan cahaya dan siluet model, instan terlihat seperti set iklan mahal",
                  "high-gloss black mirror studio floor with crisp light reflections",
                ],
                keyword:
                  "high-gloss black mirror studio floor with crisp light reflections",
                applyTarget: "lighting",
                applyId: "glossy-floor",
              },
            ],
          },
        ],
      },
      {
        heading: "Contoh Mengubah Kata Abstrak Menjadi Prompt Nyata",
        tables: [
          {
            headers: ["Hindari (Abstrak)", "Ganti Dengan (Konkret & Bisa Difilmkan)"],
            rows: [
              {
                cells: [
                  "premium studio lighting",
                  "bright soft key light, crisp white rim light, glossy studio floor reflections",
                ],
                keyword:
                  "bright soft key light, crisp white rim light, glossy studio floor reflections",
                applyTarget: "lighting",
                applyId: "soft-key",
              },
              {
                cells: [
                  "cool futuristic stage",
                  "pitch-black stage filled with soft haze, volumetric cyan and magenta laser beams",
                ],
                keyword:
                  "pitch-black stage filled with soft haze, volumetric cyan and magenta laser beams",
                applyTarget: "lighting",
                applyId: "haze-lasers",
              },
              {
                cells: [
                  "dreamy aesthetic light",
                  "warm golden hour backlight with soft floating dust particles and gentle lens bloom",
                ],
                keyword:
                  "warm golden hour backlight with soft floating dust particles and gentle lens bloom",
                applyTarget: "lighting",
                applyId: "backlight",
              },
              {
                cells: [
                  "luxury look",
                  "high-contrast editorial lighting with specular highlights on smooth satin fabric",
                ],
                keyword:
                  "high-contrast editorial lighting with specular highlights on smooth satin fabric",
                applyTarget: "lighting",
                applyId: "hard-dramatic",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pacing",
    number: "05",
    title: "Pacing & Rhythm",
    intro: [
      "Pacing adalah seberapa cepat atau lambat sebuah adegan berlangsung, sedangkan Rhythm adalah pola pergantian antar adegan mengikuti ketukan musik. Di AI video, pacing adalah kunci utama agar scene tidak terpotong di tengah jalan sebelum durasi habis.",
    ],
    callout:
      "Pelajaran penting dari eksperimen kita sebelumnya: jika satu adegan berdurasi 2 detik diisi terlalu banyak gerakan (maju + kedip + senyum + lempar ciuman + transisi), AI akan memanjangkan adegan awal dan memotong habis adegan di akhir video.",
    note: "Builder menawarkan 5, 6, 8, 10, 15 detik. Guardrail: 5 detik ideal 2 sampai 3 scene, 6 detik ideal 2 sampai 3 scene, 8 detik ideal 3 sampai 4 scene, 10 detik ideal 3 sampai 4 scene dan maksimal 5, 15 detik ideal 4 sampai 5 scene.",
    sections: [
      {
        heading: "Panduan Jumlah Scene vs Durasi Video",
        tables: [
          {
            headers: [
              "Durasi Video",
              "Jumlah Scene Ideal",
              "Durasi per Scene",
              "Rekomendasi Pacing",
            ],
            rows: [
              {
                cells: [
                  "4 detik",
                  "1 sampai 2 scene",
                  "2 sampai 4 detik",
                  "Fokus pada satu look utama dan satu gerakan halus yang tuntas",
                ],
              },
              {
                cells: [
                  "6 detik",
                  "2 sampai 3 scene",
                  "2 sampai 3 detik",
                  "Pas untuk transformasi Before/After atau 3 pose editorial cepat",
                ],
              },
              {
                cells: [
                  "10 detik",
                  "3 sampai 4 scene (maks. 5 scene super padat)",
                  "2 sampai 3.3 detik",
                  "Standar terbaik untuk teaser lookbook; kalau pakai 5 scene, tiap scene wajib sangat ringkas",
                ],
              },
              {
                cells: [
                  "15 detik",
                  "4 sampai 6 scene",
                  "2.5 sampai 3.5 detik",
                  "Punya ruang napas untuk intro, transisi megah, dan finale",
                ],
              },
            ],
          },
        ],
      },
      {
        heading: "Rumus Emas: 1 Scene = 1 Aksi + 1 Transisi",
        paragraphs: [
          "Agar semua adegan masuk rapi dalam durasi yang diminta, patuhi batas ini di tiap blok waktu:",
        ],
        bullets: [
          "1 Aksi Utama saja (misalnya: wink, runway stride, 180 degree spin, atau over-the-shoulder glance).",
          "1 Gerakan Kamera saja (misalnya: push-in atau smooth orbit).",
          "1 Transisi Fisik di seperempat detik terakhir untuk berpindah ke scene selanjutnya.",
        ],
      },
      {
        heading: "Mengenal Tempo Gerakan",
        tables: [
          {
            headers: [
              "Teknik Tempo",
              "Cara Kerja",
              "Kapan Dipakai",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "Real Time",
                  "Kecepatan normal natural",
                  "Jalan runway, ekspresi wajah natural, transisi ritmis",
                  "natural real-time motion synced to the beat",
                ],
                keyword: "natural real-time motion synced to the beat",
                applyTarget: "pacing",
                applyId: "real-time",
              },
              {
                cells: [
                  "Slow Motion",
                  "Gerakan diperlambat",
                  "Rambut berkibar, gaun melayang, pecahan kaca atau kilau partikel",
                  "cinematic slow motion capturing flowing hair and fabric",
                ],
                keyword: "cinematic slow motion capturing flowing hair and fabric",
                applyTarget: "pacing",
                applyId: "slow-motion",
              },
              {
                cells: [
                  "Speed Ramp",
                  "Cepat di awal lalu melambat mendadak di puncak pose (atau sebaliknya)",
                  "Video musik K Pop, aksi fashion energik, hentakan bass",
                  "controlled speed ramp accelerating into a sharp slow-motion pose",
                ],
                keyword:
                  "controlled speed ramp accelerating into a sharp slow-motion pose",
                applyTarget: "pacing",
                applyId: "speed-ramp",
              },
            ],
          },
        ],
      },
      {
        heading: "Contoh Struktur Timeline 10 Detik yang Rapi (5 Scene)",
        code: `0.0s - 2.0s | Scene 1 (Hot Pink)    : High-angle close-up, condong & kedip -> transisi liquid glass melt
2.0s - 4.0s | Scene 2 (Electric Blue): Low-angle tracking, jalan runway -> transisi flying mirror shards
4.0s - 6.0s | Scene 3 (Chrome Silver): Medium shot, putaran 180 derajat -> transisi liquid mercury splash
6.0s - 8.0s | Scene 4 (Lavender)     : Smooth orbit, senyum & lirikan bahu -> transisi partikel cahaya ke gelap
8.0s - 10.0s| Scene 5 (Black Laser)  : Rapid push-in ke wajah, pose klimaks -> chrome shatter lalu slam to black`,
      },
      {
        paragraphs: [
          "Tips proyek padat: Kalau kamu ingin tiap look tampil lama dengan banyak detail gerakan tanpa terburu buru, jauh lebih bagus memecahnya menjadi 2 klip terpisah (misalnya Klip 1 untuk Look 1 sampai 3, Klip 2 untuk Look 4 sampai 5) lalu menggabungkannya di editor.",
        ],
      },
    ],
  },
  {
    id: "transitions",
    number: "06",
    title: "Transitions & VFX",
    poster: "/posters/knowledge/06-transitions-vfx.png",
    posterAlt: "Poster cheat sheet Transitions dan VFX",
    intro: [
      "Transitions menghubungkan satu adegan ke adegan berikutnya, sedangkan VFX (Visual Effects) menambah lapisan optik atau elemen fantastis seperti pantulan prisma, kabut cahaya, hingga pecahan cermin. Di AI video, memilih transisi yang tepat membuat klip terasa seperti produksi iklan mahal, bukan potongan video acak.",
    ],
    callout:
      'AI jauh lebih jago membuat transisi mulus kalau kamu memberi objek fisik nyata yang menutupi lensa (motivated physical transition), daripada hanya menulis kata "seamless transition".',
    sections: [
      {
        heading: "3 Jenis Dasar Transisi",
        numbered: [
          "Hard Cut: Pindah adegan seketika dari satu frame ke frame lain. Bagus untuk potongan cepat mengikuti ketukan drum, tapi terasa biasa jika tidak sinkron dengan beat.",
          "Match Cut: Pindah adegan dengan mencocokkan posisi wajah, arah putaran, atau bentuk objek yang sama di frame berikutnya (misalnya model berputar di Scene 1 dan selesai berputar sudah ganti baju di Scene 2).",
          "Motivated Physical Transition: Objek visual nyata seperti cairan kaca, pecahan cermin, kilatan cahaya, atau kibasan kain menyapu penuh lensa untuk menyembunyikan pergantian set dan outfit.",
        ],
      },
      {
        heading: "Katalog Transisi & VFX Siap Pakai",
        tables: [
          {
            headers: [
              "Nama Transisi / VFX",
              "Cara Kerjanya di Layar",
              "Cocok Untuk Vibe",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "Liquid Glass Melt",
                  "Bingkai melengkung dan meleleh seperti kaca cair mengilap",
                  "Y2K, Pop, Glossy Editorial",
                  "glossy liquid glass warps and melts the frame into the next scene",
                ],
                keyword: "glossy liquid glass warps and melts the frame into the next scene",
                applyTarget: "transition",
                applyId: "liquid-glass",
              },
              {
                cells: [
                  "Flying Mirror Shards",
                  "Pecahan cermin krom berputar dan terbang tepat ke arah lensa",
                  "Futuristic, Luxury K Pop, Cyber",
                  "spinning diamond chrome mirror shards fly directly into the lens",
                ],
                keyword: "spinning diamond chrome mirror shards fly directly into the lens",
                applyTarget: "transition",
                applyId: "mirror-shards",
              },
              {
                cells: [
                  "Liquid Mercury Splash",
                  "Cipratan logam cair perak menyapu layar penuh cahaya putih",
                  "Chrome, Avant Garde, High Fashion",
                  "thick liquid mercury chrome splash floods the frame in bright white light",
                ],
                keyword:
                  "thick liquid mercury chrome splash floods the frame in bright white light",
                applyTarget: "transition",
                applyId: "mercury-splash",
              },
              {
                cells: [
                  "Rainbow Prism Flare",
                  "Bias pelangi optik melintas lembut di tepi lensa dan wajah",
                  "Dreamy, Luxury Pop, Beauty",
                  "optical rainbow prism lens flare arcing across the lens",
                ],
                keyword: "optical rainbow prism lens flare arcing across the lens",
                applyTarget: "transition",
                applyId: "prism-flare",
              },
              {
                cells: [
                  "Shutter Drag Echo",
                  "Bayangan jejak gerak halus mengikuti siluet tubuh",
                  "Music Video, Club, High Energy",
                  "stylish slow-shutter motion-echo trails behind her movement",
                ],
                keyword: "stylish slow-shutter motion-echo trails behind her movement",
                applyTarget: "transition",
                applyId: "shutter-echo",
              },
              {
                cells: [
                  "Volumetric Light Flash",
                  "Kilatan cahaya putih atau pastel memenuhi frame lalu membuka set baru",
                  "Fantasy, Angelcore, Clean Commercial",
                  "brilliant volumetric light flash blooms across the frame",
                ],
                keyword: "brilliant volumetric light flash blooms across the frame",
                applyTarget: "transition",
                applyId: "light-flash",
              },
              {
                cells: [
                  "Whip Pan Wipe",
                  "Gerakan kamera menyapu sangat cepat hingga blur penuh lalu berhenti di set baru",
                  "Streetwear, Action, Editorial Cepat",
                  "rapid horizontal whip-pan motion blur wiping into the next set",
                ],
                keyword: "rapid horizontal whip-pan motion blur wiping into the next set",
                applyTarget: "transition",
                applyId: "whip-wipe",
              },
            ],
          },
        ],
      },
      {
        heading: "Tips Memilih Transisi yang Nyambung",
        bullets: [
          "Samakan warna transisi dengan scene tujuan. Misalnya saat pindah dari Hot Pink ke Electric Blue, tulis liquid glass melts from hot pink into electric blue agar perubahannya terasa menyatu.",
          "Jangan menumpuk terlalu banyak VFX dalam satu adegan. Cukup pilih 1 VFX atmosfer (seperti prism flare) dan 1 VFX transisi penutup per scene supaya wajah model tetap jernih dan tajam.",
        ],
      },
    ],
  },
  {
    id: "blocking",
    number: "07",
    title: "Blocking & Performance",
    poster: "/posters/knowledge/07-blocking-performance.png",
    posterAlt: "Poster cheat sheet Blocking dan Performance",
    intro: [
      "Blocking adalah penempatan dan jalur gerak tubuh subjek di depan kamera, sedangkan Performance adalah ekspresi wajah, arah tatapan, sikap tubuh, serta gerak alami rambut dan pakaian. Pengarahan blocking yang tepat membuat model AI terlihat hidup, percaya diri, dan bebas dari glitch anatomi.",
    ],
    callout:
      "Kunci hasil AI video yang konsisten adalah memilih gerakan besar yang elegan (kepala, bahu, langkah, putaran tubuh, kibaran rambut dan kain) daripada gerakan jari yang rumit dekat kamera.",
    sections: [
      {
        heading: "Gerakan yang Aman & Kuat vs Gerakan Rawan Glitch",
        tables: [
          {
            headers: [
              "Kategori",
              "Contoh Gerakan",
              "Kenapa Efektif / Rawan",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "Aman & Kuat",
                  "Eye Contact & Head Tilt (tatapan langsung + miring kepala halus)",
                  "Wajah tetap stabil, karisma langsung terasa kuat",
                  "magnetic direct eye contact with an elegant subtle head tilt and soft smile",
                ],
                keyword:
                  "magnetic direct eye contact with an elegant subtle head tilt and soft smile",
                applyTarget: "blocking",
                applyId: "eye-contact",
              },
              {
                cells: [
                  "Aman & Kuat",
                  "Runway Walk (langkah percaya diri ke arah kamera)",
                  "Siluet tubuh, ayunan kain, dan rambut bergerak sangat natural",
                  "confident runway stride walking directly toward the camera, flowing hair",
                ],
                keyword:
                  "confident runway stride walking directly toward the camera, flowing hair",
                applyTarget: "blocking",
                applyId: "runway",
              },
              {
                cells: [
                  "Aman & Kuat",
                  "180 Degree Spin (putaran tubuh elegan)",
                  "Sangat dinamis, memicu kibaran rambut dan gaun yang sinematik",
                  "graceful 180-degree spin with layered hair and satin skirt flaring outward",
                ],
                keyword:
                  "graceful 180-degree spin with layered hair and satin skirt flaring outward",
                applyTarget: "blocking",
                applyId: "spin-180",
              },
              {
                cells: [
                  "Aman & Kuat",
                  "Over the Shoulder Glance (menoleh lewat bahu ke lensa)",
                  "Pose klasik iklan parfum & fashion, minim risiko distorsi tangan",
                  "poised three-quarter back view turning for an alluring over-the-shoulder glance",
                ],
                keyword:
                  "poised three-quarter back view turning for an alluring over-the-shoulder glance",
                applyTarget: "blocking",
                applyId: "shoulder-glance",
              },
              {
                cells: [
                  "Aman & Kuat",
                  "Hair Flip / Wind Motion (rambut dan kain tertiup angin halus)",
                  "Membuat shot yang tenang tetap terasa hidup dan mahal",
                  "gentle studio wind softly lifting her layered hair and silk fabric",
                ],
                keyword: "gentle studio wind softly lifting her layered hair and silk fabric",
                applyTarget: "blocking",
                applyId: "hair-flip",
              },
              {
                cells: [
                  "Rawan Glitch",
                  "Blow a Kiss / Finger Snap dekat lensa 14mm",
                  "Jari dekat lensa ultra wide sering melengkung atau jumlahnya berubah",
                  "Ganti dengan: playful subtle wink and confident smirk atau sharp shoulder pose",
                ],
                keyword: "playful subtle wink and confident smirk",
                applyTarget: "blocking",
                applyId: "wink-smirk",
              },
              {
                cells: [
                  "Rawan Glitch",
                  "Dua tangan memegang benda kecil rumit",
                  "Objek kecil mudah meleleh atau menyatu dengan jari",
                  "Ganti dengan: relaxed hands at her sides atau one hand resting cleanly on her hip",
                ],
                keyword: "relaxed hands at her sides",
                applyTarget: "blocking",
                applyId: "hands-sides",
              },
            ],
          },
        ],
      },
      {
        heading: "Tips Mengarahkan Ekspresi agar Tidak Kaku",
        bullets: [
          "Sebutkan satu perubahan ekspresi kecil (micro expression), misalnya dari tatapan tenang lalu berubah menjadi senyum tipis atau kedipan ringan (starts with calm direct eye contact, then shifts into a subtle confident smile).",
          "Manfaatkan gerak sekunder (Secondary Motion). Menyebutkan flowing layered hair, billowing satin fabric, atau subtle studio breeze memberi AI sinyal fisika yang bikin video terasa jauh lebih realistis.",
        ],
      },
    ],
  },
  {
    id: "sound",
    number: "08",
    title: "Sound Design & Music",
    intro: [
      'Audio sering kali menyumbang separuh dari "rasa" sebuah video. Musik mengatur emosi dan kecepatan detak jantung penonton, sedangkan Sound Effects (SFX) memberi bobot fisik pada setiap transisi seperti desiran kaca cair, dentuman bass, atau kilatan cahaya.',
    ],
    callout:
      "Untuk video fashion, lookbook, dan iklan pendek, selalu tambahkan instruksi no vocals, no lyrics agar model AI tidak menghasilkan suara nyanyian atau gumaman kata yang aneh.",
    sections: [
      {
        heading: "Panduan Genre & BPM Musik",
        tables: [
          {
            headers: [
              "Vibe Video",
              "Genre Musik",
              "Rentang BPM",
              "Rasa & Karakter",
              "Kata Kunci Prompt Inggris",
            ],
            rows: [
              {
                cells: [
                  "Dreamy, Ethereal & Fantasy",
                  "Ambient Synth Pop / Cinematic Strings",
                  "80 sampai 100 BPM",
                  "Lembut, melayang, magis, tenang",
                  "88 BPM dreamy ambient synth instrumental, airy pads, soft shimmer, no vocals",
                ],
                keyword:
                  "88 BPM dreamy ambient synth instrumental, airy pads, soft shimmer, no vocals",
                applyTarget: "music",
                applyId: "dreamy-ambient",
              },
              {
                cells: [
                  "Luxury & High Fashion",
                  "Minimalist Deep House / Sleek Electronic",
                  "110 sampai 120 BPM",
                  "Elegan, dewasa, seperti panggung Paris Fashion Week",
                  "116 BPM minimalist luxury runway deep house beat, crisp percussion, no vocals",
                ],
                keyword:
                  "116 BPM minimalist luxury runway deep house beat, crisp percussion, no vocals",
                applyTarget: "music",
                applyId: "luxury-house",
              },
              {
                cells: [
                  "K Pop Glossy & Y2K Pop",
                  "Jersey Club / Energetic Dance Pop",
                  "128 sampai 138 BPM",
                  "Lincah, adiktif, penuh hentakan sinkron",
                  "132 BPM instrumental Jersey Club dance-pop, punchy triplet kicks, deep sub-bass, no vocals",
                ],
                keyword:
                  "132 BPM instrumental Jersey Club dance-pop, punchy triplet kicks, deep sub-bass, no vocals",
                applyTarget: "music",
                applyId: "jersey-club",
              },
              {
                cells: [
                  "Cyberpunk, Dark & Avant Garde",
                  "Dark Techno / Industrial Bass",
                  "125 sampai 140 BPM",
                  "Tegas, futuristik, gelap, bertenaga",
                  "134 BPM dark futuristic techno instrumental, metallic synths, heavy bass pulse, no vocals",
                ],
                keyword:
                  "134 BPM dark futuristic techno instrumental, metallic synths, heavy bass pulse, no vocals",
                applyTarget: "music",
                applyId: "dark-techno",
              },
            ],
          },
        ],
      },
      {
        heading: "Katalog SFX Transisi & Atmosfer",
        tables: [
          {
            headers: ["Jenis SFX", "Fungsi di Video", "Kata Kunci Prompt Inggris"],
            rows: [
              {
                cells: [
                  "Metallic Riser",
                  "Membangun ketegangan sepersekian detik sebelum pergantian scene",
                  "metallic electronic riser building into the transition",
                ],
                keyword: "metallic electronic riser building into the transition",
                applyTarget: "sfx",
                applyId: "metallic-riser",
              },
              {
                cells: [
                  "Whoosh / Whip Swish",
                  "Memberi bobot pada gerakan whip pan atau kamera cepat",
                  "crisp airy whoosh sound synced to camera whip-pan",
                ],
                keyword: "crisp airy whoosh sound synced to camera whip-pan",
                applyTarget: "sfx",
                applyId: "whoosh",
              },
              {
                cells: [
                  "Sub Bass Drop / Impact",
                  "Hentakan berat saat pose klimaks atau layar berubah hitam",
                  "deep booming sub-bass impact on the final beat",
                ],
                keyword: "deep booming sub-bass impact on the final beat",
                applyTarget: "sfx",
                applyId: "sub-bass",
              },
              {
                cells: [
                  "Shutter Clap",
                  "Bunyi jepretan kamera fashion yang ritmis",
                  "rhythmic camera shutter claps layered over the beat",
                ],
                keyword: "rhythmic camera shutter claps layered over the beat",
                applyTarget: "sfx",
                applyId: "shutter-clap",
              },
              {
                cells: [
                  "Glass / Mirror Shatter",
                  "Efek suara tajam untuk transisi pecahan cermin krom",
                  "crisp crystalline glass shatter synced to mirror shards",
                ],
                keyword: "crisp crystalline glass shatter synced to mirror shards",
                applyTarget: "sfx",
                applyId: "glass-shatter",
              },
              {
                cells: [
                  "Liquid Morph / Splash",
                  "Efek suara halus untuk transisi kaca cair atau merkuri",
                  "glossy fluid morphing splash sound effect",
                ],
                keyword: "glossy fluid morphing splash sound effect",
                applyTarget: "sfx",
                applyId: "liquid-morph",
              },
            ],
          },
        ],
      },
      {
        heading: "Checklist Audio Cepat Sebelum Render",
        bullets: [
          "Sudah sebutkan BPM atau tempo (slow, mid-tempo, 132 BPM).",
          "Sudah sebutkan genre & instrumen utama (misal punchy kicks, crisp claps, deep sub-bass).",
          "Sudah sebutkan instrumental only, no vocals, no lyrics.",
          "Sudah sinkronkan transisi visual dengan beat (all visual transitions and poses synchronized with the music).",
        ],
      },
    ],
  },
];

export function knowledgeSearchText(module: KnowledgeModule) {
  const chunks = [
    module.number,
    module.title,
    module.callout,
    module.note ?? "",
    ...module.intro,
    ...module.sections.flatMap((section) => [
      section.heading ?? "",
      ...(section.paragraphs ?? []),
      ...(section.bullets ?? []),
      ...(section.numbered ?? []),
      section.code ?? "",
      ...(section.tables ?? []).flatMap((table) => [
        table.title ?? "",
        ...table.headers,
        ...table.rows.flatMap((row) => row.cells),
      ]),
    ]),
  ];
  return chunks.join(" ").toLowerCase();
}
