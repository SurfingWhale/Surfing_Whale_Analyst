// app/lib/reading/stories/batch7.ts
// Scrolling stories for batch 7 of the deeper studies (Dec 2026): measles,
// the coffee taste test, hockey birth months, Netflix's long tail, dark
// chocolate and Billboard number ones. Each hangs on a chart the study
// already has, so it goes live on deploy with no Studio step. Every number
// is one the study's text states.
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };
type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);

// ── Measles ────────────────────────────────────────────────────────────
const CAMPAK = "/work/campak/tetangga.png";
const campakViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", items: [
    { key: "c19", label: "2019", value: 1822 },
    { key: "c21", label: "2021", value: 290, color: INK.green },
    { key: "c22", label: "2022", value: 5362, color: INK.second },
    { key: "c23", label: "2023", value: 19879, color: INK.second },
  ] },
  { kind: "slope", from: "2019", to: "2021", unit: "pct0", min: 40, max: 95, items: [
    { key: "d1", label: t(l, "Dosis pertama", "First dose"), value: 88, b: 72, color: INK.second },
    { key: "d2", label: t(l, "Dosis kedua", "Second dose"), value: 71, b: 50, color: INK.second },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "s19", label: "2019", value: 8427 },
    { key: "s21", label: "2021", value: 2689, color: INK.second },
  ] },
  { kind: "bars", unit: "count", max: 130, items: [
    { key: "my", label: "Malaysia", value: 107 },
    { key: "th", label: "Thailand", value: 114 },
  ] },
];
const campak: ByLang = {
  id: {
    [CAMPAK]: {
      title: "Campak kembali lewat anak-anak yang terlewat",
      alt: "Cerita bergulir empat grafik. Kasus campak di Indonesia: 1.822 pada 2019, 290 pada 2021, 5.362 pada 2022, 19.879 pada 2023. Cakupan vaksin campak-rubela: dosis pertama 88% pada 2019 dan 72% pada 2021, dosis kedua 71% lalu 50%. Kasus suspek yang dilaporkan dan diperiksa: 8.427 pada 2019, 2.689 pada 2021. Pada 2024, Malaysia mencatat 107 dan Thailand 114 kasus per satu juta penduduk.",
      source: "Sumber: WHO lewat TidyTuesday; laporan CDC MMWR tentang Indonesia; kelahiran dari Bank Dunia.",
      views: campakViews("id"),
      steps: [
        { view: 0, focus: ["c19", "c21"], text: "Pada 2019, Indonesia mencatat 1.822 kasus campak. Pada 2021, hanya 290. Sekilas ini terlihat seperti keberhasilan." },
        { view: 0, focus: ["c22", "c23"], text: "Lalu angkanya melonjak: 5.362 pada 2022 dan 19.879 pada 2023.", note: "Hampir 20 ribu" },
        { view: 1, focus: ["d1", "d2"], text: "Di tahun sepi itu, anak-anak berhenti divaksin. Dosis pertama turun dari 88% ke 72%, dosis kedua dari 71% ke 50%." },
        { view: 2, focus: ["s19", "s21"], text: "Tahun sepi juga tahun ketika kita kurang melihat. Kasus suspek yang diperiksa turun dari 8.427 ke 2.689.", note: "Turun dua pertiga" },
        { view: 1, focus: ["d1"], text: "Antara 2013 dan 2019, cakupan dosis pertama stabil di 86% sampai 90%. Keraguan vaksin tidak menjelaskan jatuh mendadak pada 2020." },
        { view: 3, focus: ["my", "th"], text: "Tapi saya harus jujur. Malaysia dan Thailand, yang cakupannya hampir tidak turun, juga melonjak pada 2024: 107 dan 114 kasus per sejuta penduduk." },
      ],
    },
  },
  en: {
    [CAMPAK]: {
      title: "Measles came back through the children who were missed",
      alt: "A scrolling story in four charts. Measles cases in Indonesia: 1,822 in 2019, 290 in 2021, 5,362 in 2022, 19,879 in 2023. Measles-rubella vaccine coverage: first dose 88% in 2019 and 72% in 2021, second dose 71% then 50%. Suspected cases reported and tested: 8,427 in 2019, 2,689 in 2021. In 2024, Malaysia recorded 107 and Thailand 114 cases per million people.",
      source: "Source: WHO via TidyTuesday; CDC MMWR report on Indonesia; births from the World Bank.",
      views: campakViews("en"),
      steps: [
        { view: 0, focus: ["c19", "c21"], text: "In 2019, Indonesia recorded 1,822 measles cases. In 2021, only 290. At first glance it looks like a success." },
        { view: 0, focus: ["c22", "c23"], text: "Then the number jumped: 5,362 in 2022 and 19,879 in 2023.", note: "Almost 20,000" },
        { view: 1, focus: ["d1", "d2"], text: "In those quiet years, children stopped being vaccinated. The first dose fell from 88% to 72%, the second from 71% to 50%." },
        { view: 2, focus: ["s19", "s21"], text: "The quiet years were also years when we looked less. Suspected cases tested fell from 8,427 to 2,689.", note: "Down two thirds" },
        { view: 1, focus: ["d1"], text: "Between 2013 and 2019, first-dose coverage held at 86% to 90%. Vaccine doubt does not explain a sudden drop in 2020." },
        { view: 3, focus: ["my", "th"], text: "But I have to be honest. Malaysia and Thailand, whose coverage barely fell, also surged in 2024: 107 and 114 cases per million." },
      ],
    },
  },
};

// ── The coffee taste test ──────────────────────────────────────────────
const KOPI = "/work/uji-rasa-kopi/hitam-atau-susu.png";
const kopiViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct0", max: 60, items: [
    { key: "d", label: t(l, "Kopi D (fruity)", "Coffee D (fruity)"), value: 37, color: INK.second },
    { key: "abc", label: t(l, "A, B, C (tiap kopi)", "A, B, C (each)"), value: 21 },
  ] },
  { kind: "bars", unit: "pct0", max: 60, items: [
    { key: "pro", label: t(l, "Keahlian 8–10", "Expertise 8–10"), value: 51, color: INK.second },
    { key: "new", label: t(l, "Keahlian 1–3", "Expertise 1–3"), value: 22 },
  ] },
  { kind: "bars", unit: "dec1", max: 5, items: [
    { key: "lnew", label: t(l, "Suka, pemula", "Liking, beginners"), value: 2.7 },
    { key: "lpro", label: t(l, "Suka, paling ahli", "Liking, top experts"), value: 4, color: INK.second },
  ] },
  { kind: "slope", from: t(l, "Kopi A (terang)", "Coffee A (light)"), to: t(l, "Kopi C (gelap)", "Coffee C (dark)"), unit: "dec1", min: 2.4, max: 3.9, items: [
    { key: "light", label: t(l, "Suka terang", "Light fans"), value: 3.7, b: 2.7 },
    { key: "dark", label: t(l, "Suka gelap", "Dark fans"), value: 2.6, b: 3.5, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 60, items: [
    { key: "black", label: t(l, "Kopi hitam (6–7)", "Black coffee (6–7)"), value: 48, color: INK.second },
    { key: "milk", label: t(l, "Pakai susu (6–7)", "With milk (6–7)"), value: 29 },
  ] },
];
const kopi: ByLang = {
  id: {
    [KOPI]: {
      title: "Kopi fruity menang karena siapa yang mencicipi",
      alt: "Cerita bergulir lima grafik dari uji rasa James Hoffmann dan Cometeer. Favorit keseluruhan: kopi D yang fruity 37%, kopi A, B dan C masing-masing sekitar 21%. Kopi D dipilih 51% oleh peserta dengan keahlian 8–10 dan 22% oleh keahlian 1–3. Rasa suka pada kopi D: 2,7 untuk pemula, 4,0 untuk yang paling ahli, walaupun semua menilai asamnya 3,8 sampai 3,9. Penyuka light roast memberi kopi A 3,7 dan kopi C 2,7; penyuka dark roast memberi A 2,6 dan C 3,5. Di keahlian 6–7, peminum kopi hitam memilih D 48%, peminum kopi susu 29%.",
      source: "Sumber: survei Great American Coffee Taste Test (lebih dari 4.000 peserta di Amerika Serikat, Oktober 2023), lewat TidyTuesday; hitungan sendiri.",
      views: kopiViews("id"),
      steps: [
        { view: 0, focus: ["d", "abc"], text: "Di atas kertas, juaranya jelas. Kopi D yang fruity dipilih 37% peserta, tiga kopi lain masing-masing sekitar 21%." },
        { view: 1, focus: ["pro", "new"], text: "Tapi juaranya tergantung siapa yang mencicipi. Separuh peserta paling ahli memilih kopi D. Di antara pemula, hanya 22%.", note: "51% lawan 22%" },
        { view: 2, focus: ["lnew", "lpro"], text: "Pemula merasakan asamnya sejelas ahli, sekitar 3,8 sampai 3,9 dari 5. Bedanya ada di rasa suka: 2,7 lawan 4,0." },
        { view: 3, focus: ["light", "dark"], text: "Biji yang sama, sangrai berbeda. Penyuka terang memberi kopi A 3,7 dan C 2,7. Penyuka gelap persis kebalikannya.", note: "Garisnya bersilang" },
        { view: 4, focus: ["black", "milk"], text: "Di keahlian yang sama, peminum kopi hitam lebih sering memilih kopi D. Di kelompok 6–7, 48% lawan 29%." },
        { view: 1, focus: ["pro"], text: "Keahlian tetap berpengaruh. Di antara peminum kopi hitam pun, pilihan D naik dari 27% ke 53%. Tapi terbiasa tidak sama dengan lebih enak." },
      ],
    },
  },
  en: {
    [KOPI]: {
      title: "The fruity coffee won because of who tasted it",
      alt: "A scrolling story in five charts from James Hoffmann and Cometeer’s taste test. Overall favourite: fruity coffee D 37%, coffees A, B and C about 21% each. Coffee D was picked by 51% of tasters rating their expertise 8–10 and 22% of those rating 1–3. Liking for coffee D: 2.7 for beginners, 4.0 for the top experts, though all rated its acidity 3.8 to 3.9. Light-roast fans gave coffee A 3.7 and coffee C 2.7; dark-roast fans gave A 2.6 and C 3.5. At expertise 6–7, black-coffee drinkers picked D 48% of the time, milk drinkers 29%.",
      source: "Source: the Great American Coffee Taste Test survey (over 4,000 tasters in the United States, October 2023), via TidyTuesday; my own counts.",
      views: kopiViews("en"),
      steps: [
        { view: 0, focus: ["d", "abc"], text: "On paper, the winner is clear. Fruity coffee D was picked by 37% of tasters, the other three by about 21% each." },
        { view: 1, focus: ["pro", "new"], text: "But the winner depends on who tastes. Half of the top experts picked coffee D. Among beginners, only 22%.", note: "51% against 22%" },
        { view: 2, focus: ["lnew", "lpro"], text: "Beginners tasted the acidity as clearly as experts, about 3.8 to 3.9 out of 5. The difference is in liking it: 2.7 against 4.0." },
        { view: 3, focus: ["light", "dark"], text: "Same bean, different roast. Light fans gave coffee A 3.7 and C 2.7. Dark fans were the exact mirror.", note: "The lines cross" },
        { view: 4, focus: ["black", "milk"], text: "At the same expertise, black-coffee drinkers picked coffee D more often. At level 6–7, 48% against 29%." },
        { view: 1, focus: ["pro"], text: "Expertise still matters. Even among black-coffee drinkers, picks for D rose from 27% to 53%. But getting used to it is not the same as better." },
      ],
    },
  },
};

// ── Hockey birth months ────────────────────────────────────────────────
const HOKI = "/work/hoki-bulan-lahir/setelah-lolos.png";
const hokiViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct", max: 12, items: [
    { key: "jan", label: t(l, "Lahir Januari", "Born in January"), value: 10.3, color: INK.second },
    { key: "dec", label: t(l, "Lahir Desember", "Born in December"), value: 5.7 },
  ] },
  { kind: "bars", unit: "pct0", max: 35, items: [
    { key: "q1", label: t(l, "Januari–Maret", "January–March"), value: 31, color: INK.second },
    { key: "q4", label: t(l, "Oktober–Desember", "October–December"), value: 18 },
    { key: "birth", label: t(l, "Porsi kelahiran", "Births per quarter"), value: 24, color: INK.greyDark },
  ] },
  { kind: "bars", unit: "pct0", max: 35, items: [
    { key: "g1", label: t(l, "1990-an, Jan–Mar", "1990s, Jan–Mar"), value: 32, color: INK.second },
    { key: "g4", label: t(l, "1990-an, Okt–Des", "1990s, Oct–Dec"), value: 15 },
  ] },
  { kind: "bars", unit: "pct0", max: 35, items: [
    { key: "k1", label: t(l, "Lahir Jan–Mar", "Born Jan–Mar"), value: 27 },
    { key: "k4", label: t(l, "Lahir Okt–Des", "Born Oct–Dec"), value: 31, color: INK.green },
  ] },
];
const hoki: ByLang = {
  id: {
    [HOKI]: {
      title: "Kalender ikut menyaring pemain NHL",
      alt: "Cerita bergulir empat grafik. Di antara 3.696 pemain NHL kelahiran Kanada sejak 1950: 10,3% lahir Januari, 5,7% lahir Desember. Per kuartal: 31% lahir Januari–Maret, 18% Oktober–Desember, padahal setiap kuartal menyumbang sekitar 24% kelahiran di Kanada. Untuk generasi 1990-an: 32% dan 15%. Pemain yang bermain 10 musim atau lebih: 27% dari yang lahir Januari–Maret, 31% dari yang lahir Oktober–Desember.",
      source: "Sumber: NHL API dan Statistics Canada lewat TidyTuesday; Fumarco dan rekan di PLOS One.",
      views: hokiViews("id"),
      steps: [
        { view: 0, focus: ["jan", "dec"], text: "Di Kanada, bayi lahir hampir merata sepanjang tahun. Tapi 10,3% pemain NHL kelahiran Kanada lahir Januari, dan hanya 5,7% Desember.", note: "Hampir dua kali" },
        { view: 1, focus: ["q1", "q4", "birth"], text: "Per kuartal, 31% lahir Januari–Maret dan 18% Oktober–Desember. Masing-masing kuartal menyumbang sekitar 24% kelahiran." },
        { view: 2, focus: ["g1", "g4"], text: "Pola ini belum ada pada generasi 1920-an sampai 1940-an. Untuk generasi 1990-an, selisihnya 17 poin.", note: "32% lawan 15%" },
        { view: 3, focus: ["k1", "k4"], text: "Apakah yang lahir awal tahun memang lebih baik? Setelah lolos, tidak. Yang bermain 10 musim atau lebih: 27% lawan 31%." },
        { view: 3, focus: ["k4"], text: "Studi lain menemukan pemain elite yang lahir akhir tahun mencetak sekitar 9 poin lebih banyak per musim. Mereka harus lebih bagus untuk lolos." },
      ],
    },
  },
  en: {
    [HOKI]: {
      title: "The calendar helps pick NHL players",
      alt: "A scrolling story in four charts. Among 3,696 Canadian-born NHL players since 1950: 10.3% born in January, 5.7% in December. By quarter: 31% born January–March, 18% October–December, while each quarter accounts for about 24% of Canadian births. For the 1990s generation: 32% and 15%. Players with 10 or more seasons: 27% of those born January–March, 31% of those born October–December.",
      source: "Source: NHL API and Statistics Canada via TidyTuesday; Fumarco and colleagues in PLOS One.",
      views: hokiViews("en"),
      steps: [
        { view: 0, focus: ["jan", "dec"], text: "In Canada, babies are born almost evenly through the year. Yet 10.3% of Canadian-born NHL players were born in January, and only 5.7% in December.", note: "Almost double" },
        { view: 1, focus: ["q1", "q4", "birth"], text: "By quarter, 31% were born January–March and 18% October–December. Each quarter accounts for about 24% of births." },
        { view: 2, focus: ["g1", "g4"], text: "The pattern did not exist for players born in the 1920s to 1940s. For the 1990s generation, the gap is 17 points.", note: "32% against 15%" },
        { view: 3, focus: ["k1", "k4"], text: "Are early-year players simply better? Once they make it, no. Players lasting 10 seasons or more: 27% against 31%." },
        { view: 3, focus: ["k4"], text: "Another study found elite late-year players score about 9 more points a season. They had to be better to get through." },
      ],
    },
  },
};

// ── Netflix's long tail ────────────────────────────────────────────────
const NETFLIX = "/work/netflix-ekor-panjang/potongan.png";
const netflixViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct0", max: 70, items: [
    { key: "top1", label: t(l, "1% teratas (161)", "Top 1% (161)"), value: 24, color: INK.second },
    { key: "top10", label: t(l, "10% teratas", "Top 10%"), value: 65, color: INK.second },
    { key: "bottom", label: t(l, "Separuh terbawah", "Bottom half"), value: 5 },
  ] },
  { kind: "bars", unit: "pct0", max: 25, items: [
    { key: "cat", label: t(l, "Porsi katalog", "Share of catalogue"), value: 3 },
    { key: "view", label: t(l, "Porsi tontonan", "Share of viewing"), value: 20, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 25, items: [
    { key: "ltop", label: t(l, "Lama, 1% teratas", "Older, top 1%"), value: 21, color: INK.second },
    { key: "lbot", label: t(l, "Lama, separuh bawah", "Older, bottom half"), value: 6 },
  ] },
  { kind: "slope", from: t(l, "Jul–Des 2023", "Jul–Dec 2023"), to: t(l, "Jan–Jun 2025", "Jan–Jun 2025"), unit: "pct0", min: 15, max: 30, items: [
    { key: "trend", label: t(l, "1% teratas", "Top 1%"), value: 21, b: 24, color: INK.second },
  ] },
];
const netflix: ByLang = {
  id: {
    [NETFLIX]: {
      title: "Ekor panjang Netflix nyaris rata dengan lantai",
      alt: "Cerita bergulir empat grafik dari laporan tontonan Netflix Januari–Juni 2025, 16.182 judul. 1% judul teratas (161 judul) mendapat 24% tontonan, 10% teratas 65%, separuh terbawah 5%. Judul yang tayang perdana pada periode itu: 3% katalog, 20% tontonan. Di antara judul tanpa tanggal tayang Netflix: 1% teratas 21%, separuh terbawah 6%. Porsi 1% teratas naik dari 21% pada Juli–Desember 2023 ke 24% pada Januari–Juni 2025.",
      source: "Sumber: laporan Netflix What We Watched, Juli 2023 sampai Juni 2025, lewat TidyTuesday; hitungan sendiri.",
      views: netflixViews("id"),
      steps: [
        { view: 0, focus: ["top1"], text: "Pada Januari–Juni 2025, laporan Netflix memuat 16.182 judul. Hanya 161 judul teratas menyedot 24% semua tontonan.", note: "1% judul, 24% tontonan" },
        { view: 0, focus: ["top10", "bottom"], text: "Sepuluh persen judul teratas mendapat 65%. Separuh katalog yang paling jarang ditonton, sekitar 8.000 judul, hanya 5%." },
        { view: 1, focus: ["cat", "view"], text: "Rilisan baru menang besar. Judul yang tayang perdana di periode itu hanya 3% katalog, tapi mendapat 20% tontonan." },
        { view: 2, focus: ["ltop", "lbot"], text: "Bagaimana dengan katalog lama, yang kebanyakan judul lisensi dari studio lain? Polanya sama: 1% teratas 21%, separuh terbawah 6%." },
        { view: 2, focus: ["ltop"], text: "Yang teratas di sana adalah Secret Life of Pets, Despicable Me dan Shrek. Ini hit box office yang ditonton ulang, bukan film kecil yang ditemukan kembali." },
        { view: 3, focus: ["trend"], text: "Dalam dua tahun, porsi 1% teratas naik dari 21% ke 24%. Tontonan tidak menyebar, malah sedikit makin terpusat.", note: "21% → 24%" },
      ],
    },
  },
  en: {
    [NETFLIX]: {
      title: "Netflix’s long tail lies almost flat on the floor",
      alt: "A scrolling story in four charts from Netflix’s engagement report for January–June 2025, 16,182 titles. The top 1% of titles (161) got 24% of viewing, the top 10% got 65%, the bottom half 5%. Titles that premiered in that period: 3% of the catalogue, 20% of viewing. Among titles with no Netflix premiere date: top 1% 21%, bottom half 6%. The top 1% share rose from 21% in July–December 2023 to 24% in January–June 2025.",
      source: "Source: Netflix What We Watched reports, July 2023 to June 2025, via TidyTuesday; my own counts.",
      views: netflixViews("en"),
      steps: [
        { view: 0, focus: ["top1"], text: "In January–June 2025, Netflix’s report listed 16,182 titles. The top 161 alone took 24% of all viewing.", note: "1% of titles, 24% of viewing" },
        { view: 0, focus: ["top10", "bottom"], text: "The top tenth of titles got 65%. The least-watched half of the catalogue, about 8,000 titles, got only 5%." },
        { view: 1, focus: ["cat", "view"], text: "New releases win big. Titles that premiered in that period were only 3% of the catalogue, but got 20% of viewing." },
        { view: 2, focus: ["ltop", "lbot"], text: "What about the older catalogue, mostly titles licensed from other studios? Same pattern: top 1% 21%, bottom half 6%." },
        { view: 2, focus: ["ltop"], text: "The top of that list is Secret Life of Pets, Despicable Me and Shrek. These are box-office hits watched again, not small films rediscovered." },
        { view: 3, focus: ["trend"], text: "Over two years, the top 1% share rose from 21% to 24%. Viewing did not spread out. It got slightly more concentrated.", note: "21% → 24%" },
      ],
    },
  },
};

// ── Dark chocolate ─────────────────────────────────────────────────────
const COKELAT = "/work/cokelat-pekat/pahit-manis.png";
const cokelatViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct0", max: 60, items: [
    { key: "c66", label: "66–69%", value: 53, color: INK.green },
    { key: "c70", label: "70%", value: 44 },
    { key: "c90", label: "90–100%", value: 6, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 70, items: [
    { key: "under3", label: t(l, "Nilai di bawah 3", "Rated below 3"), value: 60, color: INK.second },
    { key: "bad", label: t(l, "\"Tidak enak\"", "\"Unpleasant\""), value: 23, color: INK.second },
  ] },
  { kind: "bars", unit: "tfr", max: 0.8, items: [
    { key: "r80", label: t(l, "80–89%, semua", "80–89%, all"), value: 0.22, color: INK.greyDark },
    { key: "f80", label: t(l, "80–89%, satu merek", "80–89%, same maker"), value: 0.13 },
    { key: "f90", label: t(l, "90–100%, satu merek", "90–100%, same maker"), value: 0.72, color: INK.second },
  ] },
  { kind: "bars", unit: "count", max: 60, items: [
    { key: "m70", label: t(l, "70% lebih enak", "70% rated higher"), value: 57, color: INK.green },
    { key: "mdark", label: t(l, "Pekat lebih enak", "Darker rated higher"), value: 41 },
  ] },
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "b80", label: "80–89%", value: 38, color: INK.second },
    { key: "b90", label: "90–100%", value: 89, color: INK.second },
  ] },
];
const cokelat: ByLang = {
  id: {
    [COKELAT]: {
      title: "Makin pekat, nilainya makin turun",
      alt: "Cerita bergulir lima grafik dari 2.530 ulasan Flavors of Cacao. Batang dengan nilai 3,5 ke atas: 53% pada kadar 66–69%, 44% pada 70%, 6% pada 90–100%. Dari 35 batang 90–100%: 60% dinilai di bawah 3, 23% masuk kategori tidak enak. Dibanding batang 70% dari produsen yang sama, batang 80–89% dinilai 0,13 poin lebih rendah (0,22 tanpa memperhitungkan produsen) dan batang 90–100% 0,72 poin lebih rendah. Dari 110 produsen yang membuat keduanya, 57 lebih dinilai tinggi di batang 70%, 41 di batang pekat. Kata bitter muncul di 38% ulasan batang 80–89% dan 89% ulasan batang 90–100%.",
      source: "Sumber: Flavors of Cacao, 2.530 ulasan dari satu penilai sejak 2006, lewat TidyTuesday; hitungan sendiri.",
      views: cokelatViews("id"),
      steps: [
        { view: 0, focus: ["c66", "c70"], text: "Di kadar 66–69%, lebih dari separuh batang dinilai sangat direkomendasikan atau lebih baik. Di 70%, kadar paling umum, 44%." },
        { view: 0, focus: ["c90"], text: "Di ujung paling pekat, 90–100%, porsinya tinggal 6%.", note: "53% → 6%" },
        { view: 1, focus: ["under3", "bad"], text: "Dari 35 batang 90–100%, 60% dinilai di bawah 3. Hampir satu dari empat masuk kategori paling bawah, tidak enak." },
        { view: 2, focus: ["r80", "f80", "f90"], text: "Mungkin produsennya yang berbeda? Saya bandingkan batang dari produsen yang sama. Penurunannya mengecil, tapi tidak hilang.", note: "−0,72 poin di 90–100%" },
        { view: 3, focus: ["m70", "mdark"], text: "Dari 110 produsen yang membuat keduanya, 57 lebih dinilai tinggi di batang sekitar 70%. 41 lebih baik di batang pekat." },
        { view: 4, focus: ["b80", "b90"], text: "Rasa yang paling diingat menjelaskan sebabnya. Kata bitter muncul di 38% ulasan batang 80–89%, dan 89% di 90–100%." },
      ],
    },
  },
  en: {
    [COKELAT]: {
      title: "The darker the bar, the lower the score",
      alt: "A scrolling story in five charts from 2,530 Flavors of Cacao reviews. Bars rated 3.5 or higher: 53% at 66–69% cocoa, 44% at 70%, 6% at 90–100%. Of 35 bars at 90–100%: 60% rated below 3, 23% in the unpleasant category. Compared with the same maker’s 70% bar, 80–89% bars scored 0.13 points lower (0.22 ignoring the maker) and 90–100% bars 0.72 lower. Of 110 makers who make both, 57 scored higher with their 70% bar, 41 with their darker bar. The word bitter appeared in 38% of reviews at 80–89% and 89% at 90–100%.",
      source: "Source: Flavors of Cacao, 2,530 reviews by one rater since 2006, via TidyTuesday; my own counts.",
      views: cokelatViews("en"),
      steps: [
        { view: 0, focus: ["c66", "c70"], text: "At 66–69% cocoa, more than half of bars were highly recommended or better. At 70%, the most common strength, 44%." },
        { view: 0, focus: ["c90"], text: "At the darkest end, 90–100%, the share falls to 6%.", note: "53% → 6%" },
        { view: 1, focus: ["under3", "bad"], text: "Of 35 bars at 90–100%, 60% scored below 3. Almost one in four landed in the bottom category, unpleasant." },
        { view: 2, focus: ["r80", "f80", "f90"], text: "Maybe it is the makers? I compared bars from the same maker. The drop shrinks, but does not vanish.", note: "−0.72 points at 90–100%" },
        { view: 3, focus: ["m70", "mdark"], text: "Of 110 makers who make both, 57 scored higher with their bar near 70%. 41 did better with the darker bar." },
        { view: 4, focus: ["b80", "b90"], text: "The most memorable flavours explain why. Bitter appears in 38% of reviews at 80–89%, and 89% at 90–100%." },
      ],
    },
  },
};

// ── Billboard number ones ──────────────────────────────────────────────
const LAGU = "/work/lagu-hit-billboard/patahan.png";
const laguViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", max: 25, items: [
    { key: "i85", label: "1985–2004", value: 20 },
    { key: "i05", label: "2005–2013", value: 14, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 40, items: [
    { key: "dur", label: t(l, "Durasi", "Length"), value: 5 },
    { key: "intro", label: t(l, "Pembuka", "Intro"), value: 30, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 80, items: [
    { key: "f75", label: "1975–1984", value: 73 },
    { key: "f95", label: "1995–2004", value: 54 },
    { key: "f05", label: "2005–2013", value: 15, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 35, items: [
    { key: "u14", label: "2014–2018", value: 6 },
    { key: "u19", label: "2019–2024", value: 29, color: INK.second },
  ] },
];
const lagu: ByLang = {
  id: {
    [LAGU]: {
      title: "Yang hilang duluan adalah pembuka lagu",
      alt: "Cerita bergulir empat grafik dari 1.176 lagu nomor 1 Billboard Hot 100. Median pembuka: 20 detik pada 1985–2004, 14 detik pada 2005–2013. Dari 1995–2004 ke 2005–2013, median durasi turun sekitar 5%, median pembuka turun 30%. Lagu yang ditutup fade-out: 73% pada 1975–1984, 54% pada 1995–2004, 15% pada 2005–2013. Lagu di bawah 3 menit: 6% pada 2014–2018, 29% pada 2019–2024.",
      source: "Sumber: Billboard Hot 100 Number Ones Database karya Chris Dalla Riva, lewat TidyTuesday; hitungan sendiri.",
      views: laguViews("id"),
      steps: [
        { view: 0, focus: ["i85", "i05"], text: "Pada 1985–2004, lagu nomor 1 butuh median 20 detik sebelum bait pertama. Pada 2005–2013, 14 detik.", note: "Dalam detik" },
        { view: 1, focus: ["dur", "intro"], text: "Di periode yang sama, durasi lagu hanya turun sekitar 5%. Pembukanya turun 30%. Lagunya belajar langsung ke inti dulu." },
        { view: 2, focus: ["f75", "f95", "f05"], text: "Fade-out hilang lebih tajam lagi. Dari 73% lagu nomor 1, ke 54%, lalu 15% pada 2005–2013.", note: "Patah dalam satu periode" },
        { view: 3, focus: ["u14", "u19"], text: "Argumen TikTok ada benarnya. Lagu di bawah 3 menit naik dari 6% pada 2014–2018 ke 29% pada 2019–2024." },
        { view: 2, focus: ["f05"], text: "Tapi lihat urutannya. Pembuka dan fade-out sudah hilang lebih dari lima tahun sebelum patahan itu. TikTok mempercepat, bukan memulai." },
      ],
    },
  },
  en: {
    [LAGU]: {
      title: "The intro was the first thing to go",
      alt: "A scrolling story in four charts from 1,176 Billboard Hot 100 number ones. Median intro: 20 seconds in 1985–2004, 14 seconds in 2005–2013. From 1995–2004 to 2005–2013, median length fell about 5%, median intro 30%. Songs ending in a fade-out: 73% in 1975–1984, 54% in 1995–2004, 15% in 2005–2013. Songs under 3 minutes: 6% in 2014–2018, 29% in 2019–2024.",
      source: "Source: Chris Dalla Riva’s Billboard Hot 100 Number Ones Database, via TidyTuesday; my own counts.",
      views: laguViews("en"),
      steps: [
        { view: 0, focus: ["i85", "i05"], text: "In 1985–2004, a number one took a median 20 seconds to reach the first verse. In 2005–2013, 14 seconds.", note: "In seconds" },
        { view: 1, focus: ["dur", "intro"], text: "Over the same years, song length fell only about 5%. Intros fell 30%. Songs learned to get to the point first." },
        { view: 2, focus: ["f75", "f95", "f05"], text: "The fade-out vanished even faster. From 73% of number ones, to 54%, then 15% in 2005–2013.", note: "Broke in one period" },
        { view: 3, focus: ["u14", "u19"], text: "The TikTok argument has a point. Songs under 3 minutes rose from 6% in 2014–2018 to 29% in 2019–2024." },
        { view: 2, focus: ["f05"], text: "But look at the order. Intros and fade-outs were gone more than five years before that break. TikTok sped it up, it did not start it." },
      ],
    },
  },
};

export const STORIES_7: Record<string, ByLang> = {
  "campak-kembali-karena-anak-yang-terlewat-saat-pandemi": campak,
  "kopi-fruity-bukan-kopi-terbaik-hanya-favorit-para-ahli": kopi,
  "bulan-lahir-ikut-memilih-siapa-yang-jadi-atlet-hoki": hoki,
  "katalog-netflix-tidak-membuat-selera-kita-makin-beragam": netflix,
  "cokelat-makin-pekat-tidak-makin-enak": cokelat,
  "lagu-hit-tidak-dipendekkan-tiktok-pembukanya-yang-hilang-duluan": lagu,
};
