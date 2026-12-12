// app/lib/reading/stories/batch4.ts
// Scrolling stories for batch 4 of the deeper studies (Dec 2026): the four
// catalog studies on running shoes, Citi Bike weather, 100-mile ultras and
// Olympic hosts. Each hangs on a picture the study already has, so it shows
// as soon as the site deploys, with no Studio step. Every number is one the
// study's own text states and sources (running shoes: shoes-figures.json).
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };
type L = "id" | "en";
type Pts = [number, number][];

const SHOE_INDEX = "/work/running-shoes/revenue-index.png";
const BIKE_RAIN = "/work/citibike-weather/rain-effect.png";
const ULTRA_RANK = "/work/ultra-100-mil/gap-by-rank.png";
const HOST_SAME = "/work/olimpiade-tuan-rumah/same-events.png";

// ── Running shoes ───────────────────────────────────────────────────────
// Index of sales (fiscal 2020 = 100), gross margin and direct share, from
// the companies' annual results as gathered in shoes-figures.json.
const shoeIndex = (): { key: string; label: string; color: string; points: Pts }[] => [
  { key: "hoka", label: "Hoka", color: INK.second,
    points: [[2020, 100], [2021, 162], [2022, 253], [2023, 401], [2024, 512], [2025, 633], [2026, 734]] },
  { key: "on", label: "On", color: INK.green,
    points: [[2020, 100], [2021, 170], [2022, 287], [2023, 421], [2024, 545], [2025, 709]] },
  { key: "nike", label: "Nike", color: INK.point,
    points: [[2020, 100], [2021, 119], [2022, 125], [2023, 137], [2024, 137], [2025, 124], [2026, 124]] },
];
const shoeMargin = (l: L) => [
  { key: "on", label: l === "id" ? "On (2025)" : "On (2025)", value: 62.8, color: INK.green },
  { key: "deckers", label: l === "id" ? "Deckers (TF 2026)" : "Deckers (FY 2026)", value: 57.7, color: INK.second },
  { key: "nike", label: l === "id" ? "Nike (TF 2026)" : "Nike (FY 2026)", value: 42.9 },
];
const shoeDirect = (): { key: string; label: string; color: string; points: Pts }[] => [
  { key: "nike", label: "Nike", color: INK.point,
    points: [[2019, 31.6], [2020, 34.8], [2021, 38.7], [2022, 42.2], [2023, 43.7], [2024, 43.7], [2025, 42.1], [2026, 39.2]] },
  { key: "deckers", label: "Deckers", color: INK.second,
    points: [[2020, 34.6], [2021, 41.9], [2022, 38.5], [2023, 40.4], [2024, 43.3], [2025, 42.7], [2026, 41.4]] },
  { key: "on", label: "On", color: INK.green,
    points: [[2020, 37.7], [2021, 38.1], [2022, 36.4], [2023, 37.5], [2024, 40.7], [2025, 41.8]] },
];

const shoes: ByLang = {
  id: {
    [SHOE_INDEX]: {
      title: "Siapa yang tumbuh, dan siapa yang membuka jalannya?",
      alt: "Cerita bergulir tiga grafik. Garis indeks penjualan dengan tahun fiskal 2020 sama dengan 100: Hoka 734 pada 2026, On 709 pada 2025, Nike 137 pada 2024 dan 124 pada 2026. Batang margin kotor: On 62,8%, Deckers 57,7%, Nike 42,9%. Garis porsi penjualan langsung: Nike 31,6% pada 2019, 43,7% pada 2023 dan 39,2% pada 2026; Deckers dan On sekitar 40%.",
      source: "Sumber: rilis hasil tahunan Nike, Deckers Brands dan On Holding (SEC EDGAR dan situs investor On). Indeks: tahun fiskal 2020 = 100, dalam tahun fiskal masing-masing perusahaan.",
      views: [
        { kind: "lines", series: shoeIndex(), unit: "count", yMin: 0, yMax: 800 },
        { kind: "bars", items: shoeMargin("id"), unit: "pct", max: 70 },
        { kind: "lines", series: shoeDirect(), unit: "pct", yMin: 30, yMax: 46 },
      ],
      steps: [
        { view: 0, focus: ["hoka", "on"], text: "Mulai dari kecepatan tumbuh. Penjualan Hoka dan On sama-sama naik sekitar tujuh kali lipat sejak 2020.", note: "Hoka 734, On 709" },
        { view: 0, focus: ["nike"], text: "Nike naik sampai 137 pada 2024, lalu turun ke 124. Ingat efek basis: Nike masih sekitar 18 kali lebih besar dari Hoka.", note: "Nike 124" },
        { view: 1, focus: ["on", "deckers"], text: "Apakah mereka tumbuh karena murah? Tidak. Margin kotor On 62,8%, dan Deckers, pemilik Hoka, 57,7%.", note: "62,8% dan 57,7%" },
        { view: 1, focus: ["nike"], text: "Nike menyisakan 42,9%. Dari setiap seribu rupiah penjualan, itu selisih sekitar 200 rupiah dengan On.", note: "Nike 42,9%" },
        { view: 2, focus: ["nike"], text: "Sekarang saluran penjualan. Nike mendorong penjualan langsung dari 31,6% ke 43,7%, lalu mundur ke 39,2% setelah mengakui langkah itu kebablasan.", note: "31,6% → 43,7% → 39,2%" },
        { view: 2, focus: ["deckers", "on"], text: "Hoka dan On tidak pernah memilih salah satu. Penjualan langsung mereka bertahan sekitar 40%. Sisanya lewat toko, termasuk rak yang ditinggalkan Nike." },
      ],
    },
  },
  en: {
    [SHOE_INDEX]: {
      title: "Who grew, and who opened the door?",
      alt: "A scrolling story in three charts. Lines of a sales index with fiscal 2020 at 100: Hoka 734 in 2026, On 709 in 2025, Nike 137 in 2024 and 124 in 2026. Bars of gross margin: On 62.8%, Deckers 57.7%, Nike 42.9%. Lines of the direct-to-consumer share: Nike 31.6% in 2019, 43.7% in 2023 and 39.2% in 2026; Deckers and On about 40%.",
      source: "Source: annual results releases from Nike, Deckers Brands and On Holding (SEC EDGAR and On’s investor site). Index: fiscal 2020 = 100, in each company’s own fiscal year.",
      views: [
        { kind: "lines", series: shoeIndex(), unit: "count", yMin: 0, yMax: 800 },
        { kind: "bars", items: shoeMargin("en"), unit: "pct", max: 70 },
        { kind: "lines", series: shoeDirect(), unit: "pct", yMin: 30, yMax: 46 },
      ],
      steps: [
        { view: 0, focus: ["hoka", "on"], text: "Start with growth. Sales at Hoka and On both grew about sevenfold since 2020.", note: "Hoka 734, On 709" },
        { view: 0, focus: ["nike"], text: "Nike rose to 137 in 2024, then fell to 124. Remember the base effect: Nike is still about 18 times the size of Hoka.", note: "Nike 124" },
        { view: 1, focus: ["on", "deckers"], text: "Did they grow by being cheap? No. On’s gross margin is 62.8%, and Deckers, which owns Hoka, makes 57.7%.", note: "62.8% and 57.7%" },
        { view: 1, focus: ["nike"], text: "Nike keeps 42.9%. Out of every thousand rupiah of sales, that is about 200 rupiah less than On.", note: "Nike 42.9%" },
        { view: 2, focus: ["nike"], text: "Now the sales channel. Nike pushed direct sales from 31.6% to 43.7%, then fell back to 39.2% after admitting it went too far.", note: "31.6% → 43.7% → 39.2%" },
        { view: 2, focus: ["deckers", "on"], text: "Hoka and On never picked a side. Their direct share stayed near 40%. The rest went through shops, including the shelves Nike left." },
      ],
    },
  },
};

// ── Citi Bike and the weather ───────────────────────────────────────────
const temp = (l: L) => {
  const m = l === "id" ? "Anggota" : "Members";
  const c = l === "id" ? "Non-anggota" : "Casual";
  return [
    { key: "m0", label: `${m}, 0 °C`, value: 52 },
    { key: "c0", label: `${c}, 0 °C`, value: 29, color: INK.second },
    { key: "m30", label: `${m}, 30 °C`, value: 96 },
    { key: "c30", label: `${c}, 30 °C`, value: 100, color: INK.second },
    { key: "m32", label: `${m}, 32 °C`, value: 93 },
    { key: "c32", label: `${c}, 32 °C`, value: 95, color: INK.second },
  ];
};
const tempHours = () => [
  { key: "cold", label: "≤ 0 °C", value: 589, color: INK.point },
  { key: "h30", label: "≥ 30 °C", value: 194, color: INK.second },
  { key: "h32", label: "≥ 32 °C", value: 58, color: INK.second },
];
const rain = (l: L) => {
  const m = l === "id" ? "anggota" : "members";
  const c = l === "id" ? "non-anggota" : "casual";
  const d = l === "id" ? "Gerimis" : "Drizzle";
  const s = l === "id" ? "Sedang" : "Moderate";
  const h = l === "id" ? "Lebat" : "Heavy";
  return [
    { key: "dm", label: `${d}, ${m}`, value: 25 },
    { key: "dc", label: `${d}, ${c}`, value: 35, color: INK.second },
    { key: "sm", label: `${s}, ${m}`, value: 54 },
    { key: "sc", label: `${s}, ${c}`, value: 63, color: INK.second },
    { key: "hm", label: `${h}, ${m}`, value: 69 },
    { key: "hc", label: `${h}, ${c}`, value: 80, color: INK.second },
  ];
};
const rainHours = (l: L) => [
  { key: "dry", label: l === "id" ? "Kering" : "Dry", value: 4996, color: INK.greyDark },
  { key: "drizzle", label: l === "id" ? "Gerimis" : "Drizzle", value: 563 },
  { key: "moderate", label: l === "id" ? "Hujan sedang" : "Moderate rain", value: 132 },
  { key: "heavy", label: l === "id" ? "Hujan lebat" : "Heavy rain", value: 39, color: INK.second },
];

const bike: ByLang = {
  id: {
    [BIKE_RAIN]: {
      title: "Mana yang lebih mengusir pesepeda: panas, dingin atau hujan?",
      alt: "Cerita bergulir empat grafik dari perjalanan Citi Bike 2024. Perjalanan dibanding saat 22 °C: pada 0 °C anggota 52% dan non-anggota 29%, pada 30 °C 96% dan 100%, pada 32 °C 93% dan 95%. Jam per tahun: 589 jam pada 0 °C atau lebih dingin, 194 jam pada 30 °C atau lebih, 58 jam pada 32 °C atau lebih. Perjalanan yang hilang saat hujan: gerimis 25% dan 35%, sedang 54% dan 63%, lebat 69% dan 80%. Jam yang dimodelkan: 4.996 kering, 563 gerimis, 132 hujan sedang, 39 hujan lebat.",
      source: "Sumber: data perjalanan Citi Bike 2024 dan catatan cuaca per jam stasiun Central Park (NOAA), dianalisis ulang oleh saya.",
      views: [
        { kind: "dots", items: temp("id"), unit: "pct0", min: 0, max: 110, ref: { value: 100, label: "Seperti 22 °C" } },
        { kind: "bars", items: tempHours(), unit: "count" },
        { kind: "bars", items: rain("id"), unit: "pct0", max: 100 },
        { kind: "bars", items: rainHours("id"), unit: "count" },
      ],
      steps: [
        { view: 0, focus: ["m30", "c30", "m32", "c32"], text: "Mulai dari panas. Pada 30 °C, anggota masih bersepeda 96% dibanding hari 22 °C, dan non-anggota tetap sekitar 100%.", note: "30 °C: 96% dan 100%" },
        { view: 0, focus: ["m0", "c0"], text: "Sekarang dingin. Pada 0 °C, perjalanan anggota tinggal 52%, dan non-anggota tinggal 29%.", note: "0 °C: 52% dan 29%" },
        { view: 1, focus: ["h30", "h32"], text: "Hati-hati membaca sisi panas. New York hanya punya 194 jam bersuhu 30 °C ke atas, dan 58 jam di atas 32 °C.", note: "58 jam di atas 32 °C" },
        { view: 2, focus: ["dm", "dc"], text: "Hujan lain cerita. Gerimis saja sudah memotong perjalanan anggota 25% dan non-anggota 35%.", note: "Gerimis: −25% dan −35%" },
        { view: 2, focus: ["hm", "hc"], text: "Hujan lebat memotong 69% dan 80%. Di setiap tingkat, non-anggota selalu kehilangan lebih banyak.", note: "Lebat: −69% dan −80%" },
        { view: 3, focus: ["heavy"], text: "Tapi hujan lebat hanya turun 39 jam dalam setahun. Sehari penuh hujan cuma memotong perjalanan anggota 27,2%.", note: "39 dari 5.730 jam" },
      ],
    },
  },
  en: {
    [BIKE_RAIN]: {
      title: "What keeps riders away: heat, cold or rain?",
      alt: "A scrolling story in four charts from Citi Bike trips in 2024. Trips compared with 22 °C: at 0 °C members 52% and casual riders 29%, at 30 °C 96% and 100%, at 32 °C 93% and 95%. Hours a year: 589 hours at 0 °C or colder, 194 hours at 30 °C or more, 58 hours at 32 °C or more. Trips lost in the rain: drizzle 25% and 35%, moderate 54% and 63%, heavy 69% and 80%. Hours modelled: 4,996 dry, 563 drizzle, 132 moderate rain, 39 heavy rain.",
      source: "Source: Citi Bike trip data for 2024 and hourly weather at the Central Park station (NOAA), reanalysed by me.",
      views: [
        { kind: "dots", items: temp("en"), unit: "pct0", min: 0, max: 110, ref: { value: 100, label: "As at 22 °C" } },
        { kind: "bars", items: tempHours(), unit: "count" },
        { kind: "bars", items: rain("en"), unit: "pct0", max: 100 },
        { kind: "bars", items: rainHours("en"), unit: "count" },
      ],
      steps: [
        { view: 0, focus: ["m30", "c30", "m32", "c32"], text: "Start with heat. At 30 °C, members still ride 96% as much as on a 22 °C day, and casual riders about 100%.", note: "30 °C: 96% and 100%" },
        { view: 0, focus: ["m0", "c0"], text: "Now the cold. At 0 °C, member trips drop to 52%, and casual trips to 29%.", note: "0 °C: 52% and 29%" },
        { view: 1, focus: ["h30", "h32"], text: "Read the hot side with care. New York had only 194 hours at 30 °C or more, and 58 hours above 32 °C.", note: "58 hours above 32 °C" },
        { view: 2, focus: ["dm", "dc"], text: "Rain is a different story. Drizzle alone cuts member trips by 25% and casual trips by 35%.", note: "Drizzle: −25% and −35%" },
        { view: 2, focus: ["hm", "hc"], text: "Heavy rain cuts 69% and 80%. At every level, casual riders lose more.", note: "Heavy: −69% and −80%" },
        { view: 3, focus: ["heavy"], text: "But heavy rain fell for only 39 hours in the year. A whole rainy day cuts member trips by just 27.2%.", note: "39 of 5,730 hours" },
      ],
    },
  },
};

// ── 100-mile ultras ─────────────────────────────────────────────────────
const utmb = (l: L) => [
  { key: "meanW", label: l === "id" ? "Rata-rata perempuan" : "Women, mean", value: 39.9, color: INK.second },
  { key: "meanM", label: l === "id" ? "Rata-rata laki-laki" : "Men, mean", value: 40.1 },
  { key: "medW", label: l === "id" ? "Median perempuan" : "Women, median", value: 42.1, color: INK.second },
  { key: "medM", label: l === "id" ? "Median laki-laki" : "Men, median", value: 41.6 },
  { key: "winW", label: l === "id" ? "Juara perempuan" : "Women’s winner", value: 22.5, color: INK.second },
  { key: "winM", label: l === "id" ? "Juara laki-laki" : "Men’s winner", value: 20.8 },
];
const byPercentile = (l: L) => {
  const p = l === "id" ? "Persentil" : "Percentile";
  return [
    { key: "p5", label: `${p} 5`, value: 10.1 },
    { key: "p10", label: `${p} 10`, value: 8.5 },
    { key: "p50", label: l === "id" ? "Median" : "Median", value: 5.4 },
    { key: "p90", label: `${p} 90`, value: 0.9 },
    { key: "p95", label: `${p} 95`, value: 0.5 },
  ];
};
const wall = (l: L) => [
  { key: "p10", label: l === "id" ? "Persentil 10" : "Percentile 10", value: 67.7, b: 73.8 },
  { key: "p90", label: l === "id" ? "Persentil 90" : "Percentile 90", value: 96.8, b: 97.8, color: INK.second },
];
const byRank = (l: L) => [
  { key: "r1", label: l === "id" ? "Juara" : "Winner", value: 21 },
  { key: "r2", label: l === "id" ? "Peringkat 2" : "2nd", value: 22 },
  { key: "r3", label: l === "id" ? "Peringkat 3" : "3rd", value: 23 },
  { key: "r5", label: l === "id" ? "Peringkat 5" : "5th", value: 24 },
  { key: "r10", label: l === "id" ? "Peringkat 10" : "10th", value: 26 },
];
const share = (l: L) => [
  { key: "women", label: l === "id" ? "Perempuan" : "Women", value: 15, color: INK.second },
  { key: "men", label: l === "id" ? "Laki-laki" : "Men", value: 85, color: INK.point },
];

const ultra: ByLang = {
  id: {
    [ULTRA_RANK]: {
      title: "Di mana selisih perempuan dan laki-laki menghilang?",
      alt: "Cerita bergulir lima grafik. UTMB 2021 dalam jam: rata-rata perempuan 39,9 dan laki-laki 40,1, median 42,1 dan 41,6, juara 22,5 dan 20,8. Selisih perempuan dibanding laki-laki di persentil yang sama, median 251 lomba: persentil 5 10,1%, persentil 10 8,5%, median 5,4%, persentil 90 0,9%, persentil 95 0,5%. Waktu finis sebagai persen dari finisher paling lambat: persentil 10 laki-laki 67,7% dan perempuan 73,8%, persentil 90 96,8% dan 97,8%. Selisih di peringkat yang sama: juara 21% sampai peringkat 10 26%. Porsi perempuan di antara finisher sekitar 15%.",
      source: "Sumber: 111.865 hasil finis dari 1.107 lomba 100 mil di ITRA, 2012–2021, dianalisis ulang oleh saya.",
      views: [
        { kind: "bars", items: utmb("id"), unit: "dec1", max: 45 },
        { kind: "bars", items: byPercentile("id"), unit: "pct", max: 12 },
        { kind: "slope", from: "Laki-laki", to: "Perempuan", items: wall("id"), unit: "pct", min: 60, max: 100 },
        { kind: "bars", items: byRank("id"), unit: "pct0", max: 30 },
        { kind: "waffle", items: share("id") },
      ],
      steps: [
        { view: 0, focus: ["meanW", "meanM"], text: "UTMB 2021, dalam jam. Rata-rata perempuan 39,9 jam, sedikit lebih cepat daripada laki-laki yang 40,1 jam.", note: "39,9 lawan 40,1 jam" },
        { view: 0, focus: ["winW", "winM"], text: "Tapi lihat ujung depan. Juara perempuan finis 22,5 jam, juara laki-laki 20,8 jam. Selisihnya 1 jam 45 menit.", note: "22,5 lawan 20,8 jam" },
        { view: 1, focus: ["p5", "p10"], text: "Di 251 lomba, bandingkan pelari di posisi yang sama. Di 10% terdepan, perempuan 8,5% lebih lambat.", note: "Depan: 8,5%" },
        { view: 1, focus: ["p90", "p95"], text: "Di barisan belakang, selisihnya tinggal 0,9% sampai 0,5%. Di sinilah cerita “perempuan menyamai” lahir." },
        { view: 2, focus: ["p90"], text: "Kenapa? Barisan belakang laki-laki finis di 96,8% waktu finisher paling lambat, perempuan di 97,8%. Keduanya terjepit batas waktu yang sama.", note: "Dinding batas waktu" },
        { view: 2, focus: ["p10"], text: "Di depan tidak ada dinding: 67,7% untuk laki-laki, 73,8% untuk perempuan. Di situlah selisih kecepatan terlihat apa adanya." },
        { view: 3, focus: ["r1"], text: "Membandingkan juara dengan juara membuat selisihnya tampak 21%. Itu tidak adil, karena finisher laki-laki sekitar empat kali lebih banyak.", note: "Juara: 21%" },
        { view: 4, focus: ["women"], text: "Dan ini pertanyaan yang lebih penting. Dari setiap 100 finisher, hanya sekitar 15 perempuan, setiap tahun, bahkan saat jumlah finisher hampir dua kali lipat.", note: "Sekitar 15 dari 100" },
      ],
    },
  },
  en: {
    [ULTRA_RANK]: {
      title: "Where does the gap between women and men disappear?",
      alt: "A scrolling story in five charts. UTMB 2021 in hours: women’s mean 39.9 and men’s 40.1, medians 42.1 and 41.6, winners 22.5 and 20.8. Women’s gap against men at the same percentile, median of 251 races: 5th percentile 10.1%, 10th 8.5%, median 5.4%, 90th 0.9%, 95th 0.5%. Finish time as a share of the slowest finisher: 10th percentile men 67.7% and women 73.8%, 90th percentile 96.8% and 97.8%. Gap at the same rank: winner 21% up to 10th place 26%. Women are about 15% of finishers.",
      source: "Source: 111,865 finishes from 1,107 100-mile races on ITRA, 2012–2021, reanalysed by me.",
      views: [
        { kind: "bars", items: utmb("en"), unit: "dec1", max: 45 },
        { kind: "bars", items: byPercentile("en"), unit: "pct", max: 12 },
        { kind: "slope", from: "Men", to: "Women", items: wall("en"), unit: "pct", min: 60, max: 100 },
        { kind: "bars", items: byRank("en"), unit: "pct0", max: 30 },
        { kind: "waffle", items: share("en") },
      ],
      steps: [
        { view: 0, focus: ["meanW", "meanM"], text: "UTMB 2021, in hours. Women averaged 39.9 hours, a little faster than the men’s 40.1.", note: "39.9 against 40.1 hours" },
        { view: 0, focus: ["winW", "winM"], text: "Now look at the front. The women’s winner finished in 22.5 hours, the men’s in 20.8. That is 1 hour 45 minutes apart.", note: "22.5 against 20.8 hours" },
        { view: 1, focus: ["p5", "p10"], text: "Across 251 races, compare runners in the same place in the field. In the front 10%, women are 8.5% slower.", note: "Front: 8.5%" },
        { view: 1, focus: ["p90", "p95"], text: "At the back, the gap is only 0.9% to 0.5%. This is where the “women catch up” story comes from." },
        { view: 2, focus: ["p90"], text: "Why? Back-of-the-pack men finish at 96.8% of the slowest finisher’s time, women at 97.8%. Both are pressed against the same cut-off.", note: "The cut-off wall" },
        { view: 2, focus: ["p10"], text: "At the front there is no wall: 67.7% for men, 73.8% for women. That is where the speed gap shows as it is." },
        { view: 3, focus: ["r1"], text: "Comparing winner with winner makes the gap look like 21%. That is unfair, because there are about four times as many male finishers.", note: "Winners: 21%" },
        { view: 4, focus: ["women"], text: "And here is the bigger question. Out of every 100 finishers, only about 15 are women, every year, even as the number of finishers nearly doubled.", note: "About 15 in 100" },
      ],
    },
  },
};

// ── Olympic hosts ───────────────────────────────────────────────────────
const games = (l: L, v: [number, number, number, number]) => [
  { key: "g2010", label: "2010 Guangzhou", value: v[0] },
  { key: "g2014", label: "2014 Incheon", value: v[1] },
  { key: "g2018", label: l === "id" ? "2018 Jakarta" : "2018 Jakarta", value: v[2], color: INK.second },
  { key: "g2022", label: "2022 Hangzhou", value: v[3] },
];
const shares = (l: L) => [
  { key: "ath", label: l === "id" ? "Atlet, median" : "Athletes, median", value: 1, b: 1.7, color: INK.second },
  { key: "med", label: l === "id" ? "Medali, median" : "Medals, median", value: 1, b: 1.34 },
  { key: "grAth", label: l === "id" ? "Atlet Yunani 2004" : "Greece 2004 athletes", value: 1, b: 3.0, color: INK.second },
  { key: "grMed", label: l === "id" ? "Medali Yunani 2004" : "Greece 2004 medals", value: 1, b: 1.9 },
];
const sameEvents = (l: L) => [
  { key: "cn", label: l === "id" ? "Tiongkok 2008" : "China 2008", value: 21.8, b: 24.4 },
  { key: "us", label: l === "id" ? "AS 1996" : "US 1996", value: 17.7, b: 17.1, color: INK.second },
  { key: "gb", label: l === "id" ? "Inggris 2012" : "Britain 2012", value: 14.9, b: 15.1, color: INK.green },
];

const hosts: ByLang = {
  id: {
    [HOST_SAME]: {
      title: "Tuan rumah menang lewat atlet yang lebih hebat, atau lebih banyak?",
      alt: "Cerita bergulir lima grafik. Indonesia di Asian Games: atlet 216, 186, 938 dan 415 pada 2010, 2014, 2018 dan 2022; emas 4, 4, 31 dan 7; medali per 100 atlet 12,0, 10,8, 10,4 dan 8,7. Di 16 tuan rumah Olimpiade, porsi atlet naik 1,70 kali lipat dan porsi medali 1,34 kali lipat (median); Yunani 2004 atlet 3,0 kali dan medali 1,9 kali. Di nomor perorangan yang biasa diikuti, medali per 100 kali bertanding: Tiongkok 21,8 ke 24,4, Amerika Serikat 17,7 ke 17,1, Inggris Raya 14,9 ke 15,1.",
      source: "Sumber: data atlet dan medali Olimpiade musim panas 1948–2016 dan tabel medali Asian Games, dianalisis ulang oleh saya.",
      views: [
        { kind: "bars", items: games("id", [216, 186, 938, 415]), unit: "count" },
        { kind: "bars", items: games("id", [4, 4, 31, 7]), unit: "count" },
        { kind: "bars", items: games("id", [12.0, 10.8, 10.4, 8.7]), unit: "dec1", max: 14 },
        { kind: "slope", from: "Biasanya", to: "Tuan rumah", items: shares("id"), unit: "times", min: 0.8, max: 3.2 },
        { kind: "slope", from: "Biasanya", to: "Tuan rumah", items: sameEvents("id"), unit: "dec1", min: 12, max: 26 },
      ],
      steps: [
        { view: 0, focus: ["g2018"], text: "Jakarta 2018. Indonesia mengirim 938 atlet, lima kali lipat dari 186 atlet di Incheon empat tahun sebelumnya.", note: "938 atlet" },
        { view: 1, focus: ["g2018"], text: "Emasnya melonjak dari 4 ke 31. Di sini biasanya cerita berhenti, dengan kata “dukungan penonton”.", note: "31 emas" },
        { view: 2, focus: ["g2014", "g2018"], text: "Hitung per atlet. Indonesia meraih 10,4 medali per 100 atlet di 2018, hampir sama dengan 10,8 di 2014.", note: "10,8 → 10,4" },
        { view: 3, focus: ["med"], text: "Sekarang 16 tuan rumah Olimpiade. Porsi medali mereka naik 1,34 kali lipat dibanding biasanya. Keuntungan tuan rumah itu nyata.", note: "Medali: 1,34 kali" },
        { view: 3, focus: ["ath", "med"], text: "Tapi porsi atletnya naik lebih cepat, 1,70 kali lipat. Di 13 dari 16 tuan rumah, atlet bertambah lebih cepat daripada medali.", note: "Atlet: 1,70 kali" },
        { view: 3, focus: ["grAth", "grMed"], text: "Yunani di Athena 2004 contoh paling jelas. Atletnya tiga kali lipat, porsi medalinya hanya 1,9 kali." },
        { view: 4, focus: ["cn", "us", "gb"], text: "Di nomor perorangan yang biasa mereka ikuti, peluang medali per pertandingan hampir datar. Inggris 2012: 14,9 jadi 15,1.", note: "Median naik 2%" },
      ],
    },
  },
  en: {
    [HOST_SAME]: {
      title: "Do hosts win with better athletes, or more of them?",
      alt: "A scrolling story in five charts. Indonesia at the Asian Games: 216, 186, 938 and 415 athletes in 2010, 2014, 2018 and 2022; 4, 4, 31 and 7 golds; 12.0, 10.8, 10.4 and 8.7 medals per 100 athletes. Across 16 Olympic hosts, the share of athletes rose 1.70 times and the share of medals 1.34 times (median); Greece 2004 athletes 3.0 times and medals 1.9 times. In the individual events a host usually enters, medals per 100 starts: China 21.8 to 24.4, the United States 17.7 to 17.1, Great Britain 14.9 to 15.1.",
      source: "Source: athlete and medal data for the Summer Olympics 1948–2016 and Asian Games medal tables, reanalysed by me.",
      views: [
        { kind: "bars", items: games("en", [216, 186, 938, 415]), unit: "count" },
        { kind: "bars", items: games("en", [4, 4, 31, 7]), unit: "count" },
        { kind: "bars", items: games("en", [12.0, 10.8, 10.4, 8.7]), unit: "dec1", max: 14 },
        { kind: "slope", from: "Usually", to: "As host", items: shares("en"), unit: "times", min: 0.8, max: 3.2 },
        { kind: "slope", from: "Usually", to: "As host", items: sameEvents("en"), unit: "dec1", min: 12, max: 26 },
      ],
      steps: [
        { view: 0, focus: ["g2018"], text: "Jakarta 2018. Indonesia sent 938 athletes, five times the 186 it sent to Incheon four years earlier.", note: "938 athletes" },
        { view: 1, focus: ["g2018"], text: "Golds jumped from 4 to 31. This is usually where the story stops, with the words “home crowd”.", note: "31 golds" },
        { view: 2, focus: ["g2014", "g2018"], text: "Count per athlete. Indonesia won 10.4 medals per 100 athletes in 2018, close to 10.8 in 2014.", note: "10.8 → 10.4" },
        { view: 3, focus: ["med"], text: "Now 16 Olympic hosts. Their share of medals rose 1.34 times compared with usual. The host advantage is real.", note: "Medals: 1.34×" },
        { view: 3, focus: ["ath", "med"], text: "But their share of athletes rose faster, 1.70 times. In 13 of 16 hosts, athletes grew faster than medals.", note: "Athletes: 1.70×" },
        { view: 3, focus: ["grAth", "grMed"], text: "Greece at Athens 2004 is the clearest case. It tripled its athletes, but its medal share rose only 1.9 times." },
        { view: 4, focus: ["cn", "us", "gb"], text: "In the individual events they usually enter, the chance of a medal per start barely moves. Britain 2012: 14.9 to 15.1.", note: "Median up 2%" },
      ],
    },
  },
};

export const STORIES_4: Record<string, ByLang> = {
  "perang-sepatu-lari-kenapa-hoka-dan-on-ada-di-kaki-semua-pelari": shoes,
  "orang-new-york-tidak-takut-panas-mereka-takut-basah": bike,
  "perempuan-belum-menyalip-laki-laki-di-lari-100-mil": ultra,
  "tuan-rumah-olimpiade-menang-lewat-jumlah-atlet-bukan-lebih-hebat": hosts,
};
