// app/lib/reading/stories/batch3.ts
// Scrolling stories for batch 3 of the deeper studies (Dec 2026): the corner
// shop, the commute, the motorbike and Korea's missing babies. Each hangs on
// a picture the live study already has, so it shows as soon as the site
// deploys. Every number was recomputed from the public dataset in `source`
// and also appears in the deeper text of the study.
import type { Story } from "../types";
import { INK } from "../format";

type ByLang = { id: Record<string, Story>; en: Record<string, Story> };
type L = "id" | "en";
type Pts = [number, number][];

const S_PEOPLE = "/work/minimarket/people-per-store.png";
const C_LIFE = "/work/commute/lifetime.png";
const B_COUNTED = "/work/motorbikes/counted-deaths.png";
const K_MARRIAGE = "/work/korea-births/outside-marriage.png";

// ── The corner shop ─────────────────────────────────────────────────────
const shopCountries = (l: L, v: [number, number, number, number, number]) => [
  { key: "kr", label: l === "id" ? "Korea Selatan" : "South Korea", value: v[0] },
  { key: "tw", label: "Taiwan", value: v[1] },
  { key: "jp", label: l === "id" ? "Jepang" : "Japan", value: v[2] },
  { key: "th", label: l === "id" ? "Thailand (7-Eleven)" : "Thailand (7-Eleven)", value: v[3], color: INK.green },
  { key: "id", label: l === "id" ? "Indonesia (3 jaringan)" : "Indonesia (3 chains)", value: v[4], color: INK.second },
];
const ALL: [number, number, number, number, number] = [943, 1703, 2201, 4492, 6102];
const URBAN: [number, number, number, number, number] = [81.5, 80.1, 92.2, 55.0, 59.8];
const CITY: [number, number, number, number, number] = [769, 1363, 2030, 2472, 3651];

const shop: ByLang = {
  id: {
    [S_PEOPLE]: {
      title: "Bagaimana kalau hanya penduduk kota yang dihitung?",
      alt: "Cerita bergulir tiga grafik batang. Orang per toko: Korea Selatan 943, Taiwan 1.703, Jepang 2.201, Thailand (hanya 7-Eleven) 4.492, Indonesia (tiga jaringan) 6.102. Porsi penduduk kota: 81,5%, 80,1%, 92,2%, 55,0% dan 59,8%. Penduduk kota per toko: 769, 1.363, 2.030, 2.472 dan 3.651.",
      source: "Sumber: jumlah toko seperti di studi ini; porsi penduduk kota dari UN World Urbanization Prospects 2018 (proyeksi 2023–2025), lewat owid-datasets milik Our World in Data.",
      views: [
        { kind: "bars", items: shopCountries("id", ALL), unit: "count" },
        { kind: "bars", items: shopCountries("id", URBAN), unit: "pct", max: 100 },
        { kind: "bars", items: shopCountries("id", CITY), unit: "count", max: 6102 },
      ],
      steps: [
        { view: 0, focus: ["id"], text: "Dihitung untuk seluruh penduduk, satu toko di Indonesia melayani 6.102 orang. Itu yang paling jarang di antara lima negara ini.", note: "Indonesia 6.102" },
        { view: 1, focus: ["id", "th"], text: "Tapi baru sekitar 60% orang Indonesia yang tinggal di kota. Di Jepang porsinya 92%, dan Thailand mirip kita, 55%.", note: "Kota: 59,8%" },
        { view: 2, focus: ["id"], text: "Anggap saja semua toko ada di kota, dan hitung hanya penduduk kota. Satu toko di Indonesia kini melayani 3.651 orang.", note: "Indonesia 3.651" },
        { view: 2, focus: ["jp", "id"], text: "Selisih dengan Jepang menyusut dari hampir 2,8 kali menjadi sekitar 1,8 kali. Menyusut, tapi tidak hilang.", note: "2,8 kali → 1,8 kali" },
        { view: 2, focus: ["th"], text: "Thailand paling menarik. 7-Eleven sendirian sudah punya satu toko per 2.472 penduduk kota, lebih rapat daripada tiga jaringan kita digabung.", note: "Thailand 2.472" },
      ],
    },
  },
  en: {
    [S_PEOPLE]: {
      title: "What if only city residents are counted?",
      alt: "A scrolling story in three bar charts. People per store: South Korea 943, Taiwan 1,703, Japan 2,201, Thailand (7-Eleven only) 4,492, Indonesia (three chains) 6,102. City share of the population: 81.5%, 80.1%, 92.2%, 55.0% and 59.8%. City residents per store: 769, 1,363, 2,030, 2,472 and 3,651.",
      source: "Source: store counts as in this study; city share from UN World Urbanization Prospects 2018 (projections for 2023–2025), via Our World in Data’s owid-datasets.",
      views: [
        { kind: "bars", items: shopCountries("en", ALL), unit: "count" },
        { kind: "bars", items: shopCountries("en", URBAN), unit: "pct", max: 100 },
        { kind: "bars", items: shopCountries("en", CITY), unit: "count", max: 6102 },
      ],
      steps: [
        { view: 0, focus: ["id"], text: "Counting everyone, one shop in Indonesia serves 6,102 people. That is the sparsest of these five countries.", note: "Indonesia 6,102" },
        { view: 1, focus: ["id", "th"], text: "But only about 60% of Indonesians live in cities. In Japan the share is 92%, and Thailand is close to us, at 55%.", note: "Cities: 59.8%" },
        { view: 2, focus: ["id"], text: "Suppose every shop is in a city, and count only city residents. One shop in Indonesia now serves 3,651 people.", note: "Indonesia 3,651" },
        { view: 2, focus: ["jp", "id"], text: "The gap with Japan shrinks from almost 2.8 times to about 1.8 times. Smaller, but still there.", note: "2.8× → 1.8×" },
        { view: 2, focus: ["th"], text: "Thailand is the most interesting. 7-Eleven alone has one shop per 2,472 city residents, denser than our three chains together.", note: "Thailand 2,472" },
      ],
    },
  },
};

// ── The commute ─────────────────────────────────────────────────────────
const travelLines = (l: L) => [
  { key: "us", label: l === "id" ? "AS" : "US", color: INK.point,
    points: [[1965, 64], [1966, 64], [1975, 59], [1976, 63], [1985, 66], [1992, 63], [1993, 56], [1994, 56], [1995, 58], [1998, 63], [1999, 65], [2000, 75], [2003, 59], [2004, 61], [2005, 62], [2006, 62], [2007, 58], [2008, 59], [2009, 61], [2010, 61], [2011, 59], [2012, 59]] as Pts },
  { key: "uk", label: l === "id" ? "Inggris" : "UK", color: INK.second,
    points: [[1961, 55], [1974, 56], [1975, 52], [1983, 65], [1984, 61], [1987, 65], [1995, 68], [2000, 78], [2001, 73], [2005, 69]] as Pts },
  { key: "nl", label: l === "id" ? "Belanda" : "NL", color: INK.green,
    points: [[1975, 69], [1980, 70], [1985, 69], [1990, 70], [1995, 72], [2000, 69], [2005, 79]] as Pts },
];
const travelLatest = (l: L) => {
  const n = (id: string, en: string) => (l === "id" ? id : en);
  return [
    { key: "at", label: "Austria (1992)", value: 38 },
    { key: "fr", label: n("Prancis (1999)", "France (1999)"), value: 59 },
    { key: "us", label: n("Amerika Serikat (2012)", "United States (2012)"), value: 59 },
    { key: "il", label: "Israel (1992)", value: 60 },
    { key: "au", label: "Australia (1974)", value: 60 },
    { key: "es", label: n("Spanyol (2010)", "Spain (2010)"), value: 63 },
    { key: "ca", label: n("Kanada (1999)", "Canada (1999)"), value: 64 },
    { key: "dk", label: n("Denmark (2001)", "Denmark (2001)"), value: 67 },
    { key: "no", label: n("Norwegia (2001)", "Norway (2001)"), value: 68 },
    { key: "si", label: "Slovenia (2001)", value: 69 },
    { key: "de", label: n("Jerman (2002)", "Germany (2002)"), value: 69 },
    { key: "uk", label: n("Inggris (2005)", "United Kingdom (2005)"), value: 69 },
    { key: "it", label: n("Italia (2003)", "Italy (2003)"), value: 72 },
    { key: "za", label: n("Afrika Selatan (2000)", "South Africa (2000)"), value: 73 },
    { key: "nl", label: n("Belanda (2005)", "Netherlands (2005)"), value: 79 },
    { key: "kr", label: n("Korea Selatan (2009)", "South Korea (2009)"), value: 81, color: INK.second },
  ];
};
const budget = (l: L) => [
  { key: "uscommute", label: l === "id" ? "Perjalanan kerja, Amerika (2012)" : "Commuting, US (2012)", value: 27 },
  { key: "krcommute", label: l === "id" ? "Perjalanan kerja, Korea (2009)" : "Commuting, Korea (2009)", value: 42 },
  { key: "ustotal", label: l === "id" ? "Semua perjalanan, Amerika (2012)" : "All travel, US (2012)", value: 59, color: INK.greyDark },
  { key: "krtotal", label: l === "id" ? "Semua perjalanan, Korea (2009)" : "All travel, Korea (2009)", value: 81, color: INK.greyDark },
  { key: "jkt", label: l === "id" ? "Sepertiga komuter Jabodetabek, paling sedikit" : "A third of Jabodetabek commuters, at least", value: 120, color: INK.second },
];

const commute: ByLang = {
  id: {
    [C_LIFE]: {
      title: "Berapa lama orang di negara lain berada di jalan setiap hari?",
      alt: "Cerita bergulir tiga grafik. Titik menit bepergian per hari pada survei terakhir 16 negara, dari Austria 38 menit (1992) sampai Korea Selatan 81 menit (2009), sebagian besar 59 sampai 73 menit. Garis: Amerika Serikat 64 menit (1965) dan 59 (2012), Inggris 55 (1961) dan 69 (2005), Belanda 69 (1975) dan 79 (2005). Batang: perjalanan kerja Amerika 27 menit dan Korea 42 menit, semua perjalanan Amerika 59 dan Korea 81 menit, sepertiga komuter Jabodetabek paling sedikit 120 menit sehari.",
      source: "Sumber: Multinational Time Use Study (Gershuny dan Fisher, 2013), orang dewasa 21–65 tahun, lewat owid-datasets milik Our World in Data; Jabodetabek dari Survei Komuter BPS 2023 seperti di studi ini.",
      views: [
        { kind: "dots", items: travelLatest("id"), unit: "minutes", min: 30, max: 90, ref: { value: 60, label: "Satu jam" } },
        { kind: "lines", series: travelLines("id"), unit: "minutes", yMin: 40, yMax: 90, gap: 15, ref: { y: 60, label: "Satu jam" } },
        { kind: "bars", items: budget("id"), unit: "minutes", max: 120 },
      ],
      steps: [
        { view: 0, focus: [], text: "Setiap titik adalah satu negara, dari buku harian waktu orang dewasa. Sebagian besar ada di sekitar satu jam bepergian sehari.", note: "Sekitar satu jam" },
        { view: 0, focus: ["kr"], text: "Korea Selatan ada di ujung atas, 81 menit pada 2009. Itu satu-satunya negara Asia Timur di data ini.", note: "Korea 81 menit" },
        { view: 1, focus: ["us"], text: "Di Amerika, angkanya 64 menit pada 1965 dan 59 menit pada 2012. Hampir setengah abad, dan waktu di jalan nyaris tidak bergerak.", note: "64 → 59 menit" },
        { view: 1, focus: ["uk", "nl"], text: "Inggris dan Belanda naik sedikit, tapi tetap di sekitar satu jam. Orang memakai jalan yang lebih cepat untuk pergi lebih jauh." },
        { view: 2, focus: ["jkt"], text: "Sekarang Jabodetabek. Sepertiga komuter butuh satu jam atau lebih sekali jalan, jadi paling sedikit dua jam sehari hanya untuk kerja.", note: "Paling sedikit 2 jam" },
      ],
    },
  },
  en: {
    [C_LIFE]: {
      title: "How long do people elsewhere spend on the move each day?",
      alt: "A scrolling story in three charts. Dots of minutes a day spent travelling in each of 16 countries’ latest survey, from Austria at 38 minutes (1992) to South Korea at 81 minutes (2009), most between 59 and 73 minutes. Lines: United States 64 minutes (1965) and 59 (2012), United Kingdom 55 (1961) and 69 (2005), Netherlands 69 (1975) and 79 (2005). Bars: commuting 27 minutes in the US and 42 in Korea, all travel 59 in the US and 81 in Korea, a third of Jabodetabek commuters at least 120 minutes a day.",
      source: "Source: Multinational Time Use Study (Gershuny and Fisher, 2013), adults aged 21–65, via Our World in Data’s owid-datasets; Jabodetabek from the BPS 2023 Commuter Survey as in this study.",
      views: [
        { kind: "dots", items: travelLatest("en"), unit: "minutes", min: 30, max: 90, ref: { value: 60, label: "One hour" } },
        { kind: "lines", series: travelLines("en"), unit: "minutes", yMin: 40, yMax: 90, gap: 15, ref: { y: 60, label: "One hour" } },
        { kind: "bars", items: budget("en"), unit: "minutes", max: 120 },
      ],
      steps: [
        { view: 0, focus: [], text: "Each dot is a country, from adults’ time-use diaries. Most sit around an hour of travel a day.", note: "About an hour" },
        { view: 0, focus: ["kr"], text: "South Korea is at the top, 81 minutes in 2009. It is the only East Asian country in the data.", note: "Korea 81 minutes" },
        { view: 1, focus: ["us"], text: "In the US the figure was 64 minutes in 1965 and 59 minutes in 2012. Almost half a century, and time on the move barely moved.", note: "64 → 59 minutes" },
        { view: 1, focus: ["uk", "nl"], text: "The UK and the Netherlands rose a little, but stayed around an hour. People used faster roads to go further." },
        { view: 2, focus: ["jkt"], text: "Now Jabodetabek. A third of commuters need an hour or more each way, so at least two hours a day just for work.", note: "At least 2 hours" },
      ],
    },
  },
};

// ── The motorbike ───────────────────────────────────────────────────────
const DW: Pts = [[1950, 6428], [1951, 7760], [1952, 7775], [1953, 11449], [1954, 12071], [1955, 12791], [1956, 13427], [1957, 13004], [1958, 12169], [1959, 13822], [1960, 14406], [1961, 14543], [1962, 14445], [1963, 14513], [1964, 16494], [1965, 15753], [1966, 16868], [1967, 17084], [1968, 16636], [1969, 16646], [1970, 19193], [1971, 18753], [1972, 18811], [1973, 16302], [1974, 14614], [1975, 14870], [1976, 14820], [1977, 14978], [1978, 14662], [1979, 13222], [1980, 13041], [1981, 11674], [1982, 11608], [1983, 11732], [1984, 10199], [1985, 8400], [1986, 8948], [1987, 7967], [1988, 8213], [1989, 7995], [1990, 7906]];
const DU: Pts = [[1991, 11300], [1992, 10631], [1993, 9949], [1994, 9814], [1995, 9454], [1996, 8758], [1997, 8549], [1998, 7792], [1999, 7772], [2000, 7503], [2001, 6977], [2002, 6842], [2003, 6613], [2004, 5842], [2005, 5361], [2006, 5091], [2007, 4949], [2008, 4477], [2009, 4152], [2010, 3648], [2011, 4009], [2012, 3600], [2013, 3339], [2014, 3377], [2015, 3459], [2016, 3206]];
const AW: Pts = [[1950, 260761], [1951, 338080], [1952, 393520], [1953, 473027], [1954, 523765], [1955, 603351], [1956, 663741], [1957, 678889], [1958, 751784], [1959, 843412], [1960, 990127], [1961, 1029381], [1962, 1079101], [1963, 1096539], [1964, 1089086], [1965, 1099346], [1966, 1167823], [1967, 1144210], [1968, 1181156], [1969, 1213587], [1970, 1392007], [1971, 1338059], [1972, 1381526], [1973, 1324738], [1974, 1228997], [1975, 1264567], [1976, 1418523], [1977, 1523392], [1978, 1619187], [1979, 1660680], [1980, 1684604], [1981, 1678497], [1982, 1629089], [1983, 1692934], [1984, 1780818], [1985, 1840295], [1986, 1935595], [1987, 1977501], [1988, 2022648], [1989, 1997787], [1990, 2010575]];
const AU: Pts = [[1991, 2311466], [1992, 2384579], [1993, 2345396], [1994, 2270818], [1995, 2238301], [1996, 2269570], [1997, 2232379], [1998, 2257649], [1999, 2413473], [2000, 2350227], [2001, 2373556], [2002, 2289474], [2003, 2259567], [2004, 2261689], [2005, 2253992], [2006, 2235318], [2007, 2335005], [2008, 2293663], [2009, 2313453], [2010, 2411271], [2011, 2361457], [2012, 2401843], [2013, 2414011], [2014, 2406685], [2015, 2516831], [2016, 2585327]];
const RW: Pts = [[1950, 24.7], [1951, 23.0], [1952, 19.8], [1953, 24.2], [1954, 23.0], [1955, 21.2], [1956, 20.2], [1957, 19.2], [1958, 16.2], [1959, 16.4], [1960, 14.5], [1961, 14.1], [1962, 13.4], [1963, 13.2], [1964, 15.1], [1965, 14.3], [1966, 14.4], [1967, 14.9], [1968, 14.1], [1969, 13.7], [1970, 13.8], [1971, 14.0], [1972, 13.6], [1973, 12.3], [1974, 11.9], [1975, 11.8], [1976, 10.4], [1977, 9.8], [1978, 9.1], [1979, 8.0], [1980, 7.7], [1981, 7.0], [1982, 7.1], [1983, 6.9], [1984, 5.7], [1985, 4.6], [1986, 4.6], [1987, 4.0], [1988, 4.1], [1989, 4.0], [1990, 3.9]];
const RU: Pts = [[1991, 4.9], [1992, 4.5], [1993, 4.2], [1994, 4.3], [1995, 4.2], [1996, 3.9], [1997, 3.8], [1998, 3.5], [1999, 3.2], [2000, 3.2], [2001, 2.9], [2002, 3.0], [2003, 2.9], [2004, 2.6], [2005, 2.4], [2006, 2.3], [2007, 2.1], [2008, 2.0], [2009, 1.8], [2010, 1.5], [2011, 1.7], [2012, 1.5], [2013, 1.4], [2014, 1.4], [2015, 1.4], [2016, 1.2]];
const twoGermanies = (l: L, w: Pts, u: Pts, color: string) => [
  { key: "west", label: l === "id" ? "Barat" : "West", color, points: w },
  { key: "all", label: l === "id" ? "Bersatu" : "United", color, points: u },
];

const motorbike: ByLang = {
  id: {
    [B_COUNTED]: {
      title: "Bisakah jalan makin ramai tapi makin jarang membunuh?",
      alt: "Cerita bergulir tiga grafik garis tentang jalan di Jerman, 1950 sampai 2016. Kematian di jalan memuncak 19.193 pada 1970, turun ke 7.906 pada 1990 di Jerman Barat, lalu dari 11.300 pada 1991 ke 3.206 pada 2016 di seluruh Jerman. Tabrakan yang dilaporkan ke polisi naik dari 1.392.007 pada 1970 ke 2.010.575 pada 1990, lalu dari 2.311.466 pada 1991 ke 2.585.327 pada 2016. Kematian per 1.000 tabrakan turun dari 13,8 pada 1970 ke 1,2 pada 2016.",
      source: "Sumber: Destatis (kantor statistik federal Jerman), lewat owid-datasets milik Our World in Data. Sampai 1990 hanya Jerman Barat.",
      views: [
        { kind: "lines", series: twoGermanies("id", DW, DU, INK.second), unit: "count", yMin: 0, yMax: 20000 },
        { kind: "lines", series: twoGermanies("id", AW, AU, INK.greyDark), unit: "count", yMin: 0, yMax: 2700000 },
        { kind: "lines", series: twoGermanies("id", RW, RU, INK.point), unit: "dec1", yMin: 0, yMax: 25 },
      ],
      steps: [
        { view: 0, focus: [], text: "Ini kematian di jalan Jerman. Puncaknya pada 1970, yaitu 19.193 orang dalam setahun.", note: "1970: 19.193" },
        { view: 0, focus: ["all"], text: "Pada 2016 angkanya tinggal 3.206, untuk seluruh Jerman yang sudah bersatu. Garis putus pada 1991 adalah penyatuan Jerman.", note: "2016: 3.206" },
        { view: 1, focus: [], text: "Apakah karena orang berhenti berkendara? Tidak. Tabrakan yang dilaporkan ke polisi justru terus naik, sampai 2,6 juta pada 2016.", note: "Tabrakan terus naik" },
        { view: 2, focus: ["west"], text: "Bagi jumlah kematian dengan jumlah tabrakan. Pada 1970 ada sekitar 14 kematian untuk setiap 1.000 tabrakan.", note: "1970: 13,8" },
        { view: 2, focus: ["all"], text: "Pada 2016 tinggal sekitar satu. Orang Jerman tetap bertabrakan, tapi tabrakannya makin jarang membunuh.", note: "2016: 1,2" },
      ],
    },
  },
  en: {
    [B_COUNTED]: {
      title: "Can roads get busier and still kill fewer people?",
      alt: "A scrolling story in three line charts about German roads, 1950 to 2016. Road deaths peaked at 19,193 in 1970, fell to 7,906 in 1990 in West Germany, then went from 11,300 in 1991 to 3,206 in 2016 for all of Germany. Crashes reported to the police rose from 1,392,007 in 1970 to 2,010,575 in 1990, then from 2,311,466 in 1991 to 2,585,327 in 2016. Deaths per 1,000 crashes fell from 13.8 in 1970 to 1.2 in 2016.",
      source: "Source: Destatis (the German federal statistics office), via Our World in Data’s owid-datasets. Until 1990, West Germany only.",
      views: [
        { kind: "lines", series: twoGermanies("en", DW, DU, INK.second), unit: "count", yMin: 0, yMax: 20000 },
        { kind: "lines", series: twoGermanies("en", AW, AU, INK.greyDark), unit: "count", yMin: 0, yMax: 2700000 },
        { kind: "lines", series: twoGermanies("en", RW, RU, INK.point), unit: "dec1", yMin: 0, yMax: 25 },
      ],
      steps: [
        { view: 0, focus: [], text: "These are road deaths in Germany. They peaked in 1970, at 19,193 people in a year.", note: "1970: 19,193" },
        { view: 0, focus: ["all"], text: "By 2016 the figure was 3,206, for a reunited Germany. The break in 1991 is reunification.", note: "2016: 3,206" },
        { view: 1, focus: [], text: "Did people stop driving? No. Crashes reported to the police kept rising, to 2.6 million in 2016.", note: "Crashes kept rising" },
        { view: 2, focus: ["west"], text: "Divide deaths by crashes. In 1970 there were about 14 deaths for every 1,000 crashes.", note: "1970: 13.8" },
        { view: 2, focus: ["all"], text: "By 2016 there was about one. Germans still crashed, but their crashes killed far less often.", note: "2016: 1.2" },
      ],
    },
  },
};

// ── Korea's missing babies ──────────────────────────────────────────────
const KR_RATE: Pts = [[1970, 9.2], [1971, 7.3], [1972, 7.3], [1973, 7.6], [1974, 7.5], [1975, 8.0], [1976, 8.0], [1977, 8.3], [1978, 9.3], [1979, 9.4], [1980, 10.6], [1981, 10.5], [1982, 9.9], [1983, 10.3], [1984, 9.5], [1985, 9.4], [1986, 9.5], [1987, 9.4], [1988, 9.8], [1989, 9.7], [1990, 9.3], [1991, 9.6], [1992, 9.6], [1993, 9.0], [1994, 8.7], [1995, 8.7], [1996, 9.4], [1997, 8.4], [1998, 8.0], [1999, 7.6], [2000, 7.0], [2001, 6.7], [2002, 6.3], [2003, 6.3], [2004, 6.4], [2005, 6.5], [2006, 6.8], [2007, 7.0], [2008, 6.6], [2009, 6.2], [2010, 6.5], [2011, 6.6], [2012, 6.5], [2013, 6.4], [2014, 6.0], [2015, 5.9], [2016, 5.5], [2017, 5.2]];
const JP_RATE: Pts = [[1970, 10.0], [1971, 10.5], [1972, 10.4], [1973, 9.9], [1974, 9.1], [1975, 8.5], [1976, 7.8], [1977, 7.2], [1978, 6.9], [1979, 6.8], [1980, 6.7], [1981, 6.6], [1982, 6.6], [1983, 6.4], [1984, 6.2], [1985, 6.1], [1986, 5.9], [1987, 5.7], [1988, 5.8], [1989, 5.8], [1990, 5.9], [1991, 6.0], [1992, 6.1], [1993, 6.4], [1994, 6.3], [1995, 6.4], [1996, 6.4], [1997, 6.2], [1998, 6.3], [1999, 6.1], [2000, 6.4], [2001, 6.4], [2002, 6.0], [2003, 5.9], [2004, 5.7], [2005, 5.7], [2006, 5.8], [2007, 5.7], [2008, 5.8], [2009, 5.6], [2010, 5.5], [2011, 5.2], [2012, 5.3], [2013, 5.3], [2014, 5.1], [2015, 5.1], [2016, 5.0], [2017, 4.9]];
const rates = (l: L) => [
  { key: "kr", label: l === "id" ? "Korea" : "Korea", color: INK.point, points: KR_RATE },
  { key: "jp", label: l === "id" ? "Jepang" : "Japan", color: INK.second, points: JP_RATE },
];
const ages = (l: L) => [
  { key: "women", label: l === "id" ? "Perempuan" : "Women", value: 23.3, b: 31.5 },
  { key: "men", label: l === "id" ? "Laki-laki" : "Men", value: 27.2, b: 33.9, color: INK.second },
];
const asia = (l: L) => {
  const n = (id: string, en: string) => (l === "id" ? id : en);
  return [
    { key: "id", label: "Indonesia", value: 22.4, b: 2.5, color: INK.second },
    { key: "vn", label: "Vietnam", value: 22.8, b: 1.96 },
    { key: "ph", label: n("Filipina", "Philippines"), value: 23.4, b: 3.04 },
    { key: "th", label: "Thailand", value: 24.9, b: 1.53 },
    { key: "cn", label: n("Tiongkok", "China"), value: 25.4, b: 1.55 },
    { key: "my", label: "Malaysia", value: 25.7, b: 1.97 },
    { key: "sg", label: n("Singapura", "Singapore"), value: 27.9, b: 1.23 },
    { key: "jp", label: n("Jepang", "Japan"), value: 29.2, b: 1.4 },
    { key: "hk", label: "Hong Kong", value: 29.9, b: 1.2 },
    { key: "kr", label: n("Korea Selatan", "South Korea"), value: 31.5, b: 1.26 },
  ];
};
const asiaAge = (l: L) => asia(l).map(({ b: _b, ...x }) => x);
const asiaTfr = (l: L) => asia(l).map(({ b, ...x }) => ({ ...x, value: b as number }));
const LATE = ["cn", "my", "sg", "jp", "hk", "kr"];

const korea: ByLang = {
  id: {
    [K_MARRIAGE]: {
      title: "Kapan Korea berhenti menikah, dan apa yang terjadi di tetangganya?",
      alt: "Cerita bergulir empat grafik. Pernikahan per 1.000 penduduk: Korea Selatan 10,6 pada 1980, 9,4 pada 1996 dan 5,2 pada 2017; Jepang 10,0 pada 1970, 6,7 pada 1980 dan 4,9 pada 2017. Usia rata-rata menikah di Korea: perempuan 23,3 tahun pada 1970 dan 31,5 pada 2015, laki-laki 27,2 dan 33,9. Usia rata-rata perempuan menikah di sepuluh negara Asia, dari Indonesia 22,4 sampai Korea Selatan 31,5, dan anak per perempuan 2010–2015, dari Filipina 3,04 sampai Hong Kong 1,20.",
      source: "Sumber: Crude marriage rate (Our World in Data, berdasarkan PBB, OECD dan Eurostat); perkiraan usia menikah PBB; UN World Population Prospects 2015. Semua lewat owid-datasets.",
      views: [
        { kind: "lines", series: rates("id"), unit: "dec1", yMin: 0, yMax: 12 },
        { kind: "slope", from: "1970", to: "2015", items: ages("id"), unit: "years", min: 20, max: 36 },
        { kind: "dots", items: asiaAge("id"), unit: "years", min: 20, max: 33, ref: { value: 25, label: "25 tahun" } },
        { kind: "bars", items: asiaTfr("id"), unit: "tfr", max: 3.2 },
      ],
      steps: [
        { view: 0, focus: ["jp"], text: "Jepang lebih dulu. Pernikahan per 1.000 penduduk jatuh dari 10,0 pada 1970 ke 6,7 pada 1980, lalu bertahan di sekitar 6.", note: "Jepang: 10,0 → 6,7" },
        { view: 0, focus: ["kr"], text: "Korea bertahan di sekitar 9 sampai 10 lebih lama. Setelah 1996, angkanya turun hampir tanpa jeda sampai 5,2 pada 2017.", note: "Korea: 9,4 → 5,2" },
        { view: 1, focus: [], text: "Usia menikah naik ke arah sebaliknya. Perempuan Korea menikah pada usia 23,3 tahun pada 1970, dan 31,5 tahun pada 2015.", note: "+8,2 tahun" },
        { view: 2, focus: LATE, text: "Di sepuluh negara Asia ini, enam negara yang perempuannya rata-rata menikah di usia 25 tahun atau lebih ada di kanan garis.", note: "25 tahun ke atas" },
        { view: 3, focus: LATE, text: "Keenam negara itu punya kurang dari 2 anak per perempuan. Hubungannya kuat, tapi bukan bukti sebab-akibat.", note: "Semua di bawah 2" },
        { view: 3, focus: ["id"], text: "Indonesia ada di sisi lain: menikah di usia 22,4 tahun, dengan sekitar 2,5 anak per perempuan pada 2010–2015.", note: "Indonesia 2,50" },
      ],
    },
  },
  en: {
    [K_MARRIAGE]: {
      title: "When did Korea stop marrying, and what happened next door?",
      alt: "A scrolling story in four charts. Weddings per 1,000 people: South Korea 10.6 in 1980, 9.4 in 1996 and 5.2 in 2017; Japan 10.0 in 1970, 6.7 in 1980 and 4.9 in 2017. Average age at marriage in Korea: women 23.3 in 1970 and 31.5 in 2015, men 27.2 and 33.9. Women’s average age at marriage in ten Asian countries, from Indonesia at 22.4 to South Korea at 31.5, and children per woman in 2010–2015, from the Philippines at 3.04 to Hong Kong at 1.20.",
      source: "Source: Crude marriage rate (Our World in Data, based on the UN, OECD and Eurostat); UN estimates of age at marriage; UN World Population Prospects 2015. All via owid-datasets.",
      views: [
        { kind: "lines", series: rates("en"), unit: "dec1", yMin: 0, yMax: 12 },
        { kind: "slope", from: "1970", to: "2015", items: ages("en"), unit: "years", min: 20, max: 36 },
        { kind: "dots", items: asiaAge("en"), unit: "years", min: 20, max: 33, ref: { value: 25, label: "25 years" } },
        { kind: "bars", items: asiaTfr("en"), unit: "tfr", max: 3.2 },
      ],
      steps: [
        { view: 0, focus: ["jp"], text: "Japan went first. Weddings per 1,000 people fell from 10.0 in 1970 to 6.7 in 1980, then held around 6.", note: "Japan: 10.0 → 6.7" },
        { view: 0, focus: ["kr"], text: "Korea stayed around 9 to 10 for longer. After 1996 it fell almost without a pause, to 5.2 in 2017.", note: "Korea: 9.4 → 5.2" },
        { view: 1, focus: [], text: "Age at marriage went the other way. Korean women married at 23.3 in 1970, and at 31.5 in 2015.", note: "+8.2 years" },
        { view: 2, focus: LATE, text: "Of these ten Asian countries, six where women marry at 25 or older on average sit right of the line.", note: "25 and older" },
        { view: 3, focus: LATE, text: "All six have fewer than 2 children per woman. The link is strong, but it is not proof of cause.", note: "All below 2" },
        { view: 3, focus: ["id"], text: "Indonesia sits at the other end: marrying at 22.4, with about 2.5 children per woman in 2010–2015.", note: "Indonesia 2.50" },
      ],
    },
  },
};

export const STORIES_3: Record<string, ByLang> = {
  "indomaret-alfamart-and-the-konbini-how-far-is-the-nearest-shop": shop,
  "how-many-years-of-your-life-go-to-the-commute": commute,
  "more-motorbikes-more-deaths-indonesia-viet-nam-and-thailand": motorbike,
  "korea-s-missing-babies-shorter-hours-later-weddings": korea,
};
