// app/lib/reading/stories/batch2.ts
// Scrolling stories for batch 2 of the deeper studies (Dec 2026). Each hangs
// on a picture the live study already has, so it shows as soon as the site
// deploys. Every number was recomputed from the public dataset in `source`
// and also appears in the deeper text of the study.
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };
type L = "id" | "en";

const T_FARE = "/work/titanic/fare-effect-shrinks.png";
const W_UNMARRIED = "/work/cost-of-waiting/unmarried-youth.png";
const A_MEDAL = "/work/achievement-society/who-gets-a-medal.png";
const M_WHO = "/work/marathon/who-runs-now.png";

// ── Titanic ─────────────────────────────────────────────────────────────
const byClass = (l: L) => [
  { key: "first", label: l === "id" ? "Kelas satu" : "First class", value: 63.0 },
  { key: "second", label: l === "id" ? "Kelas dua" : "Second class", value: 47.3 },
  { key: "third", label: l === "id" ? "Kelas tiga" : "Third class", value: 24.2 },
];
const groups = (l: L, v: [number, number, number]) => [
  { key: "alone", label: l === "id" ? "Sendirian" : "Alone", value: v[0], color: INK.greyDark },
  { key: "small", label: l === "id" ? "1–3 kerabat" : "1–3 relatives", value: v[1] },
  { key: "big", label: l === "id" ? "4 kerabat atau lebih" : "4 or more relatives", value: v[2], color: INK.second },
];
const kids = (l: L) => [
  { key: "first", label: l === "id" ? "Anak kelas satu" : "First-class children", value: 83.3 },
  { key: "second", label: l === "id" ? "Anak kelas dua" : "Second-class children", value: 100 },
  { key: "third", label: l === "id" ? "Anak kelas tiga" : "Third-class children", value: 43.1, color: INK.second },
];

const titanic: ByLang = {
  id: {
    [T_FARE]: {
      title: "Kalau bukan tarif, apa yang memisahkan yang selamat?",
      alt: "Cerita bergulir empat grafik dari 891 penumpang Titanic. Selamat menurut kelas: kelas satu 63,0%, kelas dua 47,3%, kelas tiga 24,2%. Menurut rombongan: sendirian 30,4%, satu sampai tiga kerabat 57,9%, empat kerabat atau lebih 16,1%. Di kelas tiga saja: 21,3%, 40,7% dan 7,4%. Anak di bawah 16 tahun: kelas satu 83,3%, kelas dua 100%, kelas tiga 43,1%.",
      source: "Sumber: dataset latihan 891 penumpang Titanic (salinan seaborn-data). Anak adalah penumpang dengan usia tercatat di bawah 16 tahun.",
      views: [
        { kind: "bars", items: byClass("id"), unit: "pct", max: 100 },
        { kind: "bars", items: groups("id", [30.4, 57.9, 16.1]), unit: "pct", max: 100 },
        { kind: "bars", items: groups("id", [21.3, 40.7, 7.4]), unit: "pct", max: 100 },
        { kind: "bars", items: kids("id"), unit: "pct", max: 100 },
      ],
      steps: [
        { view: 0, focus: ["first", "third"], text: "Di 891 penumpang yang sama, kelas sangat menentukan. Kelas satu selamat 63%, kelas tiga hanya 24%.", note: "63% lawan 24%" },
        { view: 1, focus: ["alone"], text: "Sekarang kelompokkan menurut rombongan. Penumpang yang sendirian selamat 30%, dan kebanyakan dari mereka laki-laki.", note: "Sendirian 30%" },
        { view: 1, focus: ["small"], text: "Rombongan kecil, satu sampai tiga kerabat, paling sering selamat, yaitu 58%." },
        { view: 1, focus: ["big"], text: "Keluarga besar, dengan empat kerabat atau lebih, hanya selamat 16%. Itu 10 dari 62 orang.", note: "Keluarga besar 16%" },
        { view: 2, focus: ["big"], text: "Apakah ini hanya soal kelas? Di dalam kelas tiga pun polanya sama. Hanya 4 dari 54 anggota keluarga besar yang selamat.", note: "Kelas tiga: 7%" },
        { view: 3, focus: ["second", "third"], text: "Anak-anak juga tidak setara. Semua 19 anak kelas dua selamat, tapi hanya 25 dari 58 anak kelas tiga.", note: "Anak kelas tiga 43%" },
      ],
    },
  },
  en: {
    [T_FARE]: {
      title: "If not the fare, what separated those who survived?",
      alt: "A scrolling story in four charts from 891 Titanic passengers. Survival by class: first 63.0%, second 47.3%, third 24.2%. By group: alone 30.4%, one to three relatives 57.9%, four or more relatives 16.1%. Third class only: 21.3%, 40.7% and 7.4%. Children under 16: first class 83.3%, second class 100%, third class 43.1%.",
      source: "Source: the Titanic training set of 891 passengers (seaborn-data copy). Children are passengers with a recorded age under 16.",
      views: [
        { kind: "bars", items: byClass("en"), unit: "pct", max: 100 },
        { kind: "bars", items: groups("en", [30.4, 57.9, 16.1]), unit: "pct", max: 100 },
        { kind: "bars", items: groups("en", [21.3, 40.7, 7.4]), unit: "pct", max: 100 },
        { kind: "bars", items: kids("en"), unit: "pct", max: 100 },
      ],
      steps: [
        { view: 0, focus: ["first", "third"], text: "Among the same 891 passengers, class mattered a great deal. First class survived 63% of the time, third class only 24%.", note: "63% against 24%" },
        { view: 1, focus: ["alone"], text: "Now group them by who they travelled with. Those alone survived 30% of the time, and most of them were men.", note: "Alone 30%" },
        { view: 1, focus: ["small"], text: "Small groups, with one to three relatives, survived most often, at 58%." },
        { view: 1, focus: ["big"], text: "Big families, with four or more relatives, survived only 16% of the time. That is 10 of 62 people.", note: "Big families 16%" },
        { view: 2, focus: ["big"], text: "Is this only about class? Inside third class the pattern is the same. Only 4 of 54 members of big families survived.", note: "Third class: 7%" },
        { view: 3, focus: ["second", "third"], text: "Children were not equal either. All 19 second-class children survived, but only 25 of 58 in third class.", note: "Third-class children 43%" },
      ],
    },
  },
};

// ── What waiting costs ──────────────────────────────────────────────────
const marriageLines = (l: L) => [
  {
    key: "indonesia", label: "Indonesia", color: INK.point,
    points: [[1976, 19.4], [1985, 21.1], [1987, 21.7], [1991, 21.5], [1994, 21.8], [1995, 22.2], [1997, 21.8], [2000, 22.5], [2002, 22.1], [2005, 23.4], [2007, 22.3], [2012, 21.8], [2017, 22.4]] as [number, number][],
  },
  {
    key: "thailand", label: "Thailand", color: INK.green,
    points: [[1970, 22.0], [1980, 22.8], [1990, 23.5], [2000, 24.1], [2010, 24.9]] as [number, number][],
  },
  {
    key: "japan", label: l === "id" ? "Jepang" : "Japan", color: INK.second,
    points: [[1970, 24.7], [1975, 24.5], [1980, 25.1], [1985, 25.8], [1990, 26.9], [1995, 27.7], [2000, 28.6], [2005, 29.4], [2010, 29.7], [2015, 29.2]] as [number, number][],
  },
];
const marriageLatest = (l: L) => [
  { key: "indonesia", label: "Indonesia (2017)", value: 22.4, color: INK.point },
  { key: "vietnam", label: "Vietnam (2015)", value: 22.8 },
  { key: "thailand", label: "Thailand (2010)", value: 24.9 },
  { key: "malaysia", label: "Malaysia (2010)", value: 25.7 },
  { key: "singapore", label: l === "id" ? "Singapura (2010)" : "Singapore (2010)", value: 27.9 },
  { key: "japan", label: l === "id" ? "Jepang (2015)" : "Japan (2015)", value: 29.2 },
];

const waiting: ByLang = {
  id: {
    [W_UNMARRIED]: {
      title: "Dibanding tetangga, seberapa belakangan perempuan Indonesia menikah?",
      alt: "Cerita bergulir dua grafik. Garis usia rata-rata perempuan saat pertama menikah: Indonesia dari 19,4 tahun (1976) ke 22,2 (1995) dan 22,4 (2017); Thailand dari 22,0 (1970) ke 24,9 (2010); Jepang dari 24,7 (1970) ke 29,2 (2015). Titik data terakhir: Indonesia 22,4, Vietnam 22,8, Thailand 24,9, Malaysia 25,7, Singapura 27,9, Jepang 29,2 tahun.",
      source: "Sumber: perkiraan PBB, Estimated average age at marriage, lewat owid-datasets milik Our World in Data. Tahun data terakhir berbeda di tiap negara.",
      views: [
        { kind: "lines", series: marriageLines("id"), unit: "years", yMin: 18, yMax: 31, gap: 10 },
        { kind: "dots", items: marriageLatest("id"), unit: "years", min: 20, max: 31 },
      ],
      steps: [
        { view: 0, focus: ["indonesia"], text: "Garis biru adalah usia rata-rata perempuan Indonesia saat pertama menikah, menurut perkiraan PBB. Dari 19,4 tahun pada 1976, garis ini naik ke sekitar 22 tahun pada pertengahan 1990-an.", note: "1976: 19,4 tahun" },
        { view: 0, focus: ["indonesia"], text: "Setelah itu garisnya hampir datar. Pada 2017 angkanya 22,4 tahun, hampir sama dengan 1995.", note: "2017: 22,4 tahun" },
        { view: 0, focus: ["japan"], text: "Bandingkan dengan Jepang. Perempuan Jepang menikah pada usia 24,7 tahun pada 1970, dan 29,2 tahun pada 2015.", note: "Jepang 29,2 tahun" },
        { view: 0, focus: ["thailand"], text: "Thailand naik pelan tapi terus, dari 22,0 ke 24,9 tahun antara 1970 dan 2010." },
        { view: 1, focus: ["indonesia"], text: "Dengan data terakhir tiap negara, Indonesia ada di ujung termuda. Lonjakan anak muda yang belum menikah di data BPS terjadi terutama setelah 2020, jadi belum terlihat di sini.", note: "Indonesia 22,4 tahun" },
      ],
    },
  },
  en: {
    [W_UNMARRIED]: {
      title: "Next to the neighbours, how late do Indonesian women marry?",
      alt: "A scrolling story in two charts. Lines of women’s average age at first marriage: Indonesia from 19.4 (1976) to 22.2 (1995) and 22.4 (2017); Thailand from 22.0 (1970) to 24.9 (2010); Japan from 24.7 (1970) to 29.2 (2015). Latest data points: Indonesia 22.4, Vietnam 22.8, Thailand 24.9, Malaysia 25.7, Singapore 27.9, Japan 29.2 years.",
      source: "Source: UN estimates, Estimated average age at marriage, via Our World in Data’s owid-datasets. The latest year differs by country.",
      views: [
        { kind: "lines", series: marriageLines("en"), unit: "years", yMin: 18, yMax: 31, gap: 10 },
        { kind: "dots", items: marriageLatest("en"), unit: "years", min: 20, max: 31 },
      ],
      steps: [
        { view: 0, focus: ["indonesia"], text: "The blue line is the average age at which Indonesian women first marry, as the UN estimates it. From 19.4 in 1976, it rose to about 22 by the mid-1990s.", note: "1976: 19.4 years" },
        { view: 0, focus: ["indonesia"], text: "After that the line is almost flat. In 2017 it was 22.4, almost the same as in 1995.", note: "2017: 22.4 years" },
        { view: 0, focus: ["japan"], text: "Compare Japan. Japanese women married at 24.7 in 1970, and at 29.2 in 2015.", note: "Japan 29.2 years" },
        { view: 0, focus: ["thailand"], text: "Thailand rose slowly but steadily, from 22.0 to 24.9 between 1970 and 2010." },
        { view: 1, focus: ["indonesia"], text: "On each country’s latest data, Indonesia sits at the young end. The jump in unmarried young people in the BPS data came mostly after 2020, so it does not show here yet.", note: "Indonesia 22.4 years" },
      ],
    },
  },
};

// ── The achievement society ─────────────────────────────────────────────
const games = (l: L) => [
  { key: "once", label: l === "id" ? "Sekali" : "Once", value: 73.7 },
  { key: "twice", label: l === "id" ? "Dua kali" : "Twice", value: 18.7, color: INK.grey },
  { key: "three", label: l === "id" ? "Tiga kali" : "Three times", value: 5.6, color: INK.greyDark },
  { key: "four", label: l === "id" ? "Empat kali atau lebih" : "Four or more", value: 2.0, color: INK.second },
];
const medalRate = (l: L) => [
  { key: "once", label: l === "id" ? "Ikut sekali" : "Came once", value: 16.1 },
  { key: "twice", label: l === "id" ? "Ikut dua kali" : "Came twice", value: 30.2 },
  { key: "three", label: l === "id" ? "Ikut tiga kali" : "Came three times", value: 46.1 },
  { key: "four", label: l === "id" ? "Empat kali atau lebih" : "Four or more", value: 60.4, color: INK.second },
];
const inaMedals = (l: L) => [
  { key: "badminton", label: l === "id" ? "Bulu tangkis" : "Badminton", value: 19 },
  { key: "weightlifting", label: l === "id" ? "Angkat besi" : "Weightlifting", value: 10 },
  { key: "archery", label: l === "id" ? "Panahan" : "Archery", value: 1 },
];

const achievement: ByLang = {
  id: {
    [A_MEDAL]: {
      title: "Siapa yang terus kembali ke Olimpiade?",
      alt: "Cerita bergulir tiga grafik. Dari 114.985 atlet Olimpiade Musim Panas 1896–2016: 73,7% ikut sekali, 18,7% dua kali, 5,6% tiga kali, 2,0% empat kali atau lebih. Yang pernah meraih medali: 16,1%, 30,2%, 46,1% dan 60,4%. Medali Indonesia sampai 2016: bulu tangkis 19, angkat besi 10, panahan 1.",
      source: "Sumber: “120 years of Olympic history” (sports-reference.com, lewat TidyTuesday), Olimpiade Musim Panas 1896–2016, tanpa kompetisi seni.",
      views: [
        { kind: "waffle", items: games("id") },
        { kind: "bars", items: medalRate("id"), unit: "pct", max: 100 },
        { kind: "bars", items: inaMedals("id"), unit: "count" },
      ],
      steps: [
        { view: 0, focus: ["once"], text: "Dari 114.985 atlet Olimpiade Musim Panas sejak 1896, 73,7% hanya ikut sekali.", note: "73,7% hanya sekali" },
        { view: 0, focus: ["four"], text: "Hanya 2,0% yang ikut empat kali atau lebih." },
        { view: 1, focus: ["once", "four"], text: "Yang datang sekali jarang membawa pulang medali, hanya 16,1%. Yang datang empat kali atau lebih, 60,4%.", note: "16,1% lawan 60,4%" },
        { view: 1, focus: ["four"], text: "Arahnya bisa dua-duanya. Pemenang lebih mungkin dikirim lagi, dan yang sering ikut punya lebih banyak peluang menang." },
        { view: 2, focus: ["badminton"], text: "Untuk Indonesia, semua 30 medali sampai 2016 datang dari tiga cabang. Bulu tangkis menyumbang 19.", note: "19 dari 30 medali" },
      ],
    },
  },
  en: {
    [A_MEDAL]: {
      title: "Who keeps coming back to the Olympics?",
      alt: "A scrolling story in three charts. Of 114,985 Summer Olympians 1896–2016: 73.7% came once, 18.7% twice, 5.6% three times, 2.0% four or more. Share who ever won a medal: 16.1%, 30.2%, 46.1% and 60.4%. Indonesia’s medals up to 2016: badminton 19, weightlifting 10, archery 1.",
      source: "Source: “120 years of Olympic history” (sports-reference.com, via TidyTuesday), Summer Olympics 1896–2016, without art competitions.",
      views: [
        { kind: "waffle", items: games("en") },
        { kind: "bars", items: medalRate("en"), unit: "pct", max: 100 },
        { kind: "bars", items: inaMedals("en"), unit: "count" },
      ],
      steps: [
        { view: 0, focus: ["once"], text: "Of 114,985 Summer Olympians since 1896, 73.7% came only once.", note: "73.7% only once" },
        { view: 0, focus: ["four"], text: "Only 2.0% came four times or more." },
        { view: 1, focus: ["once", "four"], text: "Those who came once rarely took home a medal, only 16.1%. Of those who came four times or more, 60.4% did.", note: "16.1% against 60.4%" },
        { view: 1, focus: ["four"], text: "It can run both ways. Winners are more likely to be sent again, and those who come often get more chances to win." },
        { view: 2, focus: ["badminton"], text: "For Indonesia, all 30 medals up to 2016 came from three sports. Badminton gave 19 of them.", note: "19 of 30 medals" },
      ],
    },
  },
};

// ── The marathon boom ───────────────────────────────────────────────────
const nycYears = [1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 2009, 2011, 2013];
const womenShare = [28.9, 28.4, 29.2, 32.2, 33.8, 32.8, 32.8, 32.5, 32.5, 33.8, 34.8, 36.5, 39.0];
const over50Share = [18.3, 19.6, 19.2, 17.0, 16.5, 17.2, 18.0, 19.4, 19.4, 20.2, 19.8, 20.7, 20.5];
const zip = (v: number[]) => nycYears.map((y, i) => [y, v[i]] as [number, number]);
const runners = (l: L) => [
  { key: "women", label: l === "id" ? "Perempuan" : "Women", color: INK.point, points: zip(womenShare) },
  { key: "over50", label: l === "id" ? "Usia 50+" : "Aged 50+", color: INK.second, points: zip(over50Share) },
];
const shift = (l: L) => [
  { key: "women", label: l === "id" ? "Perempuan" : "Women", value: 28.9, b: 39.0, color: INK.point },
  { key: "over50", label: l === "id" ? "Usia 50+" : "Aged 50+", value: 18.3, b: 20.5, color: INK.second },
];
const medianTime = (l: L) => [
  { key: "men", label: l === "id" ? "Laki-laki" : "Men", value: 251.4, color: INK.greyDark },
  { key: "women", label: l === "id" ? "Perempuan" : "Women", value: 277.8 },
];

const marathon: ByLang = {
  id: {
    [M_WHO]: {
      title: "Siapa saja yang kini berlari di New York?",
      alt: "Cerita bergulir tiga grafik dari sampel finisher Maraton New York. Porsi perempuan naik dari 28,9% pada 1999 ke 39,0% pada 2013. Porsi pelari usia 50 tahun ke atas naik dari 18,3% ke 20,5%. Waktu tengah 2013: laki-laki 4 jam 11 menit, perempuan 4 jam 38 menit.",
      source: "Sumber: catatan pelari New York di paket data4marathons (Allen, Dechow, Pope dan Wu, 2017), sampel separuh finisher, tanpa 2010 dan 2012.",
      views: [
        { kind: "lines", series: runners("id"), unit: "pct", yMin: 10, yMax: 45, gap: 2 },
        { kind: "slope", from: "1999", to: "2013", items: shift("id"), unit: "pct", min: 10, max: 45 },
        { kind: "bars", items: medianTime("id"), unit: "minutes" },
      ],
      steps: [
        { view: 0, focus: ["women"], text: "Garis biru adalah porsi perempuan di antara finisher New York. Pada 1999 porsinya 28,9%.", note: "1999: 28,9%" },
        { view: 0, focus: ["women"], text: "Pada 2013 porsinya 39,0%. Hampir empat dari sepuluh finisher adalah perempuan.", note: "2013: 39,0%" },
        { view: 0, focus: ["over50"], text: "Garis oranye adalah pelari berusia 50 tahun ke atas. Porsinya naik lebih pelan, dari 18,3% ke 20,5%." },
        { view: 1, focus: ["women", "over50"], text: "Dalam empat belas tahun, wajah lomba ini berubah. Lebih banyak perempuan dan lebih banyak pelari tua ikut finis." },
        { view: 2, focus: ["women"], text: "Waktu tengah perempuan pada 2013 sekitar 26 menit lebih lambat daripada laki-laki. Jadi rata-rata lomba melambat, walau tidak ada pelari yang melambat.", note: "Selisih sekitar 26 menit" },
      ],
    },
  },
  en: {
    [M_WHO]: {
      title: "Who runs in New York now?",
      alt: "A scrolling story in three charts from a sample of New York City Marathon finishers. The share of women rose from 28.9% in 1999 to 39.0% in 2013. The share of runners aged 50 and over rose from 18.3% to 20.5%. Middle finish time in 2013: men 4 hours 11 minutes, women 4 hours 38 minutes.",
      source: "Source: New York runner records in the data4marathons package (Allen, Dechow, Pope and Wu, 2017), a half sample of finishers, without 2010 and 2012.",
      views: [
        { kind: "lines", series: runners("en"), unit: "pct", yMin: 10, yMax: 45, gap: 2 },
        { kind: "slope", from: "1999", to: "2013", items: shift("en"), unit: "pct", min: 10, max: 45 },
        { kind: "bars", items: medianTime("en"), unit: "minutes" },
      ],
      steps: [
        { view: 0, focus: ["women"], text: "The blue line is the share of women among New York finishers. In 1999 it was 28.9%.", note: "1999: 28.9%" },
        { view: 0, focus: ["women"], text: "By 2013 it was 39.0%. Almost four in ten finishers were women.", note: "2013: 39.0%" },
        { view: 0, focus: ["over50"], text: "The orange line is runners aged 50 and over. Their share rose more slowly, from 18.3% to 20.5%." },
        { view: 1, focus: ["women", "over50"], text: "In fourteen years, the face of this race changed. More women and more older runners now finish it." },
        { view: 2, focus: ["women"], text: "In 2013 the middle time for women was about 26 minutes slower than for men. So the race average slowed, even though no runner did.", note: "About 26 minutes apart" },
      ],
    },
  },
};

export const STORIES_2: Record<string, ByLang> = {
  "staying-aboard-the-titanic-the-lifeboat-seats-nobody-took": titanic,
  "what-waiting-costs-putting-life-off-in-healthy-years-and-rupiah": waiting,
  "you-can-so-you-must-the-achievement-society-in-public-data": achievement,
  "marathons-got-slower-because-more-of-us-started-running": marathon,
};
