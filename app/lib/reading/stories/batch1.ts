// app/lib/reading/stories/batch1.ts
// Scrolling stories for batch 1 of the deeper studies (Dec 2026). Each hangs
// on a picture the live study already has, so it shows as soon as the site
// deploys. Every number was recomputed from the public dataset in `source`
// and also appears in the deeper text of the study.
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };

const ELEC_SW = "/work/electricity/solar-wind-2024.png";
const PP_REGION = "/work/power-plants/capacity-by-region.png";
const RP_YEARLY = "/work/purchasing-power/inflation-yearly.png";
const EM_LAND = "/work/emissions/fossil-vs-land-use.png";

// ── Electricity ─────────────────────────────────────────────────────────
const swGrowth = (l: "id" | "en") => [
  { key: "world", label: l === "id" ? "Dunia" : "World", value: 51.5, color: INK.greyDark },
  { key: "china", label: l === "id" ? "Tiongkok" : "China", value: 37.7 },
  { key: "thailand", label: "Thailand", value: 28.1 },
  { key: "vietnam", label: "Vietnam", value: 27.2 },
  { key: "india", label: "India", value: 25.5 },
  { key: "malaysia", label: "Malaysia", value: 8.0 },
  { key: "philippines", label: l === "id" ? "Filipina" : "Philippines", value: 6.4 },
  { key: "indonesia", label: "Indonesia", value: 1.4 },
];
const coalGrowth = (l: "id" | "en") => [
  { key: "philippines", label: l === "id" ? "Filipina" : "Philippines", value: 102.2 },
  { key: "indonesia", label: "Indonesia", value: 80.9 },
  { key: "india", label: "India", value: 70.4 },
  { key: "vietnam", label: "Vietnam", value: 68.0 },
  { key: "malaysia", label: "Malaysia", value: 45.5 },
  { key: "china", label: l === "id" ? "Tiongkok" : "China", value: 41.7 },
  { key: "world", label: l === "id" ? "Dunia" : "World", value: 18.1, color: INK.greyDark },
  { key: "thailand", label: "Thailand", value: -6.1 },
];
const intensity = (l: "id" | "en") => [
  { key: "india", label: "India", value: 751, b: 705 },
  { key: "indonesia", label: "Indonesia", value: 696, b: 680 },
  { key: "world", label: l === "id" ? "Dunia" : "World", value: 533, b: 471, color: INK.greyDark },
  { key: "vietnam", label: "Vietnam", value: 484, b: 484 },
];

const electricity: ByLang = {
  id: {
    [ELEC_SW]: {
      title: "Dari setiap listrik tambahan, berapa yang datang dari surya dan angin?",
      alt: "Cerita bergulir tiga grafik. Bagian surya dan angin dalam listrik tambahan 2015–2024: dunia 51,5%, Tiongkok 37,7%, Thailand 28,1%, Vietnam 27,2%, India 25,5%, Malaysia 8,0%, Filipina 6,4%, Indonesia 1,4%. Bagian batu bara: Filipina 102,2%, Indonesia 80,9%, India 70,4%, Vietnam 68,0%, Malaysia 45,5%, Tiongkok 41,7%, dunia 18,1%, Thailand −6,1%. Intensitas karbon 2015 ke 2024: India 751 ke 705, Indonesia 696 ke 680, dunia 533 ke 471, Vietnam 484 ke 484 gram per kWh.",
      source: "Sumber: dataset energi Our World in Data (Ember, Energy Institute), perubahan pembangkitan 2015 ke 2024.",
      views: [
        { kind: "bars", items: swGrowth("id"), unit: "pct" },
        { kind: "bars", items: coalGrowth("id"), unit: "pct" },
        { kind: "slope", from: "2015", to: "2024", items: intensity("id"), unit: "gkwh", min: 400, max: 800 },
      ],
      steps: [
        { view: 0, focus: ["world"], text: "Mulai dari dunia. Dari semua listrik yang bertambah antara 2015 dan 2024, 51,5% datang dari surya dan angin.", note: "Dunia 51,5%" },
        { view: 0, focus: ["india", "vietnam", "china"], text: "Negara yang tumbuh cepat juga ikut. India mengambil 25,5% tambahannya dari surya dan angin, Vietnam 27,2%, dan Tiongkok 37,7%." },
        { view: 0, focus: ["indonesia"], text: "Sekarang cari Indonesia di dasar daftar. Dari 128,3 TWh tambahan, hanya 1,4% datang dari surya dan angin.", note: "Indonesia 1,4%" },
        { view: 1, focus: ["indonesia", "philippines"], text: "Balik pertanyaannya ke batu bara. Indonesia mengambil 80,9% tambahannya dari batu bara. Hanya Filipina yang lebih tinggi, karena sumber lain di sana menyusut.", note: "Indonesia 80,9%" },
        { view: 1, focus: ["world", "thailand"], text: "Di dunia, batu bara hanya memasok 18,1% listrik tambahan. Thailand bahkan mengurangi listrik batu baranya." },
        { view: 2, focus: ["indonesia", "world"], text: "Akibatnya terlihat di setiap kWh. Dunia turun dari 533 ke 471 gram CO₂ per kWh. Indonesia hanya turun dari 696 ke 680 gram.", note: "680 lawan 471 g/kWh" },
      ],
    },
  },
  en: {
    [ELEC_SW]: {
      title: "Of each bit of extra electricity, how much came from solar and wind?",
      alt: "A scrolling story in three charts. Share of the electricity added in 2015–2024 that came from solar and wind: world 51.5%, China 37.7%, Thailand 28.1%, Vietnam 27.2%, India 25.5%, Malaysia 8.0%, Philippines 6.4%, Indonesia 1.4%. Share from coal: Philippines 102.2%, Indonesia 80.9%, India 70.4%, Vietnam 68.0%, Malaysia 45.5%, China 41.7%, world 18.1%, Thailand −6.1%. Carbon intensity 2015 to 2024: India 751 to 705, Indonesia 696 to 680, world 533 to 471, Vietnam 484 to 484 grams per kWh.",
      source: "Source: Our World in Data energy dataset (Ember, Energy Institute), change in generation from 2015 to 2024.",
      views: [
        { kind: "bars", items: swGrowth("en"), unit: "pct" },
        { kind: "bars", items: coalGrowth("en"), unit: "pct" },
        { kind: "slope", from: "2015", to: "2024", items: intensity("en"), unit: "gkwh", min: 400, max: 800 },
      ],
      steps: [
        { view: 0, focus: ["world"], text: "Start with the world. Of all the electricity added between 2015 and 2024, 51.5% came from solar and wind.", note: "World 51.5%" },
        { view: 0, focus: ["india", "vietnam", "china"], text: "Fast-growing countries joined in. India took 25.5% of its extra electricity from solar and wind, Vietnam 27.2% and China 37.7%." },
        { view: 0, focus: ["indonesia"], text: "Now find Indonesia at the bottom of the list. Of its 128.3 extra TWh, only 1.4% came from solar and wind.", note: "Indonesia 1.4%" },
        { view: 1, focus: ["indonesia", "philippines"], text: "Turn the question to coal. Indonesia took 80.9% of its extra electricity from coal. Only the Philippines is higher, because other sources shrank there.", note: "Indonesia 80.9%" },
        { view: 1, focus: ["world", "thailand"], text: "Across the world, coal supplied only 18.1% of the extra electricity. Thailand even made less electricity from coal." },
        { view: 2, focus: ["indonesia", "world"], text: "The result shows in every kWh. The world fell from 533 to 471 grams of CO₂ per kWh. Indonesia only fell from 696 to 680 grams.", note: "680 against 471 g/kWh" },
      ],
    },
  },
};

// ── Power plant map ─────────────────────────────────────────────────────
const regions = (l: "id" | "en", placed: boolean) => [
  { key: "sumatra", label: "Sumatra", value: placed ? 7649 : 7424 },
  { key: "sulawesi", label: "Sulawesi", value: 2075.8 },
  { key: "balint", label: l === "id" ? "Bali-Nusa Tenggara" : "Bali-Nusa Tenggara", value: placed ? 1224.8 : 1194.8 },
  { key: "kalimantan", label: "Kalimantan", value: placed ? 884 : 810 },
  { key: "malukupapua", label: "Maluku-Papua", value: 216.1 },
  { key: "unknown", label: l === "id" ? "Lokasi tak tepercaya" : "No reliable location", value: placed ? 122 : 451, color: INK.second },
];
const years = (l: "id" | "en") => [
  { key: "known", label: l === "id" ? "Tahun operasi tercatat (20 PLTU)" : "Start year listed (20 coal plants)", value: 11.2 },
  { key: "missing", label: l === "id" ? "Tidak tercatat (158 pembangkit)" : "Not listed (158 plants)", value: 88.8, color: INK.greyDark },
];

const powerPlants: ByLang = {
  id: {
    [PP_REGION]: {
      title: "Satu koordinat yang salah paling terasa di pulau yang kecil",
      alt: "Cerita bergulir tiga grafik. Kapasitas tercatat di luar Jawa: Sumatra 7.424 MW, Sulawesi 2.076, Bali-Nusa Tenggara 1.195, Kalimantan 810, Maluku-Papua 216, dan 451 MW tanpa lokasi tepercaya. Setelah lima pembangkit ditempatkan menurut namanya: Sumatra 7.649, Bali-Nusa Tenggara 1.225, Kalimantan 884, dan 122 MW tersisa. Lalu 100 kotak: tahun mulai beroperasi tercatat untuk 20 dari 178 pembangkit.",
      source: "Sumber: WRI Global Power Plant Database v1.3.0 (2021). Jawa (36.580 MW) tidak ditampilkan agar pulau lain terbaca.",
      views: [
        { kind: "bars", items: regions("id", false), unit: "mw" },
        { kind: "bars", items: regions("id", true), unit: "mw" },
        { kind: "waffle", items: years("id") },
      ],
      steps: [
        { view: 0, focus: ["unknown"], text: "Di luar Jawa, 451 MW tercatat di satu titik yang salah di Sulawesi Selatan. Saya memisahkannya sebagai ‘lokasi tak tepercaya’.", note: "451 MW" },
        { view: 0, focus: ["kalimantan"], text: "Sekarang lihat Kalimantan. Totalnya hanya 810 MW, lebih kecil dari kesalahan tadi.", note: "Kalimantan 810 MW" },
        { view: 1, focus: ["kalimantan", "sumatra"], text: "Saya menempatkan lima pembangkit menurut nama tempatnya. Sumatra hanya naik 3,0%, tapi Kalimantan naik 9,1% ke 884 MW.", note: "Kalimantan +9,1%" },
        { view: 1, focus: ["unknown"], text: "Delapan pembangkit, 122 MW, tetap tanpa tempat. Saya tidak menebak lokasinya.", note: "Sisa 122 MW" },
        { view: 2, focus: ["known"], text: "Satu lubang lagi. Tahun mulai beroperasi hanya tercatat untuk 20 dari 178 pembangkit. Dari setiap 100 kotak, hanya sekitar 11 yang punya tanggal.", note: "20 dari 178" },
      ],
    },
  },
  en: {
    [PP_REGION]: {
      title: "One wrong coordinate hurts small islands the most",
      alt: "A scrolling story in three charts. Listed capacity outside Java: Sumatra 7,424 MW, Sulawesi 2,076, Bali-Nusa Tenggara 1,195, Kalimantan 810, Maluku-Papua 216, and 451 MW with no reliable location. After placing five plants by their names: Sumatra 7,649, Bali-Nusa Tenggara 1,225, Kalimantan 884, and 122 MW left. Then 100 squares: the start year is listed for 20 of 178 plants.",
      source: "Source: WRI Global Power Plant Database v1.3.0 (2021). Java (36,580 MW) is left out so the other islands can be read.",
      views: [
        { kind: "bars", items: regions("en", false), unit: "mw" },
        { kind: "bars", items: regions("en", true), unit: "mw" },
        { kind: "waffle", items: years("en") },
      ],
      steps: [
        { view: 0, focus: ["unknown"], text: "Outside Java, 451 MW is listed at one wrong point in South Sulawesi. I set it apart as ‘no reliable location’.", note: "451 MW" },
        { view: 0, focus: ["kalimantan"], text: "Now look at Kalimantan. Its total is only 810 MW, smaller than that error.", note: "Kalimantan 810 MW" },
        { view: 1, focus: ["kalimantan", "sumatra"], text: "I placed five plants by the place in their names. Sumatra only rose 3.0%, but Kalimantan rose 9.1% to 884 MW.", note: "Kalimantan +9.1%" },
        { view: 1, focus: ["unknown"], text: "Eight plants, 122 MW, still have no place. I did not guess where they are.", note: "122 MW left" },
        { view: 2, focus: ["known"], text: "One more gap. The start year is listed for only 20 of 178 plants. Of every 100 squares, only about 11 have a date.", note: "20 of 178" },
      ],
    },
  },
};

// ── Rupiah ──────────────────────────────────────────────────────────────
const env2000: [number, number][] = [[2000, 1000000], [2001, 896860], [2002, 801483], [2003, 750752], [2004, 707829], [2005, 640840], [2006, 566571], [2007, 532458], [2008, 483058], [2009, 462759], [2010, 440160], [2011, 417784], [2012, 400638], [2013, 376496], [2014, 353866], [2015, 332696], [2016, 321365], [2017, 309574], [2018, 299980], [2019, 291156], [2020, 285672], [2021, 281284], [2022, 269921], [2023, 260367], [2024, 254809], [2025, 250025]];
const env2010: [number, number][] = [[2010, 1000000], [2011, 949162], [2012, 910210], [2013, 855360], [2014, 803948], [2015, 755852], [2016, 730110], [2017, 703322], [2018, 681524], [2019, 661478], [2020, 649018], [2021, 639048], [2022, 613234], [2023, 591529], [2024, 578900], [2025, 568032]];
const env2020: [number, number][] = [[2020, 1000000], [2021, 984639], [2022, 944865], [2023, 911422], [2024, 891963], [2025, 875217]];
const envelopes = (l: "id" | "en") => [
  { key: "e2000", label: "2000", color: INK.point, points: env2000 },
  { key: "e2010", label: "2010", color: INK.second, points: env2010 },
  { key: "e2020", label: "2020", color: INK.green, points: env2020 },
];
const toHalf = [
  { key: "s2000", label: "2000", value: 8 },
  { key: "s2001", label: "2001", value: 9 },
  { key: "s2002", label: "2002", value: 10 },
  { key: "s2003", label: "2003", value: 11 },
  { key: "s2004", label: "2004", value: 10 },
  { key: "s2005", label: "2005", value: 12 },
  { key: "s2006", label: "2006", value: 15 },
  { key: "s2007", label: "2007", value: 16 },
];

const rupiah: ByLang = {
  id: {
    [RP_YEARLY]: {
      title: "Amplop yang lebih muda kehilangan daya beli lebih lambat",
      alt: "Cerita bergulir dua grafik. Daya beli sejuta rupiah sampai 2025: amplop 2000 tinggal 250.025 rupiah, amplop 2010 tinggal 568.032, amplop 2020 tinggal 875.217. Lalu waktu sampai separuh daya beli hilang, menurut tahun mulai: 2000 delapan tahun, 2001 sembilan, 2002 sepuluh, 2003 sebelas, 2004 sepuluh, 2005 dua belas, 2006 lima belas, 2007 enam belas. Amplop sejak 2008 belum kehilangan separuh sampai 2025.",
      source: "Sumber: indeks harga konsumen Bank Dunia lewat dataset cpi datahub.io, 2000–2025.",
      views: [
        { kind: "lines", series: envelopes("id"), unit: "rupiah", yMin: 0, yMax: 1000000, ref: { y: 500000, label: "separuh" } },
        { kind: "bars", items: toHalf, unit: "years" },
      ],
      steps: [
        { view: 0, focus: ["e2000"], text: "Amplop sejuta rupiah dari 2000 melewati tahun-tahun inflasi dua digit. Pada 2008 daya belinya sudah di bawah separuh.", note: "Separuh hilang pada 2008" },
        { view: 0, focus: ["e2010"], text: "Amplop 2010 melewati masa yang lebih tenang. Pada 2025 daya belinya masih 568.032 rupiah.", note: "Rp 568.032" },
        { view: 0, focus: ["e2020"], text: "Bahkan amplop 2020 tidak aman. Dalam lima tahun, sekitar 12,5% daya belinya hilang.", note: "−12,5% dalam 5 tahun" },
        { view: 1, focus: ["s2000", "s2005", "s2007"], text: "Hitung berapa tahun sampai separuh daya beli hilang. Amplop 2000 butuh 8 tahun, amplop 2005 butuh 12, dan amplop 2007 butuh 16.", note: "8 → 16 tahun" },
        { view: 1, focus: [], text: "Mulai amplop 2008, belum ada yang kehilangan separuh sampai 2025. Kerusakannya melambat, tapi tidak berhenti." },
      ],
    },
  },
  en: {
    [RP_YEARLY]: {
      title: "Younger envelopes lose their buying power more slowly",
      alt: "A scrolling story in two charts. Buying power of a million rupiah by 2025: the 2000 envelope keeps 250,025 rupiah, the 2010 envelope 568,032 and the 2020 envelope 875,217. Then years until half the buying power is gone, by starting year: 2000 eight years, 2001 nine, 2002 ten, 2003 eleven, 2004 ten, 2005 twelve, 2006 fifteen, 2007 sixteen. Envelopes from 2008 on had not lost half by 2025.",
      source: "Source: World Bank consumer price index via the datahub.io cpi dataset, 2000–2025.",
      views: [
        { kind: "lines", series: envelopes("en"), unit: "rupiah", yMin: 0, yMax: 1000000, ref: { y: 500000, label: "half" } },
        { kind: "bars", items: toHalf, unit: "years" },
      ],
      steps: [
        { view: 0, focus: ["e2000"], text: "A million-rupiah envelope from 2000 went through the years of double-digit inflation. By 2008 it had less than half its buying power.", note: "Half gone by 2008" },
        { view: 0, focus: ["e2010"], text: "The 2010 envelope went through calmer years. In 2025 it still buys 568,032 rupiah’s worth.", note: "Rp 568,032" },
        { view: 0, focus: ["e2020"], text: "Even the 2020 envelope is not safe. In five years it lost about 12.5% of its buying power.", note: "−12.5% in 5 years" },
        { view: 1, focus: ["s2000", "s2005", "s2007"], text: "Count the years until half the buying power is gone. The 2000 envelope took 8 years, the 2005 envelope 12 and the 2007 envelope 16.", note: "8 → 16 years" },
        { view: 1, focus: [], text: "From the 2008 envelope on, none had lost half by 2025. The damage slowed down, but it did not stop." },
      ],
    },
  },
};

// ── Growth and emissions ────────────────────────────────────────────────
const fossil: [number, number][] = [[1990, 157], [1991, 177], [1992, 201], [1993, 217], [1994, 221], [1995, 224], [1996, 255], [1997, 281], [1998, 246], [1999, 293], [2000, 283], [2001, 321], [2002, 311], [2003, 342], [2004, 347], [2005, 353], [2006, 352], [2007, 394], [2008, 372], [2009, 406], [2010, 449], [2011, 504], [2012, 518], [2013, 491], [2014, 496], [2015, 549], [2016, 545], [2017, 569], [2018, 606], [2019, 666], [2020, 623], [2021, 632], [2022, 752], [2023, 743], [2024, 792], [2025, 822]];
const land: [number, number][] = [[1990, 834], [1991, 1270], [1992, 1003], [1993, 911], [1994, 916], [1995, 877], [1996, 956], [1997, 2662], [1998, 1022], [1999, 1080], [2000, 1048], [2001, 855], [2002, 862], [2003, 806], [2004, 1032], [2005, 760], [2006, 1498], [2007, 878], [2008, 930], [2009, 1067], [2010, 818], [2011, 1130], [2012, 1149], [2013, 1069], [2014, 1405], [2015, 1765], [2016, 939], [2017, 794], [2018, 834], [2019, 1090], [2020, 579], [2021, 590], [2022, 518], [2023, 637], [2024, 512], [2025, 470]];
const co2Lines = (l: "id" | "en") => [
  { key: "land", label: l === "id" ? "Lahan" : "Land", color: INK.second, points: land },
  { key: "fossil", label: l === "id" ? "Fosil" : "Fossil", color: INK.point, points: fossil },
];
const perPerson = (l: "id" | "en") => [
  { key: "philippines", label: l === "id" ? "Filipina" : "Philippines", value: 1.51 },
  { key: "india", label: "India", value: 2.19 },
  { key: "indonesia", label: "Indonesia", value: 2.79 },
  { key: "vietnam", label: "Vietnam", value: 3.54 },
  { key: "thailand", label: "Thailand", value: 3.69 },
  { key: "malaysia", label: "Malaysia", value: 8.44 },
  { key: "china", label: l === "id" ? "Tiongkok" : "China", value: 8.74 },
  { key: "usa", label: l === "id" ? "Amerika Serikat" : "United States", value: 14.22 },
];

const emissions: ByLang = {
  id: {
    [EM_LAND]: {
      title: "Emisi lahan naik-turun bersama cuaca, emisi fosil hanya naik",
      alt: "Cerita bergulir dua grafik. CO₂ Indonesia dari lahan dan dari bahan bakar fosil, 1990–2025, dalam juta ton: lahan melonjak ke 2.662 pada 1997, 1.498 pada 2006 dan 1.765 pada 2015, lalu 470 pada 2025; fosil naik dari 157 ke 822. Sejak 2020 fosil lebih besar dari lahan. Lalu CO₂ fosil per orang pada 2024, dalam ton: Filipina 1,51, India 2,19, Indonesia 2,79, Vietnam 3,54, Thailand 3,69, Malaysia 8,44, Tiongkok 8,74, Amerika Serikat 14,22; rata-rata dunia 4,74.",
      source: "Sumber: dataset CO₂ Our World in Data (Global Carbon Budget), 1990–2025.",
      views: [
        { kind: "lines", series: co2Lines("id"), unit: "mt", yMin: 0, yMax: 2800 },
        { kind: "dots", items: perPerson("id"), unit: "dec1", min: 0, max: 15, ref: { value: 4.74, label: "dunia 4,74 ton" } },
      ],
      steps: [
        { view: 0, focus: ["land"], text: "Garis oranye adalah CO₂ dari lahan: kebakaran, gambut dan pembukaan hutan. Garis ini melompat pada 1997, 2006 dan 2015, tiga tahun El Niño.", note: "1997: 2.662 juta ton" },
        { view: 0, focus: ["fossil"], text: "Garis biru adalah CO₂ fosil. Garis ini tidak melompat, tapi terus naik, dari 157 juta ton pada 1990 ke 822 juta ton pada 2025.", note: "157 → 822 juta ton" },
        { view: 0, focus: ["land", "fossil"], text: "Pada 2020 kedua garis bersilangan. Untuk pertama kalinya dalam data ini, CO₂ fosil lebih besar daripada CO₂ lahan.", note: "2020: fosil melewati lahan" },
        { view: 1, focus: ["indonesia"], text: "Per orang, ceritanya berbeda. Setiap orang Indonesia menghasilkan 2,79 ton CO₂ fosil pada 2024, di bawah rata-rata dunia 4,74 ton.", note: "2,79 ton per orang" },
        { view: 1, focus: ["malaysia", "china", "usa"], text: "Malaysia dan Tiongkok sekitar tiga kali Indonesia, dan Amerika Serikat lebih dari lima kali. Angka Indonesia rendah karena pemakaian energinya masih rendah, bukan karena energinya bersih." },
      ],
    },
  },
  en: {
    [EM_LAND]: {
      title: "Land emissions rise and fall with the weather; fossil emissions only rise",
      alt: "A scrolling story in two charts. Indonesia’s CO₂ from land and from fossil fuels, 1990–2025, in million tonnes: land jumps to 2,662 in 1997, 1,498 in 2006 and 1,765 in 2015, then 470 in 2025; fossil rises from 157 to 822. Since 2020 fossil is larger than land. Then fossil CO₂ per person in 2024, in tonnes: Philippines 1.51, India 2.19, Indonesia 2.79, Vietnam 3.54, Thailand 3.69, Malaysia 8.44, China 8.74, United States 14.22; world average 4.74.",
      source: "Source: Our World in Data CO₂ dataset (Global Carbon Budget), 1990–2025.",
      views: [
        { kind: "lines", series: co2Lines("en"), unit: "mt", yMin: 0, yMax: 2800 },
        { kind: "dots", items: perPerson("en"), unit: "dec1", min: 0, max: 15, ref: { value: 4.74, label: "world 4.74 t" } },
      ],
      steps: [
        { view: 0, focus: ["land"], text: "The orange line is CO₂ from land: fires, peat and forest clearing. It jumps in 1997, 2006 and 2015, three El Niño years.", note: "1997: 2,662 million t" },
        { view: 0, focus: ["fossil"], text: "The blue line is fossil CO₂. It does not jump, but it keeps rising, from 157 million tonnes in 1990 to 822 million tonnes in 2025.", note: "157 → 822 million t" },
        { view: 0, focus: ["land", "fossil"], text: "In 2020 the two lines cross. For the first time in this data, fossil CO₂ is larger than CO₂ from land.", note: "2020: fossil passes land" },
        { view: 1, focus: ["indonesia"], text: "Per person, the story is different. The average Indonesian produced 2.79 tonnes of fossil CO₂ in 2024, below the world average of 4.74.", note: "2.79 t per person" },
        { view: 1, focus: ["malaysia", "china", "usa"], text: "Malaysia and China are about three times Indonesia, and the United States more than five times. Indonesia’s number is low because it uses little energy per person, not because its energy is clean." },
      ],
    },
  },
};

export const STORIES_1: Record<string, ByLang> = {
  "where-indonesia-s-new-electricity-came-from": electricity,
  "mapping-indonesia-s-power-plants-and-where-the-map-goes-wrong": powerPlants,
  "what-a-million-rupiah-from-2000-buys-today": rupiah,
  "indonesia-s-economy-and-its-emissions-grew-in-step": emissions,
};
