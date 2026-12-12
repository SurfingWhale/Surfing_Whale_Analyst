// app/lib/reading/stories/batch6.ts
// Scrolling stories for batch 6 of the deeper studies (Dec 2026): Everest,
// BPJS, blue zones, the cappuccino index, the London Marathon ballot and
// Indonesia's passport. Each hangs on a chart the study already has, so it
// goes live on deploy with no Studio step. Every number is one the study's
// text states.
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };
type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);

// ── Everest ────────────────────────────────────────────────────────────
const EVEREST = "/work/everest/penyebab.png";
const everestViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", items: [
    { key: "p90", label: t(l, "1990-an", "1990s"), value: 350 },
    { key: "p21", label: "2021–2024", value: 1150, color: INK.second },
  ] },
  { kind: "bars", unit: "dec1", max: 8, items: [
    { key: "d90", label: t(l, "1990-an", "1990s"), value: 7, color: INK.second },
    { key: "d00", label: t(l, "Sejak 2000", "Since 2000"), value: 1.5, color: INK.green },
  ] },
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "s90", label: t(l, "1990-an", "1990s"), value: 25 },
    { key: "snow", label: t(l, "Sekarang", "Now"), value: 60, color: INK.green },
  ] },
  { kind: "bars", unit: "dec1", max: 2, items: [
    { key: "r90", label: t(l, "Rata-rata 1990-an", "1990s average"), value: 1.8, color: INK.greyDark },
    { key: "r19", label: t(l, "2019, musim antrean", "2019, the queues"), value: 1 },
    { key: "r23", label: "2023", value: 1.4, color: INK.second },
  ] },
];
const everest: ByLang = {
  id: {
    [EVEREST]: {
      title: "Everest makin ramai, tapi risikonya turun",
      alt: "Cerita bergulir empat grafik dari Himalayan Database. Orang di ekspedisi Everest per tahun: rata-rata 350 pada 1990-an, 1.150 pada 2021–2024. Kematian per 100 orang yang sampai puncak: sekitar 7 pada 1990-an, sekitar 1 sampai 1,5 sejak 2000. Peluang sampai puncak: sekitar seperempat pada 1990-an, sekitar enam dari sepuluh sekarang. Kematian per 100 orang di gunung: rata-rata 1,8 pada 1990-an, sekitar 1 pada 2019, sekitar 1,4 pada 2023.",
      source: "Sumber: The Himalayan Database, data ekspedisi dan anggota sejak 1980, lewat TidyTuesday; hitungan sendiri.",
      views: everestViews("id"),
      steps: [
        { view: 0, focus: ["p90", "p21"], text: "Pada 1990-an, rata-rata 350 orang ada di ekspedisi Everest setiap tahun. Pada 2021 sampai 2024, rata-rata 1.150.", note: "Lebih dari 3 kali" },
        { view: 1, focus: ["d90", "d00"], text: "Tapi risikonya turun. Dulu ada sekitar 7 kematian untuk setiap 100 orang yang sampai puncak. Sejak 2000, sekitar satu sampai satu setengah." },
        { view: 2, focus: ["s90", "snow"], text: "Peluang sampai puncak juga naik, dari seperempat menjadi sekitar enam dari sepuluh. Tali tetap, cuaca dan oksigen dibayar klien komersial." },
        { view: 3, focus: ["r19", "r23", "r90"], text: "Bagaimana dengan musim antrean 2019 dan rekor kematian 2023? Per 100 orang di gunung, keduanya masih di bawah rata-rata 1990-an.", note: "1 dan 1,4 lawan 1,8" },
        { view: 3, focus: ["r23"], text: "Kematian 2023 jadi rekor karena jumlah orangnya juga rekor. Tapi penurunan risiko sudah mendatar sejak 2000-an, jadi tidak otomatis berlanjut." },
      ],
    },
  },
  en: {
    [EVEREST]: {
      title: "Everest got busier, and its risk fell",
      alt: "A scrolling story in four charts from the Himalayan Database. People on Everest expeditions a year: 350 on average in the 1990s, 1,150 in 2021–2024. Deaths per 100 people who reached the summit: about 7 in the 1990s, about 1 to 1.5 since 2000. Chance of reaching the summit: about a quarter in the 1990s, about six in ten now. Deaths per 100 people on the mountain: 1.8 on average in the 1990s, about 1 in 2019, about 1.4 in 2023.",
      source: "Source: The Himalayan Database, expedition and member records since 1980, via TidyTuesday; my own counts.",
      views: everestViews("en"),
      steps: [
        { view: 0, focus: ["p90", "p21"], text: "In the 1990s, 350 people a year were on Everest expeditions, on average. In 2021 to 2024, the average was 1,150.", note: "More than 3 times" },
        { view: 1, focus: ["d90", "d00"], text: "Yet the risk fell. There used to be about 7 deaths for every 100 people who reached the top. Since 2000, about one to one and a half." },
        { view: 2, focus: ["s90", "snow"], text: "The chance of reaching the top rose too, from a quarter to about six in ten. Commercial clients pay for the fixed ropes, forecasts and oxygen." },
        { view: 3, focus: ["r19", "r23", "r90"], text: "What about the 2019 queues and the record deaths of 2023? Per 100 people on the mountain, both stay below the 1990s average.", note: "1 and 1.4 against 1.8" },
        { view: 3, focus: ["r23"], text: "2023 set a record for deaths because it set a record for people. But the fall in risk has been flat since the 2000s, so it is not automatic." },
      ],
    },
  },
};

// ── BPJS ───────────────────────────────────────────────────────────────
const BPJS = "/work/bpjs-dompet/terlalu-sedikit.png";
const bpjsViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct0", max: 70, items: [
    { key: "o10", label: "2010", value: 61, color: INK.second },
    { key: "o13", label: t(l, "2013, sebelum JKN", "2013, before JKN"), value: 51, color: INK.second },
    { key: "o23", label: "2023", value: 31, color: INK.green },
  ] },
  { kind: "slope", from: "2013", to: "2023", unit: "usd", min: 20, max: 80, items: [
    { key: "oop", label: t(l, "Dari kantong", "Out of pocket"), value: 52, b: 41, color: INK.second },
    { key: "gov", label: t(l, "Negara dan JKN", "State and JKN"), value: 30, b: 71 },
  ] },
  { kind: "bars", unit: "usd", items: [
    { key: "id", label: "Indonesia", value: 132, color: INK.second },
    { key: "vnph", label: t(l, "Vietnam, Filipina", "Vietnam, Philippines"), value: 195 },
    { key: "th", label: "Thailand", value: 327, color: INK.green },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "f16", label: t(l, "2016 (triliun)", "2016 (trillion)"), value: 6 },
    { key: "f19", label: t(l, "2019 (triliun)", "2019 (trillion)"), value: 32, color: INK.second },
  ] },
];
const bpjs: ByLang = {
  id: {
    [BPJS]: {
      title: "BPJS menolong dompet, tapi uangnya masih terlalu sedikit",
      alt: "Cerita bergulir empat grafik dari WHO. Porsi belanja kesehatan Indonesia yang dibayar dari kantong keluarga: 61% pada 2010, 51% pada 2013, 31% pada 2023. Per orang per tahun, dengan harga tetap 2023: dari kantong 52 dolar lalu 41 dolar, dari negara dan jaminan wajib 30 dolar lalu 71 dolar. Belanja kesehatan per orang: Indonesia 132 dolar, Vietnam dan Filipina sekitar 195 dolar, Thailand 327 dolar. Defisit BPJS: lebih dari 6 triliun rupiah pada 2016, 32 triliun rupiah tiga tahun kemudian.",
      source: "Sumber: WHO Global Health Expenditure Database lewat ONE Data dan TidyTuesday; Wikipedia untuk defisit BPJS.",
      views: bpjsViews("id"),
      steps: [
        { view: 0, focus: ["o10", "o13"], text: "Pada 2010, 61% uang belanja kesehatan Indonesia keluar langsung dari kantong keluarga. Setahun sebelum JKN, angkanya masih 51%." },
        { view: 0, focus: ["o23"], text: "Pada 2023, tinggal 31%. Garis ini bersilang dengan uang negara sekitar 2015, setahun setelah BPJS mulai bekerja.", note: "51% → 31%" },
        { view: 1, focus: ["oop", "gov"], text: "Apakah uang hanya pindah kantong? Per orang, bayar dari kantong turun dari 52 ke 41 dolar. Uang negara naik dari 30 ke 71 dolar." },
        { view: 2, focus: ["id", "th"], text: "Masalah sekarang adalah jumlahnya. Indonesia membelanjakan 132 dolar per orang untuk kesehatan. Thailand 327 dolar.", note: "132 lawan 327 dolar" },
        { view: 2, focus: ["vnph"], text: "Vietnam dan Filipina, yang pendapatannya setara atau lebih rendah, membelanjakan sekitar 195 dolar." },
        { view: 3, focus: ["f16", "f19"], text: "Itu menjelaskan antrean dan defisit. Defisit BPJS naik dari lebih dari 6 triliun rupiah ke 32 triliun rupiah dalam tiga tahun." },
      ],
    },
  },
  en: {
    [BPJS]: {
      title: "BPJS saved wallets, but there is still too little money",
      alt: "A scrolling story in four charts from the WHO. Share of Indonesia’s health spending paid out of pocket: 61% in 2010, 51% in 2013, 31% in 2023. Per person a year at 2023 prices: out of pocket 52 dollars then 41, state and compulsory insurance 30 dollars then 71. Health spending per person: Indonesia 132 dollars, Vietnam and the Philippines about 195, Thailand 327. BPJS deficit: more than 6 trillion rupiah in 2016, 32 trillion rupiah three years later.",
      source: "Source: WHO Global Health Expenditure Database via ONE Data and TidyTuesday; Wikipedia for the BPJS deficit.",
      views: bpjsViews("en"),
      steps: [
        { view: 0, focus: ["o10", "o13"], text: "In 2010, 61% of Indonesia’s health spending came straight out of families’ pockets. A year before JKN, it was still 51%." },
        { view: 0, focus: ["o23"], text: "By 2023, it was 31%. The line crossed state spending around 2015, a year after BPJS started work.", note: "51% → 31%" },
        { view: 1, focus: ["oop", "gov"], text: "Did money just change pockets? Per person, out-of-pocket spending fell from 52 to 41 dollars. State money rose from 30 to 71." },
        { view: 2, focus: ["id", "th"], text: "The problem now is the amount. Indonesia spends 132 dollars a person on health. Thailand spends 327.", note: "132 against 327 dollars" },
        { view: 2, focus: ["vnph"], text: "Vietnam and the Philippines, with similar or lower incomes, spend about 195 dollars." },
        { view: 3, focus: ["f16", "f19"], text: "That explains the queues and the deficit. The BPJS deficit rose from more than 6 trillion rupiah to 32 trillion in three years." },
      ],
    },
  },
};

// ── Blue zones ─────────────────────────────────────────────────────────
const ZONA = "/work/zona-biru/daftar-tertua.png";
const zonaViews = (l: L): Story["views"] => [
  { kind: "slope", from: "1960", to: "2021", unit: "years", min: 50, max: 90, items: [
    { key: "jp", label: t(l, "Jepang", "Japan"), value: 67, b: 84, color: INK.greyDark },
    { key: "kr", label: t(l, "Korea Selatan", "South Korea"), value: 54, b: 84, color: INK.green },
  ] },
  { kind: "bars", unit: "count", max: 50, items: [
    { key: "jp", label: t(l, "Jepang", "Japan"), value: 46 },
    { key: "gr", label: t(l, "Yunani (Ikaria)", "Greece (Ikaria)"), value: 0, color: INK.second },
    { key: "cr", label: t(l, "Kosta Rika (Nicoya)", "Costa Rica (Nicoya)"), value: 0, color: INK.second },
  ] },
  { kind: "bars", unit: "count", max: 3, items: [
    { key: "gre", label: t(l, "Yunani, diharapkan", "Greece, expected"), value: 2, color: INK.greyDark },
    { key: "gra", label: t(l, "Yunani, nyata", "Greece, actual"), value: 0, color: INK.second },
    { key: "cre", label: t(l, "Kosta Rika, diharapkan", "Costa Rica, expected"), value: 1, color: INK.greyDark },
    { key: "cra", label: t(l, "Kosta Rika, nyata", "Costa Rica, actual"), value: 0, color: INK.second },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "unk", label: t(l, "Tak diketahui nasibnya", "Whereabouts unknown"), value: 234354 },
    { key: "u120", label: t(l, "Di atas 120 tahun", "Over 120 years old"), value: 77000, color: INK.second },
  ] },
];
const zona: ByLang = {
  id: {
    [ZONA]: {
      title: "Zona biru tidak muncul di daftar orang tertua",
      alt: "Cerita bergulir empat grafik. Harapan hidup: Korea Selatan 54 tahun pada 1960 dan sekitar 84 pada 2021; Jepang 13 tahun di depan pada 1960 dan hampir sama pada 2021. Di daftar 200 manusia tertua terverifikasi: Jepang 46 orang, Yunani 0, Kosta Rika 0. Dengan tingkat seperti Spanyol, Yunani diharapkan sekitar 2 orang dan Kosta Rika sekitar 1. Pemeriksaan Jepang pada 2010: 234.354 orang berumur di atas 100 tahun tidak diketahui nasibnya, lebih dari 77.000 akan berumur di atas 120 tahun.",
      source: "Sumber: Our World in Data (UN World Population Prospects); daftar manusia tertua terverifikasi dari Wikipedia lewat TidyTuesday; Wikipedia untuk pemeriksaan Jepang 2010.",
      views: zonaViews("id"),
      steps: [
        { view: 0, focus: ["kr"], text: "Pada 1960, harapan hidup Korea Selatan hanya 54 tahun, 13 tahun di belakang Jepang. Pada 2021, keduanya sekitar 84 tahun.", note: "Menyusul tanpa label" },
        { view: 0, focus: ["kr"], text: "Korea Selatan tidak punya diet ajaib. Pendapatan naik, layanan kesehatan menjangkau semua orang, dan kematian bayi turun." },
        { view: 1, focus: ["jp", "gr", "cr"], text: "Di daftar 200 manusia tertua yang umurnya dicek dokumen, Jepang punya 46 orang. Yunani dan Kosta Rika tidak punya satu pun.", note: "46, 0, 0" },
        { view: 2, focus: ["gre", "gra", "cre", "cra"], text: "Ini bisa kebetulan. Dengan tingkat seperti Spanyol, kita hanya mengharapkan sekitar 2 orang dari Yunani dan 1 dari Kosta Rika." },
        { view: 3, focus: ["unk", "u120"], text: "Tapi catatannya juga rapuh. Pada 2010, Jepang tidak tahu nasib 234.354 orang berumur di atas 100 tahun.", note: "Lebih dari 77.000 di atas 120" },
      ],
    },
  },
  en: {
    [ZONA]: {
      title: "Blue zones do not show up on the oldest-people list",
      alt: "A scrolling story in four charts. Life expectancy: South Korea 54 years in 1960 and about 84 in 2021; Japan 13 years ahead in 1960 and almost level in 2021. On the list of the 200 oldest verified people: Japan 46, Greece 0, Costa Rica 0. At Spain’s rate, Greece would be expected to have about 2 and Costa Rica about 1. Japan’s 2010 check: 234,354 people over 100 whose whereabouts were unknown, more than 77,000 of whom would be over 120.",
      source: "Source: Our World in Data (UN World Population Prospects); Wikipedia’s list of the oldest verified people via TidyTuesday; Wikipedia for Japan’s 2010 check.",
      views: zonaViews("en"),
      steps: [
        { view: 0, focus: ["kr"], text: "In 1960, life expectancy in South Korea was only 54 years, 13 years behind Japan. By 2021, both were around 84.", note: "Caught up with no label" },
        { view: 0, focus: ["kr"], text: "South Korea has no magic diet. Incomes rose, health care reached everyone, and infant deaths fell." },
        { view: 1, focus: ["jp", "gr", "cr"], text: "On the list of the 200 oldest people with checked documents, Japan has 46. Greece and Costa Rica have none.", note: "46, 0, 0" },
        { view: 2, focus: ["gre", "gra", "cre", "cra"], text: "That could be chance. At Spain’s rate, we would expect only about 2 people from Greece and 1 from Costa Rica." },
        { view: 3, focus: ["unk", "u120"], text: "But the records are shaky too. In 2010, Japan did not know what had become of 234,354 people aged over 100.", note: "More than 77,000 over 120" },
      ],
    },
  },
};

// ── The cappuccino index ───────────────────────────────────────────────
const CAPPU = "/work/cappuccino-barista/harga-upah.png";
const cappuViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", max: 90, items: [
    { key: "au", label: "Australia", value: 10, color: INK.green },
    { key: "it", label: t(l, "Italia", "Italy"), value: 12, color: INK.green },
    { key: "id", label: "Indonesia", value: 78, color: INK.second },
  ] },
  { kind: "dots", unit: "count", min: 0, max: 140, ref: { value: 10, label: "Australia" }, items: [
    { key: "lo", label: t(l, "Batas bawah", "Low end"), value: 46 },
    { key: "mid", label: "Indonesia", value: 78, color: INK.second },
    { key: "hi", label: t(l, "Batas atas", "High end"), value: 130 },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "sby", label: "Surabaya", value: 156, color: INK.second },
    { key: "jkt", label: "Jakarta", value: 140, color: INK.second },
    { key: "slm", label: "Sleman", value: 140, color: INK.second },
    { key: "bali", label: "Bali", value: 135, color: INK.second },
    { key: "mks", label: "Makassar", value: 107, color: INK.second },
    { key: "smd", label: "Samarinda", value: 92, color: INK.second },
    { key: "bdg", label: "Bandung", value: 71, color: INK.second },
    { key: "jkt2", label: t(l, "Jakarta (kafe lain)", "Jakarta (another)"), value: 17, color: INK.green },
  ] },
  { kind: "bars", unit: "times", max: 40, items: [
    { key: "wage", label: t(l, "Upah, Swiss/Vietnam", "Wage, CH/Vietnam"), value: 35 },
    { key: "price", label: t(l, "Harga, Swiss/Vietnam", "Price, CH/Vietnam"), value: 4, color: INK.second },
  ] },
  { kind: "bars", unit: "pct", max: 12, items: [
    { key: "w10", label: t(l, "Upah naik", "Wages rise"), value: 10 },
    { key: "p28", label: t(l, "Harga kopi naik", "Coffee price rises"), value: 2.8, color: INK.second },
  ] },
];
const cappu: ByLang = {
  id: {
    [CAPPU]: {
      title: "Berapa menit kerja untuk satu cappuccino?",
      alt: "Cerita bergulir lima grafik dari Cappuccino Index. Menit kerja barista untuk membeli satu cappuccino: Australia 10, Italia 12, Indonesia 78, dengan rentang ketidakpastian Indonesia 46 sampai 130 menit. Delapan kafe Indonesia: Surabaya 156, Jakarta 140, Sleman 140, Bali 135, Makassar 107, Samarinda 92, Bandung 71, satu kafe Jakarta lain 17. Upah barista Swiss sekitar 35 kali Vietnam, harga cappuccino sekitar 4 kali. Upah naik 10%, harga kopi naik sekitar 2,8%.",
      source: "Sumber: Cappuccino Index, survei penonton James Hoffmann di 2.594 kafe dan 87 negara, lewat TidyTuesday; hitungan sendiri.",
      views: cappuViews("id"),
      steps: [
        { view: 0, focus: ["au", "id"], text: "Barista di Australia cukup bekerja 10 menit untuk membeli satu cappuccino kecil. Di Indonesia, 78 menit.", note: "10 lawan 78 menit" },
        { view: 1, focus: ["lo", "mid", "hi"], text: "Indonesia hanya punya 8 kafe di survei, jadi angka sebenarnya bisa 46 sampai 130 menit. Batas bawahnya masih empat kali Australia." },
        { view: 2, focus: ["sby", "jkt", "slm", "bali", "mks", "smd", "bdg"], text: "Tujuh dari delapan kafe Indonesia butuh lebih dari 70 menit kerja per gelas. Di Surabaya, 156 menit.", note: "7 dari 8 di atas 70 menit" },
        { view: 2, focus: ["jkt2"], text: "Satu kafe Jakarta melaporkan upah jauh lebih tinggi, jadi cukup 17 menit. Kafe itu membuat rata-rata Indonesia terlihat lebih baik." },
        { view: 3, focus: ["wage", "price"], text: "Kenapa jaraknya sejauh ini? Upah barista Swiss sekitar 35 kali Vietnam, tapi harga cappuccino hanya sekitar 4 kali." },
        { view: 4, focus: ["w10", "p28"], text: "Rata-rata, setiap upah naik 10%, harga kopi hanya naik sekitar 2,8%. Mesin, biji dan sewa dibayar dengan harga dunia." },
        { view: 0, focus: ["it"], text: "Italia menunjukkan jalan lain. Cappuccino di sana hampir sama murahnya, tapi barista hanya butuh 12 menit karena upahnya lebih tinggi.", note: "12 menit" },
      ],
    },
  },
  en: {
    [CAPPU]: {
      title: "How many minutes of work buy one cappuccino?",
      alt: "A scrolling story in five charts from the Cappuccino Index. Minutes a barista works to buy one cappuccino: Australia 10, Italy 12, Indonesia 78, with Indonesia’s uncertainty range 46 to 130 minutes. Eight Indonesian cafés: Surabaya 156, Jakarta 140, Sleman 140, Bali 135, Makassar 107, Samarinda 92, Bandung 71, another Jakarta café 17. Swiss barista wages are about 35 times Vietnam’s, cappuccino prices about 4 times. Wages up 10%, coffee prices up about 2.8%.",
      source: "Source: the Cappuccino Index, James Hoffmann’s viewer survey of 2,594 cafés in 87 countries, via TidyTuesday; my own counts.",
      views: cappuViews("en"),
      steps: [
        { view: 0, focus: ["au", "id"], text: "A barista in Australia works 10 minutes to buy one small cappuccino. In Indonesia, 78 minutes.", note: "10 against 78 minutes" },
        { view: 1, focus: ["lo", "mid", "hi"], text: "Indonesia has only 8 cafés in the survey, so the true figure could be 46 to 130 minutes. Even the low end is four times Australia’s." },
        { view: 2, focus: ["sby", "jkt", "slm", "bali", "mks", "smd", "bdg"], text: "Seven of the eight Indonesian cafés need more than 70 minutes of work a cup. In Surabaya, 156 minutes.", note: "7 of 8 above 70 minutes" },
        { view: 2, focus: ["jkt2"], text: "One Jakarta café reported a much higher wage, so 17 minutes is enough there. That café makes Indonesia’s average look better." },
        { view: 3, focus: ["wage", "price"], text: "Why is the gap so wide? Swiss barista wages are about 35 times Vietnam’s, but cappuccino prices are only about 4 times." },
        { view: 4, focus: ["w10", "p28"], text: "On average, each time wages rise 10%, coffee prices rise only about 2.8%. Machines, beans and rent are paid at world prices." },
        { view: 0, focus: ["it"], text: "Italy shows another way. A cappuccino there is almost as cheap, but a barista needs only 12 minutes because wages are higher.", note: "12 minutes" },
      ],
    },
  },
};

// ── The London Marathon ballot ─────────────────────────────────────────
const MARATON = "/work/london-marathon/donasi.png";
const maratonViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", items: [
    { key: "a15", label: "2015", value: 173 },
    { key: "a19", label: "2019", value: 414 },
    { key: "a24", label: "2024", value: 578 },
    { key: "a25", label: "2025", value: 840 },
    { key: "a26", label: "2026", value: 1130 },
    { key: "a27", label: "2027", value: 1339, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 150, items: [
    { key: "ap1", label: t(l, "Pendaftar 2015–19", "Applicants 2015–19"), value: 140, color: INK.second },
    { key: "fi1", label: t(l, "Finis 2015–19", "Finishers 2015–19"), value: 13, color: INK.green },
    { key: "ap2", label: t(l, "Pendaftar 2019–25", "Applicants 2019–25"), value: 100, color: INK.second },
    { key: "fi2", label: t(l, "Finis 2019–25", "Finishers 2019–25"), value: 33, color: INK.green },
  ] },
  { kind: "bars", unit: "count", max: 40, items: [
    { key: "c90", label: t(l, "1990-an", "1990s"), value: 34 },
    { key: "c25", label: "2025", value: 7, color: INK.second },
  ] },
  { kind: "waffle", items: [
    { key: "ran", label: t(l, "Mulai berlari", "Started"), value: 76, color: INK.green },
    { key: "noshow", label: t(l, "Tidak datang", "Did not show"), value: 24, color: INK.second },
  ] },
];
const maraton: ByLang = {
  id: {
    [MARATON]: {
      title: "Yang meledak di London adalah formulir, bukan garis start",
      alt: "Cerita bergulir empat grafik. Pendaftar undian London Marathon, dalam ribuan: 173 (2015), 414 (2019), 578 (2024), 840 (2025), 1.130 (2026), 1.339 (2027). Kenaikan 2015–2019: pendaftar 140%, pelari finis 13%. Kenaikan 2019–2025: pendaftar sekitar dua kali lipat, pelari finis 33%. Pelari finis per 100 pendaftar: sekitar 34 pada 1990-an, 7 pada 2025. Pada 2019, 56.398 orang diterima dan 42.906 mulai berlari, jadi hampir 24% tidak datang.",
      source: "Sumber: London Marathon Events lewat TidyTuesday, dan tabel per edisi di Wikipedia; hitungan sendiri.",
      views: maratonViews("id"),
      steps: [
        { view: 0, focus: ["a15", "a19"], text: "Pendaftar undian London naik dari 173 ribu pada 2015 menjadi 414 ribu pada 2019. Angka di grafik ini dalam ribuan." },
        { view: 0, focus: ["a24", "a25", "a26", "a27"], text: "Setelah pandemi, angkanya meledak. Untuk lomba 2027, ada 1.338.544 pendaftar, lebih banyak dari penduduk Semarang.", note: "1,34 juta" },
        { view: 1, focus: ["ap1", "fi1"], text: "Apakah pelarinya juga meledak? Antara 2015 dan 2019, pendaftar naik 140%. Pelari yang finis hanya naik 13%.", note: "140% lawan 13%" },
        { view: 1, focus: ["ap2", "fi2"], text: "Antara 2019 dan 2025, pendaftar naik sekitar dua kali lipat. Pelari finis naik 33%, sebagian karena kuota diperbesar." },
        { view: 2, focus: ["c90", "c25"], text: "Akibatnya, peluang makin tipis. Pada 1990-an ada sekitar 34 pelari finis per 100 pendaftar. Pada 2025, tinggal 7." },
        { view: 3, focus: ["noshow"], text: "Bahkan yang sudah menang kursi tidak semua datang. Pada 2019, hampir 24% tidak mulai berlari.", note: "Hampir 1 dari 4" },
        { view: 3, focus: ["ran"], text: "Yang mulai berlari hampir semuanya finis, 99%. Celah antara niat dan tindakan ada di bulan latihan, bukan di rute 42 kilometer." },
      ],
    },
  },
  en: {
    [MARATON]: {
      title: "What exploded in London is the form, not the start line",
      alt: "A scrolling story in four charts. London Marathon ballot applicants, in thousands: 173 (2015), 414 (2019), 578 (2024), 840 (2025), 1,130 (2026), 1,339 (2027). Growth 2015–2019: applicants 140%, finishers 13%. Growth 2019–2025: applicants about doubled, finishers 33%. Finishers per 100 applicants: about 34 in the 1990s, 7 in 2025. In 2019, 56,398 people were accepted and 42,906 started, so almost 24% did not show.",
      source: "Source: London Marathon Events via TidyTuesday, and Wikipedia’s table of each edition; my own counts.",
      views: maratonViews("en"),
      steps: [
        { view: 0, focus: ["a15", "a19"], text: "London’s ballot applicants rose from 173 thousand in 2015 to 414 thousand in 2019. The chart counts in thousands." },
        { view: 0, focus: ["a24", "a25", "a26", "a27"], text: "After the pandemic, the number exploded. The 2027 race drew 1,338,544 applicants, more people than live in Semarang.", note: "1.34 million" },
        { view: 1, focus: ["ap1", "fi1"], text: "Did the runners explode too? Between 2015 and 2019, applicants rose 140%. Finishers rose only 13%.", note: "140% against 13%" },
        { view: 1, focus: ["ap2", "fi2"], text: "Between 2019 and 2025, applicants about doubled. Finishers rose 33%, partly because the field was made bigger." },
        { view: 2, focus: ["c90", "c25"], text: "So the odds got thinner. In the 1990s there were about 34 finishers per 100 applicants. In 2025, only 7." },
        { view: 3, focus: ["noshow"], text: "Even people who win a place do not all turn up. In 2019, almost 24% never started.", note: "Almost 1 in 4" },
        { view: 3, focus: ["ran"], text: "Nearly everyone who starts finishes, 99%. The gap between intent and action is in the months of training, not on the 42 kilometres." },
      ],
    },
  },
};

// ── Indonesia's passport ───────────────────────────────────────────────
const PASPOR = "/work/paspor/pendapatan-sama.png";
const pasporViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", max: 110, items: [
    { key: "pred", label: t(l, "Perkiraan pendapatan", "Expected from income"), value: 96, color: INK.greyDark },
    { key: "id", label: "Indonesia", value: 74, color: INK.second },
    { key: "tl", label: "Timor-Leste", value: 95, color: INK.green },
  ] },
  { kind: "bars", unit: "count", items: [
    { key: "sch", label: "Schengen", value: 29, color: INK.second },
    { key: "eur", label: t(l, "Eropa lain", "Rest of Europe"), value: 11, color: INK.second },
    { key: "ter", label: t(l, "Wilayah seberang laut", "Overseas territories"), value: 20, color: INK.second },
    { key: "rest", label: t(l, "Lainnya", "Elsewhere"), value: 38 },
  ] },
  { kind: "slope", from: "2014", to: "2015", unit: "count", min: 60, max: 130, items: [
    { key: "uae", label: t(l, "Uni Emirat Arab", "UAE"), value: 77, b: 113, color: INK.green },
  ] },
  { kind: "bars", unit: "count", max: 140, items: [
    { key: "with", label: t(l, "Bebas Schengen (17)", "Schengen-free (17)"), value: 129, color: INK.green },
    { key: "without", label: t(l, "Tanpa Schengen (38)", "No Schengen (38)"), value: 65, color: INK.second },
  ] },
];
const paspor: ByLang = {
  id: {
    [PASPOR]: {
      title: "Paspor kita lemah, dan sebagian besar selisihnya bisa dirundingkan",
      alt: "Cerita bergulir empat grafik. Dengan pendapatan Indonesia, paspor diperkirakan membuka sekitar 96 tujuan tanpa visa sebelumnya; kenyataannya 74; Timor-Leste 95. Dari 98 tujuan yang wajib visa bagi Indonesia tetapi tidak bagi Malaysia: 29 Schengen, 11 Eropa lain, 20 wilayah seberang laut, 38 lainnya. Uni Emirat Arab naik dari 77 ke 113 tujuan antara 2014 dan 2015 setelah bebas visa Schengen. Di antara 55 negara berpendapatan 3.000 sampai 10.000 dolar per orang: median 129 tujuan untuk 17 negara yang bebas visa Schengen, 65 untuk 38 negara lainnya.",
      source: "Sumber: Henley Passport Index lewat TidyTuesday; PDB dan penduduk dari Bank Dunia; Wikipedia untuk tanggal pembebasan visa Schengen.",
      views: pasporViews("id"),
      steps: [
        { view: 0, focus: ["pred", "id"], text: "Dengan pendapatan Indonesia, paspor seharusnya membuka sekitar 96 tujuan tanpa visa sebelumnya. Kenyataannya 74.", note: "Kurang 22 tujuan" },
        { view: 0, focus: ["tl"], text: "Timor-Leste, yang pendapatannya sekitar seperempat dari kita, membuka 95 tujuan. Jadi ini bukan hanya soal kaya atau miskin." },
        { view: 1, focus: ["sch", "eur", "ter"], text: "Ada 98 tujuan yang wajib visa bagi kita tapi tidak bagi Malaysia. Sebanyak 60 di antaranya ada di Eropa dan wilayah seberang lautnya.", note: "29 dari Schengen saja" },
        { view: 2, focus: ["uae"], text: "Satu perjanjian bisa mengubah banyak. Setelah UEA bebas visa Schengen pada Mei 2015, paspornya naik dari 77 ke 113 tujuan.", note: "+36 dalam setahun" },
        { view: 3, focus: ["with", "without"], text: "Di antara 55 negara berpendapatan mirip, yang bebas visa Schengen membuka median 129 tujuan. Sisanya, termasuk Indonesia, 65." },
        { view: 3, focus: ["with"], text: "Kelompok pertama termasuk Kolombia, Peru dan Ukraina, yang juga punya arus migrasi besar. Ini korelasi, tapi pintunya bisa dibuka." },
      ],
    },
  },
  en: {
    [PASPOR]: {
      title: "Our passport is weak, and most of the gap can be negotiated",
      alt: "A scrolling story in four charts. At Indonesia’s income, its passport would be expected to open about 96 destinations without a visa in advance; it opens 74; Timor-Leste’s opens 95. Of 98 destinations that need a visa for Indonesians but not for Malaysians: 29 Schengen, 11 elsewhere in Europe, 20 overseas territories, 38 elsewhere. The UAE rose from 77 to 113 destinations between 2014 and 2015 after Schengen visa freedom. Among 55 countries with incomes of 3,000 to 10,000 dollars a person: median 129 destinations for the 17 with Schengen visa freedom, 65 for the other 38.",
      source: "Source: Henley Passport Index via TidyTuesday; World Bank GDP and population; Wikipedia for Schengen visa-waiver dates.",
      views: pasporViews("en"),
      steps: [
        { view: 0, focus: ["pred", "id"], text: "At Indonesia’s income, its passport should open about 96 destinations without a visa in advance. It opens 74.", note: "22 short" },
        { view: 0, focus: ["tl"], text: "Timor-Leste, with about a quarter of our income per person, opens 95. So this is not only about being rich or poor." },
        { view: 1, focus: ["sch", "eur", "ter"], text: "There are 98 destinations that need a visa from us but not from Malaysians. 60 of them are in Europe and its overseas territories.", note: "29 from Schengen alone" },
        { view: 2, focus: ["uae"], text: "One agreement can change a lot. After the UAE won Schengen visa freedom in May 2015, its passport rose from 77 to 113 destinations.", note: "+36 in a year" },
        { view: 3, focus: ["with", "without"], text: "Among 55 countries with similar incomes, those with Schengen visa freedom open a median of 129 destinations. The rest, Indonesia included, open 65." },
        { view: 3, focus: ["with"], text: "The first group includes Colombia, Peru and Ukraine, which also have large emigration. This is correlation, but the door can open." },
      ],
    },
  },
};

export const STORIES_6: Record<string, ByLang> = {
  "everest-makin-ramai-tapi-justru-makin-aman": everest,
  "bpjs-menyelamatkan-dompet-masalahnya-kini-di-tempat-lain": bpjs,
  "zona-biru-lebih-banyak-dijual-daripada-dibuktikan": zona,
  "cappuccino-indonesia-murah-bagi-turis-mahal-bagi-baristanya": cappu,
  "ledakan-maraton-lebih-ramai-di-formulir-daripada-di-garis-start": maraton,
  "paspor-indonesia-lemah-bukan-hanya-karena-kita-belum-kaya": paspor,
};
