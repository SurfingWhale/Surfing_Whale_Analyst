// app/lib/reading/stories/batch9.ts
// Scrolling stories for batch 9 of the deeper studies (Dec 2026): Repair
// Café results, baby names and TV, recipe stars, nutrition in Indonesia,
// HDL cholesterol and video game films. Each hangs on a chart the study
// already has, so it goes live on deploy with no Studio step. Every number
// is one the study's text or chart description states.
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };
type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);

// ── Repair Café ────────────────────────────────────────────────────────
const SERVIS = "/work/servis-barang/alasan-gagal.png";
const servisViews = (l: L): Story["views"] => [
  { kind: "waffle", items: [
    { key: "ok", label: t(l, "Berhasil", "Fixed"), value: 63, color: INK.green },
    { key: "part", label: t(l, "Sebagian", "Partly fixed"), value: 13, color: INK.green },
    { key: "fail", label: t(l, "Gagal", "Not fixed"), value: 24, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "cloth", label: t(l, "Pakaian dan kain", "Clothes, textiles"), value: 92, color: INK.green },
    { key: "bike", label: t(l, "Sepeda", "Bicycles"), value: 82, color: INK.green },
    { key: "home", label: t(l, "Alat rumah listrik", "Home appliances"), value: 55 },
    { key: "comp", label: t(l, "Komputer, ponsel", "Computers, phones"), value: 46, color: INK.second },
  ] },
  { kind: "waffle", items: [
    { key: "dead", label: t(l, "Rusak parah", "Beyond repair"), value: 33, color: INK.greyDark },
    { key: "parts", label: t(l, "Suku cadang", "Spare parts"), value: 34, color: INK.second },
    { key: "nofind", label: t(l, "Kerusakan tak ketemu", "Fault not found"), value: 14, color: INK.second },
    { key: "closed", label: t(l, "Tak bisa dibuka", "Could not open"), value: 9, color: INK.second },
    { key: "time", label: t(l, "Waktu, alat, info", "Time, tools, info"), value: 10 },
  ] },
  { kind: "slope", from: t(l, "Umur 0–2 tahun", "Aged 0–2 years"), to: t(l, "Di atas 30 tahun", "Over 30 years"), unit: "pct0", min: 45, max: 70, items: [
    { key: "ahome", label: t(l, "Alat rumah listrik", "Home appliances"), value: 50, b: 66, color: INK.second },
    { key: "atool", label: t(l, "Perkakas listrik", "Power tools"), value: 52, b: 61, color: INK.second },
  ] },
];
const servis: ByLang = {
  id: {
    [SERVIS]: {
      title: "Barang rusak lebih sering hidup lagi",
      alt: "Cerita bergulir empat grafik dari 178.746 percobaan di Repair Café. Hasil: 63% berhasil, 13% sebagian, 24% gagal. Tingkat berhasil: pakaian dan kain 92%, sepeda 82%, alat rumah listrik 55%, komputer dan ponsel 46%. Dari setiap 100 kegagalan: 33 rusak parah, 34 suku cadang, 14 kerusakan tidak ditemukan, 9 tidak bisa dibuka, 10 waktu, alat atau informasi. Tingkat berhasil menurut umur barang, 0–2 tahun ke di atas 30 tahun: alat rumah listrik 50% ke 66%, perkakas listrik 52% ke 61%.",
      source: "Sumber: Repair Monitor lewat TidyTuesday, April 2015 sampai Agustus 2026; hitungan sendiri.",
      views: servisViews("id"),
      steps: [
        { view: 0, focus: ["ok", "part"], text: "Dari 178.746 barang yang dibawa ke Repair Café, 63% berhasil diperbaiki dan 13% diperbaiki sebagian.", note: "Tiga dari empat pulang lebih baik" },
        { view: 0, focus: ["fail"], text: "Hanya satu dari empat yang gagal. Kalimat \"udah, beli baru aja\" ternyata lebih sering salah." },
        { view: 1, focus: ["cloth", "bike"], text: "Pakaian dan sepeda paling mudah. Lebih dari 80% berhasil diperbaiki." },
        { view: 1, focus: ["comp"], text: "Komputer dan ponsel paling sulit: 46%. Makin rumit barangnya, makin kecil peluangnya hidup lagi." },
        { view: 2, focus: ["dead"], text: "Tapi kenapa gagal? Hanya 33 dari setiap 100 kegagalan terjadi karena barangnya memang sudah tidak bisa diperbaiki." },
        { view: 2, focus: ["parts", "nofind", "closed"], text: "Sebanyak 34 gagal karena suku cadang. 14 karena kerusakannya tak ketemu, 9 karena barangnya tak bisa dibuka.", note: "Kebanyakan masalah akses" },
        { view: 3, focus: ["ahome"], text: "Bukankah barang lama lebih awet? Alat rumah berumur lebih dari 30 tahun memang lebih sering berhasil, 66% lawan 50%." },
        { view: 3, focus: ["atool"], text: "Tapi itu kemungkinan efek penyintas. Barang tua yang rapuh sudah lama dibuang. Untuk ponsel dan komputer, umur hampir tidak berpengaruh." },
      ],
    },
  },
  en: {
    [SERVIS]: {
      title: "Broken things come back to life more often",
      alt: "A scrolling story in four charts from 178,746 Repair Café attempts. Results: 63% fixed, 13% partly, 24% not fixed. Success rate: clothes and textiles 92%, bicycles 82%, home appliances 55%, computers and phones 46%. Out of every 100 failures: 33 beyond repair, 34 spare parts, 14 fault not found, 9 could not be opened, 10 time, tools or information. Success by age of item, 0–2 years to over 30 years: home appliances 50% to 66%, power tools 52% to 61%.",
      source: "Source: Repair Monitor via TidyTuesday, April 2015 to August 2026; my own counts.",
      views: servisViews("en"),
      steps: [
        { view: 0, focus: ["ok", "part"], text: "Of 178,746 items brought to a Repair Café, 63% were fixed and 13% partly fixed.", note: "Three in four went home better" },
        { view: 0, focus: ["fail"], text: "Only one in four failed. \"Just buy a new one\" turns out to be wrong more often than not." },
        { view: 1, focus: ["cloth", "bike"], text: "Clothes and bicycles are easiest. More than 80% were fixed." },
        { view: 1, focus: ["comp"], text: "Computers and phones are hardest: 46%. The more complex the item, the smaller its chance of a second life." },
        { view: 2, focus: ["dead"], text: "But why do repairs fail? Only 33 of every 100 failures happened because the item truly could not be fixed." },
        { view: 2, focus: ["parts", "nofind", "closed"], text: "34 failed for spare parts. 14 because the fault was never found, 9 because the item could not be opened.", note: "Mostly a problem of access" },
        { view: 3, focus: ["ahome"], text: "Weren't old things built better? Home appliances over 30 years old were indeed fixed more often, 66% against 50%." },
        { view: 3, focus: ["atool"], text: "But that is likely survivor bias. Fragile old things were thrown out long ago. For phones and computers, age barely matters." },
      ],
    },
  },
};

// ── Baby names and the screen ──────────────────────────────────────────
const NAMA = "/work/nama-bayi/sebelum-puncak.png";
const namaViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "count", max: 600, items: [
    { key: "e13", label: t(l, "Sebelum Frozen", "Before Frozen"), value: 286 },
    { key: "e14", label: "2014", value: 537, color: INK.second },
    { key: "e15", label: t(l, "Setahun kemudian", "A year later"), value: 190 },
    { key: "e24", label: "2024", value: 70 },
  ] },
  { kind: "bars", unit: "count", max: 1300, items: [
    { key: "kylo", label: "Kylo", value: 189, color: INK.second },
    { key: "khal", label: "Khaleesi", value: 68, color: INK.second },
    { key: "rey", label: "Rey", value: 21, color: INK.second },
    { key: "daph", label: "Daphne", value: 338 },
    { key: "maeve", label: "Maeve", value: 1114 },
    { key: "pene", label: "Penelope", value: 1206 },
  ] },
  { kind: "bars", unit: "count", max: 2300, items: [
    { key: "muh", label: "Muhammad", value: 2133 },
    { key: "arlo", label: "Arlo", value: 1823 },
    { key: "arth", label: "Arthur", value: 1719, color: INK.second },
    { key: "luca", label: "Luca", value: 1713 },
    { key: "theo", label: "Theodore", value: 1671 },
    { key: "mae", label: "Maeve", value: 1204, color: INK.second },
  ] },
  { kind: "slope", from: "1996", to: "2024", unit: "pct0", min: 20, max: 80, items: [
    { key: "top", label: t(l, "Nama 100 besar", "Top-100 names"), value: 71, b: 44, color: INK.second },
    { key: "rest", label: t(l, "Di luar 100 besar", "Outside top 100"), value: 29, b: 56, color: INK.green },
  ] },
];
const nama: ByLang = {
  id: {
    [NAMA]: {
      title: "Serial hanya menumpang pada nama yang sudah dikenal",
      alt: "Cerita bergulir empat grafik dari data nama bayi Inggris dan Wales. Elsa: 286 bayi sebelum Frozen, 537 pada 2014, 190 setahun kemudian, 70 pada 2024. Puncak dalam lima tahun sesudah tayang: Kylo 189, Khaleesi 68, Rey 21, Daphne 338, Maeve 1.114, Penelope 1.206. Tambahan bayi terbesar 2014–2024: Muhammad 2.133, Arlo 1.823, Arthur 1.719, Luca 1.713, Theodore 1.671, Maeve 1.204. Porsi bayi dengan nama 100 besar: 71% pada 1996, 44% pada 2024; di luar 100 besar: 29% dan 56%.",
      source: "Sumber: ONS dan NRS Skotlandia lewat TidyTuesday; hitungan sendiri.",
      views: namaViews("id"),
      steps: [
        { view: 0, focus: ["e13", "e14"], text: "Efek layar memang nyata. Setelah Frozen, bayi bernama Elsa hampir dua kali lipat, dari 286 ke 537." },
        { view: 0, focus: ["e15", "e24"], text: "Setahun kemudian, tinggal 190. Pada 2024, hanya 70. Begitu terasa seperti nama Frozen, daya tariknya hilang.", note: "Naik cepat, turun cepat" },
        { view: 1, focus: ["kylo", "khal", "rey"], text: "Dari sepuluh nama yang hampir nol sebelum tayang, tidak satu pun lewat 200 bayi setahun. Yang tertinggi Kylo, 189." },
        { view: 1, focus: ["daph", "maeve", "pene"], text: "Nama yang sudah dipakai sebelum serialnya tayang berpuncak jauh lebih tinggi. Maeve 1.114, Penelope 1.206." },
        { view: 2, focus: ["arth", "mae"], text: "Dari 20 nama yang paling melonjak sejak 2014, hanya Maeve dan Arthur yang punya kaitan jelas dengan serial." },
        { view: 2, focus: ["muh", "arlo", "luca", "theo"], text: "Sisanya nama yang terdengar seperti nama buyut, atau nama pendek yang terasa modern. Kenaikan terbesar justru Muhammad." },
        { view: 3, focus: ["top", "rest"], text: "Kekuatan yang lebih besar adalah takut pasaran. Pada 1996, 71% bayi memakai nama 100 besar. Pada 2024, 44%.", note: "Garisnya bersilang" },
      ],
    },
  },
  en: {
    [NAMA]: {
      title: "TV only rides on names people already know",
      alt: "A scrolling story in four charts from baby names in England and Wales. Elsa: 286 babies before Frozen, 537 in 2014, 190 a year later, 70 in 2024. Peak within five years of release: Kylo 189, Khaleesi 68, Rey 21, Daphne 338, Maeve 1,114, Penelope 1,206. Biggest gains 2014–2024: Muhammad 2,133, Arlo 1,823, Arthur 1,719, Luca 1,713, Theodore 1,671, Maeve 1,204. Share of babies with a top-100 name: 71% in 1996, 44% in 2024; outside the top 100: 29% and 56%.",
      source: "Source: ONS and NRS Scotland via TidyTuesday; my own counts.",
      views: namaViews("en"),
      steps: [
        { view: 0, focus: ["e13", "e14"], text: "The screen effect is real. After Frozen, babies named Elsa almost doubled, from 286 to 537." },
        { view: 0, focus: ["e15", "e24"], text: "A year later, 190. By 2024, only 70. Once it felt like a Frozen name, the appeal was gone.", note: "Up fast, down fast" },
        { view: 1, focus: ["kylo", "khal", "rey"], text: "Of ten names that were near zero before release, none passed 200 babies a year. The highest was Kylo, at 189." },
        { view: 1, focus: ["daph", "maeve", "pene"], text: "Names already in use before the show peaked far higher. Maeve 1,114, Penelope 1,206." },
        { view: 2, focus: ["arth", "mae"], text: "Of the 20 names that grew most since 2014, only Maeve and Arthur have a clear link to a show." },
        { view: 2, focus: ["muh", "arlo", "luca", "theo"], text: "The rest sound like great-grandparents' names, or short names that feel modern. The biggest gain of all was Muhammad." },
        { view: 3, focus: ["top", "rest"], text: "The bigger force is fear of a common name. In 1996, 71% of babies had a top-100 name. In 2024, 44%.", note: "The lines cross" },
      ],
    },
  },
};

// ── Recipe stars ───────────────────────────────────────────────────────
const BINTANG = "/work/bintang-resep/corong.png";
const bintangViews = (l: L): Story["views"] => [
  { kind: "bars", unit: "pct0", max: 100, items: [
    { key: "s40", label: t(l, "4,0 ke atas", "4.0 or more"), value: 94 },
    { key: "s45", label: t(l, "4,5 ke atas", "4.5 or more"), value: 69, color: INK.second },
    { key: "s39", label: t(l, "Di bawah 4,0", "Below 4.0"), value: 6 },
  ] },
  { kind: "bars", unit: "pct0", max: 45, items: [
    { key: "n1", label: t(l, "1–4 penilai", "1–4 ratings"), value: 38, color: INK.second },
    { key: "n5", label: t(l, "5–9 penilai", "5–9 ratings"), value: 17, color: INK.second },
    { key: "n10", label: t(l, "10–24 penilai", "10–24 ratings"), value: 3 },
    { key: "n25", label: t(l, "25–49 penilai", "25–49 ratings"), value: 1 },
    { key: "n250", label: t(l, "250 ke atas", "250 or more"), value: 0 },
  ] },
  { kind: "bars", unit: "tfr", max: 5, items: [
    { key: "few", label: t(l, "Kurang dari 5", "Fewer than 5"), value: 4.51 },
    { key: "many", label: t(l, "250 ke atas", "250 or more"), value: 4.59, color: INK.second },
  ] },
  { kind: "bars", unit: "tfr", max: 5, items: [
    { key: "sapi", label: t(l, "Sate sapi", "Beef satay"), value: 4.74, color: INK.green },
    { key: "nasgor", label: t(l, "Nasi goreng", "Fried rice"), value: 4.67, color: INK.green },
    { key: "sate", label: t(l, "Sate klasik", "Classic satay"), value: 4.6, color: INK.green },
    { key: "ayam", label: t(l, "Ayam bakar", "Grilled chicken"), value: 4.56, color: INK.second },
    { key: "sop", label: t(l, "Sop buntut", "Oxtail soup"), value: 4.54, color: INK.second },
  ] },
];
const bintang: ByLang = {
  id: {
    [BINTANG]: {
      title: "Bintang 5,0 biasanya berarti sedikit penilai",
      alt: "Cerita bergulir empat grafik dari 13.454 resep Allrecipes yang punya rating. Porsi resep: 94% berbintang 4,0 ke atas, 69% 4,5 ke atas, 6% di bawah 4,0. Porsi resep berbintang persis 5,0 menurut jumlah penilai: 1–4 penilai 38%, 5–9 17%, 10–24 3%, 25–49 1%, 250 ke atas 0%. Rata-rata bintang: 4,51 untuk resep dengan kurang dari 5 penilai, 4,59 untuk 250 penilai ke atas. Bintang resep Indonesia setelah disesuaikan: sate sapi 4,74, nasi goreng 4,67, sate klasik 4,60, ayam bakar 4,56, sop buntut 4,54.",
      source: "Sumber: Allrecipes lewat paket tastyR dan TidyTuesday; hitungan sendiri.",
      views: bintangViews("id"),
      steps: [
        { view: 0, focus: ["s40", "s45"], text: "Skalanya 1 sampai 5, tapi hampir tidak ada resep di bagian bawah. 94% berbintang 4,0 ke atas." },
        { view: 0, focus: ["s39"], text: "Hanya 6% di bawah 4,0. Yang kecewa biasanya diam saja, jadi ulasan menumpuk di atas." },
        { view: 1, focus: ["n1", "n5"], text: "Di antara resep dengan satu sampai empat penilai, 38% berbintang persis 5,0.", note: "5,0 cukup dengan satu orang" },
        { view: 1, focus: ["n250"], text: "Di antara resep dengan 250 penilai atau lebih, tidak ada satu pun. Dari 1.517 resep bintang 5,0, 95% dinilai kurang dari 10 orang." },
        { view: 2, focus: ["few", "many"], text: "Resep populer memang sedikit lebih disukai. Tapi selisihnya hanya 0,08 bintang: 4,51 lawan 4,59." },
        { view: 3, focus: ["sop", "ayam"], text: "Di Allrecipes, sop buntut juara resep Indonesia dengan 5,0 dari satu penilai. Kalau disesuaikan dengan jumlah penilai, ia turun ke 4,54." },
        { view: 3, focus: ["sapi", "nasgor", "sate"], text: "Juara barunya sate sapi dan nasi goreng. Sate klasik dengan 465 penilai naik ke lima besar. Lihat jumlah penilainya dulu, baru bintangnya." },
      ],
    },
  },
  en: {
    [BINTANG]: {
      title: "A 5.0 rating usually means few people tried it",
      alt: "A scrolling story in four charts from 13,454 rated Allrecipes recipes. Share of recipes: 94% rated 4.0 or more, 69% 4.5 or more, 6% below 4.0. Share rated exactly 5.0 by number of ratings: 1–4 ratings 38%, 5–9 17%, 10–24 3%, 25–49 1%, 250 or more 0%. Average stars: 4.51 for recipes with fewer than 5 ratings, 4.59 for 250 or more. Adjusted stars for Indonesian recipes: beef satay 4.74, fried rice 4.67, classic satay 4.60, grilled chicken 4.56, oxtail soup 4.54.",
      source: "Source: Allrecipes via the tastyR package and TidyTuesday; my own counts.",
      views: bintangViews("en"),
      steps: [
        { view: 0, focus: ["s40", "s45"], text: "The scale runs from 1 to 5, but almost no recipe sits at the bottom. 94% have 4.0 stars or more." },
        { view: 0, focus: ["s39"], text: "Only 6% are below 4.0. Disappointed cooks usually stay quiet, so ratings pile up at the top." },
        { view: 1, focus: ["n1", "n5"], text: "Among recipes with one to four ratings, 38% have exactly 5.0 stars.", note: "One person is enough for 5.0" },
        { view: 1, focus: ["n250"], text: "Among recipes with 250 ratings or more, not one. Of 1,517 recipes at 5.0, 95% were rated by fewer than 10 people." },
        { view: 2, focus: ["few", "many"], text: "Popular recipes are liked slightly more. But the gap is only 0.08 stars: 4.51 against 4.59." },
        { view: 3, focus: ["sop", "ayam"], text: "On Allrecipes, oxtail soup tops the Indonesian recipes with 5.0 from one rating. Adjusted for the number of ratings, it drops to 4.54." },
        { view: 3, focus: ["sapi", "nasgor", "sate"], text: "The new winners are beef satay and fried rice. Classic satay, with 465 ratings, rises into the top five. Look at the count first, then the stars." },
      ],
    },
  },
};

// ── Nutrition in Indonesia ─────────────────────────────────────────────
const GIZI = "/work/gizi-indonesia/antarnegara.png";
const giziViews = (l: L): Story["views"] => [
  { kind: "slope", from: t(l, "2005–2007", "2005–2007"), to: t(l, "Terbaru", "Latest"), unit: "pct", min: 0, max: 20, items: [
    { key: "hunger", label: t(l, "Kurang makan", "Undernourished"), value: 18.1, b: 6.3, color: INK.green },
    { key: "obese", label: t(l, "Obesitas dewasa", "Adult obesity"), value: 3.6, b: 11.2, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 70, items: [
    { key: "dh", label: t(l, "Kurang makan", "Undernourishment"), value: 65, color: INK.green },
    { key: "ds", label: "Stunting", value: 43 },
    { key: "da", label: t(l, "Anemia perempuan", "Anaemia in women"), value: 14, color: INK.second },
  ] },
  { kind: "dots", unit: "pct", min: 5, max: 25, ref: { value: 12, label: t(l, "Perkiraan tren", "Trend estimate") }, items: [
    { key: "idn", label: "Indonesia", value: 22.6, color: INK.second },
    { key: "gha", label: "Ghana", value: 15.6 },
    { key: "tha", label: "Thailand", value: 12.3 },
    { key: "per", label: "Peru", value: 10.6 },
    { key: "lka", label: "Sri Lanka", value: 10.1 },
  ] },
  { kind: "bars", unit: "pct0", max: 70, items: [
    { key: "widn", label: "Indonesia", value: 30, color: INK.second },
    { key: "wlka", label: "Sri Lanka", value: 47 },
    { key: "wvnm", label: "Vietnam", value: 58 },
  ] },
];
const gizi: ByLang = {
  id: {
    [GIZI]: {
      title: "Sudah cukup makan, belum cukup tumbuh",
      alt: "Cerita bergulir empat grafik dari indikator pangan FAO. Penduduk Indonesia yang kurang makan: 18,1% pada 2007, 6,3% pada 2022–2024. Obesitas dewasa: 3,6% pada 2005, 11,2% pada 2022. Penurunan relatif: kurang makan 65%, stunting 43%, anemia perempuan 15–49 tahun 14%. Stunting balita 2024: Indonesia 22,6%, Ghana 15,6%, Thailand 12,3%, Peru 10,6%, Sri Lanka 10,1%, sementara tren 136 negara memperkirakan sekitar 12% untuk tingkat kurang makan Indonesia. Penduduk dengan air minum yang dikelola aman pada 2022: Indonesia 30%, Sri Lanka 47%, Vietnam 58%.",
      source: "Sumber: indikator ketahanan pangan FAO lewat TidyTuesday; stunting dari perkiraan bersama UNICEF, WHO dan Bank Dunia; hitungan sendiri.",
      views: giziViews("id"),
      steps: [
        { view: 0, focus: ["hunger"], text: "Pada 2007, 18,1% penduduk Indonesia diperkirakan kurang makan. Pada 2022–2024, 6,3%." },
        { view: 0, focus: ["hunger", "obese"], text: "Di saat yang sama, obesitas dewasa naik dari 3,6% ke 11,2%. Kedua garis bersilang sekitar 2016.", note: "Dari kekurangan ke kelebihan" },
        { view: 1, focus: ["dh", "ds"], text: "Kalau masalahnya hanya kurang makan, semua indikator seharusnya membaik bersama. Kurang makan turun 65%. Stunting hanya 43%." },
        { view: 1, focus: ["da"], text: "Anemia pada perempuan 15–49 tahun hampir diam, turun 14%, dari 30,9% ke 26,7%." },
        { view: 2, focus: ["idn"], text: "Di 136 negara, negara dengan tingkat kurang makan seperti Indonesia diperkirakan punya stunting sekitar 12%. Indonesia punya 22,6%.", note: "Jauh di atas tren" },
        { view: 2, focus: ["gha", "per", "lka"], text: "Ghana, Peru dan Sri Lanka punya tingkat kurang makan hampir sama. Stuntingnya 15,6%, 10,6% dan 10,1%." },
        { view: 3, focus: ["widn", "wlka", "wvnm"], text: "Satu petunjuk lain: hanya 30% penduduk Indonesia memakai air minum yang dikelola aman. Air tidak aman membuat gizi sulit terserap." },
      ],
    },
  },
  en: {
    [GIZI]: {
      title: "Fed enough, but not yet growing enough",
      alt: "A scrolling story in four charts from FAO food indicators. Undernourished share of Indonesians: 18.1% in 2007, 6.3% in 2022–2024. Adult obesity: 3.6% in 2005, 11.2% in 2022. Relative falls: undernourishment 65%, stunting 43%, anaemia in women aged 15–49 14%. Child stunting in 2024: Indonesia 22.6%, Ghana 15.6%, Thailand 12.3%, Peru 10.6%, Sri Lanka 10.1%, while the trend across 136 countries predicts about 12% for Indonesia's level of undernourishment. Share using safely managed drinking water in 2022: Indonesia 30%, Sri Lanka 47%, Vietnam 58%.",
      source: "Source: FAO food security indicators via TidyTuesday; stunting from the joint UNICEF, WHO and World Bank estimates; my own counts.",
      views: giziViews("en"),
      steps: [
        { view: 0, focus: ["hunger"], text: "In 2007, 18.1% of Indonesians were estimated to be undernourished. In 2022–2024, 6.3%." },
        { view: 0, focus: ["hunger", "obese"], text: "Over the same years, adult obesity rose from 3.6% to 11.2%. The two lines crossed around 2016.", note: "From too little to too much" },
        { view: 1, focus: ["dh", "ds"], text: "If the only problem were too little food, every indicator would improve together. Undernourishment fell 65%. Stunting only 43%." },
        { view: 1, focus: ["da"], text: "Anaemia in women aged 15–49 barely moved, down 14%, from 30.9% to 26.7%." },
        { view: 2, focus: ["idn"], text: "Across 136 countries, a country with Indonesia's level of undernourishment would be expected to have about 12% stunting. Indonesia has 22.6%.", note: "Far above the trend" },
        { view: 2, focus: ["gha", "per", "lka"], text: "Ghana, Peru and Sri Lanka have almost the same level of undernourishment. Their stunting is 15.6%, 10.6% and 10.1%." },
        { view: 3, focus: ["widn", "wlka", "wvnm"], text: "One more clue: only 30% of Indonesians use safely managed drinking water. Unsafe water makes it hard for the body to absorb food." },
      ],
    },
  },
};

// ── HDL cholesterol ────────────────────────────────────────────────────
const HDL = "/work/kolesterol-baik/senyum.png";
const hdlViews = (l: L): Story["views"] => [
  { kind: "dots", unit: "tfr", min: 0.8, max: 1.6, ref: { value: 1, label: t(l, "HDL 55–59", "HDL 55–59") }, items: [
    { key: "h30", label: t(l, "HDL di bawah 30", "HDL under 30"), value: 1.51, color: INK.second },
    { key: "h34", label: "HDL 30–34", value: 1.44, color: INK.second },
    { key: "h99", label: "HDL 90–99", value: 1.11 },
    { key: "h100", label: t(l, "HDL 100 ke atas", "HDL 100 or more"), value: 1.38, color: INK.second },
  ] },
  { kind: "bars", unit: "tfr", max: 2.1, items: [
    { key: "all", label: t(l, "Semua orang", "Everyone"), value: 1.45 },
    { key: "skip", label: t(l, "Tanpa 3 tahun awal", "Without first 3 yrs"), value: 1.57, color: INK.second },
    { key: "men", label: t(l, "Laki-laki", "Men"), value: 1.93, color: INK.second },
    { key: "women", label: t(l, "Perempuan", "Women"), value: 1.25 },
  ] },
  { kind: "bars", unit: "tfr", max: 1.8, items: [
    { key: "lowh", label: t(l, "HDL rendah, jantung", "Low HDL, heart"), value: 1.36, color: INK.second },
    { key: "lowo", label: t(l, "HDL rendah, lainnya", "Low HDL, other"), value: 1.28 },
    { key: "hih", label: t(l, "HDL 100+, jantung", "HDL 100+, heart"), value: 1.03 },
    { key: "hio", label: t(l, "HDL 100+, lainnya", "HDL 100+, other"), value: 1.66, color: INK.second },
  ] },
];
const hdl: ByLang = {
  id: {
    [HDL]: {
      title: "Kolesterol baik juga punya batas",
      alt: "Cerita bergulir tiga grafik dari 49.041 orang dewasa di survei NHANES. Laju kematian relatif dibanding HDL 55–59, disesuaikan umur dan jenis kelamin: HDL di bawah 30 1,51, HDL 30–34 1,44, HDL 90–99 1,11, HDL 100 ke atas 1,38. HDL 100 ke atas dibanding 50–59: semua orang 1,45, tanpa tiga tahun pertama 1,57, laki-laki 1,93, perempuan 1,25. Menurut penyebab: HDL di bawah 40 1,36 untuk jantung dan stroke, 1,28 untuk sebab lain; HDL 100 ke atas 1,03 untuk jantung dan stroke, 1,66 untuk sebab lain.",
      source: "Sumber: NHANES 1999–2018 dan data kematian NCHS lewat TidyTuesday; hitungan sendiri. Bukan saran medis.",
      views: hdlViews("id"),
      steps: [
        { view: 0, focus: ["h30", "h34"], text: "HDL yang rendah memang tanda buruk. Di bawah 30, laju kematiannya sekitar 1,5 kali orang dengan HDL 55–59." },
        { view: 0, focus: ["h99", "h100"], text: "Tapi garisnya naik lagi di ujung kanan. HDL 100 ke atas: 1,38 kali. Hubungannya berbentuk senyum.", note: "Bukan tangga yang terus naik" },
        { view: 1, focus: ["all", "skip"], text: "Mungkin itu orang yang sudah sakit? Kalau begitu, efeknya hilang saat tiga tahun pertama dibuang. Ternyata malah naik, ke 1,57." },
        { view: 1, focus: ["men", "women"], text: "Pada laki-laki, 1,93. Pada perempuan polanya lebih lemah, 1,25, dan belum meyakinkan." },
        { view: 2, focus: ["lowh", "hih"], text: "HDL rendah memang dekat dengan jantung: 1,36. Tapi HDL 100 ke atas tidak menambah kematian jantung sama sekali, 1,03." },
        { view: 2, focus: ["hio"], text: "Seluruh kelebihannya ada di kematian karena sebab lain, 1,66 kali. HDL sangat tinggi lebih mungkin penanda sesuatu yang lain." },
      ],
    },
  },
  en: {
    [HDL]: {
      title: "Good cholesterol has a limit too",
      alt: "A scrolling story in three charts from 49,041 adults in the NHANES survey. Relative death rate compared with HDL 55–59, adjusted for age and sex: HDL under 30 1.51, HDL 30–34 1.44, HDL 90–99 1.11, HDL 100 or more 1.38. HDL 100 or more compared with 50–59: everyone 1.45, without the first three years 1.57, men 1.93, women 1.25. By cause: HDL under 40 1.36 for heart and stroke, 1.28 for other causes; HDL 100 or more 1.03 for heart and stroke, 1.66 for other causes.",
      source: "Source: NHANES 1999–2018 and NCHS death records via TidyTuesday; my own counts. Not medical advice.",
      views: hdlViews("en"),
      steps: [
        { view: 0, focus: ["h30", "h34"], text: "Low HDL is indeed a bad sign. Under 30, the death rate is about 1.5 times that of people with HDL 55–59." },
        { view: 0, focus: ["h99", "h100"], text: "But the line rises again on the right. HDL 100 or more: 1.38 times. The shape is a smile.", note: "Not a staircase that keeps climbing" },
        { view: 1, focus: ["all", "skip"], text: "Maybe these people were already ill? Then the effect would vanish once the first three years are dropped. It rose instead, to 1.57." },
        { view: 1, focus: ["men", "women"], text: "In men, 1.93. In women the pattern is weaker, 1.25, and not yet convincing." },
        { view: 2, focus: ["lowh", "hih"], text: "Low HDL is tied to the heart: 1.36. But HDL of 100 or more adds no heart deaths at all, 1.03." },
        { view: 2, focus: ["hio"], text: "All of the excess is in deaths from other causes, 1.66 times. Very high HDL is more likely a marker of something else." },
      ],
    },
  },
};

// ── Video game films ───────────────────────────────────────────────────
const FILM = "/work/film-game/nilai-penonton.png";
const filmViews = (l: L): Story["views"] => [
  { kind: "slope", from: "1993–2018", to: "2019–2026", unit: "pct0", min: 0, max: 60, items: [
    { key: "crit", label: t(l, "Skor kritikus", "Critics' score"), value: 20, b: 51, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 60, items: [
    { key: "rc", label: t(l, "Skor kritikus", "Critics' score"), value: 14 },
    { key: "rs", label: "CinemaScore", value: 44, color: INK.second },
  ] },
  { kind: "bars", unit: "times", max: 5, items: [
    { key: "cd", label: t(l, "D+ ke bawah", "D+ or lower"), value: 0.5 },
    { key: "cc", label: "C – C+", value: 2.2 },
    { key: "cb", label: "B- – B", value: 2.8 },
    { key: "cbp", label: "B+", value: 2.9 },
    { key: "ca", label: t(l, "A- ke atas", "A- or higher"), value: 4.5, color: INK.second },
  ] },
  { kind: "bars", unit: "pct0", max: 60, items: [
    { key: "nc", label: t(l, "Skor kritikus", "Critics' score"), value: 20 },
    { key: "ns", label: "CinemaScore", value: 50, color: INK.second },
  ] },
];
const film: ByLang = {
  id: {
    [FILM]: {
      title: "Penonton, bukan kritikus, yang mematahkan kutukan",
      alt: "Cerita bergulir empat grafik dari 59 film adaptasi video game. Median skor kritikus Rotten Tomatoes: 20% untuk 1993–2018, 51% untuk 2019–2026. Bagian perbedaan untung antarfilm yang dijelaskan: skor kritikus 14%, CinemaScore 44%. Box office dibagi anggaran menurut CinemaScore: D+ ke bawah 0,5 kali, C sampai C+ 2,2 kali, B- sampai B 2,8 kali, B+ 2,9 kali, A- ke atas 4,5 kali. Tanpa 13 film keluarga: skor kritikus 20%, CinemaScore sekitar 50%.",
      source: "Sumber: Wikipedia lewat TidyTuesday; hitungan sendiri.",
      views: filmViews("id"),
      steps: [
        { view: 0, focus: ["crit"], text: "Cerita populer separuh benar. Median skor kritikus film game naik dari 20% sebelum 2019 ke 51% sesudahnya." },
        { view: 1, focus: ["rc", "rs"], text: "Tapi skor kritikus hanya menjelaskan 14% perbedaan untung antarfilm. Nilai penonton di malam pembukaan menjelaskan 44%.", note: "Bagian yang dijelaskan" },
        { view: 2, focus: ["cd", "ca"], text: "Polanya seperti tangga. Film dengan nilai penonton D+ ke bawah hanya menghasilkan setengah anggarannya. A- ke atas, 4,5 kali." },
        { view: 2, focus: ["ca"], text: "Five Nights at Freddy's dapat 33% dari kritikus tapi A- dari penonton. Dengan anggaran 20 juta dolar, ia menghasilkan 297 juta." },
        { view: 3, focus: ["nc", "ns"], text: "Mungkin itu cuma film anak? Setelah 13 film keluarga dibuang, nilai penonton masih menjelaskan sekitar 50%. Skor kritikus, 20%." },
      ],
    },
  },
  en: {
    [FILM]: {
      title: "Audiences, not critics, broke the curse",
      alt: "A scrolling story in four charts from 59 video game films. Median Rotten Tomatoes critics' score: 20% for 1993–2018, 51% for 2019–2026. Share of the difference in returns between films explained: critics' score 14%, CinemaScore 44%. Box office divided by budget by CinemaScore: D+ or lower 0.5 times, C to C+ 2.2 times, B- to B 2.8 times, B+ 2.9 times, A- or higher 4.5 times. Without 13 family films: critics' score 20%, CinemaScore about 50%.",
      source: "Source: Wikipedia via TidyTuesday; my own counts.",
      views: filmViews("en"),
      steps: [
        { view: 0, focus: ["crit"], text: "The popular story is half right. The median critics' score for game films rose from 20% before 2019 to 51% after." },
        { view: 1, focus: ["rc", "rs"], text: "But critics' scores explain only 14% of the difference in returns between films. Opening-night audience grades explain 44%.", note: "Share explained" },
        { view: 2, focus: ["cd", "ca"], text: "It works like a staircase. Films graded D+ or lower by audiences earned half their budget. A- or higher, 4.5 times." },
        { view: 2, focus: ["ca"], text: "Five Nights at Freddy's got 33% from critics but an A- from audiences. On a 20 million dollar budget, it made 297 million." },
        { view: 3, focus: ["nc", "ns"], text: "Maybe it is just children's films? With 13 family films removed, audience grades still explain about 50%. Critics' scores, 20%." },
      ],
    },
  },
};

export const STORIES_9: Record<string, ByLang> = {
  "barang-rusak-lebih-sering-bisa-hidup-lagi-dari-yang-kita-kira": servis,
  "serial-tv-tidak-menciptakan-nama-bayi-ia-cuma-menumpang": nama,
  "bintang-5-0-biasanya-berarti-belum-banyak-yang-mencoba": bintang,
  "indonesia-sudah-cukup-makan-tapi-anaknya-belum-cukup-tumbuh": gizi,
  "kolesterol-baik-juga-punya-batas": hdl,
  "kutukan-film-game-dipatahkan-penonton-bukan-kritikus": film,
};
