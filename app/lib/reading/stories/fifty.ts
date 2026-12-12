// app/lib/reading/stories/fifty.ts
// Interactive extras for the data studies added in the push to 50 articles
// (Dec 2026): a guess before the key picture and a scrolling story after it.
// Every number was computed from the public dataset named in `source` and is
// also stated in the study's own text.
import type { ReadingConfig, Story, StoryItem } from "../types";
import { INK } from "../format";

type L = "id" | "en";

// ── Lagu jadul: survivorship bias ───────────────────────────────────────
const SONG_1965 = "/work/lagu-jadul/1965.png";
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
  },
};

export const FIFTY_READING: Record<string, ReadingConfig> = {
  "lagu-jadul-terasa-lebih-bagus-karena-yang-biasa-sudah-dilupakan": lagu,
};
