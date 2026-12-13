// app/lib/reading/extras.ts
//
// The showcase studies' extra reading features, by slug and language. Each
// language is written by hand; nothing here is machine-translated. Every
// number is the study's own and was checked against its dataset
// (app/lib/reading/data.ts). A study not listed here still gets the summary
// box, progress bar, section menu and related studies, built from its own
// words.
import type { Lang } from "../ui-text";
import type { ReadingConfig, ReadingExtras } from "./types";
import { KOREA_TFR, NYC_MARATHON, RUPIAH_2000 } from "./data";
import { INK } from "./format";
import { GUESSES } from "./guesses";
import { VIZ } from "./viz";
import { SCENES } from "./scenes";
import { STORIES_1 } from "./stories/batch1";
import { STORIES_2 } from "./stories/batch2";
import { STORIES_3 } from "./stories/batch3";
import { STORIES_4 } from "./stories/batch4";
import { FIFTY_READING } from "./stories/fifty";
import { SURE_1 } from "./sure/batch1";
import { SURE_2 } from "./sure/batch2";
import { SURE_3 } from "./sure/batch3";
import { STORIES_5 } from "./stories/batch5";
import { STORIES_6 } from "./stories/batch6";
import { STORIES_7 } from "./stories/batch7";
import { STORIES_8 } from "./stories/batch8";
import { STORIES_9 } from "./stories/batch9";

const ELEC_MIX = "/work/electricity/mix-2000-2024.png";
const ELEC_GROWTH = "/work/electricity/where-growth-came-from.png";
const ELEC_ASEAN = "/work/electricity/coal-share-asean.png";
const ELEC_SW = "/work/electricity/solar-wind-2024.png";

const RP_LINE = "/work/purchasing-power/rp1-million-since-2000.png";
const RP_YEARLY = "/work/purchasing-power/inflation-yearly.png";
const RP_ASEAN = "/work/purchasing-power/asean-kept.png";

const RUN_BOOM = "/work/marathon/nyc-boom.png";
const RUN_WHO = "/work/marathon/who-runs-now.png";
const RUN_AGE = "/work/marathon/age-curve.png";
const RUN_WALL = "/work/marathon/four-hour-wall.png";
const RUN_LONDON = "/work/marathon/london-ballot.png";

const KR_TFR = "/work/korea-births/tfr.png";
const KR_HOURS = "/work/korea-births/hours-and-births.png";
const KR_MARRIAGE = "/work/korea-births/outside-marriage.png";
const KR_BOK = "/work/korea-births/bok-levers.png";

const rupiahLine = RUPIAH_2000.map(([y, v]) => [y, v] as [number, number]);
const nycTime = NYC_MARATHON.map(([y, , t]) => [y, t] as [number, number]);

const electricity: ReadingConfig = {
  id: {
    summary: {
      claim: "Listrik Indonesia hampir empat kali lipat sejak 2000, dan sebagian besar tambahannya datang dari batubara.",
      points: [
        "Produksi listrik naik dari 98,0 TWh pada 2000 menjadi 371,5 TWh pada 2024.",
        "Dari tambahan 128,3 TWh antara 2015 dan 2024, batubara menyumbang 103,8 TWh, atau 80,9%.",
        "Surya dan angin hanya 0,5% listrik Indonesia pada 2024. Di Vietnam angkanya 12,7%.",
      ],
    },
    scrolly: {
      [ELEC_MIX]: {
        chart: "electricity-mix",
        alt: "Grafik area bertumpuk produksi listrik Indonesia menurut sumber, 2000 sampai 2024. Batubara tumbuh dari sekitar 34 TWh menjadi 228 TWh dan menjadi pita terbesar. Gas mencapai 69 TWh, air 27 TWh, minyak 7 TWh, dan panas bumi, bioenergi, surya serta angin bersama-sama 40 TWh.",
        steps: [
          { text: "Mulai dari ukurannya. Pada 2000, Indonesia menghasilkan 98,0 TWh listrik. Pada 2024, angkanya 371,5 TWh, hampir empat kali lipat.", focus: ["total"], note: "98,0 → 371,5 TWh" },
          { text: "Sekarang saya warnai batubara. Porsinya naik dari 34,7% pada 2000 menjadi 61,5% pada 2024. Pita inilah yang paling melebar.", focus: ["coal"], note: "Batubara 61,5%" },
          { text: "Lihat sepuluh tahun terakhir saja. Dari tambahan 128,3 TWh antara 2015 dan 2024, batubara menyumbang 103,8 TWh, atau 80,9%.", focus: ["coal"], band: [2015, 2024], note: "+103,8 dari +128,3 TWh" },
          { text: "Energi terbarukan tidak hilang. Porsinya 20,0% pada 2000, turun ke 13,8% pada 2015, lalu naik lagi ke 18,1% pada 2024, terutama dari bioenergi, panas bumi dan air.", focus: ["hydro", "other", "solarWind"], note: "Terbarukan 18,1%" },
          { text: "Lalu cari surya dan angin. Pada 2024 keduanya hanya 0,5% listrik Indonesia. Di grafik ini pitanya hampir tidak terlihat.", focus: ["solarWind"], note: "Surya + angin 0,5%" },
        ],
      },
    },
    stat: { [ELEC_GROWTH]: { value: "80,9%", label: "listrik tambahan 2015–2024 yang berasal dari batubara", note: "103,8 dari 128,3 TWh" } },
    title: {
      [ELEC_GROWTH]: "Hampir semua tambahan listrik sejak 2015 datang dari batubara.",
      [ELEC_ASEAN]: "Indonesia dan Filipina makin bergantung pada batubara, sedangkan Thailand berkurang.",
      [ELEC_SW]: "Surya dan angin di Indonesia tertinggal jauh dari negara tetangga.",
    },
  },
  en: {
    summary: {
      claim: "Indonesia makes almost four times the electricity it made in 2000, and most of the extra came from coal.",
      points: [
        "Generation rose from 98.0 TWh in 2000 to 371.5 TWh in 2024.",
        "Of the 128.3 TWh added between 2015 and 2024, coal supplied 103.8 TWh, or 80.9%.",
        "Solar and wind were 0.5% of Indonesia’s electricity in 2024. In Vietnam they were 12.7%.",
      ],
    },
    scrolly: {
      [ELEC_MIX]: {
        chart: "electricity-mix",
        alt: "Stacked area chart of Indonesia’s electricity generation by source from 2000 to 2024. Coal grows from about 34 TWh to 228 TWh and becomes the largest band; gas reaches 69 TWh, hydro 27, oil 7, and geothermal, bio, solar and wind together 40.",
        steps: [
          { text: "Start with the size. In 2000 Indonesia generated 98.0 TWh of electricity. In 2024 it generated 371.5 TWh, almost four times as much.", focus: ["total"], note: "98.0 → 371.5 TWh" },
          { text: "Now colour in coal. Its share went from 34.7% in 2000 to 61.5% in 2024. This is the band that does most of the widening.", focus: ["coal"], note: "Coal 61.5%" },
          { text: "Look at the last ten years alone. Of the 128.3 TWh added between 2015 and 2024, coal supplied 103.8 TWh, which is 80.9%.", focus: ["coal"], band: [2015, 2024], note: "+103.8 of +128.3 TWh" },
          { text: "Renewables did not disappear. Their share was 20.0% in 2000, slipped to 13.8% in 2015 and climbed back to 18.1% in 2024, mostly through bioenergy, geothermal and hydro.", focus: ["hydro", "other", "solarWind"], note: "Renewables 18.1%" },
          { text: "Now look for solar and wind. In 2024 they made 0.5% of Indonesia’s electricity. On this chart the band is barely there.", focus: ["solarWind"], note: "Solar + wind 0.5%" },
        ],
      },
    },
    stat: { [ELEC_GROWTH]: { value: "80.9%", label: "of the electricity added from 2015 to 2024 came from coal", note: "103.8 of 128.3 TWh" } },
    title: {
      [ELEC_GROWTH]: "Almost all the electricity added since 2015 came from coal.",
      [ELEC_ASEAN]: "Indonesia and the Philippines leaned further on coal; Thailand moved away from it.",
      [ELEC_SW]: "Indonesia is far behind its neighbours on solar and wind.",
    },
  },
};

const rupiah: ReadingConfig = {
  id: {
    summary: {
      claim: "Uang yang disimpan diam saja pasti menyusut: Rp 1 juta dari tahun 2000 hanya bernilai sekitar seperempatnya pada 2025.",
      points: [
        "Pada 2025, Rp 1 juta dari tahun 2000 setara dengan Rp 250.025 daya beli tahun 2000.",
        "Kerusakan terbesar terjadi lebih awal: pada 2010 nilainya sudah tinggal sekitar Rp 440 ribu.",
        "Thailand dan Malaysia mempertahankan sekitar 60% daya beli. Indonesia hanya 25,0%.",
      ],
    },
    guess: {
      [RP_LINE]: {
        kind: "slider",
        question: "Kamu menyimpan Rp 1 juta di bawah kasur pada tahun 2000. Pada 2025, uang itu bisa membeli barang senilai berapa rupiah tahun 2000?",
        min: 0, max: 1_000_000, step: 10_000, start: 600_000, answer: 250_025, unit: "rupiah", near: 75_000,
        explain: "Jawabannya Rp 250.025. Harga naik sekitar empat kali lipat, rata-rata 5,70% per tahun selama 25 tahun.",
      },
    },
    chart: {
      [RP_LINE]: {
        title: "Rp 1 juta dari tahun 2000 kehilangan sekitar tiga perempat daya belinya.",
        caption: "Nilai Rp 1 juta dari tahun 2000, dalam rupiah tahun 2000. Ketuk atau geser di grafik untuk melihat tiap tahun. Sumber: indeks harga konsumen Bank Dunia.",
        alt: "Grafik garis daya beli Rp 1 juta dari tahun 2000: sekitar Rp 440 ribu pada 2010, Rp 286 ribu pada 2020 dan Rp 250 ribu pada 2025, dalam rupiah tahun 2000.",
        series: [{ key: "rp", label: "Daya beli", color: INK.point, points: rupiahLine }],
        unit: "rupiah", yMin: 0, yMax: 1_000_000, marks: [2010, 2020, 2025],
      },
    },
    stat: { [RP_YEARLY]: { value: "58,5%", label: "kenaikan harga dalam satu tahun, 1998", note: "lalu 20,5% pada 1999" } },
    title: {
      [RP_YEARLY]: "Satu tahun, 1998, menjelaskan banyak hal.",
      [RP_ASEAN]: "Indonesia dan Vietnam menyimpan daya beli paling sedikit di antara lima negara ini.",
    },
    pull: { [RP_ASEAN]: "Angka yang tidak berubah sebenarnya sedang mengecil diam-diam." },
  },
  en: {
    summary: {
      claim: "Money that sits still shrinks: a million rupiah from 2000 bought only about a quarter as much in 2025.",
      points: [
        "In 2025, a million rupiah from 2000 is worth 250,025 rupiah of 2000 buying power.",
        "Most of the damage came early: by 2010 it was already down to about 440 thousand.",
        "Thailand and Malaysia kept about 60% of their buying power. Indonesia kept 25.0%.",
      ],
    },
    guess: {
      [RP_LINE]: {
        kind: "slider",
        question: "You put a million rupiah under the mattress in 2000. In 2025, how much of 2000’s money is it worth?",
        min: 0, max: 1_000_000, step: 10_000, start: 600_000, answer: 250_025, unit: "rupiah", near: 75_000,
        explain: "The answer is Rp 250,025. Prices rose about four times over, an average of 5.70% a year for 25 years.",
      },
    },
    chart: {
      [RP_LINE]: {
        title: "A million rupiah from 2000 lost about three quarters of its buying power.",
        caption: "What a million rupiah from 2000 still buys, in 2000 rupiah. Tap or drag across the chart to see each year. Source: World Bank consumer price index.",
        alt: "Line chart of what a million rupiah from 2000 still buys: about 440 thousand in 2010, 286 thousand in 2020 and 250 thousand in 2025, in 2000 rupiah.",
        series: [{ key: "rp", label: "Buying power", color: INK.point, points: rupiahLine }],
        unit: "rupiah", yMin: 0, yMax: 1_000_000, marks: [2010, 2020, 2025],
      },
    },
    stat: { [RP_YEARLY]: { value: "58.5%", label: "price rise in a single year, 1998", note: "then 20.5% in 1999" } },
    title: {
      [RP_YEARLY]: "One year, 1998, explains a lot.",
      [RP_ASEAN]: "Indonesia and Vietnam kept the least buying power of the five.",
    },
    pull: { [RP_ASEAN]: "A number that stays the same is quietly getting smaller." },
  },
};

const marathon: ReadingConfig = {
  id: {
    summary: {
      claim: "Maraton makin lambat bukan karena pelarinya makin buruk, tetapi karena pesertanya makin banyak dan makin beragam.",
      points: [
        "Rata-rata waktu Maraton New York naik 43 menit antara 1980 dan 2013, sementara jumlah finisher naik empat kali lipat.",
        "Sekitar 70% perlambatan 1999–2013 datang dari siapa yang berlari, bukan dari pelari yang makin lambat.",
        "Dalam lima menit sebelum 4 jam, finisher 1,39 kali lebih banyak daripada lima menit sesudahnya.",
      ],
    },
    guess: {
      [RUN_BOOM]: {
        kind: "draw",
        question: "Finisher Maraton New York naik dari 12.507 orang pada 1980 menjadi 50.062 pada 2013. Rata-rata waktu finisnya jadi lebih cepat atau lebih lambat? Gambar garisnya dari 1990 sampai 2013.",
        points: nycTime, knownUntil: 1990, yMin: 180, yMax: 300, unit: "minutes", label: "Rata-rata waktu finis",
        explain: "Rata-rata waktu naik dari 3 j 46 m pada 1980 menjadi 4 j 29 m pada 2013, 43 menit lebih lambat. Tidak ada lomba pada 2012 karena Badai Sandy.",
      },
    },
    stat: {
      [RUN_WHO]: { value: "≈70%", label: "perlambatan 1999–2013 yang datang dari perubahan siapa yang berlari", note: "3,9 dari 5,6 menit" },
      [RUN_WALL]: { value: "1,39×", label: "finisher dalam lima menit sebelum 4 jam, dibanding lima menit sesudahnya", note: "22.138 lawan 15.896 orang, 2010" },
    },
    title: {
      [RUN_WHO]: "Sebagian besar perlambatan datang dari siapa yang ikut berlari.",
      [RUN_AGE]: "Bagi pelari biasa, usia 25 sampai 45 hampir tidak mengubah waktu finis.",
      [RUN_WALL]: "Banyak orang mempercepat langkah tepat sebelum angka bulat.",
      [RUN_LONDON]: "Lebih dari sejuta orang berebut tempat di lomba yang hanya muat sekitar enam puluh ribu.",
    },
  },
  en: {
    summary: {
      claim: "Marathons got slower not because runners got worse, but because many more, and many different, people started running them.",
      points: [
        "The New York average got 43 minutes slower between 1980 and 2013, while finishers grew four times over.",
        "About 70% of the 1999–2013 slowdown comes from who runs, not from anyone running worse.",
        "In the five minutes before four hours, 1.39 times as many people finished as in the five minutes after.",
      ],
    },
    guess: {
      [RUN_BOOM]: {
        kind: "draw",
        question: "New York Marathon finishers went from 12,507 in 1980 to 50,062 in 2013. Did the average finishing time get faster or slower? Draw the line from 1990 to 2013.",
        points: nycTime, knownUntil: 1990, yMin: 180, yMax: 300, unit: "minutes", label: "Average finishing time",
        explain: "The average went from 3h 46m in 1980 to 4h 29m in 2013, 43 minutes slower. There was no race in 2012 because of Hurricane Sandy.",
      },
    },
    stat: {
      [RUN_WHO]: { value: "~70%", label: "of the 1999–2013 slowdown comes from a different mix of runners", note: "3.9 of 5.6 minutes" },
      [RUN_WALL]: { value: "1.39×", label: "as many finishers in the five minutes before 4:00 as in the five after", note: "22,138 against 15,896, 2010" },
    },
    title: {
      [RUN_WHO]: "Most of the slowdown is about who runs.",
      [RUN_AGE]: "For the typical runner, age 25 to 45 barely changes the time.",
      [RUN_WALL]: "People find something extra just before a round number.",
      [RUN_LONDON]: "Over a million people want a place in a race that takes about sixty thousand.",
    },
  },
};

const korea: ReadingConfig = {
  id: {
    summary: {
      claim: "Angka kelahiran Korea Selatan jatuh terutama lewat pernikahan, bukan hanya lewat jam kerja.",
      points: [
        "Pada 2023, perempuan Korea rata-rata punya 0,72 anak, terendah di dunia.",
        "Jam kerja turun sekitar sepertiga sejak 1970, tetapi kelahiran terus turun.",
        "Sekitar 94% bayi Korea lahir dari pasangan menikah. Ketika pernikahan naik 14,9% pada 2024, kelahiran ikut naik.",
      ],
    },
    guess: {
      [KR_TFR]: {
        kind: "slider",
        question: "Pada 1970, perempuan Korea Selatan rata-rata punya 4,53 anak. Berapa angkanya pada 2023?",
        min: 0, max: 3, step: 0.05, start: 1.5, answer: 0.72, unit: "tfr", near: 0.2,
        explain: "Jawabannya 0,72, angka terendah di dunia. Angka 2,1 adalah tingkat yang menjaga jumlah penduduk tetap stabil tanpa migrasi.",
      },
    },
    chart: {
      [KR_TFR]: {
        title: "Dari 4,53 anak menjadi 0,72 dalam 53 tahun.",
        caption: "Anak per perempuan di Korea Selatan. Titik adalah tahun yang datanya saya punya, dan garis hanya menghubungkannya. Sumber: Statistics Korea.",
        alt: "Grafik angka kelahiran total Korea Selatan: 4,53 pada 1970, 2,06 pada 1983, 1,48 pada 2000, 1,23 pada 2010, 1,24 pada 2015, 0,72 pada 2023, 0,75 pada 2024 dan 0,80 pada 2025. Garis putus-putus menandai tingkat pengganti 2,1.",
        series: [{ key: "tfr", label: "Anak per perempuan", color: INK.point, points: KOREA_TFR }],
        unit: "tfr", yMin: 0, yMax: 5, dots: true, ref: { y: 2.1, label: "Tingkat pengganti 2,1" },
      },
    },
    stat: { [KR_MARRIAGE]: { value: "1,9%", label: "kelahiran di luar nikah di Korea Selatan pada 2014", note: "Prancis 56,7%, Jepang 2,3%" } },
    title: {
      [KR_HOURS]: "Jam kerja turun sepertiga, tetapi kelahiran tetap jatuh.",
      [KR_MARRIAGE]: "Di Korea, hampir semua bayi lahir setelah pernikahan.",
      [KR_BOK]: "Dalam model Bank of Korea, kepadatan kota jauh lebih berpengaruh daripada harga rumah.",
    },
  },
  en: {
    summary: {
      claim: "Korea’s birth rate fell mostly through the wedding, not only through working hours.",
      points: [
        "In 2023 a Korean woman had 0.72 children on average, the lowest of any country.",
        "Working hours fell by about a third since 1970, and births kept falling.",
        "About 94% of Korean babies are born to married parents. When weddings rose 14.9% in 2024, births followed.",
      ],
    },
    guess: {
      [KR_TFR]: {
        kind: "slider",
        question: "In 1970 a South Korean woman had 4.53 children on average. What was the number in 2023?",
        min: 0, max: 3, step: 0.05, start: 1.5, answer: 0.72, unit: "tfr", near: 0.2,
        explain: "The answer is 0.72, the lowest in the world. 2.1 is the level that keeps a population stable without migration.",
      },
    },
    chart: {
      [KR_TFR]: {
        title: "From 4.53 children to 0.72 in 53 years.",
        caption: "Children per woman in South Korea. Dots are the years I have figures for; the line only joins them. Source: Statistics Korea.",
        alt: "South Korea’s total fertility rate: 4.53 in 1970, 2.06 in 1983, 1.48 in 2000, 1.23 in 2010, 1.24 in 2015, 0.72 in 2023, 0.75 in 2024 and 0.80 in 2025. A dashed line marks the replacement level of 2.1.",
        series: [{ key: "tfr", label: "Children per woman", color: INK.point, points: KOREA_TFR }],
        unit: "tfr", yMin: 0, yMax: 5, dots: true, ref: { y: 2.1, label: "Replacement level 2.1" },
      },
    },
    stat: { [KR_MARRIAGE]: { value: "1.9%", label: "of South Korean births were outside marriage in 2014", note: "France 56.7%, Japan 2.3%" } },
    title: {
      [KR_HOURS]: "Hours fell by a third, and births still fell.",
      [KR_MARRIAGE]: "In Korea, almost every baby comes after a wedding.",
      [KR_BOK]: "In the Bank of Korea’s model, crowding matters far more than house prices.",
    },
  },
};

const BASE: Record<string, ReadingConfig> = {
  "where-indonesia-s-new-electricity-came-from": electricity,
  "what-a-million-rupiah-from-2000-buys-today": rupiah,
  "marathons-got-slower-because-more-of-us-started-running": marathon,
  "korea-s-missing-babies-shorter-hours-later-weddings": korea,
  ...GUESSES,
  ...FIFTY_READING,
};

/** Scrolling stories, merged into each study's extras by language. */
const STORIES = [STORIES_1, STORIES_2, STORIES_3, STORIES_4, STORIES_5, STORIES_6, STORIES_7, STORIES_8, STORIES_9];

export const READING: Record<string, ReadingConfig> = (() => {
  const out: Record<string, ReadingConfig> = { ...BASE };
  for (const set of STORIES) {
    for (const [slug, byLang] of Object.entries(set)) {
      const cur: ReadingConfig = { ...out[slug] };
      for (const lang of ["id", "en"] as const) {
        const prev = cur[lang] ?? {};
        cur[lang] = { ...prev, story: { ...prev.story, ...byLang[lang] } };
      }
      out[slug] = cur;
    }
  }
  // Guesses and "How sure I am" boxes added after the padel lessons: merged
  // field by field, so a study's earlier guess or story stays.
  for (const set of [SURE_1, SURE_2, SURE_3]) {
    for (const [slug, byLang] of Object.entries(set)) {
      const cur: ReadingConfig = { ...out[slug] };
      for (const lang of ["id", "en"] as const) {
        const add = byLang[lang];
        if (!add) continue;
        const prev = cur[lang] ?? {};
        cur[lang] = { ...prev, ...add, guess: { ...prev.guess, ...add.guess } };
      }
      out[slug] = cur;
    }
  }
  return out;
})();

/** The extras for one copy of a study. None for a language not written. */
export function readingFor(slug: string, lang: Lang): ReadingExtras | undefined {
  const base = READING[slug]?.[lang];
  const viz = VIZ[slug]?.[lang]?.viz;
  const scene = SCENES[slug]?.[lang];
  if (!viz && !scene) return base;
  return { ...base, ...(viz && { viz }), ...(scene && { scene }) };
}

