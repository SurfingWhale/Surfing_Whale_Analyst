// app/lib/reading/stories/fifty.ts
// Interactive extras for the data studies added in the push to 50 articles
// (Dec 2026): a guess before the key picture and a scrolling story after it.
// Every number was computed from the public dataset named in `source` and is
// also stated in the study's own text.
import type { BomberViz, FadeViz, ReadingConfig, Story, StoryItem } from "../types";
import { INK } from "../format";

type L = "id" | "en";

// ── Lagu jadul: survivorship bias ───────────────────────────────────────
const SONG_1965 = "/work/lagu-jadul/1965.png";
// The bomber hangs after the study's opening paragraph, matched on its first
// words, so it shows on the copy already imported, with nothing to add.
const BEFORE_WALD = "Coba buka kolom komentar video lagu lama di YouTube";
const LIGHT = "#9db9e8";

const shares = (l: L, v: [number, number, number, number]): StoryItem[] => [
  { key: "hi", label: l === "id" ? "Masih sering diputar" : "Still played often", value: v[0], color: INK.second },
  { key: "mid", label: l === "id" ? "Kadang diputar" : "Played now and then", value: v[1], color: INK.point },
  { key: "lo", label: l === "id" ? "Hampir senyap" : "Almost silent", value: v[2], color: LIGHT },
  { key: "miss", label: l === "id" ? "Tidak ketemu di Spotify" : "Not found on Spotify", value: v[3], color: INK.greyDark },
];
const DECADES = [1960, 1970, 1980, 1990, 2000, 2010];
const decade = (l: L, d: number) => (l === "id" ? `${d}-an` : `${d}s`);
const numberOnes = (l: L): StoryItem[] =>
  [36.5, 42.1, 59.4, 56.6, 78.7, 91.4].map((value, i) => ({
    key: `d${DECADES[i]}`,
    label: decade(l, DECADES[i]),
    value,
  }));
const bestVsMiddle = (l: L): StoryItem[] =>
  [[20, 81], [31, 82], [40, 83], [43, 81], [53, 84], [65, 98]].map(([value, b], i) => ({
    key: `d${DECADES[i]}`,
    label: decade(l, DECADES[i]),
    value,
    b,
    color: i === 5 ? INK.greyDark : undefined,
  }));

const songsStory = (l: L): Story => {
  const id = l === "id";
  return {
    title: id ? "Kuburan lagu yang tidak kelihatan" : "The graveyard of songs nobody sees",
    alt: id
      ? "Cerita bergulir empat grafik. Lagu Billboard Hot 100 tahun 1965 dalam 100 kotak: 4,1% masih sering diputar, 25,6% kadang diputar, 51,0% hampir senyap, 19,3% tidak ketemu di Spotify. Tahun 2015: 64,3%, 28,3%, 4,1% dan 3,3%. Lagu nomor satu yang masih sering diputar per dekade: 1960-an 36,5%, 1970-an 42,1%, 1980-an 59,4%, 1990-an 56,6%, 2000-an 78,7%, 2010-an 91,4%. Skor Spotify lagu median lawan rata-rata 10 lagu teratas per dekade: 20 dan 81, 31 dan 82, 40 dan 83, 43 dan 81, 53 dan 84, 65 dan 98."
      : "A scrolling story in four charts. Billboard Hot 100 songs from 1965 in 100 squares: 4.1% still played often, 25.6% played now and then, 51.0% almost silent, 19.3% not found on Spotify. For 2015: 64.3%, 28.3%, 4.1% and 3.3%. Number-one songs still played often, by decade: 1960s 36.5%, 1970s 42.1%, 1980s 59.4%, 1990s 56.6%, 2000s 78.7%, 2010s 91.4%. Spotify score of the median song against the average of the top 10 songs, by decade: 20 and 81, 31 and 82, 40 and 83, 43 and 81, 53 and 84, 65 and 98.",
    source: id
      ? "Sumber: Billboard Hot 100 1959–2019 dan skor popularitas Spotify sekitar 2021, lewat TidyTuesday (14 September 2021). Masih sering diputar berarti skor 60 ke atas."
      : "Source: Billboard Hot 100 1959–2019 and Spotify popularity scores from about 2021, via TidyTuesday (14 September 2021). Still played often means a score of 60 or more.",
    views: [
      { kind: "waffle", items: shares(l, [4.1, 25.6, 51.0, 19.3]) },
      { kind: "waffle", items: shares(l, [64.3, 28.3, 4.1, 3.3]) },
      { kind: "bars", items: numberOnes(l), unit: "pct", max: 100 },
      {
        kind: "slope",
        from: id ? "Lagu di tengah" : "Middle song",
        to: id ? "10 lagu teratas" : "Top 10 songs",
        items: bestVsMiddle(l),
        unit: "count",
        min: 0,
        max: 100,
      },
    ],
    steps: id
      ? [
          { view: 0, text: "Ini semua lagu yang masuk Billboard Hot 100 pada 1965, diperkecil jadi 100 kotak. Warnanya menunjukkan nasib lagu itu di Spotify sekarang.", note: "Angkatan 1965" },
          { view: 0, focus: ["hi"], text: "Yang oranye adalah lagu yang masih sering diputar. Hanya 4 dari 100. Inilah lagu-lagu yang kita sebut musik 1965.", note: "4,1% masih hidup" },
          { view: 0, focus: ["lo", "miss"], text: "Sekitar 70 dari 100 lagu hampir senyap atau tidak ketemu sama sekali. Dulu semuanya sempat diputar di radio seluruh Amerika.", note: "70% sudah tenggelam" },
          { view: 1, focus: ["hi"], text: "Sekarang angkatan 2015. Sebanyak 64 dari 100 masih sering diputar, karena waktu belum sempat menyaringnya.", note: "2015: 64,3%" },
          { view: 2, focus: ["d1960"], text: "Apakah yang selamat cuma lagu yang dulu paling laris? Tidak juga. Dari lagu nomor satu tahun 1960-an pun, hanya 36,5% yang masih sering diputar.", note: "Nomor satu 1960-an: 36,5%" },
          { view: 3, text: "Ini intinya. Sepuluh lagu terbaik tiap dekade punya skor 81 sampai 84. Yang berubah hanya lagu di tengah, dari 20 untuk 1960-an ke 53 untuk 2000-an. Dekade 2010-an masih terlalu baru untuk dibandingkan.", note: "Puncaknya datar" },
        ]
      : [
          { view: 0, text: "These are all the songs that entered the Billboard Hot 100 in 1965, shrunk to 100 squares. The colour shows what became of each song on Spotify today.", note: "Class of 1965" },
          { view: 0, focus: ["hi"], text: "Orange marks the songs still played often. Only 4 in 100. These are the songs we call the music of 1965.", note: "4.1% still alive" },
          { view: 0, focus: ["lo", "miss"], text: "About 70 in 100 are almost silent or cannot be found at all. Every one of them was once played on radio across America.", note: "70% have sunk" },
          { view: 1, focus: ["hi"], text: "Now the class of 2015. 64 in 100 are still played often, because time has not had the chance to filter them yet.", note: "2015: 64.3%" },
          { view: 2, focus: ["d1960"], text: "Did only the biggest hits survive? Not really. Even among the number-one songs of the 1960s, only 36.5% are still played often.", note: "1960s number ones: 36.5%" },
          { view: 3, text: "This is the point. The ten best songs of each decade score 81 to 84. Only the middle song changes, from 20 for the 1960s to 53 for the 2000s. The 2010s are still too recent to compare.", note: "The top is flat" },
        ],
  };
};

// The bomber of the Wald story, tapped by the reader, and the class of 1965
// fading to its 29 survivors: the same picture twice.
const bomber = (l: L): BomberViz => {
  const id = l === "id";
  return {
    kind: "bomber",
    title: id ? "Kamu ahli statistik tahun 1943. Bagian mana yang kamu beri pelindung?" : "You are a statistician in 1943. Which part would you armour?",
    ask: id
      ? "Bayangkan ini tahun 1943, di tengah Perang Dunia Kedua. Titik oranye adalah lubang peluru di pesawat pengebom yang berhasil pulang. Pelindung tambahan membuat pesawat lebih berat, jadi pelindungnya hanya cukup untuk satu bagian. Ketuk bagian yang menurutmu paling perlu dilindungi."
      : "Imagine it is 1943, in the middle of the Second World War. The orange dots are bullet holes in the bombers that made it home. Extra armour makes a plane heavier, so there is only enough for one part. Tap the part you think needs it most.",
    zones: id
      ? { wing: "Sayap", body: "Badan", tail: "Ekor", engine: "Mesin", cockpit: "Kokpit" }
      : { wing: "Wings", body: "Fuselage", tail: "Tail", engine: "Engines", cockpit: "Cockpit" },
    pickedHoled: id
      ? "Kamu memilih {zone}, salah satu bagian dengan lubang paling banyak. Masuk akal, dan begitulah kebanyakan orang membaca gambar ini. Sekarang lihat pesawat yang tidak pulang."
      : "You chose the {zone}, one of the parts with the most holes. It makes sense, and it is how most people read this picture. Now look at the planes that never came back.",
    pickedClean: id
      ? "Kamu memilih {zone}, bagian yang bersih dari lubang. Itu cara berpikir Wald. Alasannya ada di pesawat yang tidak pulang."
      : "You chose the {zone}, a part with no holes at all. That is how Wald thought. The reason is in the planes that never came back.",
    revealButton: id ? "Tunjukkan pesawat yang tidak pulang" : "Show the planes that never came back",
    reveal: id
      ? "Lingkaran hitam menandai tempat pesawat yang tidak pulang tertembak: mesin dan kokpit. Pesawat yang kena di sana jatuh, jadi lubangnya tidak pernah ikut dihitung. Lubang di sayap justru bukti bahwa pesawat masih bisa pulang walau kena di situ."
      : "The black rings mark where the planes that never came back were hit: the engines and the cockpit. Planes hit there went down, so their holes were never counted. Holes in the wings are proof that a plane can be hit there and still come home.",
    legendBack: id ? "Lubang di pesawat yang pulang" : "Holes in the planes that came back",
    legendLost: id ? "Pesawat yang tidak pulang" : "The planes that never came back",
    again: id ? "Ulangi" : "Try again",
    caption: id
      ? "Gambar pesawat dan titik lubangnya: Martin Grandjean (vektor) dan McGeddon (gambar), lewat Wikimedia Commons, lisensi CC BY-SA 4.0. Saya mengolahnya: bagian pesawat bisa diketuk, dan lingkaran untuk pesawat yang tidak pulang saya tambahkan. Ini ilustrasi, bukan data asli. Memo Wald tahun 1943 berisi cara menghitung peluang pesawat jatuh dari kerusakan pesawat yang pulang, bukan gambar seperti ini, dan sebagian detail kisahnya sudah menjadi legenda [2][3]."
      : "Plane and holes: Martin Grandjean (vector) and McGeddon (picture), via Wikimedia Commons, licensed CC BY-SA 4.0. I adapted it: the parts of the plane can be tapped, and I added the rings for the planes that never came back. It is an illustration, not real data. Wald's 1943 memo set out how to estimate the chance of a plane going down from the damage on the ones that returned, not a picture like this, and some details of the story have become legend [2][3].",
    alt: id
      ? "Ilustrasi pesawat pengebom dilihat dari atas, dengan titik oranye untuk lubang peluru di sayap, badan dan ekor. Mesin dan kokpit bersih. Setelah pembaca memilih, lingkaran hitam muncul di mesin dan kokpit untuk pesawat yang tidak pulang."
      : "An illustration of a bomber seen from above, with orange dots for bullet holes on the wings, fuselage and tail. The engines and cockpit are clean. Once the reader chooses, black rings appear on the engines and cockpit for the planes that never came back.",
  };
};

const fade1965 = (l: L): FadeViz => {
  const id = l === "id";
  return {
    kind: "fade",
    title: id ? "Satu kotak satu lagu: nasib lagu hit tahun 1965" : "One square, one song: what became of the hits of 1965",
    groups: [
      { label: id ? "Masih sering diputar" : "Still played often", count: 29, color: INK.second, fade: 1 },
      { label: id ? "Kadang diputar" : "Played now and then", count: 181, color: INK.point, fade: 0.55 },
      { label: id ? "Hampir senyap" : "Almost silent", count: 360, color: LIGHT, fade: 0.3 },
      { label: id ? "Tidak ketemu di Spotify" : "Not found on Spotify", count: 136, color: INK.greyDark, fade: 0.08 },
    ],
    steps: id
      ? [
          { chip: "1965: di radio", show: "all", text: "Ini 706 lagu yang masuk Billboard Hot 100 pada 1965, satu kotak satu lagu. Waktu itu semuanya diputar di radio, dan semuanya terdengar seperti lagu hit." },
          { chip: "Sekarang: di Spotify", show: "fate", text: "Sekarang warnanya menunjukkan nasib tiap lagu di Spotify. Sebanyak 29 masih sering diputar, 181 kadang diputar, 360 hampir senyap dan 136 tidak ketemu sama sekali." },
          { chip: "Yang kita dengar", show: "keep", text: "Inilah musik 1965 yang sampai ke telinga kita: 29 lagu. Sama seperti pesawat Wald, kita hanya melihat yang pulang, lalu mengira semuanya dulu sebagus itu." },
        ]
      : [
          { chip: "1965: on the radio", show: "all", text: "These are the 706 songs that entered the Billboard Hot 100 in 1965, one square each. At the time they were all on the radio, and they all sounded like hits." },
          { chip: "Now: on Spotify", show: "fate", text: "Now the colour shows what became of each song on Spotify. 29 are still played often, 181 now and then, 360 are almost silent and 136 cannot be found at all." },
          { chip: "What we hear", show: "keep", text: "This is the music of 1965 that reaches our ears: 29 songs. Just like Wald's planes, we only see the ones that came home, and assume they were all that good." },
        ],
    caption: id
      ? "Sumber: Billboard Hot 100 dan skor popularitas Spotify sekitar 2021, lewat TidyTuesday [1]. Masih sering diputar berarti skor 60 ke atas. Urutan kotaknya diacak."
      : "Source: Billboard Hot 100 and Spotify popularity scores from about 2021, via TidyTuesday [1]. Still played often means a score of 60 or more. The squares are in random order.",
    alt: id
      ? "706 kotak, satu untuk setiap lagu yang pertama masuk Billboard Hot 100 pada 1965. Sebanyak 29 masih sering diputar di Spotify, 181 kadang diputar, 360 hampir senyap dan 136 tidak ketemu di Spotify."
      : "706 squares, one for each song that first entered the Billboard Hot 100 in 1965. 29 are still played often on Spotify, 181 now and then, 360 are almost silent and 136 cannot be found on Spotify.",
  };
};

const lagu: ReadingConfig = {
  id: {
    summary: {
      claim: "Musik zaman dulu terasa lebih bagus karena kita hanya mendengar lagu yang selamat dari seleksi waktu.",
      points: [
        "Dari 706 lagu hit Billboard tahun 1965, hanya 29 yang masih sering diputar di Spotify.",
        "Sepuluh lagu terbaik tiap dekade dari 1960-an sampai 2000-an punya skor yang hampir sama, 81 sampai 84.",
        "Bahkan dari lagu nomor satu 1960-an, hanya 36,5% yang masih sering diputar.",
      ],
    },
    guess: {
      [SONG_1965]: {
        kind: "slider",
        question: "Pada 1965 ada 706 lagu berbeda yang masuk Billboard Hot 100. Tebak dulu: berapa yang sekarang masih sering diputar di Spotify?",
        min: 0,
        max: 706,
        step: 1,
        start: 200,
        answer: 29,
        unit: "count",
        near: 15,
        explain: "Hanya 29, atau 4,1%. Lebih dari separuh sisanya hampir tidak pernah diputar lagi, termasuk lagu yang dulu nomor satu.",
      },
    },
    story: { [SONG_1965]: songsStory("id") },
    viz: { [SONG_1965]: fade1965("id") },
    after: { [BEFORE_WALD]: bomber("id") },
  },
  en: {
    summary: {
      claim: "Old music feels better because we only hear the songs that survived the filter of time.",
      points: [
        "Of the 706 Billboard hits of 1965, only 29 are still played often on Spotify.",
        "The ten best songs of each decade from the 1960s to the 2000s score almost the same, 81 to 84.",
        "Even among the number-one songs of the 1960s, only 36.5% are still played often.",
      ],
    },
    guess: {
      [SONG_1965]: {
        kind: "slider",
        question: "In 1965, 706 different songs entered the Billboard Hot 100. Guess first: how many are still played often on Spotify today?",
        min: 0,
        max: 706,
        step: 1,
        start: 200,
        answer: 29,
        unit: "count",
        near: 15,
        explain: "Only 29, or 4.1%. More than half of the rest are almost never played any more, including songs that once reached number one.",
      },
    },
    story: { [SONG_1965]: songsStory("en") },
    viz: { [SONG_1965]: fade1965("en") },
    after: { [BEFORE_WALD]: bomber("en") },
  },
};


// ── Sofa IKEA: murah di mata siapa ──────────────────────────────────────
const IKEA_DAYS = "/work/sofa-ikea/hari-pendapatan.png";
const ikea: ReadingConfig = {
  id: {
    summary: {
      claim: "IKEA terasa murah hanya di negara yang pendapatannya sudah tinggi. Harga dalam dolar memberi tahu berapa yang dibayar di kasir, bukan berapa berat bebannya di dompet.",
      points: [
        "Di 50 negara, sofa KLIPPAN dua dudukan dijual sekitar 285 sampai 677 dolar, selisih yang hanya sekitar dua kali lipat.",
        "Diukur dengan pendapatan, sofa yang sama kurang dari dua hari pendapatan di Swiss tapi lebih dari dua bulan di Mesir.",
        "IKEA tidak memberi harga lebih rendah untuk negara yang lebih miskin: korelasi indeks harganya dengan pendapatan hampir nol.",
      ],
    },
    sure: {
      solid: [
        "Di 50 negara pada 28 September 2026, KLIPPAN dua dudukan dijual sekitar 285 sampai 677 dolar, setara 1,2 hari pendapatan rata-rata di Swiss dan 63,4 hari di Mesir.",
        "Korelasi indeks harga IKEA dengan pendapatan per kapita hanya minus 0,07, hampir nol.",
      ],
      careful: [
        "PDB per kapita bukan pendapatan rumah tangga biasa. Di negara yang ketimpangannya tinggi, beban sebenarnya bisa lebih berat dari yang terlihat.",
        "Harga diambil pada satu hari dan dikonversi dengan kurs hari itu, jadi negara yang posisinya berdekatan bisa bertukar peringkat.",
      ],
      hunch: ["Angka untuk Indonesia, kira-kira 25 hari pendapatan rata-rata, adalah hitungan andai-andai dari harga median empat tetangga Asia Tenggara, bukan harga sebenarnya."],
      test: "Buka situs IKEA Indonesia dan lihat harga KLIPPAN dua dudukan. Kalau harganya jauh di bawah Thailand dan Filipina, yang sekitar 300 dolar, IKEA memang menyesuaikan harga dengan pendapatan dan argumen saya keliru.",
    },
    guess: {
      [IKEA_DAYS]: {
        kind: "slider",
        question: "Di Swiss, sofa KLIPPAN dua dudukan seharga 1,2 hari pendapatan rata-rata. Tebak dulu: berapa hari di Filipina?",
        min: 0,
        max: 70,
        step: 0.5,
        start: 5,
        answer: 27.9,
        unit: "dec1",
        near: 4,
        explain: "Sekitar 27,9 hari, hampir satu bulan. Padahal dalam dolar, Filipina termasuk yang termurah, sekitar 300 dolar, lebih murah daripada Swiss.",
      },
    },
  },
  en: {
    summary: {
      claim: "IKEA feels cheap only in countries where incomes are already high. A dollar price tells you what is paid at the till, not how heavy it is on the wallet.",
      points: [
        "Across 50 countries, the two-seat KLIPPAN sofa sells for about 285 to 677 dollars, a gap of only about two times.",
        "Measured against income, the same sofa costs under two days of income in Switzerland but more than two months in Egypt.",
        "IKEA does not price lower for poorer countries: its price index has almost no correlation with income.",
      ],
    },
    guess: {
      [IKEA_DAYS]: {
        kind: "slider",
        question: "In Switzerland, the two-seat KLIPPAN sofa costs 1.2 days of average income. Guess first: how many days in the Philippines?",
        min: 0,
        max: 70,
        step: 0.5,
        start: 5,
        answer: 27.9,
        unit: "dec1",
        near: 4,
        explain: "About 27.9 days, almost a month. Yet in dollars, the Philippines is among the cheapest, about 300 dollars, cheaper than Switzerland.",
      },
    },
  },
};

// ── Rumah sakit dekat, tapi dibagi ramai-ramai ──────────────────────────
const RS_FIRST = "/work/rumah-sakit/jarang-tapi-dekat.png";
const INCOME = ["hi", "um", "lm", "lo"] as const;
const incomeLabel = (l: L, k: string) =>
  ({
    hi: l === "id" ? "Pendapatan tinggi" : "High income",
    um: l === "id" ? "Menengah atas" : "Upper middle",
    lm: l === "id" ? "Menengah bawah" : "Lower middle",
    lo: l === "id" ? "Pendapatan rendah" : "Low income",
  })[k] as string;
const byIncome = (l: L, v: number[]): StoryItem[] =>
  v.map((value, i) => ({ key: INCOME[i], label: incomeLabel(l, INCOME[i]), value, color: i === 3 ? INK.point : undefined }));
const rsCities = (l: L): StoryItem[] => [
  { key: "pal", label: "Palembang", value: 29000 },
  { key: "bdg", label: "Bandung", value: 26900 },
  { key: "jkt", label: "Jakarta", value: 17600 },
  { key: "sby", label: "Surabaya", value: 12900 },
  { key: "mks", label: "Makassar", value: 10800 },
  { key: "yog", label: "Yogyakarta", value: 7800 },
];

const rsStory = (l: L): Story => {
  const id = l === "id";
  return {
    title: id ? "Dekat belum tentu lega" : "Close is not the same as uncrowded",
    alt: id
      ? "Cerita bergulir tiga grafik batang. Median warga dalam radius 1 km per rumah sakit, semua kota: pendapatan tinggi 4.400, menengah atas 8.000, menengah bawah 11.100, rendah 15.600. Kota sejuta warga ke atas: 7.500, 12.800, 18.600, 20.300. Kota Indonesia: Palembang 29.000, Bandung 26.900, Jakarta 17.600, Surabaya 12.900, Makassar 10.800, Yogyakarta 7.800."
      : "A scrolling story in three bar charts. Median residents within 1 km per hospital, all cities: high income 4,400, upper middle 8,000, lower middle 11,100, low income 15,600. Cities of a million or more: 7,500, 12,800, 18,600, 20,300. Indonesian cities: Palembang 29,000, Bandung 26,900, Jakarta 17,600, Surabaya 12,900, Makassar 10,800, Yogyakarta 7,800.",
    source: id
      ? "Sumber: GHS Urban Centre Database R2024A (JRC Komisi Eropa) via TidyTuesday (29 September 2026). Kota dengan paling sedikit dua rumah sakit tercatat."
      : "Source: GHS Urban Centre Database R2024A (European Commission JRC) via TidyTuesday (29 September 2026). Cities with at least two recorded hospitals.",
    views: [
      { kind: "bars", items: byIncome(l, [4400, 8000, 11100, 15600]), unit: "count", max: 30000 },
      { kind: "bars", items: byIncome(l, [7500, 12800, 18600, 20300]), unit: "count", max: 30000 },
      { kind: "bars", items: rsCities(l), unit: "count", max: 30000 },
    ],
    steps: id
      ? [
          { view: 0, text: "Ini jumlah warga yang tinggal paling jauh 1 km dari rumah sakit, dibagi jumlah rumah sakit di kotanya. Anggap saja jumlah tetangga yang berbagi satu rumah sakit.", note: "Tetangga per rumah sakit" },
          { view: 0, focus: ["hi", "lo"], text: "Di kota negara kaya, sekitar 4.400 tetangga. Di kota negara berpendapatan rendah, 15.600. Tiga setengah kali lipat, padahal jarak ke rumah sakitnya tidak lebih jauh.", note: "4.400 lawan 15.600" },
          { view: 1, focus: ["hi", "lo"], text: "Mungkin data kota kecil di negara miskin bolong? Untuk kota sejuta warga ke atas, datanya hampir lengkap. Selisihnya tetap besar: 7.500 lawan 20.300.", note: "Kota sejuta warga ke atas" },
          { view: 2, focus: ["bdg", "yog"], text: "Di Indonesia, Bandung dan Yogyakarta sama-sama punya 40% warga yang tinggal dekat rumah sakit. Tapi satu rumah sakit di Bandung dikelilingi 26.900 tetangga, di Yogyakarta 7.800.", note: "Sama dekat, beda ramai" },
          { view: 2, focus: ["jkt"], text: "Jakarta ada di tengah: 41% warganya dekat rumah sakit, dan tiap rumah sakit dikelilingi sekitar 17.600 tetangga.", note: "Jakarta: 17.600" },
        ]
      : [
          { view: 0, text: "This is the number of people living within 1 km of a hospital, divided by the number of hospitals in the city. Think of it as the neighbours who share one hospital.", note: "Neighbours per hospital" },
          { view: 0, focus: ["hi", "lo"], text: "In cities of rich countries, about 4,400 neighbours. In cities of low-income countries, 15,600. Three and a half times as many, even though the hospital is no further away.", note: "4,400 against 15,600" },
          { view: 1, focus: ["hi", "lo"], text: "Maybe the data for small cities in poor countries has gaps? For cities of a million or more, the data is almost complete. The gap is still wide: 7,500 against 20,300.", note: "Cities of a million or more" },
          { view: 2, focus: ["bdg", "yog"], text: "In Indonesia, Bandung and Yogyakarta both have 40% of residents living near a hospital. But one hospital in Bandung has 26,900 neighbours, and in Yogyakarta 7,800.", note: "Equally close, not equally crowded" },
          { view: 2, focus: ["jkt"], text: "Jakarta sits in the middle: 41% of residents live near a hospital, and each hospital has about 17,600 neighbours.", note: "Jakarta: 17,600" },
        ],
  };
};

const rumahSakit: ReadingConfig = {
  id: {
    summary: {
      claim: "Di kota padat, jarak ke rumah sakit adalah ukuran akses yang menipu. Yang lebih jujur adalah berapa orang yang berbagi satu rumah sakit.",
      points: [
        "Kota di negara berpendapatan rendah punya 2,2 rumah sakit per 100 ribu warga, negara kaya 4,2, tapi jarak warganya ke rumah sakit tidak lebih jauh.",
        "Median tetangga per rumah sakit: 4.400 di kota negara kaya, 15.600 di kota negara berpendapatan rendah.",
        "Bandung dan Yogyakarta sama-sama 40% warganya dekat rumah sakit, tapi bebannya 26.900 lawan 7.800 tetangga per rumah sakit.",
      ],
    },
    sure: {
      solid: [
        "Di 6.237 kota dengan paling sedikit dua rumah sakit tercatat, median tetangga per rumah sakit 4.400 di negara kaya dan 15.600 di negara berpendapatan rendah.",
        "Untuk 505 kota sejuta warga ke atas, yang datanya hampir lengkap, polanya tetap: 7.500 lawan 20.300 tetangga per rumah sakit.",
      ],
      careful: [
        "Jumlah rumah sakit bukan kapasitas. Data ini tidak mencatat jumlah tempat tidur, dokter atau jam buka.",
        "Tetangga dalam radius 1 km bukan pasien, jadi angka ini hanya ukuran kasar tekanan di sekitar rumah sakit. Puskesmas dan klinik juga tidak dihitung.",
      ],
      hunch: ["Bahwa beban inilah yang membuat antrean rumah sakit di kota padat Indonesia panjang masih tafsiran, karena data ini tidak mencatat antrean."],
      test: "Bandingkan waktu tunggu poli rawat jalan di Bandung dan Yogyakarta. Kalau di Bandung, dengan 26.900 tetangga per rumah sakit, orang tidak menunggu lebih lama dibanding di Yogyakarta yang 7.800, saya salah.",
    },
    guess: {
      [RS_FIRST]: {
        kind: "slider",
        question: "Di kota negara kaya, 28% warga tinggal paling jauh 1 km dari rumah sakit. Tebak dulu: berapa persen di kota negara berpendapatan rendah?",
        min: 0,
        max: 60,
        step: 1,
        start: 10,
        answer: 35,
        unit: "pct0",
        near: 4,
        explain: "35%, lebih tinggi dari negara kaya, padahal rumah sakitnya hampir dua kali lebih jarang per warga. Kotanya lebih padat, jadi satu rumah sakit dekat dengan lebih banyak orang.",
      },
    },
    story: { [RS_FIRST]: rsStory("id") },
  },
  en: {
    summary: {
      claim: "In dense cities, distance to a hospital is a misleading measure of access. A more honest one is how many people share each hospital.",
      points: [
        "Cities in low-income countries have 2.2 hospitals per 100,000 people against 4.2 in rich countries, yet their residents live no further from one.",
        "Median neighbours per hospital: 4,400 in rich-country cities, 15,600 in low-income-country cities.",
        "Bandung and Yogyakarta both have 40% of residents near a hospital, but 26,900 against 7,800 neighbours per hospital.",
      ],
    },
    guess: {
      [RS_FIRST]: {
        kind: "slider",
        question: "In cities of rich countries, 28% of residents live within 1 km of a hospital. Guess first: what share in cities of low-income countries?",
        min: 0,
        max: 60,
        step: 1,
        start: 10,
        answer: 35,
        unit: "pct0",
        near: 4,
        explain: "35%, higher than in rich countries, even though they have almost half as many hospitals per person. The cities are denser, so each hospital is close to more people.",
      },
    },
    story: { [RS_FIRST]: rsStory("en") },
  },
};

// ── Cuti ayah: aturan dulu, kebiasaan menyusul ──────────────────────────
const CUTI_FIRST = "/work/cuti-ayah/tiga-garis.png";
const fatherMedian = (l: L): StoryItem[] => [
  { key: "y2018", label: l === "id" ? "Ayah, 2018" : "Fathers, 2018", value: 2 },
  { key: "y2020", label: l === "id" ? "Ayah, 2020" : "Fathers, 2020", value: 4.3 },
  { key: "y2023", label: l === "id" ? "Ayah, 2023" : "Fathers, 2023", value: 14.5, color: INK.point },
  { key: "mom", label: l === "id" ? "Ibu" : "Mothers", value: 16, color: INK.grey },
];
const motherFather = (l: L): StoryItem[] => [
  { key: "es", label: l === "id" ? "Spanyol" : "Spain", value: 16, b: 16 },
  { key: "de", label: l === "id" ? "Jerman" : "Germany", value: 14, b: 17 },
  { key: "no", label: l === "id" ? "Norwegia" : "Norway", value: 22, b: 19 },
  { key: "ie", label: l === "id" ? "Irlandia" : "Ireland", value: 42, b: 11 },
  { key: "cz", label: l === "id" ? "Ceko" : "Czechia", value: 28, b: 2 },
  { key: "id", label: "Indonesia", value: 13, b: 0.4, color: INK.point },
];

const cutiStory = (l: L): Story => {
  const id = l === "id";
  return {
    title: id ? "Jatah ayah datang belakangan" : "Fathers' own time came late",
    alt: id
      ? "Cerita bergulir dua grafik. Median minggu yang hanya bisa dipakai ayah di 21 negara Eropa: 2 pada 2018, 4,3 pada 2020, 14,5 pada 2023, dibanding median cuti ibu 16. Cuti ibu lawan waktu khusus ayah, dalam minggu: Spanyol 16 dan 16, Jerman 14 dan 17, Norwegia 22 dan 19, Irlandia 42 dan 11, Ceko 28 dan 2, Indonesia 13 dan 0,4."
      : "A scrolling story in two charts. Median weeks that only fathers can use across 21 European countries: 2 in 2018, 4.3 in 2020, 14.5 in 2023, against a median of 16 for mothers. Mothers' leave against fathers' own time, in weeks: Spain 16 and 16, Germany 14 and 17, Norway 22 and 19, Ireland 42 and 11, Czechia 28 and 2, Indonesia 13 and 0.4.",
    source: id
      ? "Sumber: EPLP Dataset (Spitzer dkk. 2025) via TidyTuesday (2 Juni 2026). Indonesia dari UU 4/2024, bukan dari data EPLP."
      : "Source: EPLP Dataset (Spitzer et al. 2025) via TidyTuesday (2 June 2026). Indonesia from Law 4/2024, not from the EPLP data.",
    views: [
      { kind: "bars", items: fatherMedian(l), unit: "dec1", max: 16 },
      { kind: "slope", from: id ? "Cuti ibu" : "Mothers", to: id ? "Khusus ayah" : "Fathers only", items: motherFather(l), unit: "dec1", min: 0, max: 42 },
    ],
    steps: id
      ? [
          { view: 0, focus: ["y2018"], text: "Ini median minggu cuti yang hanya bisa dipakai ayah, di 21 negara Eropa. Pada 2018, mediannya baru 2 minggu, padahal 10 negara sudah membolehkan ayah ikut memakai cuti orang tua sejak 1991.", note: "2018: 2 minggu" },
          { view: 0, focus: ["y2020"], text: "Pada 2020, mediannya 4,3 minggu. Izin untuk berbagi cuti sudah lama ada, tapi jatah yang khusus untuk ayah masih tipis.", note: "2020: 4,3 minggu" },
          { view: 0, focus: ["y2023", "mom"], text: "Lalu Uni Eropa mewajibkan jatah ayah, dengan batas penerapan Agustus 2022. Pada 2023, mediannya 14,5 minggu, sudah dekat dengan median cuti ibu, 16 minggu.", note: "2023: 14,5 minggu" },
          { view: 1, focus: ["es", "de"], text: "Sekarang di beberapa negara, waktu khusus ayah sudah setara cuti ibu. Spanyol 16 dan 16 minggu, Jerman 14 dan 17 minggu.", note: "Setara" },
          { view: 1, focus: ["id"], text: "Indonesia: ibu sekitar 13 minggu, ayah 2 hari.", note: "Indonesia" },
        ]
      : [
          { view: 0, focus: ["y2018"], text: "These are the median weeks of leave that only fathers can use, across 21 European countries. In 2018 the median was only 2 weeks, although 10 countries had let fathers share parental leave since 1991.", note: "2018: 2 weeks" },
          { view: 0, focus: ["y2020"], text: "In 2020 the median was 4.3 weeks. Permission to share leave had been around for years, but time reserved for fathers was still thin.", note: "2020: 4.3 weeks" },
          { view: 0, focus: ["y2023", "mom"], text: "Then the European Union required time reserved for fathers, with a deadline of August 2022. By 2023 the median was 14.5 weeks, close to mothers' median of 16 weeks.", note: "2023: 14.5 weeks" },
          { view: 1, focus: ["es", "de"], text: "In some countries, fathers' own time now matches mothers' leave. Spain 16 and 16 weeks, Germany 14 and 17 weeks.", note: "Equal" },
          { view: 1, focus: ["id"], text: "Indonesia: about 13 weeks for mothers, 2 days for fathers.", note: "Indonesia" },
        ],
  };
};

const cutiAyah: ReadingConfig = {
  id: {
    summary: {
      claim: "Ayah di Eropa tidak mulai cuti karena kebiasaannya berubah duluan. Mereka mulai cuti setelah aturan memberi jatah khusus yang hangus kalau tidak dipakai.",
      points: [
        "Median waktu yang hanya bisa dipakai ayah di 21 negara Eropa masih 2 minggu pada 2018, lalu melompat ke 14,5 minggu pada 2023.",
        "Di Norwegia, ayah yang cuti naik dari 3% ke 35% setelah jatah khusus ayah diperkenalkan pada 1993.",
        "Di Indonesia, ibu mendapat sekitar 13 minggu, ayah 2 hari.",
      ],
    },
    sure: {
      solid: [
        "Di 21 negara Eropa, median waktu yang hanya bisa dipakai ayah masih 2 minggu pada 2018 dan 14,5 minggu pada 2023, setelah batas penerapan direktif Uni Eropa pada Agustus 2022.",
        "Di Indonesia, menurut UU 4/2024, ibu mendapat 3 bulan cuti melahirkan dan ayah 2 hari.",
      ],
      careful: [
        "Data EPLP mencatat aturan, bukan pemakaian. Bukti bahwa ayah benar-benar mengambil cuti, dari 3% ke 35%, berasal dari satu penelitian di Norwegia.",
        "Waktu khusus ayah saya hitung dengan menjumlahkan dua kolom. Itu keputusan saya agar negara bisa dibandingkan, bukan cara tiap negara menamai cutinya.",
      ],
      hunch: ["Jatah yang dibayar rendah mungkin jarang dipakai, jadi minggu yang sama belum tentu punya arti yang sama di semua negara. Data ini tidak mencatat besar bayarannya."],
      test: "Lihat data pemakaian cuti ayah di Italia atau Polandia, yang baru memberi jatah khusus pada 2023. Kalau persen ayah yang mengambil cuti tidak naik setelah jatah itu ada, aturan saja tidak cukup dan saya salah.",
    },
    guess: {
      [CUTI_FIRST]: {
        kind: "slider",
        question: "Pada 2018, hanya 7 dari 21 negara Eropa yang memberi ayah jatah khusus 8 minggu atau lebih. Tebak dulu: berapa negara pada 2023?",
        min: 0,
        max: 21,
        step: 1,
        start: 9,
        answer: 18,
        unit: "count",
        near: 2,
        explain: "18 negara. Dari 2020 sampai 2023 saja, jumlahnya naik dari 8 ke 18, setelah Uni Eropa mewajibkan jatah ayah.",
      },
    },
    story: { [CUTI_FIRST]: cutiStory("id") },
  },
  en: {
    summary: {
      claim: "Fathers in Europe did not start taking leave because habits changed first. They started once rules gave them time of their own that is lost if unused.",
      points: [
        "The median time only fathers can use across 21 European countries was still 2 weeks in 2018, then jumped to 14.5 weeks by 2023.",
        "In Norway, the share of fathers taking leave rose from 3% to 35% after a fathers' quota began in 1993.",
        "In Indonesia, mothers get about 13 weeks and fathers 2 days.",
      ],
    },
    guess: {
      [CUTI_FIRST]: {
        kind: "slider",
        question: "In 2018, only 7 of 21 European countries gave fathers 8 or more weeks of their own. Guess first: how many by 2023?",
        min: 0,
        max: 21,
        step: 1,
        start: 9,
        answer: 18,
        unit: "count",
        near: 2,
        explain: "18 countries. From 2020 to 2023 alone, the number rose from 8 to 18, after the European Union required time reserved for fathers.",
      },
    },
    story: { [CUTI_FIRST]: cutiStory("en") },
  },
};

export const FIFTY_READING: Record<string, ReadingConfig> = {
  "lagu-jadul-terasa-lebih-bagus-karena-yang-biasa-sudah-dilupakan": lagu,
  "sofa-ikea-murah-cuma-di-negara-kaya": ikea,
  "rumah-sakit-dekat-rumah-belum-tentu-berarti-gampang-berobat": rumahSakit,
  "cuti-ayah-di-eropa-lahir-dari-aturan-bukan-dari-kebiasaan": cutiAyah,
};
