// app/lib/reading/scenes/d.ts
// Scenes for studies 40–52 (not 49, the old-songs study, which another
// task is finishing): UFC upsets, words of chance, girls in chess, repair
// cafés, baby names, recipe stars, nutrition, HDL, game films, IKEA sofas,
// hospitals and paternity leave. Every number is one the study states;
// the two simulations say what they assume.
import type { Scene } from "../types";
import type { SceneSet } from "./index";

type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);
const both = (url: string, make: (l: L) => Scene) => ({ id: { [url]: make("id") }, en: { [url]: make("en") } });

// 40 ── UFC: is the gap just luck?
const ufc = (l: L): Scene => ({
  kind: "sample",
  icon: "glove",
  title: t(l, "Kalau odds benar, underdog besar menang 19,5%. Jalankan 1.309 laga dan lihat apakah 14,6% bisa muncul karena kebetulan", "If the odds were right, big underdogs win 19.5%. Run 1,309 fights and see whether 14.6% can happen by chance"),
  alt: t(l,
    "Simulasi laga di mana underdog besar menang tepat 19,5% kali, sesuai harga odds. Pembaca memilih 50, 200 atau 1.309 laga dan menjalankannya berulang. Dengan 1.309 laga, hasilnya hampir selalu di antara 17% dan 22%, jauh dari 14,6% yang benar-benar terjadi.",
    "A simulation where big underdogs win exactly 19.5% of the time, as the odds price them. The reader picks 50, 200 or 1,309 fights and runs it again and again. At 1,309 fights the result almost always lands between 17% and 22%, far from the 14.6% that really happened."),
  source: t(l, "Simulasi di peramban. 19,5% adalah 255 kemenangan yang dijanjikan odds dari 1.309 laga UFC 2010–2026 dengan underdog berpeluang 25% atau kurang.", "A simulation in your browser. 19.5% is the 255 wins the odds promised in 1,309 UFC fights from 2010–2026 with an underdog at 25% or less."),
  outcomes: [
    { label: t(l, "Underdog menang", "Underdog wins"), p: 0.195, tone: "point" },
    { label: t(l, "Favorit menang", "Favourite wins"), p: 0.805, tone: "grey" },
  ],
  sizes: [50, 200, 1309],
  truth: { value: 19.5, label: t(l, "Harga odds 19,5%", "Odds price 19.5%") },
  range: [0, 40],
  explain: t(l,
    "Dengan 50 laga, 14% atau bahkan 10% sering muncul dari keberuntungan saja. Dengan 1.309 laga, hampir tidak pernah. Kenyataannya underdog besar menang 191 kali, 14,6%. Selisih itu terlalu besar untuk disebut kebetulan: harganya memang terlalu murah.",
    "With 50 fights, 14% or even 10% often turns up from luck alone. With 1,309, almost never. In reality big underdogs won 191 times, 14.6%. That gap is too big to be chance: the price really is too generous."),
});

// 41 ── Words of chance
const words = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "person",
  title: t(l, "Seratus orang diminta mengubah kata peluang menjadi angka", "A hundred people are asked to turn a word of chance into a number"),
  alt: t(l,
    "Seratus orang. Untuk realistic possibility, yang di kamus intelijen Inggris berarti 40 sampai 49%: 11 memberi angka yang pas, 64 memberi angka di atas 50%, 25 lainnya. Untuk likely dan probable, yang di kamus sama: 42 menganggap likely lebih besar, 36 probable lebih besar, 22 sama.",
    "A hundred people. For realistic possibility, which the UK intelligence yardstick defines as 40 to 49%: 11 give a matching number, 64 give a number above 50%, 25 something else. For likely and probable, which the yardstick treats as equal: 42 rate likely higher, 36 probable higher, 22 the same."),
  source: t(l, "Sumber: kuis 5.174 responden dan PHIA Probability Yardstick 2025, seperti di studi ini.", "Source: a quiz of 5,174 respondents and the PHIA Probability Yardstick 2025, as in this study."),
  unit: t(l, "Satu gambar = satu dari setiap 100 orang", "One picture = one in every 100 people"),
  steps: [
    { text: t(l, "Kata \"realistic possibility\" resminya berarti 40 sampai 49%. Hanya 11 dari 100 orang memberi angka di rentang itu. 64 justru membacanya di atas 50%.", "\"Realistic possibility\" officially means 40 to 49%. Only 11 of 100 people give a number in that range. 64 read it as above 50%."),
      groups: [{ n: 11, tone: "green", label: t(l, "Pas dengan kamus, 11%", "Matches the yardstick, 11%") }, { n: 64, tone: "point", label: t(l, "Di atas 50%, 64%", "Above 50%, 64%") }, { n: 25, tone: "grey", label: t(l, "Lainnya", "Other") }] },
    { text: t(l, "\"Likely\" dan \"probable\" dianggap sama oleh kamus. Hanya 22 dari 100 orang memberi angka yang sama. Urutan kata bisa diandalkan hanya kalau dua kata berjauhan.", "The yardstick treats \"likely\" and \"probable\" as equal. Only 22 of 100 people give them the same number. Word order is reliable only when the words are far apart."),
      groups: [{ n: 42, tone: "point", label: t(l, "Likely lebih besar, 42%", "Likely higher, 42%"), icon: "chat" }, { n: 36, tone: "second", label: t(l, "Probable lebih besar, 36%", "Probable higher, 36%"), icon: "chat" }, { n: 22, tone: "green", label: t(l, "Sama, 22%", "Same, 22%"), icon: "chat" }] },
  ],
});

// 42 ── Chess: the girls who leave
const chess = (l: L): Scene => ({
  kind: "whatif",
  title: t(l, "Geser umur pemain: berapa bagian perempuan di antara pecatur ber-rating?", "Slide the players' age: what share of rated chess players are women?"),
  alt: t(l,
    "Penggeser umur dari 7 sampai 32 tahun. Bagian perempuan di antara pemain ber-rating FIDE: 19% di umur 5–9 dan 10–14, 16% di 15–19, 12% di 20–24, 9% di 25–29, 8% di 30–34.",
    "An age slider from 7 to 32. Women's share of FIDE-rated players: 19% at ages 5–9 and 10–14, 16% at 15–19, 12% at 20–24, 9% at 25–29, 8% at 30–34."),
  source: t(l, "Sumber: daftar rating FIDE September 2025, 203.191 pemain, seperti di studi ini. Setiap kelompok umur diletakkan di tengahnya; titik antara diperkirakan dengan garis lurus.", "Source: the FIDE rating list, September 2025, 203,191 players, as in this study. Each age band sits at its middle; points between are straight-line estimates."),
  input: { label: t(l, "Umur pemain", "Players' age"), min: 7, max: 32, step: 1, start: 7, unit: "age" },
  outputs: [
    { label: t(l, "Perempuan di antara pemain ber-rating", "Women among rated players"), unit: "pct0", tone: "point", max: 20,
      table: [[7, 19], [12, 19], [17, 16], [22, 12], [27, 9], [32, 8]] },
  ],
  say: [
    { upTo: 13, text: t(l, "Umur {x}: hampir satu dari lima pemain perempuan. Jaraknya belum terbentuk.", "Age {x}: almost one player in five is a girl. The gap has not formed yet.") },
    { upTo: 22, text: t(l, "Umur {x}: tinggal {0}. Anak perempuan mulai berhenti di usia remaja.", "Age {x}: down to {0}. Girls start leaving in their teens.") },
    { upTo: 32, text: t(l, "Umur {x}: hanya {0}. Kolam pemain perempuan menyusut, lalu kita menyebut hasilnya bakat.", "Age {x}: only {0}. The pool of women shrinks, then we call the result talent.") },
  ],
});

// 43 ── Repair cafés
const repair = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "wrench",
  title: t(l, "Seratus barang rusak dibawa ke Repair Café. Berapa yang hidup lagi?", "A hundred broken things go to a Repair Café. How many live again?"),
  alt: t(l,
    "Seratus kunci. 63 berhasil diperbaiki, 13 sebagian, 24 gagal. Dari setiap 100 kegagalan: 33 rusak parah, 34 suku cadang, 14 kerusakan tidak ditemukan, 19 tidak bisa dibuka atau kurang waktu, alat dan informasi.",
    "A hundred wrenches. 63 fixed, 13 partly, 24 failed. Of every 100 failures: 33 too badly broken, 34 spare parts, 14 fault not found, 19 could not be opened or lacked time, tools or information."),
  source: t(l, "Sumber: 178.746 percobaan perbaikan di Repair Café, seperti di studi ini.", "Source: 178,746 repair attempts at Repair Cafés, as in this study."),
  unit: t(l, "Satu kunci = satu dari setiap 100 barang", "One wrench = one in every 100 items"),
  steps: [
    { text: t(l, "Dari 100 barang, 63 berhasil diperbaiki dan 13 sebagian.", "Of 100 items, 63 are fixed and 13 partly."),
      groups: [{ n: 63, tone: "green", label: t(l, "Berhasil, 63%", "Fixed, 63%") }, { n: 13, tone: "second", label: t(l, "Sebagian, 13%", "Partly, 13%") }, { n: 24, tone: "grey", label: t(l, "Gagal, 24%", "Failed, 24%") }] },
    { text: t(l, "Sekarang buka yang gagal. Hanya sepertiganya yang memang rusak parah. Sisanya tersandung suku cadang, kerusakan yang tidak ketemu, casing yang tidak bisa dibuka, atau waktu dan alat.", "Now open up the failures. Only a third were truly beyond repair. The rest tripped on spare parts, a fault nobody found, a case that would not open, or time and tools."),
      groups: [{ n: 33, tone: "dark", label: t(l, "Rusak parah, 33", "Beyond repair, 33") }, { n: 34, tone: "point", label: t(l, "Suku cadang, 34", "Spare parts, 34") }, { n: 14, tone: "second", label: t(l, "Kerusakan tidak ditemukan, 14", "Fault not found, 14") }, { n: 19, tone: "grey", label: t(l, "Tidak bisa dibuka, waktu, alat, informasi, 19", "Could not open, time, tools, information, 19") }] },
  ],
});

// 44 ── Baby names
const names = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "baby",
  title: t(l, "Dari setiap 100 bayi di Inggris dan Wales, berapa yang memakai nama 100 besar?", "Of every 100 babies in England and Wales, how many get a top-100 name?"),
  alt: t(l,
    "Seratus bayi. 1996: 71 memakai salah satu nama 100 besar. 2024: 44.",
    "A hundred babies. 1996: 71 got one of the top 100 names. 2024: 44."),
  source: t(l, "Sumber: data nama bayi Inggris dan Wales 1996–2024, seperti di studi ini.", "Source: baby names data for England and Wales, 1996–2024, as in this study."),
  unit: t(l, "Satu gambar = satu dari setiap 100 bayi", "One picture = one in every 100 babies"),
  steps: [
    { text: t(l, "1996: 71 dari 100 bayi diberi nama yang ada di daftar 100 besar.", "1996: 71 of 100 babies were given a name from the top 100."),
      groups: [{ n: 71, tone: "point", label: t(l, "Nama 100 besar, 71%", "Top-100 name, 71%") }, { n: 29, tone: "grey", label: t(l, "Nama lain", "Other names") }] },
    { text: t(l, "2024: 44. Orang tua makin menghindari nama pasaran. Pergeseran ini jauh lebih besar dari efek serial mana pun.", "2024: 44. Parents keep steering away from common names. This shift is far bigger than any TV show's effect."),
      groups: [{ n: 44, tone: "point", label: t(l, "Nama 100 besar, 44%", "Top-100 name, 44%") }, { n: 56, tone: "grey", label: t(l, "Nama lain", "Other names") }] },
  ],
});

// 45 ── Recipe stars: few raters, perfect scores
const stars = (l: L): Scene => ({
  kind: "sample",
  icon: "star",
  title: t(l, "Satu resep yang rata-rata sebenarnya 4,6 bintang. Minta beberapa orang menilainya", "One recipe that really averages 4.6 stars. Ask a few people to rate it"),
  alt: t(l,
    "Simulasi resep rekaan: setiap penilai memberi 5 bintang dengan peluang 70%, 4 bintang 20%, 3 bintang 10%, jadi rata-rata sebenarnya 4,6. Pembaca memilih 3, 10, 50 atau 250 penilai dan menjalankannya berulang. Dengan 3 penilai, rata-rata 5,0 sering muncul; dengan 250 tidak pernah.",
    "A simulation of a made-up recipe: each rater gives 5 stars with a 70% chance, 4 stars 20%, 3 stars 10%, so the true average is 4.6. The reader picks 3, 10, 50 or 250 raters and runs it again and again. With 3 raters a 5.0 average turns up often; with 250, never."),
  source: t(l, "Simulasi di peramban dengan resep rekaan. Pola nyatanya dari 13.454 resep Allrecipes di studi ini.", "A simulation in your browser with a made-up recipe. The real pattern comes from 13,454 Allrecipes recipes in this study."),
  outcomes: [
    { label: t(l, "5 bintang", "5 stars"), p: 0.7, tone: "point", value: 5 },
    { label: t(l, "4 bintang", "4 stars"), p: 0.2, tone: "second", value: 4 },
    { label: t(l, "3 bintang", "3 stars"), p: 0.1, tone: "grey", value: 3 },
  ],
  sizes: [3, 10, 50, 250],
  truth: { value: 4.6, label: t(l, "Sebenarnya 4,6", "Really 4.6") },
  range: [3.5, 5],
  explain: t(l,
    "Dengan 3 penilai, sekitar sepertiga percobaan berakhir di 5,0 sempurna. Dengan 250, titiknya menempel di 4,6. Di Allrecipes, 38% resep dengan 1–4 penilai berbintang persis 5,0, dan tidak satu pun dari resep dengan 250 penilai ke atas.",
    "With 3 raters, about a third of runs end at a perfect 5.0. With 250, the dots hug 4.6. On Allrecipes, 38% of recipes with 1–4 raters show exactly 5.0, and none of those with 250 or more."),
});

// 46 ── Enough food, not enough growth
const growth = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "person",
  title: t(l, "Makanannya sudah cukup. Kenapa anaknya belum cukup tumbuh?", "There is enough food now. Why are the children not growing enough?"),
  alt: t(l,
    "Seratus orang. 2007: 18 kurang makan. 2022–2024: 6. Lalu 100 balita pada 2024: 23 stunting, padahal negara lain dengan tingkat kurang makan seperti Indonesia rata-rata sekitar 12.",
    "A hundred people. 2007: 18 undernourished. 2022–2024: 6. Then 100 children under five in 2024: 23 stunted, where other countries with Indonesia's level of undernourishment average about 12."),
  source: t(l, "Sumber: indikator pangan FAO, tren 136 negara, seperti di studi ini. Stunting 22,6% dibulatkan.", "Source: FAO food indicators and the trend across 136 countries, as in this study. Stunting of 22.6% rounded."),
  unit: t(l, "Satu gambar = satu dari setiap 100 orang", "One picture = one in every 100 people"),
  steps: [
    { text: t(l, "2007: 18 dari 100 orang Indonesia kurang makan.", "2007: 18 of 100 Indonesians were undernourished."),
      groups: [{ n: 18, tone: "point", label: t(l, "Kurang makan, 18%", "Undernourished, 18%") }, { n: 82, tone: "grey", label: t(l, "Cukup makan", "Enough food") }] },
    { text: t(l, "2022–2024: tinggal 6. Jumlah makanan sudah jauh membaik.", "2022–2024: down to 6. The amount of food has improved a lot."),
      groups: [{ n: 6, tone: "point", label: t(l, "Kurang makan, 6,3%", "Undernourished, 6.3%") }, { n: 94, tone: "grey", label: t(l, "Cukup makan", "Enough food") }] },
    { text: t(l, "Tapi dari 100 balita, 23 masih stunting. Negara dengan tingkat kurang makan serupa rata-rata sekitar 12. Sisanya bukan soal jumlah makanan, tapi isi piring, air bersih dan anemia ibu.", "Yet of 100 young children, 23 are still stunted. Countries with similar undernourishment average about 12. The rest is not about how much food, but what is on the plate, clean water and mothers' anemia."),
      groups: [{ n: 12, tone: "second", label: t(l, "Sesuai tren negara lain, sekitar 12", "In line with other countries, about 12"), icon: "baby" }, { n: 11, tone: "point", label: t(l, "Kelebihan Indonesia, sekitar 11", "Indonesia's excess, about 11"), icon: "baby" }, { n: 77, tone: "grey", label: t(l, "Tumbuh normal", "Growing normally"), icon: "baby" }] },
  ],
});

// 47 ── HDL: the smile
const hdl = (l: L): Scene => ({
  kind: "whatif",
  title: t(l, "Geser kadar HDL: makin tinggi tidak selalu makin aman", "Slide the HDL level: higher is not always safer"),
  alt: t(l,
    "Penggeser HDL dari 25 sampai 105 mg/dL. Laju kematian dibanding orang dengan HDL 55–59, setelah umur dan jenis kelamin disamakan: 1,51 kali di bawah 30, 1,44 kali di 30–34, 1,11 kali di 90–99, 1,38 kali di 100 ke atas.",
    "An HDL slider from 25 to 105 mg/dL. Death rate compared with people at HDL 55–59, after matching age and sex: 1.51 times below 30, 1.44 times at 30–34, 1.11 times at 90–99, 1.38 times at 100 and above."),
  source: t(l, "Sumber: 49.041 orang dewasa di survei NHANES, diikuti sampai 2019, seperti di studi ini. Setiap kelompok diletakkan di tengahnya; titik antara diperkirakan dengan garis lurus. Bukan nasihat medis.", "Source: 49,041 adults in the NHANES survey, followed to 2019, as in this study. Each group sits at its middle; points between are straight-line estimates. Not medical advice."),
  input: { label: t(l, "HDL (mg/dL)", "HDL (mg/dL)"), min: 25, max: 105, step: 5, start: 55, unit: "num0" },
  outputs: [
    { label: t(l, "Laju kematian dibanding HDL 55–59", "Death rate compared with HDL 55–59"), unit: "times", tone: "second", max: 1.6,
      table: [[25, 1.51], [32, 1.44], [57, 1.0], [95, 1.11], [105, 1.38]] },
  ],
  say: [
    { upTo: 40, text: t(l, "HDL rendah: laju kematian {0} kelompok pembanding. Ini bagian cerita yang sudah kita kenal.", "Low HDL: the death rate is {0} the comparison group. This is the part of the story we already know.") },
    { upTo: 90, text: t(l, "Di tengah, sekitar {0}. Ini daerah yang paling aman di data ini.", "In the middle, about {0}. This is the safest range in this data.") },
    { upTo: 105, text: t(l, "HDL sangat tinggi: naik lagi ke {0}. Kelebihannya bukan dari jantung, melainkan sebab lain.", "Very high HDL: back up to {0}. The excess is not from the heart, but from other causes.") },
  ],
});

// 48 ── Game films: audiences break the curse
const games = (l: L): Scene => ({
  kind: "icons",
  world: "cinema",
  icon: "coin",
  title: t(l, "Untuk setiap 10 koin anggaran film game, berapa yang kembali dari bioskop?", "For every 10 coins a game film costs, how many come back from cinemas?"),
  alt: t(l,
    "Koin per 10 koin anggaran, menurut nilai CinemaScore dari penonton malam pembukaan. D+ ke bawah: 5. C sampai C+: 22. B+: 29. A- ke atas: 45.",
    "Coins back per 10 coins of budget, by the CinemaScore grade from opening-night audiences. D+ or below: 5. C to C+: 22. B+: 29. A- or above: 45."),
  source: t(l, "Sumber: 59 film adaptasi video game, box office dibagi anggaran, seperti di studi ini.", "Source: 59 video game films, box office divided by budget, as in this study."),
  unit: t(l, "Satu koin = sepersepuluh anggaran film", "One coin = a tenth of the film's budget"),
  steps: [
    { text: t(l, "Nilai penonton D+ ke bawah: dari 10 koin anggaran, hanya 5 yang kembali.", "Audience grade D+ or below: of 10 coins of budget, only 5 come back."),
      groups: [{ n: 5, tone: "point", label: t(l, "Kembali 0,5×", "Back 0.5×") }, { n: 5, tone: "ghost", label: t(l, "Anggaran yang hilang", "Budget lost") }] },
    { text: t(l, "Nilai C sampai C+: 22 koin.", "Grade C to C+: 22 coins."),
      groups: [{ n: 22, tone: "point", label: t(l, "Kembali 2,2×", "Back 2.2×") }] },
    { text: t(l, "Nilai B+: 29 koin.", "Grade B+: 29 coins."),
      groups: [{ n: 29, tone: "point", label: t(l, "Kembali 2,9×", "Back 2.9×") }] },
    { text: t(l, "Nilai A- ke atas: 45 koin. Nilai penonton menjelaskan 44% perbedaan untung. Skor kritikus hanya 14%.", "Grade A- or above: 45 coins. Audience grades explain 44% of the difference in profit. Critics' scores explain 14%."),
      groups: [{ n: 45, tone: "green", label: t(l, "Kembali 4,5×", "Back 4.5×") }] },
  ],
});

// 50 ── IKEA: days of income for one sofa
const ikea = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "sun",
  cols: 10,
  title: t(l, "Berapa hari kerja untuk membeli sofa KLIPPAN yang sama?", "How many days of income for the same KLIPPAN sofa?"),
  alt: t(l,
    "Satu matahari = satu hari pendapatan rata-rata. Swiss: 1 (1,2 hari). Filipina: 28 (27,9 hari). Mesir: 63 (63,4 hari).",
    "One sun = one day of average income. Switzerland: 1 (1.2 days). Philippines: 28 (27.9 days). Egypt: 63 (63.4 days)."),
  source: t(l, "Sumber: harga sofa KLIPPAN dua dudukan di 50 negara pada 28 September 2026 dan pendapatan per kapita, seperti di studi ini.", "Source: two-seat KLIPPAN sofa prices in 50 countries on 28 September 2026 and income per person, as in this study."),
  unit: t(l, "Satu matahari = satu hari pendapatan rata-rata", "One sun = one day of average income"),
  steps: [
    { text: t(l, "Swiss: sofa ini seharga 1,2 hari pendapatan.", "Switzerland: this sofa costs 1.2 days of income."),
      groups: [{ n: 1, tone: "green", label: t(l, "Swiss, 1,2 hari", "Switzerland, 1.2 days") }] },
    { text: t(l, "Filipina: sekitar 300 dolar, termasuk yang termurah dalam dolar. Tapi itu hampir sebulan pendapatan.", "Philippines: about 300 dollars, among the cheapest in dollars. But that is almost a month of income."),
      groups: [{ n: 28, tone: "second", label: t(l, "Filipina, 27,9 hari", "Philippines, 27.9 days") }] },
    { text: t(l, "Mesir: lebih dari dua bulan. Murahnya IKEA hanya terasa di negara kaya.", "Egypt: more than two months. IKEA only feels cheap in rich countries."),
      groups: [{ n: 63, tone: "point", label: t(l, "Mesir, 63,4 hari", "Egypt, 63.4 days") }] },
  ],
});

// 51 ── Hospitals: close, but shared
const hospital = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "person",
  cols: 10,
  title: t(l, "Satu rumah sakit, dan semua orang yang tinggal paling jauh 1 km darinya", "One hospital, and everyone living within 1 km of it"),
  alt: t(l,
    "Satu gambar orang = 1.000 tetangga dalam radius 1 km per rumah sakit, median. Kota negara kaya: 4 (4.400). Kota negara berpendapatan rendah: 16 (15.600). Palembang: 29 (29.000). Yogyakarta: 8 (7.800).",
    "One person = 1,000 neighbours within 1 km per hospital, median. Cities in rich countries: 4 (4,400). Low-income countries: 16 (15,600). Palembang: 29 (29,000). Yogyakarta: 8 (7,800)."),
  source: t(l, "Sumber: 6.237 kota dengan paling sedikit dua rumah sakit tercatat, seperti di studi ini. Dibulatkan ke 1.000 terdekat.", "Source: 6,237 cities with at least two recorded hospitals, as in this study. Rounded to the nearest 1,000."),
  unit: t(l, "Satu orang = 1.000 tetangga", "One person = 1,000 neighbours"),
  steps: [
    { text: t(l, "Kota di negara kaya: satu rumah sakit untuk sekitar 4.400 orang di sekitarnya.", "A city in a rich country: one hospital for about 4,400 people nearby."),
      groups: [{ n: 1, tone: "green", label: t(l, "Rumah sakit", "Hospital"), icon: "hospital" }, { n: 4, tone: "grey", label: t(l, "4.400 tetangga", "4,400 neighbours") }] },
    { text: t(l, "Kota di negara berpendapatan rendah: lebih banyak orang tinggal dekat rumah sakit, tapi satu rumah sakit dibagi untuk 15.600 orang.", "A city in a low-income country: more people live near a hospital, but one hospital is shared by 15,600."),
      groups: [{ n: 1, tone: "green", label: t(l, "Rumah sakit", "Hospital"), icon: "hospital" }, { n: 16, tone: "second", label: t(l, "15.600 tetangga", "15,600 neighbours") }] },
    { text: t(l, "Palembang: 29.000. Dekat belum tentu berarti gampang berobat.", "Palembang: 29,000. Close does not always mean easy to get care."),
      groups: [{ n: 1, tone: "green", label: t(l, "Rumah sakit", "Hospital"), icon: "hospital" }, { n: 29, tone: "point", label: t(l, "29.000 tetangga", "29,000 neighbours") }] },
    { text: t(l, "Yogyakarta: 7.800, paling ringan di antara kota besar Indonesia di data ini.", "Yogyakarta: 7,800, the lightest load among the big Indonesian cities in this data."),
      groups: [{ n: 1, tone: "green", label: t(l, "Rumah sakit", "Hospital"), icon: "hospital" }, { n: 8, tone: "grey", label: t(l, "7.800 tetangga", "7,800 neighbours") }] },
  ],
});

// 52 ── Paternity leave
const leave = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "clock",
  cols: 10,
  title: t(l, "Minggu cuti ibu dan minggu yang hanya bisa dipakai ayah", "Weeks of leave for mothers, and weeks only fathers can use"),
  alt: t(l,
    "Satu jam = satu minggu. Median 21 negara Eropa, 2018: ibu 16, ayah 2. 2023: ibu 16, ayah 14,5. Indonesia: ibu 13, ayah 2 hari, kurang dari satu gambar.",
    "One clock = one week. Median of 21 European countries, 2018: mothers 16, fathers 2. 2023: mothers 16, fathers 14.5. Indonesia: mothers 13, fathers 2 days, less than one clock."),
  source: t(l, "Sumber: aturan cuti di 21 negara Eropa 1970–2024 dan UU 4/2024, seperti di studi ini.", "Source: leave rules in 21 European countries, 1970–2024, and Law 4/2024, as in this study."),
  unit: t(l, "Satu jam = satu minggu", "One clock = one week"),
  steps: [
    { text: t(l, "Eropa, 2018: ibu 16 minggu, ayah hanya 2.", "Europe, 2018: mothers 16 weeks, fathers only 2."),
      groups: [{ n: 16, tone: "second", label: t(l, "Ibu, 16 minggu", "Mothers, 16 weeks") }, { n: 2, tone: "point", label: t(l, "Khusus ayah, 2 minggu", "Fathers only, 2 weeks") }] },
    { text: t(l, "2023, setelah Uni Eropa mewajibkan jatah ayah: 14,5 minggu. Kebiasaan tidak berubah sendiri. Aturannya yang berubah.", "2023, after the EU required a father's share: 14.5 weeks. Habits did not change by themselves. The rules did."),
      groups: [{ n: 16, tone: "second", label: t(l, "Ibu, 16 minggu", "Mothers, 16 weeks") }, { n: 15, tone: "point", label: t(l, "Khusus ayah, 14,5 minggu", "Fathers only, 14.5 weeks") }] },
    { text: t(l, "Indonesia: ibu 3 bulan, ayah 2 hari. Tidak sampai satu gambar.", "Indonesia: mothers 3 months, fathers 2 days. Not even one clock."),
      groups: [{ n: 13, tone: "second", label: t(l, "Ibu, 13 minggu", "Mothers, 13 weeks") }, { n: 0, tone: "point", label: t(l, "Ayah, 2 hari", "Fathers, 2 days") }] },
  ],
});

export const SCENES_D: SceneSet = {
  "kejutan-besar-di-ufc-lebih-jarang-daripada-harga-taruhannya": both("/work/ufc-kejutan/per-seratus.png", ufc),
  "kata-mungkin-tidak-punya-angka-yang-disepakati": both("/work/kata-peluang/realistic-possibility.png", words),
  "anak-perempuan-berhenti-main-catur-lalu-kita-sebut-itu-bakat": both("/work/catur-perempuan/piramida.png", chess),
  "barang-rusak-lebih-sering-bisa-hidup-lagi-dari-yang-kita-kira": both("/work/servis-barang/alasan-gagal.png", repair),
  "serial-tv-tidak-menciptakan-nama-bayi-ia-cuma-menumpang": both("/work/nama-bayi/makin-beragam.png", names),
  "bintang-5-0-biasanya-berarti-belum-banyak-yang-mencoba": both("/work/bintang-resep/corong.png", stars),
  "indonesia-sudah-cukup-makan-tapi-anaknya-belum-cukup-tumbuh": both("/work/gizi-indonesia/antarnegara.png", growth),
  "kolesterol-baik-juga-punya-batas": both("/work/kolesterol-baik/senyum.png", hdl),
  "kutukan-film-game-dipatahkan-penonton-bukan-kritikus": both("/work/film-game/nilai-penonton.png", games),
  "sofa-ikea-murah-cuma-di-negara-kaya": both("/work/sofa-ikea/hari-pendapatan.png", ikea),
  "rumah-sakit-dekat-rumah-belum-tentu-berarti-gampang-berobat": both("/work/rumah-sakit/padat-dibagi.png", hospital),
  "cuti-ayah-di-eropa-lahir-dari-aturan-bukan-dari-kebiasaan": both("/work/cuti-ayah/ibu-ayah.png", leave),
};
