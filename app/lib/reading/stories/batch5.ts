// app/lib/reading/stories/batch5.ts
// Scrolling stories for batch 5 of the deeper studies (Dec 2026): the first
// six sports studies of the fifty (the national team, penalty shoot-outs,
// empty stadiums, Premier League spending, F1 and Indonesia's Olympic
// medals). Each hangs on a chart the study already has, so it goes live on
// deploy with no Studio step. Every number is one the study's text states.
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };
type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);

// ── The national team and naturalisation ───────────────────────────────
const TIMNAS = "/work/timnas/tim-kuat.png";
const timnasViews = (l: L): Story["views"] => [
  { kind: "dots", unit: "count", min: 1250, max: 1500, items: [
    { key: "e19", label: t(l, "Akhir 2019", "End of 2019"), value: 1297 },
    { key: "e22", label: t(l, "Akhir 2022", "End of 2022"), value: 1458, color: INK.green },
    { key: "e26", label: t(l, "Akhir 2026", "End of 2026"), value: 1452, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "n22", label: "2022", value: 0 },
    { key: "n24", label: t(l, "Oktober 2024", "October 2024"), value: 48, color: INK.second },
    { key: "n25", label: t(l, "Maret 2025", "March 2025"), value: 74, color: INK.second },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "w1519", label: "2015–2019", value: 11 },
    { key: "w2023", label: "2020–2023", value: 18, color: INK.green },
  ] },
  { kind: "slope", from: "2015–2019", to: "2024–2025", unit: "tfr", min: 0, max: 2.8, items: [
    { key: "pts", label: t(l, "Poin per laga", "Points a game"), value: 0.9, b: 1.64, color: INK.green },
    { key: "ga", label: t(l, "Kebobolan per laga", "Conceded a game"), value: 2.45, b: 0.91, color: INK.second },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "won", label: t(l, "Menang", "Won"), value: 1, color: INK.green },
    { key: "drew", label: t(l, "Seri", "Drew"), value: 2, color: INK.greyDark },
    { key: "lost", label: t(l, "Kalah", "Lost"), value: 10, color: INK.second },
  ] },
];
const timnas: ByLang = {
  id: {
    [TIMNAS]: {
      title: "Tiga anak tangga timnas, dan siapa yang menaikinya",
      alt: "Cerita bergulir lima grafik. Rating Elo Indonesia: 1.297 di akhir 2019, 1.458 di akhir 2022, 1.452 di akhir 2026. Porsi pemain naturalisasi: 0% pada 2022, sekitar 48% pada Oktober 2024, hampir 74% pada Maret 2025. Kemenangan atas tim lebih lemah: 11 dari 24 laga pada 2015–2019, 18 dari 24 pada 2020–2023. Melawan tim setara: poin per laga 0,9 lalu 1,64, kebobolan 2,45 lalu 0,91. Melawan tim kuat pada 2024–2025: menang 1, seri 2, kalah 10.",
      source: "Sumber: rating Elo yang saya hitung dari 50.093 pertandingan internasional sejak 1872; porsi naturalisasi dari Databoks.",
      views: timnasViews("id"),
      steps: [
        { view: 0, focus: ["e19", "e22"], text: "Rating Elo Indonesia naik dari 1.297 di akhir 2019 ke 1.458 di akhir 2022. Saat itu porsi pemain naturalisasi masih 0%.", note: "+160 poin" },
        { view: 1, focus: ["n24", "n25"], text: "Gelombang naturalisasi datang sesudahnya. Porsinya naik ke sekitar 48%, lalu hampir 74% pada Maret 2025.", note: "Hampir 74%" },
        { view: 0, focus: ["e26"], text: "Tapi garis Elo justru mendatar, lalu turun ke 1.452 di akhir 2026. Sebabnya ada di lawan yang jauh lebih berat.", note: "1.452" },
        { view: 2, focus: ["w2023"], text: "Anak tangga pertama: berhenti tersandung. Melawan tim lebih lemah, timnas menang 18 dari 24 laga, naik dari 11.", note: "11 → 18 dari 24" },
        { view: 3, focus: ["pts", "ga"], text: "Anak tangga kedua: berhenti kalah dari tim setara. Poin per laga naik dari 0,9 ke 1,64, kebobolan turun dari 2,45 ke 0,91." },
        { view: 4, focus: ["won", "drew", "lost"], text: "Anak tangga ketiga belum tersentuh. Dari 13 laga melawan tim kuat, timnas menang sekali, seri dua kali dan kalah sepuluh kali.", note: "1 menang dari 13" },
      ],
    },
  },
  en: {
    [TIMNAS]: {
      title: "Three steps up for the national team, and who climbed them",
      alt: "A scrolling story in five charts. Indonesia’s Elo rating: 1,297 at the end of 2019, 1,458 at the end of 2022, 1,452 at the end of 2026. Share of naturalised players: 0% in 2022, about 48% in October 2024, almost 74% in March 2025. Wins against weaker teams: 11 of 24 games in 2015–2019, 18 of 24 in 2020–2023. Against equal teams: points a game 0.9 then 1.64, goals conceded 2.45 then 0.91. Against strong teams in 2024–2025: 1 won, 2 drawn, 10 lost.",
      source: "Source: Elo ratings I computed from 50,093 international matches since 1872; naturalisation share from Databoks.",
      views: timnasViews("en"),
      steps: [
        { view: 0, focus: ["e19", "e22"], text: "Indonesia’s Elo rating rose from 1,297 at the end of 2019 to 1,458 at the end of 2022. The share of naturalised players was still 0%.", note: "+160 points" },
        { view: 1, focus: ["n24", "n25"], text: "The wave of naturalisation came afterwards. The share rose to about 48%, then almost 74% in March 2025.", note: "Almost 74%" },
        { view: 0, focus: ["e26"], text: "Yet the Elo line flattened, then fell to 1,452 by the end of 2026. The reason is much tougher opponents.", note: "1,452" },
        { view: 2, focus: ["w2023"], text: "Step one: stop stumbling. Against weaker teams, the side won 18 of 24 games, up from 11.", note: "11 → 18 of 24" },
        { view: 3, focus: ["pts", "ga"], text: "Step two: stop losing to equals. Points a game rose from 0.9 to 1.64, and goals conceded fell from 2.45 to 0.91." },
        { view: 4, focus: ["won", "drew", "lost"], text: "Step three is still out of reach. In 13 games against strong teams, the side won once, drew twice and lost ten times.", note: "1 win in 13" },
      ],
    },
  },
};

// ── Penalty shoot-outs ─────────────────────────────────────────────────
const PENALTI = "/work/adu-penalti/per-tahun.png";
const penaltiViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct", max: 70, items: [
    { key: "ap", label: t(l, "Studi 2010 (129)", "2010 study (129)"), value: 60.5 },
    { key: "kls", label: t(l, "Studi 2010 (262)", "2010 study (262)"), value: 53.4 },
    { key: "pre", label: t(l, "Sampai 2009 (96)", "Up to 2009 (96)"), value: 61.5, color: INK.greyDark },
    { key: "post", label: t(l, "Sejak 2010 (172)", "Since 2010 (172)"), value: 47.7, color: INK.second },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "n60", label: t(l, "Untuk melihat 60%", "To see 60%"), value: 194 },
    { key: "n55", label: t(l, "Untuk melihat 55%", "To see 55%"), value: 783 },
    { key: "n53", label: t(l, "Untuk melihat 53%", "To see 53%"), value: 2000 },
    { key: "have", label: t(l, "Data yang ada", "Data we have"), value: 268, color: INK.second },
  ] },
  { kind: "bars", unit: "pct", max: 70, items: [
    { key: "home", label: t(l, "Tuan rumah (295)", "Home side (295)"), value: 55.9, color: INK.green },
    { key: "first", label: t(l, "Penendang pertama", "Kicking first"), value: 47.7, color: INK.second },
  ] },
];
const penalti: ByLang = {
  id: {
    [PENALTI]: {
      title: "Ke mana perginya untung menendang pertama?",
      alt: "Cerita bergulir tiga grafik. Persen kemenangan tim yang menendang pertama: studi 2010 dengan 129 adu penalti 60,5%, studi 2010 dengan 262 adu penalti 53,4%, data sampai 2009 61,5% (96 adu penalti), data sejak 2010 47,7% (172 adu penalti). Jumlah adu penalti yang dibutuhkan untuk mendeteksi peluang 60%: sekitar 194, 55%: sekitar 783, 53%: lebih dari 2.000; data yang ada 268. Tuan rumah menang 55,9% dari 295 adu penalti di kandang.",
      source: "Sumber: 734 adu penalti internasional pria, 1967–Oktober 2026, dengan urutan tendangan tercatat untuk 268; Apesteguia dan Palacios-Huerta (2010); Kocher, Lenz dan Sutter (2010).",
      views: penaltiViews("id"),
      steps: [
        { view: 0, focus: ["ap"], text: "Studi terkenal tahun 2010: tim yang menendang pertama menang 60,5% dari 129 adu penalti.", note: "60,5%" },
        { view: 0, focus: ["kls"], text: "Di tahun yang sama, studi lain dengan 262 adu penalti hanya menemukan 53,4%. Yang diingat orang cuma angka pertama." },
        { view: 0, focus: ["pre", "post"], text: "Data terbaru membelahnya jadi dua masa. Sampai 2009, penendang pertama menang 61,5%. Sejak 2010, hanya 47,7%.", note: "61,5% → 47,7%" },
        { view: 1, focus: ["n53", "have"], text: "Mungkin keuntungannya masih ada, tapi kecil. Untuk melihat peluang 53%, dibutuhkan lebih dari 2.000 adu penalti. Kita punya 268.", note: "Butuh lebih dari 2.000" },
        { view: 1, focus: ["n60", "have"], text: "Untuk peluang 60%, sekitar 194 sudah cukup. Jadi keuntungan sebesar 60% memang sudah tidak ada." },
        { view: 2, focus: ["home"], text: "Yang lebih terlihat justru penonton sendiri. Tuan rumah menang 55,9% dari 295 adu penalti di kandang, tepat di batas signifikan.", note: "55,9%" },
      ],
    },
  },
  en: {
    [PENALTI]: {
      title: "Where did the edge of kicking first go?",
      alt: "A scrolling story in three charts. Share of shoot-outs won by the team kicking first: a 2010 study of 129 shoot-outs 60.5%, a 2010 study of 262 shoot-outs 53.4%, data up to 2009 61.5% (96 shoot-outs), data since 2010 47.7% (172 shoot-outs). Shoot-outs needed to detect a 60% chance: about 194, 55%: about 783, 53%: more than 2,000; data available 268. Home sides won 55.9% of 295 shoot-outs at home.",
      source: "Source: 734 men’s international shoot-outs, 1967 to October 2026, with kicking order recorded for 268; Apesteguia and Palacios-Huerta (2010); Kocher, Lenz and Sutter (2010).",
      views: penaltiViews("en"),
      steps: [
        { view: 0, focus: ["ap"], text: "The famous 2010 study: the team kicking first won 60.5% of 129 shoot-outs.", note: "60.5%" },
        { view: 0, focus: ["kls"], text: "The same year, another study of 262 shoot-outs found only 53.4%. People remember only the first number." },
        { view: 0, focus: ["pre", "post"], text: "Newer data splits it into two eras. Up to 2009, the first kicker won 61.5%. Since 2010, only 47.7%.", note: "61.5% → 47.7%" },
        { view: 1, focus: ["n53", "have"], text: "Maybe a small edge remains. To see a 53% chance, you need more than 2,000 shoot-outs. We have 268.", note: "Need more than 2,000" },
        { view: 1, focus: ["n60", "have"], text: "For a 60% chance, about 194 is enough. So an edge as big as 60% is gone." },
        { view: 2, focus: ["home"], text: "What shows more clearly is the home crowd. Home sides won 55.9% of 295 shoot-outs at home, right at the edge of significance.", note: "55.9%" },
      ],
    },
  },
};

// ── Empty stadiums ─────────────────────────────────────────────────────
const KANDANG = "/work/kandang/wasit.png";
const kandangViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "tfr", max: 0.6, items: [
    { key: "pre", label: t(l, "Sebelum pandemi", "Before the pandemic"), value: 0.48 },
    { key: "empty", label: t(l, "Tanpa penonton", "No crowd"), value: 0.13, color: INK.second },
    { key: "back", label: t(l, "Penonton kembali", "Crowds back"), value: 0.37, color: INK.green },
  ] },
  { kind: "slope", from: t(l, "Dengan penonton", "With crowds"), to: t(l, "Tanpa penonton", "No crowd"), unit: "pct", min: 25, max: 50, items: [
    { key: "hw", label: t(l, "Tuan rumah menang", "Home wins"), value: 45.6, b: 39.5 },
    { key: "aw", label: t(l, "Tamu menang", "Away wins"), value: 29.5, b: 35.1, color: INK.second },
  ] },
  { kind: "bars", unit: "pct", max: 30, items: [
    { key: "yh", label: t(l, "Kartu tuan rumah", "Home yellow cards"), value: 26.2, color: INK.second },
    { key: "ya", label: t(l, "Kartu tamu", "Away yellow cards"), value: 2.8 },
    { key: "fh", label: t(l, "Pelanggaran tuan rumah", "Home fouls"), value: 3.7, color: INK.greyDark },
  ] },
  { kind: "slope", from: t(l, "Dengan penonton", "With crowds"), to: t(l, "Tanpa penonton", "No crowd"), unit: "pct", min: 40, max: 55, items: [
    { key: "share", label: t(l, "Porsi kartu tuan rumah", "Home share of cards"), value: 44.85, b: 51.1, color: INK.second },
  ] },
];
const kandang: ByLang = {
  id: {
    [KANDANG]: {
      title: "Ke mana keuntungan kandang pergi saat stadion kosong?",
      alt: "Cerita bergulir empat grafik. Di lima liga terbesar Eropa, selisih poin tuan rumah dan tamu per laga: 0,48 sebelum pandemi, 0,13 dalam 2.079 laga tanpa penonton, 0,37 setelah penonton kembali. Tuan rumah menang 45,6% lalu 39,5%, tamu menang 29,5% lalu 35,1%. Dalam 1.286 laga di delapan liga Eropa, tanpa penonton kartu kuning tuan rumah naik 26,2%, kartu tamu 2,8%, pelanggaran tuan rumah 3,7%. Di Bundesliga, porsi kartu kuning tuan rumah naik dari 44,85% ke 51,1%.",
      source: "Sumber: hasil laga lima liga terbesar Eropa; Leitner dan Richlan (Universitas Salzburg), 1.286 laga di delapan liga; studi kartu kuning Bundesliga.",
      views: kandangViews("id"),
      steps: [
        { view: 0, focus: ["pre"], text: "Sebelum pandemi, tuan rumah rata-rata mendapat 0,48 poin lebih banyak per laga daripada tamu.", note: "0,48 poin" },
        { view: 0, focus: ["empty"], text: "Dalam 2.079 laga tanpa penonton, selisihnya tinggal 0,13. Sekitar tiga perempat keuntungan kandang hilang.", note: "0,13 poin" },
        { view: 1, focus: ["hw", "aw"], text: "Dalam bahasa sehari-hari: kemenangan tuan rumah turun dari 45,6% ke 39,5%, kemenangan tamu naik dari 29,5% ke 35,1%." },
        { view: 2, focus: ["yh", "ya"], text: "Penonton bekerja lewat wasit. Dalam studi 1.286 laga tanpa penonton, kartu kuning untuk tuan rumah naik 26,2%. Untuk tamu, hanya 2,8%.", note: "+26,2% lawan +2,8%" },
        { view: 2, focus: ["fh"], text: "Pelanggaran tuan rumah hanya naik 3,7%. Jadi kartu tambahan itu bukan karena permainan yang lebih kasar." },
        { view: 3, focus: ["share"], text: "Di Bundesliga, porsi kartu kuning tuan rumah naik dari 44,85% ke 51,1%, hampir persis setengah.", note: "Hampir setengah" },
        { view: 0, focus: ["back"], text: "Setelah penonton kembali, selisihnya baru 0,37, belum 0,48. Dugaan saya VAR ikut berperan, tapi data ini tidak bisa membuktikannya.", note: "0,37 poin" },
      ],
    },
  },
  en: {
    [KANDANG]: {
      title: "Where did home advantage go when the stadiums emptied?",
      alt: "A scrolling story in four charts. In Europe’s five biggest leagues, home minus away points a game: 0.48 before the pandemic, 0.13 in 2,079 games with no crowd, 0.37 after crowds returned. Home wins 45.6% then 39.5%, away wins 29.5% then 35.1%. In 1,286 games across eight European leagues, without crowds home yellow cards rose 26.2%, away cards 2.8%, home fouls 3.7%. In the Bundesliga, the home share of yellow cards rose from 44.85% to 51.1%.",
      source: "Source: results from Europe’s five biggest leagues; Leitner and Richlan (University of Salzburg), 1,286 games in eight leagues; a Bundesliga yellow-card study.",
      views: kandangViews("en"),
      steps: [
        { view: 0, focus: ["pre"], text: "Before the pandemic, home sides earned 0.48 more points a game than visitors, on average.", note: "0.48 points" },
        { view: 0, focus: ["empty"], text: "In 2,079 games with no crowd, the gap shrank to 0.13. About three quarters of home advantage vanished.", note: "0.13 points" },
        { view: 1, focus: ["hw", "aw"], text: "In plain terms: home wins fell from 45.6% to 39.5%, and away wins rose from 29.5% to 35.1%." },
        { view: 2, focus: ["yh", "ya"], text: "Crowds work through the referee. In a study of 1,286 empty-stadium games, yellow cards for home sides rose 26.2%. For visitors, only 2.8%.", note: "+26.2% against +2.8%" },
        { view: 2, focus: ["fh"], text: "Home fouls rose only 3.7%. So the extra cards were not about rougher play." },
        { view: 3, focus: ["share"], text: "In the Bundesliga, the home share of yellow cards rose from 44.85% to 51.1%, almost exactly half.", note: "Almost half" },
        { view: 0, focus: ["back"], text: "Since crowds returned, the gap is 0.37, not 0.48. My guess is that VAR plays a part, but this data cannot prove it.", note: "0.37 points" },
      ],
    },
  },
};

// ── Premier League spending ────────────────────────────────────────────
const BELANJA = "/work/belanja-liga-inggris/pembelanja-terbesar.png";
const belanjaViews = (l: L): Story["views"] => [
  { kind: "slope", from: t(l, "Musim sebelumnya", "Season before"), to: t(l, "Musim belanja", "Spending season"), unit: "count", min: 30, max: 105, items: [
    { key: "che", label: "Chelsea 2022-23", value: 74, b: 44, color: INK.second },
    { key: "mci", label: "Man City 2017-18", value: 78, b: 100 },
  ] },
  { kind: "bars", unit: "tfr", max: 0.6, items: [
    { key: "cpts", label: t(l, "Belanja dan poin", "Spend and points"), value: 0.5 },
    { key: "cjump", label: t(l, "Belanja dan lompatan", "Spend and jump"), value: 0.07, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 60, items: [
    { key: "last", label: t(l, "Poin musim lalu", "Last season’s points"), value: 53, color: INK.green },
    { key: "spend", label: t(l, "Belanja transfer", "Transfer spending"), value: 26 },
    { key: "both", label: t(l, "Keduanya", "Both together"), value: 56, color: INK.greyDark },
  ] },
  { kind: "waffle", items: [
    { key: "up", label: t(l, "Naik (23)", "Up (23)"), value: 64, color: INK.green },
    { key: "same", label: t(l, "Sama (2)", "Same (2)"), value: 6, color: INK.greyDark },
    { key: "down", label: t(l, "Turun (11)", "Down (11)"), value: 30, color: INK.second },
  ] },
];
const belanja: ByLang = {
  id: {
    [BELANJA]: {
      title: "Apa yang sebenarnya dibeli uang transfer?",
      alt: "Cerita bergulir empat grafik dari Liga Inggris. Chelsea 74 poin pada 2021-22 lalu 44 poin pada 2022-23 setelah belanja bersih sekitar 541 juta euro; Manchester City naik 22 poin ke 100 pada 2017-18. Korelasi belanja dan poin 0,50, belanja bersih dan lompatan poin 0,07. Variasi poin yang dijelaskan: poin musim lalu 53%, belanja transfer 26%, keduanya 56%. Dari 36 pembelanja terbesar: 23 naik, 2 sama, 11 turun.",
      source: "Sumber: data transfer dan klasemen Liga Inggris 2010-11 sampai 2022-23, dianalisis ulang oleh saya.",
      views: belanjaViews("id"),
      steps: [
        { view: 0, focus: ["che"], text: "Chelsea 2022-23 belanja bersih sekitar 541 juta euro. Poinnya justru turun dari 74 ke 44.", note: "74 → 44 poin" },
        { view: 0, focus: ["mci"], text: "Manchester City 2017-18 belanja besar juga, dan naik 22 poin ke 100. Uang yang sama, hasilnya berlawanan.", note: "+22 poin" },
        { view: 1, focus: ["cpts"], text: "Klub yang belanja banyak memang cenderung finis tinggi. Korelasi belanja dan poin sekitar 0,50." },
        { view: 1, focus: ["cjump"], text: "Tapi belanja bersih hampir tidak meramalkan lompatan poin. Korelasinya 0,07, tidak bisa dibedakan dari nol.", note: "0,07" },
        { view: 2, focus: ["last", "both"], text: "Poin musim lalu menjelaskan 53% poin musim ini. Menambah belanja transfer hanya menaikkannya ke 56%.", note: "53% → 56%" },
        { view: 3, focus: ["up", "down"], text: "Dari 36 pembelanja terbesar, 23 naik dan 11 turun. Hampir satu dari tiga justru turun setelah belanja paling banyak.", note: "11 dari 36 turun" },
      ],
    },
  },
  en: {
    [BELANJA]: {
      title: "What does transfer money actually buy?",
      alt: "A scrolling story in four charts from the Premier League. Chelsea had 74 points in 2021-22, then 44 in 2022-23 after net spending of about 541 million euros; Manchester City rose 22 points to 100 in 2017-18. Correlation of spending and points 0.50, of net spending and the jump in points 0.07. Share of points explained: last season’s points 53%, transfer spending 26%, both 56%. Of the 36 biggest spenders: 23 rose, 2 stayed the same, 11 fell.",
      source: "Source: Premier League transfer and table data, 2010-11 to 2022-23, reanalysed by me.",
      views: belanjaViews("en"),
      steps: [
        { view: 0, focus: ["che"], text: "Chelsea spent a net 541 million euros or so in 2022-23. Its points fell from 74 to 44.", note: "74 → 44 points" },
        { view: 0, focus: ["mci"], text: "Manchester City also spent big in 2017-18, and rose 22 points to 100. Similar money, opposite results.", note: "+22 points" },
        { view: 1, focus: ["cpts"], text: "Clubs that spend a lot do tend to finish high. Spending and points correlate at about 0.50." },
        { view: 1, focus: ["cjump"], text: "But net spending barely predicts a jump in points. The correlation is 0.07, no different from zero.", note: "0.07" },
        { view: 2, focus: ["last", "both"], text: "Last season’s points explain 53% of this season’s. Adding transfer spending only lifts that to 56%.", note: "53% → 56%" },
        { view: 3, focus: ["up", "down"], text: "Of the 36 biggest spenders, 23 rose and 11 fell. Almost one in three went backwards after spending the most.", note: "11 of 36 fell" },
      ],
    },
  },
};

// ── F1 ─────────────────────────────────────────────────────────────────
const F1 = "/work/f1-mudah-ditebak/penonton.png";
const f1Views = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "mcl88", label: "McLaren 1988", value: 94, color: INK.greyDark },
    { key: "fer02", label: "Ferrari 2002", value: 88, color: INK.greyDark },
    { key: "rb23", label: "Red Bull 2023", value: 95, color: INK.second },
    { key: "rb24", label: "Red Bull 2024", value: 38 },
    { key: "mer26", label: "Mercedes 2026", value: 57 },
  ] },
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "d70", label: t(l, "1970-an", "1970s"), value: 43 },
    { key: "d10", label: t(l, "2010-an", "2010s"), value: 66, color: INK.second },
    { key: "d20", label: t(l, "2020-an", "2020s"), value: 65, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "p80", label: t(l, "1980-an", "1980s"), value: 28 },
    { key: "p20", label: t(l, "2020-an", "2020s"), value: 57, color: INK.second },
  ] },
  { kind: "bars", unit: "tfr", max: 7.5, items: [
    { key: "a19", label: t(l, "2019 (juta)", "2019 (million)"), value: 4.16 },
    { key: "a25", label: t(l, "2025 (juta)", "2025 (million)"), value: 6.7, color: INK.green },
  ] },
];
const f1: ByLang = {
  id: {
    [F1]: {
      title: "Makin mudah ditebak, makin ramai ditonton?",
      alt: "Cerita bergulir empat grafik. Porsi balapan yang dimenangi tim terkuat: McLaren 1988 15 dari 16, Ferrari 2002 88%, Red Bull 2023 95%, Red Bull 2024 38%, Mercedes 2026 57%. Rata-rata per dekade: 1970-an 43%, 2010-an 66%, 2020-an 65%. Kemenangan dari pole position: 1980-an 28%, 2020-an 57%. Penonton di sirkuit: 4,16 juta pada 2019, 6,7 juta pada 2025.",
      source: "Sumber: hasil balapan Formula 1 sejak 1950; angka penonton resmi Formula 1.",
      views: f1Views("id"),
      steps: [
        { view: 0, focus: ["mcl88", "fer02"], text: "Dominasi bukan hal baru. McLaren memenangi 15 dari 16 balapan pada 1988, Ferrari 88% pada 2002." },
        { view: 0, focus: ["rb23"], text: "Tapi Red Bull 2023 memecahkan rekornya: 21 dari 22 balapan, atau 95%.", note: "95%" },
        { view: 1, focus: ["d70", "d10", "d20"], text: "Rata-rata per dekade juga naik. Tim terkuat memenangi 43% balapan di 1970-an, dan 65% di 2020-an.", note: "43% → 65%" },
        { view: 2, focus: ["p80", "p20"], text: "Pemenang juga makin sering terlihat sejak Sabtu. Kemenangan dari pole naik dari 28% ke 57%." },
        { view: 0, focus: ["rb24", "mer26"], text: "Tapi dominasi bergerak dalam siklus. Red Bull turun ke 38% pada 2024, dan Mercedes 57% pada 2026." },
        { view: 3, focus: ["a19", "a25"], text: "Kalau teori lama benar, penonton seharusnya pergi. Kenyataannya naik dari 4,16 juta pada 2019 ke 6,7 juta pada 2025.", note: "6,7 juta" },
      ],
    },
  },
  en: {
    [F1]: {
      title: "More predictable, and more watched?",
      alt: "A scrolling story in four charts. Share of races won by the strongest team: McLaren 1988 15 of 16, Ferrari 2002 88%, Red Bull 2023 95%, Red Bull 2024 38%, Mercedes 2026 57%. Average by decade: 1970s 43%, 2010s 66%, 2020s 65%. Wins from pole position: 1980s 28%, 2020s 57%. Attendance at the circuits: 4.16 million in 2019, 6.7 million in 2025.",
      source: "Source: Formula 1 race results since 1950; official Formula 1 attendance figures.",
      views: f1Views("en"),
      steps: [
        { view: 0, focus: ["mcl88", "fer02"], text: "Dominance is not new. McLaren won 15 of 16 races in 1988, Ferrari 88% in 2002." },
        { view: 0, focus: ["rb23"], text: "But Red Bull broke the record in 2023: 21 of 22 races, or 95%.", note: "95%" },
        { view: 1, focus: ["d70", "d10", "d20"], text: "The average by decade rose too. The strongest team won 43% of races in the 1970s, and 65% in the 2020s.", note: "43% → 65%" },
        { view: 2, focus: ["p80", "p20"], text: "The winner is also clearer from Saturday. Wins from pole rose from 28% to 57%." },
        { view: 0, focus: ["rb24", "mer26"], text: "Yet dominance moves in cycles. Red Bull fell to 38% in 2024, and Mercedes won 57% in 2026." },
        { view: 3, focus: ["a19", "a25"], text: "If the old theory held, fans should leave. Instead attendance rose from 4.16 million in 2019 to 6.7 million in 2025.", note: "6.7 million" },
      ],
    },
  },
};

// ── Indonesia's Olympic medals ─────────────────────────────────────────
const MEDALI = "/work/medali-olimpiade/kolam-medali.png";
const medaliViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", max: 18, items: [
    { key: "gdp", label: t(l, "Perkiraan dari PDB", "Expected from GDP"), value: 16, color: INK.greyDark },
    { key: "gdppop", label: t(l, "PDB dan penduduk", "GDP and population"), value: 11, color: INK.greyDark },
    { key: "actual", label: t(l, "Kenyataan Paris", "Actual in Paris"), value: 3, color: INK.second },
  ] },
  { kind: "waffle", items: [
    { key: "bad", label: t(l, "Bulu tangkis (22)", "Badminton (22)"), value: 55, color: INK.point },
    { key: "wl", label: t(l, "Angkat besi (16)", "Weightlifting (16)"), value: 40, color: INK.second },
    { key: "other", label: t(l, "Lainnya (2)", "Other (2)"), value: 5, color: INK.green },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "pbad", label: t(l, "Bulu tangkis", "Badminton"), value: 15 },
    { key: "pwl", label: t(l, "Angkat besi", "Weightlifting"), value: 30, color: INK.second },
    { key: "pcombat", label: t(l, "4 cabang bela diri", "4 combat sports"), value: 216, color: INK.green },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "uz", label: "Uzbekistan", value: 13, color: INK.green },
    { key: "ir", label: "Iran", value: 12 },
    { key: "ua", label: t(l, "Ukraina", "Ukraine"), value: 12 },
    { key: "id", label: "Indonesia", value: 3, color: INK.second },
  ] },
];
const medali: ByLang = {
  id: {
    [MEDALI]: {
      title: "Kenapa Indonesia pulang dengan tiga medali?",
      alt: "Cerita bergulir empat grafik. Perkiraan medali Indonesia di Paris 2024: sekitar 16 dari besar ekonomi, sekitar 11 dari ekonomi dan penduduk, kenyataannya 3. Dari 40 medali Olimpiade Indonesia: 22 bulu tangkis, 16 angkat besi, 2 lainnya. Medali yang dibagikan di Paris: bulu tangkis sekitar 15, angkat besi sekitar 30, empat cabang bela diri sekitar 216. Medali Paris: Uzbekistan 13, Iran 12, Ukraina 12, Indonesia 3.",
      source: "Sumber: tabel medali Paris 2024, PDB 2023 dari Bank Dunia, sejarah medali Indonesia; dianalisis ulang oleh saya.",
      views: medaliViews("id"),
      steps: [
        { view: 0, focus: ["gdp", "actual"], text: "Dengan ekonomi sebesar Indonesia, model memperkirakan sekitar 16 medali di Paris. Kenyataannya tiga.", note: "16 lawan 3" },
        { view: 0, focus: ["gdppop"], text: "Hitung juga jumlah penduduk, dan perkiraannya turun ke sekitar 11. Masih jauh di atas tiga." },
        { view: 1, focus: ["bad", "wl"], text: "Sekarang lihat dari mana medali kita datang. Dari 40 medali sepanjang sejarah, 38 dari bulu tangkis dan angkat besi.", note: "95% dari dua cabang" },
        { view: 2, focus: ["pbad", "pwl"], text: "Masalahnya ukuran kolam. Di Paris, bulu tangkis hanya membagikan sekitar 15 medali, angkat besi sekitar 30." },
        { view: 2, focus: ["pcombat"], text: "Empat cabang bela diri membagikan sekitar 216 medali, karena setiap nomor punya dua perunggu.", note: "Sekitar 216" },
        { view: 3, focus: ["uz", "id"], text: "Uzbekistan memancing di kolam itu. Ekonominya 13 kali lebih kecil, tapi pulang dengan 13 medali.", note: "13 lawan 3" },
      ],
    },
  },
  en: {
    [MEDALI]: {
      title: "Why did Indonesia come home with three medals?",
      alt: "A scrolling story in four charts. Indonesia’s expected medals in Paris 2024: about 16 from the size of its economy, about 11 from economy and population, actual 3. Of Indonesia’s 40 Olympic medals: 22 badminton, 16 weightlifting, 2 other. Medals handed out in Paris: badminton about 15, weightlifting about 30, four combat sports about 216. Paris medals: Uzbekistan 13, Iran 12, Ukraine 12, Indonesia 3.",
      source: "Source: Paris 2024 medal table, 2023 GDP from the World Bank, Indonesia’s medal history; reanalysed by me.",
      views: medaliViews("en"),
      steps: [
        { view: 0, focus: ["gdp", "actual"], text: "With an economy Indonesia’s size, the model expects about 16 medals in Paris. Indonesia won three.", note: "16 against 3" },
        { view: 0, focus: ["gdppop"], text: "Count population too, and the estimate falls to about 11. Still far above three." },
        { view: 1, focus: ["bad", "wl"], text: "Now look at where the medals come from. Of 40 in history, 38 came from badminton and weightlifting.", note: "95% from two sports" },
        { view: 2, focus: ["pbad", "pwl"], text: "The problem is the size of the pool. In Paris, badminton gave out only about 15 medals, weightlifting about 30." },
        { view: 2, focus: ["pcombat"], text: "Four combat sports gave out about 216, because every event has two bronzes.", note: "About 216" },
        { view: 3, focus: ["uz", "id"], text: "Uzbekistan fishes in that pool. Its economy is 13 times smaller, yet it came home with 13 medals.", note: "13 against 3" },
      ],
    },
  },
};

export const STORIES_5: Record<string, ByLang> = {
  "naturalisasi-membeli-satu-anak-tangga-bukan-tiket-ke-piala-dunia": timnas,
  "untung-menendang-pertama-di-adu-penalti-sudah-hilang": penalti,
  "stadion-kosong-membuktikan-penonton-adalah-pemain-ke-12": kandang,
  "belanja-besar-di-liga-inggris-membeli-gengsi-bukan-lompatan": belanja,
  "f1-makin-mudah-ditebak-dan-penontonnya-justru-makin-banyak": f1,
  "medali-olimpiade-indonesia-terjebak-di-kolam-yang-terlalu-kecil": medali,
};
