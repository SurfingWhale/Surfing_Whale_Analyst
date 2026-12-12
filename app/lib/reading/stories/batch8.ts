// app/lib/reading/stories/batch8.ts
// Scrolling stories for batch 8 of the deeper studies (Dec 2026): women's
// football crowds, green cover in Indonesian cities, IELTS, UFC upsets,
// words of probability and girls in chess. Each hangs on a chart the study
// already has, so it goes live on deploy with no Studio step. Every number
// is one the study's text or chart description states.
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };
type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);

// ── Women's Super League crowds ────────────────────────────────────────
const WSL = "/work/penonton-wsl/kelompok.png";
const wslViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", items: [
    { key: "m11", label: "2011", value: 479 },
    { key: "m21", label: "2021–22", value: 1349 },
    { key: "m22", label: "2022–23", value: 2966, color: INK.second },
    { key: "m23", label: "2023–24", value: 3414, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 80, items: [
    { key: "q17", label: "2017–18", value: 72 },
    { key: "q21", label: "2021–22", value: 33 },
    { key: "q23", label: "2023–24", value: 4, color: INK.second },
  ] },
  { kind: "slope", from: "2021–22", to: "2023–24", unit: "count", min: 0, max: 4500, items: [
    { key: "villa", label: "Aston Villa", value: 496, b: 4086, color: INK.second },
    { key: "everton", label: "Everton", value: 574, b: 1262, color: INK.second },
    { key: "westham", label: "West Ham", value: 1411, b: 1406 },
  ] },
  { kind: "bars", unit: "pct0", max: 60, items: [
    { key: "top13", label: t(l, "13 laga terbesar", "13 biggest games"), value: 54, color: INK.second },
    { key: "ars", label: t(l, "Arsenal sendiri", "Arsenal alone"), value: 34, color: INK.second },
  ] },
  { kind: "slope", from: "2021–22", to: "2023–24", unit: "count", min: 0, max: 3500, items: [
    { key: "rest", label: t(l, "Tanpa Arsenal", "Without Arsenal"), value: 1242, b: 3171, color: INK.second },
  ] },
];
const wsl: ByLang = {
  id: {
    [WSL]: {
      title: "Laga biasa ikut ramai, bukan hanya laga raksasa",
      alt: "Cerita bergulir lima grafik dari liga sepak bola perempuan Inggris. Median penonton per laga: 479 pada 2011, 1.349 pada 2021–22, 2.966 pada 2022–23, 3.414 pada 2023–24. Porsi laga dengan kurang dari 1.000 penonton: 72% pada 2017–18, 33% pada 2021–22, 4% pada 2023–24. Median penonton laga kandang: Aston Villa 496 ke 4.086, Everton 574 ke 1.262, West Ham 1.411 ke 1.406. Pada 2023–24, 13 laga terbesar menyumbang 54% total penonton dan Arsenal 34%. Tanpa laga kandang Arsenal, median naik dari 1.242 ke 3.171.",
      source: "Sumber: English Women's Football Database karya Rob Clapp, lewat TidyTuesday; hitungan sendiri.",
      views: wslViews("id"),
      steps: [
        { view: 0, focus: ["m11", "m21"], text: "Median penonton liga perempuan Inggris pada 2011 hanya 479 orang. Pada 2021–22, 1.349." },
        { view: 0, focus: ["m22", "m23"], text: "Setelah Inggris juara Eropa, median melompat ke 2.966. Musim berikutnya tidak turun, malah naik lagi ke 3.414.", note: "Musim kedua lebih ramai" },
        { view: 1, focus: ["q17", "q21", "q23"], text: "Laga yang sepi hampir hilang. Pada 2017–18, 72% laga ditonton kurang dari 1.000 orang. Pada 2023–24, hanya 4%." },
        { view: 2, focus: ["villa"], text: "Kenaikan ini bukan milik klub besar saja. Median laga kandang Aston Villa naik dari 496 ke 4.086." },
        { view: 2, focus: ["everton"], text: "Everton, klub yang paling sepi, tetap naik lebih dari dua kali lipat. Sembilan dari sepuluh klub bertambah ramai." },
        { view: 2, focus: ["westham"], text: "Hanya West Ham yang datar, dari 1.411 ke 1.406." },
        { view: 3, focus: ["top13", "ars"], text: "Skeptis benar soal total. Tiga belas laga terbesar menyumbang 54% penonton musim itu. Arsenal sendirian menyumbang 34%." },
        { view: 4, focus: ["rest"], text: "Tapi keluarkan semua laga kandang Arsenal. Median laga lainnya tetap naik dari 1.242 ke 3.171.", note: "Lebih dari dua kali lipat" },
      ],
    },
  },
  en: {
    [WSL]: {
      title: "Ordinary games got busier too, not only the giant ones",
      alt: "A scrolling story in five charts from the English women's top league. Median crowd per game: 479 in 2011, 1,349 in 2021–22, 2,966 in 2022–23, 3,414 in 2023–24. Share of games with fewer than 1,000 fans: 72% in 2017–18, 33% in 2021–22, 4% in 2023–24. Median home crowd: Aston Villa 496 to 4,086, Everton 574 to 1,262, West Ham 1,411 to 1,406. In 2023–24, the 13 biggest games brought 54% of all fans and Arsenal 34%. Without Arsenal's home games, the median rose from 1,242 to 3,171.",
      source: "Source: Rob Clapp's English Women's Football Database, via TidyTuesday; my own counts.",
      views: wslViews("en"),
      steps: [
        { view: 0, focus: ["m11", "m21"], text: "The median crowd in the English women's top league was only 479 in 2011. In 2021–22, 1,349." },
        { view: 0, focus: ["m22", "m23"], text: "After England won the Euros, the median jumped to 2,966. The next season it did not fall. It rose again, to 3,414.", note: "The second season was busier" },
        { view: 1, focus: ["q17", "q21", "q23"], text: "Empty games have almost gone. In 2017–18, 72% of games drew fewer than 1,000 fans. In 2023–24, only 4%." },
        { view: 2, focus: ["villa"], text: "This is not only a big-club story. Aston Villa's median home crowd rose from 496 to 4,086." },
        { view: 2, focus: ["everton"], text: "Everton, the quietest club, still more than doubled. Nine of the ten clubs got busier." },
        { view: 2, focus: ["westham"], text: "Only West Ham stayed flat, from 1,411 to 1,406." },
        { view: 3, focus: ["top13", "ars"], text: "Sceptics are right about the total. The 13 biggest games brought 54% of that season's fans. Arsenal alone brought 34%." },
        { view: 4, focus: ["rest"], text: "But take out every Arsenal home game. The median of the rest still rose from 1,242 to 3,171.", note: "More than double" },
      ],
    },
  },
};

// ── Green cover in Indonesian cities ───────────────────────────────────
const HIJAU = "/work/kota-hijau/dunia.png";
const hijauViews = (l: L): Story["views"] => [
  { kind: "slope", from: "1990", to: "2020", unit: "pct0", min: 10, max: 55, items: [
    { key: "med", label: t(l, "Median 15 kota", "Median of 15"), value: 35, b: 19, color: INK.second },
    { key: "cirebon", label: "Cirebon", value: 51, b: 15, color: INK.second },
    { key: "pekalongan", label: "Pekalongan", value: 53, b: 19, color: INK.second },
    { key: "pemalang", label: "Pemalang", value: 19, b: 18 },
  ] },
  { kind: "bars", unit: "dec1", max: 16, items: [
    { key: "idn", label: t(l, "Kota Indonesia", "Indonesian cities"), value: 15, color: INK.second },
    { key: "eas", label: t(l, "Asia Timur, Tenggara", "East, SE Asia"), value: 5.4 },
    { key: "world", label: t(l, "Semua kota dunia", "All world cities"), value: 1.7 },
  ] },
  { kind: "slope", from: "1990", to: "2020", unit: "count", min: 0, max: 40, items: [
    { key: "pidn", label: t(l, "Kota Indonesia", "Indonesian cities"), value: 37, b: 28, color: INK.second },
    { key: "pnae", label: t(l, "Amerika Ut., Eropa", "N. America, Europe"), value: 12, b: 14 },
  ] },
];
const hijau: ByLang = {
  id: {
    [HIJAU]: {
      title: "Kota kita dulu hijau, lalu melepaskannya",
      alt: "Cerita bergulir tiga grafik dari data satelit UN-Habitat. Porsi lahan kota yang tertutup tumbuhan, 1990 ke 2020: median 15 kota Indonesia 35% ke 19%, Cirebon 51% ke 15%, Pekalongan 53% ke 19%, Pemalang 19% ke 18%. Median penurunan 1990–2020 dalam poin persen: kota Indonesia 15, Asia Timur dan Tenggara 5,4, semua kota dunia 1,7. Median luas hijau per penduduk dalam meter persegi: kota Indonesia 37 pada 1990 dan 28 pada 2020, kota Amerika Utara dan Eropa 12 dan 14.",
      source: "Sumber: UN-Habitat Urban Indicators Database lewat TidyTuesday; hitungan sendiri.",
      views: hijauViews("id"),
      steps: [
        { view: 0, focus: ["med"], text: "Pada 1990, median porsi hijau 15 kota Indonesia di data ini 35%. Pada 2020, tinggal 19%.", note: "Hijau di sini termasuk sawah dan kebun" },
        { view: 0, focus: ["cirebon"], text: "Cirebon turun paling dalam, dari 51% ke 15%. Sebagian besar hilang antara 2010 dan 2020." },
        { view: 0, focus: ["pekalongan"], text: "Pekalongan turun dari 53% ke 19%. Kota ini kehilangan sebagian besar hijaunya lebih awal, antara 1990 dan 2010." },
        { view: 0, focus: ["pemalang"], text: "Semua kota turun. Pemalang yang paling tipis, dari 19% ke 18%." },
        { view: 1, focus: ["idn", "world"], text: "Bukankah semua kota di dunia begitu? Sebagian benar: 65% kota dunia kehilangan hijau. Tapi mediannya hanya 1,7 poin. Kota Indonesia, 15 poin." },
        { view: 1, focus: ["eas"], text: "Bahkan dibanding tetangganya, Asia Timur dan Tenggara dengan median 5,4 poin, kota Indonesia turun hampir tiga kali lebih dalam." },
        { view: 2, focus: ["pidn", "pnae"], text: "Per orang, kota kita masih lebih hijau: 28 meter persegi, dua kali kota Amerika Utara dan Eropa. Tapi arahnya berlawanan.", note: "Kita turun, mereka naik" },
      ],
    },
  },
  en: {
    [HIJAU]: {
      title: "Our cities were green, then let it go",
      alt: "A scrolling story in three charts from UN-Habitat satellite data. Share of city land covered by vegetation, 1990 to 2020: median of 15 Indonesian cities 35% to 19%, Cirebon 51% to 15%, Pekalongan 53% to 19%, Pemalang 19% to 18%. Median drop 1990–2020 in percentage points: Indonesian cities 15, East and Southeast Asia 5.4, all world cities 1.7. Median green area per resident in square metres: Indonesian cities 37 in 1990 and 28 in 2020, North American and European cities 12 and 14.",
      source: "Source: UN-Habitat Urban Indicators Database via TidyTuesday; my own counts.",
      views: hijauViews("en"),
      steps: [
        { view: 0, focus: ["med"], text: "In 1990, the median green share of the 15 Indonesian cities in this data was 35%. By 2020, 19%.", note: "Green here includes rice fields and gardens" },
        { view: 0, focus: ["cirebon"], text: "Cirebon fell furthest, from 51% to 15%. Most of it went between 2010 and 2020." },
        { view: 0, focus: ["pekalongan"], text: "Pekalongan fell from 53% to 19%. It lost most of its green earlier, between 1990 and 2010." },
        { view: 0, focus: ["pemalang"], text: "Every city fell. Pemalang fell least, from 19% to 18%." },
        { view: 1, focus: ["idn", "world"], text: "Isn't every city in the world like this? Partly: 65% of world cities lost green. But the median drop was only 1.7 points. Indonesian cities, 15." },
        { view: 1, focus: ["eas"], text: "Even next to their neighbours, East and Southeast Asia with a median of 5.4 points, Indonesian cities fell almost three times as far." },
        { view: 2, focus: ["pidn", "pnae"], text: "Per person, our cities are still greener: 28 square metres, twice North American and European cities. But the direction is opposite.", note: "Ours falls, theirs rises" },
      ],
    },
  },
};

// ── IELTS: understanding more than we say ──────────────────────────────
const IELTS = "/work/ielts-bicara/dengar-bicara.png";
const ieltsViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "tfr", max: 8, items: [
    { key: "read", label: "Reading", value: 7.07, color: INK.green },
    { key: "listen", label: "Listening", value: 6.89, color: INK.green },
    { key: "speak", label: "Speaking", value: 6.35, color: INK.second },
    { key: "write", label: "Writing", value: 6.16 },
  ] },
  { kind: "bars", unit: "tfr", max: 0.8, items: [
    { key: "gidn", label: "Indonesia", value: 0.54, color: INK.second },
    { key: "gmed", label: t(l, "Median 40 negara", "Median of 40"), value: 0.13 },
  ] },
  { kind: "bars", unit: "tfr", max: 0.8, items: [
    { key: "y22", label: "2022–23", value: 0.7, color: INK.second },
    { key: "y23", label: "2023–24", value: 0.68, color: INK.second },
    { key: "y24", label: "2024–25", value: 0.72, color: INK.second },
  ] },
  { kind: "bars", unit: "dec1", max: 1.2, items: [
    { key: "wde", label: t(l, "Bahasa ibu Jerman", "German speakers"), value: 1 },
    { key: "wen", label: t(l, "Bahasa ibu Inggris", "English speakers"), value: 0.6 },
    { key: "wid", label: t(l, "Bahasa ibu Indonesia", "Indonesian speakers"), value: 0.5, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 80, items: [
    { key: "pass", label: t(l, "Overall 6,5 ke atas", "Overall 6.5 or more"), value: 69, color: INK.green },
    { key: "below", label: t(l, "Di bawah 6,5", "Below 6.5"), value: 31, color: INK.second },
  ] },
];
const ielts: ByLang = {
  id: {
    [IELTS]: {
      title: "Kita paham lebih banyak daripada yang kita ucapkan",
      alt: "Cerita bergulir lima grafik dari statistik IELTS Academic. Peserta berkewarganegaraan Indonesia 2024–25: reading 7,07, listening 6,89, speaking 6,35, writing 6,16. Selisih listening dan speaking: Indonesia 0,54 band, median 40 negara 0,13. Selisih keterampilan menerima dan menghasilkan peserta Indonesia: 0,70 pada 2022–23, 0,68 pada 2023–24, 0,72 pada 2024–25. Writing di bawah skor overall untuk semua bahasa ibu: Jerman 1,0 band, Inggris 0,6, Indonesia 0,5. Overall 6,5 ke atas: 69% peserta Indonesia, di bawah 6,5: 31%.",
      source: "Sumber: statistik skor IELTS lewat TidyTuesday; syarat LPDP dari ringkasan IDP Indonesia; hitungan sendiri.",
      views: ieltsViews("id"),
      steps: [
        { view: 0, focus: ["read", "listen"], text: "Peserta IELTS Indonesia sangat kuat saat menerima bahasa. Reading 7,07 dan listening 6,89, jauh di atas median 40 negara." },
        { view: 0, focus: ["speak", "write"], text: "Keunggulan itu hilang saat harus menghasilkan bahasa. Speaking 6,35, persis di median. Writing 6,16." },
        { view: 1, focus: ["gidn", "gmed"], text: "Selisih listening dan speaking peserta Indonesia 0,54 band. Median 40 negara hanya 0,13. Hanya empat negara yang selisihnya lebih besar.", note: "Paham, tapi tersendat" },
        { view: 2, focus: ["y22", "y23", "y24"], text: "Ini bukan kebetulan satu tahun. Jarak antara menerima dan menghasilkan bertahan di sekitar 0,7 band, tiga tahun berturut-turut." },
        { view: 3, focus: ["wde", "wen", "wid"], text: "Bagaimana dengan writing? Writing di bawah skor overall untuk semua 40 bahasa ibu, termasuk penutur asli bahasa Inggris. Itu kesulitan ujiannya.", note: "Band di bawah overall" },
        { view: 4, focus: ["pass", "below"], text: "Kabar baiknya, 69% peserta Indonesia sudah mencapai 6,5, syarat LPDP untuk S2. Bagi 31% sisanya, setengah band speaking bisa menentukan." },
      ],
    },
  },
  en: {
    [IELTS]: {
      title: "We understand more English than we say",
      alt: "A scrolling story in five charts from IELTS Academic statistics. Indonesian test takers in 2024–25: reading 7.07, listening 6.89, speaking 6.35, writing 6.16. Gap between listening and speaking: Indonesia 0.54 band, median of 40 countries 0.13. Gap between receptive and productive skills for Indonesian test takers: 0.70 in 2022–23, 0.68 in 2023–24, 0.72 in 2024–25. Writing falls below the overall score for every first language: German 1.0 band, English 0.6, Indonesian 0.5. Overall 6.5 or more: 69% of Indonesian test takers, below 6.5: 31%.",
      source: "Source: IELTS test statistics via TidyTuesday; LPDP requirements from IDP Indonesia's summary; my own counts.",
      views: ieltsViews("en"),
      steps: [
        { view: 0, focus: ["read", "listen"], text: "Indonesian IELTS takers are very strong at taking language in. Reading 7.07 and listening 6.89, well above the median of 40 countries." },
        { view: 0, focus: ["speak", "write"], text: "The lead disappears when they have to produce language. Speaking 6.35, exactly at the median. Writing 6.16." },
        { view: 1, focus: ["gidn", "gmed"], text: "Indonesians' gap between listening and speaking is 0.54 band. The median of 40 countries is only 0.13. Only four countries have a bigger gap.", note: "Understanding, then stalling" },
        { view: 2, focus: ["y22", "y23", "y24"], text: "This is not a one-year fluke. The gap between taking in and producing stays near 0.7 band, three years in a row." },
        { view: 3, focus: ["wde", "wen", "wid"], text: "What about writing? Writing sits below the overall score for all 40 first languages, native English speakers included. That is the test being hard.", note: "Bands below overall" },
        { view: 4, focus: ["pass", "below"], text: "The good news: 69% of Indonesian takers already reach 6.5, LPDP's bar for a master's abroad. For the other 31%, half a band in speaking can decide it." },
      ],
    },
  },
};

// ── UFC upsets ─────────────────────────────────────────────────────────
const UFC = "/work/ufc-kejutan/per-seratus.png";
const ufcViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct", max: 40, items: [
    { key: "odds", label: t(l, "Menurut odds", "Odds said"), value: 34 },
    { key: "real", label: t(l, "Kenyataan", "Actually won"), value: 33.4, color: INK.second },
  ] },
  { kind: "slope", from: t(l, "Menurut odds", "Odds said"), to: t(l, "Kenyataan", "Actually won"), unit: "pct0", min: 5, max: 25, items: [
    { key: "o23", label: t(l, "Dihargai 23%", "Priced at 23%"), value: 23, b: 17, color: INK.second },
    { key: "o18", label: t(l, "Dihargai 18%", "Priced at 18%"), value: 18, b: 14, color: INK.second },
    { key: "o13", label: t(l, "Dihargai 13%", "Priced at 13%"), value: 13, b: 9, color: INK.second },
  ] },
  { kind: "bars", unit: "count", max: 280, items: [
    { key: "exp", label: t(l, "Menang menurut odds", "Wins odds expected"), value: 255 },
    { key: "act", label: t(l, "Benar-benar menang", "Wins that happened"), value: 191, color: INK.second },
  ] },
  { kind: "slope", from: t(l, "Menurut odds", "Odds said"), to: t(l, "Kenyataan", "Actually won"), unit: "pct", min: 10, max: 22, items: [
    { key: "p1", label: "2010–2017", value: 19.6, b: 16.7, color: INK.greyDark },
    { key: "p2", label: "2018–2026", value: 19.4, b: 12.6, color: INK.second },
  ] },
  { kind: "bars", unit: "count", max: 100, items: [
    { key: "dec", label: t(l, "Menang angka", "Decision"), value: 93 },
    { key: "ko", label: "KO/TKO", value: 80, color: INK.second },
    { key: "sub", label: "Submission", value: 68, color: INK.second },
  ] },
];
const ufc: ByLang = {
  id: {
    [UFC]: {
      title: "Kejutan besar lebih jarang daripada harganya",
      alt: "Cerita bergulir lima grafik dari 6.796 laga UFC 2010–2026. Underdog menang 33,4% laga, odds memperkirakan 34,0%. Underdog besar yang dihargai 23% menang 17%, yang dihargai 18% menang 14%, yang dihargai 13% menang 9%. Dari 1.309 laga dengan underdog berpeluang 25% atau kurang, odds memperkirakan 255 kemenangan, kenyataannya 191. Underdog besar 2010–2017 dihargai 19,6% dan menang 16,7%; 2018–2026 dihargai 19,4% dan menang 12,6%. Dari setiap 100 kemenangan yang dihargai odds, terjadi 93 untuk keputusan juri, 80 untuk KO/TKO, 68 untuk submission.",
      source: "Sumber: Ultimate UFC Dataset lewat TidyTuesday; hitungan sendiri. Bukan saran bertaruh.",
      views: ufcViews("id"),
      steps: [
        { view: 0, focus: ["odds", "real"], text: "Secara keseluruhan, pasar taruhan UFC cukup pintar. Odds memperkirakan underdog menang 34,0% laga. Kenyataannya 33,4%." },
        { view: 1, focus: ["o23", "o18", "o13"], text: "Lalu lihat underdog besar. Yang dihargai 23% menang 17%. Yang dihargai 13% hanya menang 9%. Selalu lebih rendah.", note: "Selalu di bawah harga" },
        { view: 2, focus: ["exp", "act"], text: "Ada 1.309 laga dengan underdog seperti itu. Kalau odds akurat, mereka menang sekitar 255 kali. Kenyataannya 191." },
        { view: 3, focus: ["p1"], text: "Mungkin ini cuma satu era aneh? Pada 2010–2017, underdog besar dihargai 19,6% dan menang 16,7%." },
        { view: 3, focus: ["p2"], text: "Pada 2018–2026, harganya hampir sama, 19,4%. Tapi mereka hanya menang 12,6%. Selisihnya justru melebar." },
        { view: 4, focus: ["dec", "ko", "sub"], text: "Hasil paling dramatis adalah yang paling kemahalan. Dari 100 KO yang dihargai odds, hanya 80 terjadi. Submission, 68.", note: "Per 100 yang dihargai" },
        { view: 4, focus: ["sub"], text: "Harga harapan itu nyata. Rata-rata, setiap 100 dolar yang dipertaruhkan pada underdog besar kembali sekitar 72 dolar." },
      ],
    },
  },
  en: {
    [UFC]: {
      title: "Big upsets are rarer than their price",
      alt: "A scrolling story in five charts from 6,796 UFC fights, 2010–2026. Underdogs won 33.4% of fights; the odds expected 34.0%. Big underdogs priced at 23% won 17%, those priced at 18% won 14%, those priced at 13% won 9%. In 1,309 fights with an underdog at 25% or less, the odds expected 255 wins; there were 191. Big underdogs in 2010–2017 were priced at 19.6% and won 16.7%; in 2018–2026 priced at 19.4% and won 12.6%. For every 100 wins the odds priced in, 93 decisions, 80 KO/TKOs and 68 submissions happened.",
      source: "Source: Ultimate UFC Dataset via TidyTuesday; my own counts. Not betting advice.",
      views: ufcViews("en"),
      steps: [
        { view: 0, focus: ["odds", "real"], text: "Overall, the UFC betting market is fairly smart. The odds expected underdogs to win 34.0% of fights. They won 33.4%." },
        { view: 1, focus: ["o23", "o18", "o13"], text: "Now look at big underdogs. Those priced at 23% won 17%. Those priced at 13% won only 9%. Always lower.", note: "Always under the price" },
        { view: 2, focus: ["exp", "act"], text: "There were 1,309 fights with underdogs like that. If the odds were right, they would have won about 255. They won 191." },
        { view: 3, focus: ["p1"], text: "Maybe it was one strange era? In 2010–2017, big underdogs were priced at 19.6% and won 16.7%." },
        { view: 3, focus: ["p2"], text: "In 2018–2026, the price was almost the same, 19.4%. But they won only 12.6%. The gap got wider." },
        { view: 4, focus: ["dec", "ko", "sub"], text: "The most dramatic results are the most overpriced. Of 100 KOs the odds priced in, only 80 happened. Submissions, 68.", note: "Per 100 priced in" },
        { view: 4, focus: ["sub"], text: "The price of hope is real. On average, every 100 dollars bet on all big underdogs came back as about 72 dollars." },
      ],
    },
  },
};

// ── Words of probability ───────────────────────────────────────────────
const KATA = "/work/kata-peluang/realistic-possibility.png";
const kataViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "anc", label: "Almost no chance", value: 2 },
    { key: "unl", label: "Unlikely", value: 20 },
    { key: "might", label: "Might happen", value: 40, color: INK.second },
    { key: "even", label: "About even", value: 50 },
    { key: "lik", label: "Likely", value: 75 },
    { key: "will", label: "Will happen", value: 100 },
  ] },
  { kind: "bars", unit: "pct0", max: 80, items: [
    { key: "fhl", label: "Highly likely", value: 73, color: INK.green },
    { key: "flk", label: "Likely", value: 66, color: INK.green },
    { key: "fun", label: "Unlikely", value: 28, color: INK.second },
    { key: "frp", label: "Realistic possibility", value: 11, color: INK.second },
  ] },
  { kind: "bars", unit: "pct", max: 15, items: [
    { key: "uk", label: t(l, "Responden Inggris", "UK respondents"), value: 12.5 },
    { key: "us", label: t(l, "Responden AS", "US respondents"), value: 9.8 },
  ] },
  { kind: "bars", unit: "pct0", max: 50, items: [
    { key: "lbig", label: t(l, "Likely lebih besar", "Likely bigger"), value: 42 },
    { key: "pbig", label: t(l, "Probable lebih besar", "Probable bigger"), value: 36 },
    { key: "same", label: t(l, "Angka sama", "Same number"), value: 22, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "c5", label: t(l, "Beda 1–5 poin", "1–5 points apart"), value: 73, color: INK.second },
    { key: "c40", label: t(l, "Beda lebih dari 40", "Over 40 apart"), value: 99 },
  ] },
];
const kata: ByLang = {
  id: {
    [KATA]: {
      title: "Satu kata peluang, banyak angka",
      alt: "Cerita bergulir lima grafik dari kuis 5.174 responden. Median angka untuk kata peluang: almost no chance 2%, unlikely 20%, might happen 40%, about even 50%, likely 75%, will happen 100%. Porsi responden yang angkanya pas dengan kamus resmi intelijen Inggris: highly likely 73%, likely 66%, unlikely 28%, realistic possibility 11%. Untuk realistic possibility, yang pas dengan kamus: 12,5% responden di Inggris, 9,8% di Amerika Serikat. Likely dan probable: 42% memberi likely angka lebih besar, 36% probable, 22% sama. Jawaban yang konsisten dengan angka sendiri: 73% bila dua kata berbeda 1–5 poin, 99% bila berbeda lebih dari 40.",
      source: "Sumber: kuis CAPphrase karya Adam Kucharski lewat TidyTuesday; Probability Yardstick pemerintah Inggris; hitungan sendiri.",
      views: kataViews("id"),
      steps: [
        { view: 0, focus: ["anc", "even", "will"], text: "Kata di ujung jelas. About even hampir selalu dijawab 50%. Masalahnya ada di tengah, tempat kita paling sering bicara." },
        { view: 0, focus: ["might"], text: "Might happen punya median 40%. Tapi seperempat responden memberi 25% atau kurang untuk kata yang sama.", note: "Satu kata, banyak angka" },
        { view: 1, focus: ["fhl", "flk"], text: "Pemerintah Inggris punya kamus resmi untuk analis intelijen. Untuk kata positif, dua dari tiga orang pas dengan kamus." },
        { view: 1, focus: ["fun", "frp"], text: "Untuk unlikely, hanya 28% pas. Untuk realistic possibility, hanya 11%. Kebanyakan orang membacanya di atas 50%." },
        { view: 2, focus: ["uk", "us"], text: "Apakah ini cuma soal orang Amerika? Tidak. Di Inggris pun, hanya 12,5% yang pas dengan kamus. Di Amerika, 9,8%." },
        { view: 3, focus: ["lbig", "pbig", "same"], text: "Kamus menganggap likely dan probable sama. Median responden juga sama, 75%. Tapi hanya 22% orang memberi angka yang persis sama." },
        { view: 4, focus: ["c5", "c40"], text: "Kalau dua kata hanya berbeda 1 sampai 5 poin, 27% orang memilih urutan yang berlawanan dengan angkanya sendiri." },
      ],
    },
  },
  en: {
    [KATA]: {
      title: "One word of probability, many numbers",
      alt: "A scrolling story in five charts from a quiz of 5,174 respondents. Median number for probability words: almost no chance 2%, unlikely 20%, might happen 40%, about even 50%, likely 75%, will happen 100%. Share of respondents whose number fits the UK intelligence yardstick: highly likely 73%, likely 66%, unlikely 28%, realistic possibility 11%. For realistic possibility, those who fit the yardstick: 12.5% of UK respondents, 9.8% in the United States. Likely and probable: 42% gave likely a bigger number, 36% probable, 22% the same. Answers consistent with one's own numbers: 73% when two words were 1–5 points apart, 99% when over 40 apart.",
      source: "Source: Adam Kucharski's CAPphrase quiz via TidyTuesday; the UK government's Probability Yardstick; my own counts.",
      views: kataViews("en"),
      steps: [
        { view: 0, focus: ["anc", "even", "will"], text: "The words at the ends are clear. About even is almost always 50%. The trouble is in the middle, where we talk most." },
        { view: 0, focus: ["might"], text: "Might happen has a median of 40%. But a quarter of respondents gave the same words 25% or less.", note: "One word, many numbers" },
        { view: 1, focus: ["fhl", "flk"], text: "The UK government has an official yardstick for intelligence analysts. For positive words, two in three people fit it." },
        { view: 1, focus: ["fun", "frp"], text: "For unlikely, only 28% fit. For realistic possibility, only 11%. Most people read it as above 50%." },
        { view: 2, focus: ["uk", "us"], text: "Is this just Americans? No. Even in the UK, only 12.5% fit the yardstick. In the US, 9.8%." },
        { view: 3, focus: ["lbig", "pbig", "same"], text: "The yardstick treats likely and probable as equal. So does the median answer, 75%. Yet only 22% of people gave them exactly the same number." },
        { view: 4, focus: ["c5", "c40"], text: "When two words were only 1 to 5 points apart, 27% of people picked the order opposite to their own numbers." },
      ],
    },
  },
};

// ── Girls in chess ─────────────────────────────────────────────────────
const CATUR = "/work/catur-perempuan/piramida.png";
const caturViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct0", max: 25, items: [
    { key: "a5", label: t(l, "Umur 5–9", "Age 5–9"), value: 19, color: INK.second },
    { key: "a10", label: t(l, "Umur 10–14", "Age 10–14"), value: 19, color: INK.second },
    { key: "a15", label: t(l, "Umur 15–19", "Age 15–19"), value: 16 },
    { key: "a20", label: t(l, "Umur 20–24", "Age 20–24"), value: 12 },
    { key: "a25", label: t(l, "Umur 25–29", "Age 25–29"), value: 9 },
    { key: "a30", label: t(l, "Umur 30–34", "Age 30–34"), value: 8 },
  ] },
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "r1", label: t(l, "Nomor 1", "Number 1"), value: 33 },
    { key: "r10", label: t(l, "Peringkat 10", "Rank 10"), value: 49 },
    { key: "r100", label: t(l, "Peringkat 100", "Rank 100"), value: 65, color: INK.second },
    { key: "r1000", label: t(l, "Peringkat 1000", "Rank 1000"), value: 78, color: INK.second },
  ] },
  { kind: "bars", unit: "count", max: 80, items: [
    { key: "g8", label: t(l, "Umur 8", "Age 8"), value: 16 },
    { key: "g20", label: t(l, "Umur 20", "Age 20"), value: 68 },
    { key: "g40", label: t(l, "Umur 40", "Age 40"), value: 6, color: INK.green },
  ] },
  { kind: "bars", unit: "count", max: 300, items: [
    { key: "fid", label: "Indonesia", value: 259, color: INK.second },
    { key: "fcn", label: t(l, "Tiongkok", "China"), value: 186 },
    { key: "fge", label: "Georgia", value: 141 },
  ] },
];
const catur: ByLang = {
  id: {
    [CATUR]: {
      title: "Anak perempuan datang, lalu pergi",
      alt: "Cerita bergulir empat grafik dari daftar rating FIDE September 2025, 203.191 pemain. Porsi perempuan menurut umur: 19% pada 5–9 dan 10–14, 16% pada 15–19, 12% pada 20–24, 9% pada 25–29, 8% pada 30–34. Bagian jarak rating laki-laki dan perempuan yang dijelaskan oleh jumlah dan umur pemain: nomor 1 33%, peringkat 10 49%, peringkat 100 65%, peringkat 1000 78%. Selisih rating median laki-laki dan perempuan: 16 poin di umur 8, 68 di umur 20, 6 di umur 40. Selisih rata-rata 10 laki-laki dan 10 perempuan terbaik: Indonesia 259 poin, Tiongkok 186, Georgia 141.",
      source: "Sumber: daftar rating standar FIDE September 2025 lewat TidyTuesday; studi catur Jerman 2009; hitungan sendiri.",
      views: caturViews("id"),
      steps: [
        { view: 0, focus: ["a5", "a10"], text: "Di bawah 15 tahun, 19% pecatur ber-rating adalah perempuan. Itu bukan angka kecil." },
        { view: 0, focus: ["a15", "a20", "a25", "a30"], text: "Lalu bagiannya menyusut: 16%, 12%, 9%, 8%. Banyak anak perempuan berhenti bermain saat remaja.", note: "Foto satu bulan, bukan orang yang sama" },
        { view: 1, focus: ["r100", "r1000"], text: "Kelompok yang lebih besar menghasilkan juara yang lebih ekstrem. Jumlah dan umur saja menjelaskan 65% jarak di peringkat 100, dan 78% di peringkat 1000." },
        { view: 1, focus: ["r1", "r10"], text: "Di puncak paling atas, jumlah menjelaskan lebih sedikit. Untuk pemain nomor satu, hanya sekitar sepertiga." },
        { view: 2, focus: ["g8", "g20", "g40"], text: "Di antara pemain biasa, jarak rating median di usia yang sama kecil. Di umur 40, hanya 6 poin.", note: "Poin rating" },
        { view: 3, focus: ["fcn", "fge"], text: "Di Georgia dan Tiongkok, perempuan sekitar 26% pemain. Jarak 10 terbaiknya hanya 141 dan 186 poin. Di Denmark dan Norwegia, hampir 490." },
        { view: 3, focus: ["fid"], text: "Indonesia punya jarak 259 poin, peringkat 10 terkecil dari 90 federasi. Pertanyaan yang lebih berguna: kenapa anak perempuan berhenti main?" },
      ],
    },
  },
  en: {
    [CATUR]: {
      title: "Girls arrive, then leave",
      alt: "A scrolling story in four charts from the FIDE rating list of September 2025, 203,191 players. Women's share by age: 19% at 5–9 and 10–14, 16% at 15–19, 12% at 20–24, 9% at 25–29, 8% at 30–34. Share of the men–women rating gap explained by player numbers and age: number 1 33%, rank 10 49%, rank 100 65%, rank 1000 78%. Gap in median rating between men and women: 16 points at age 8, 68 at age 20, 6 at age 40. Average gap between the top 10 men and top 10 women: Indonesia 259 points, China 186, Georgia 141.",
      source: "Source: FIDE standard rating list, September 2025, via TidyTuesday; a 2009 study of German chess; my own counts.",
      views: caturViews("en"),
      steps: [
        { view: 0, focus: ["a5", "a10"], text: "Under 15, 19% of rated chess players are girls. That is not a small number." },
        { view: 0, focus: ["a15", "a20", "a25", "a30"], text: "Then the share shrinks: 16%, 12%, 9%, 8%. Many girls stop playing in their teens.", note: "One month's snapshot, not the same people" },
        { view: 1, focus: ["r100", "r1000"], text: "Bigger groups produce more extreme champions. Numbers and age alone explain 65% of the gap at rank 100, and 78% at rank 1000." },
        { view: 1, focus: ["r1", "r10"], text: "At the very top, numbers explain less. For the number-one player, only about a third." },
        { view: 2, focus: ["g8", "g20", "g40"], text: "Among ordinary players, the median rating gap at the same age is small. At 40, just 6 points.", note: "Rating points" },
        { view: 3, focus: ["fcn", "fge"], text: "In Georgia and China, women are about 26% of players. Their top-10 gap is only 141 and 186 points. In Denmark and Norway, almost 490." },
        { view: 3, focus: ["fid"], text: "Indonesia's gap is 259 points, the 10th smallest of 90 federations. The more useful question: why do girls stop playing?" },
      ],
    },
  },
};

export const STORIES_8: Record<string, ByLang> = {
  "penonton-sepak-bola-perempuan-inggris-bukan-sekadar-euforia": wsl,
  "kota-indonesia-tidak-gersang-dari-sananya-hijaunya-hilang-cepat": hijau,
  "kita-paham-bahasa-inggris-lebih-baik-daripada-yang-kita-ucapkan": ielts,
  "kejutan-besar-di-ufc-lebih-jarang-daripada-harga-taruhannya": ufc,
  "kata-mungkin-tidak-punya-angka-yang-disepakati": kata,
  "anak-perempuan-berhenti-main-catur-lalu-kita-sebut-itu-bakat": catur,
};
