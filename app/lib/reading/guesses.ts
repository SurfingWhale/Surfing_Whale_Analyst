// app/lib/reading/guesses.ts
//
// One "guess first" question for each study that has a single number worth
// guessing. The guess sits on the chart that answers it, keyed by the
// picture's URL, so it works in both language copies of the study.
//
// Every number here is the study's own: the answer is said in the paragraph
// right after that chart, and nothing before the chart gives it away. Each
// language is written by hand. Studies built on a made-up persona, or whose
// key number is already in the opening paragraph, have none.
import type { ReadingConfig, SliderGuess, Unit } from "./types";

export interface Ask {
  url: string;
  unit: Unit;
  min: number;
  max: number;
  step: number;
  start: number;
  answer: number;
  near: number;
  en: [question: string, explain: string];
  id: [question: string, explain: string];
}

const ASKS: Record<string, Ask> = {
  "indonesia-s-economy-and-its-emissions-grew-in-step": {
    url: "/work/emissions/fossil-vs-land-use.png",
    unit: "mt", min: 0, max: 3000, step: 25, start: 2000, answer: 1291, near: 150,
    en: [
      "Counting fossil fuels and land use together, Indonesia released 2,314 million tonnes of CO₂ in 2015. What was the total in 2025?",
      "It fell to 1,291 million tonnes, mostly because far less forest and peat burned. Over the same years, fossil emissions rose by half.",
    ],
    id: [
      "Kalau fosil dan lahan dijumlahkan, Indonesia melepas 2.314 juta ton CO₂ pada 2015. Berapa totalnya pada 2025?",
      "Totalnya turun ke 1.291 juta ton, terutama karena lahan yang terbakar jauh lebih sedikit. Di tahun-tahun yang sama, emisi fosil justru naik separuh.",
    ],
  },
  "staying-aboard-the-titanic-the-lifeboat-seats-nobody-took": {
    url: "/work/titanic-stayed/saved-by-class-sex.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 50, answer: 46, near: 6,
    en: [
      "140 of the 144 first-class women on the Titanic were saved. What share of third-class women were saved?",
      "76 of 165, about 46%. In first class it was about 97%.",
    ],
    id: [
      "Sebanyak 140 dari 144 perempuan kelas satu di Titanic selamat. Berapa persen perempuan kelas tiga yang selamat?",
      "76 dari 165, sekitar 46%. Di kelas satu, sekitar 97%.",
    ],
  },
  "what-waiting-costs-putting-life-off-in-healthy-years-and-rupiah": {
    url: "/work/cost-of-waiting/unmarried-youth.png",
    unit: "pct", min: 30, max: 100, step: 0.5, start: 60, answer: 71.0, near: 4,
    en: [
      "In 2015, 55.8% of Indonesians aged 16 to 30 were not yet married. What was the share in March 2025?",
      "It was 71.0%, about 15 points higher in ten years. Young Indonesians are marrying later.",
    ],
    id: [
      "Pada 2015, 55,8% penduduk usia 16 sampai 30 tahun belum menikah. Berapa porsinya pada Maret 2025?",
      "71,0%, naik sekitar 15 poin dalam sepuluh tahun. Anak muda Indonesia menikah makin belakangan.",
    ],
  },
  "you-can-so-you-must-the-achievement-society-in-public-data": {
    url: "/work/achievement-society/who-gets-a-medal.png",
    unit: "pct", min: 0, max: 100, step: 0.5, start: 50, answer: 16.6, near: 5,
    en: [
      "At the Rio Olympics in 2016, 11,179 athletes competed. What share of them went home with a medal?",
      "Only 16.6%. The other 83.4% went home with nothing, and that share has hardly moved in sixty years.",
    ],
    id: [
      "Di Olimpiade Rio 2016 ada 11.179 atlet yang bertanding. Berapa persen yang pulang membawa medali?",
      "Hanya 16,6%. Sisanya, 83,4%, pulang tanpa medali, dan porsi itu hampir tidak berubah selama enam puluh tahun.",
    ],
  },
  "the-third-place-economy-what-it-takes-to-keep-a-coffee-shop-open": {
    url: "/work/third-places/where-100-rupiah-goes.png",
    unit: "count", min: 0, max: 100, step: 1, start: 70, answer: 55, near: 5,
    en: [
      "In 2021, staff, rent, delivery app fees and the head office took 88 of every 100 rupiah Fore Coffee sold. How many did they take in 2024?",
      "55. Coffee, milk, sugar and cups stayed at about 37 to 43 rupiah the whole time. The saving came from running the business, not from the coffee.",
    ],
    id: [
      "Pada 2021, gaji, sewa, biaya aplikasi pesan antar dan kantor pusat memakan 88 dari setiap 100 rupiah penjualan Fore Coffee. Berapa pada 2024?",
      "55. Kopi, susu, gula dan gelas tetap sekitar 37 sampai 43 rupiah setiap tahun. Penghematannya datang dari biaya menjalankan usaha, bukan dari kopinya.",
    ],
  },
  "indomaret-alfamart-and-the-konbini-how-far-is-the-nearest-shop": {
    url: "/work/minimarket/konbini-year.png",
    unit: "count", min: 0, max: 365, step: 1, start: 50, answer: 132, near: 20,
    en: [
      "How many times a year does the average person in Japan visit a konbini?",
      "About 132 times in 2025, two and a half visits a week for every man, woman and child. Each store served about 800 customers a day.",
    ],
    id: [
      "Rata-rata, berapa kali setahun orang Jepang datang ke konbini?",
      "Sekitar 132 kali pada 2025, atau dua setengah kali seminggu untuk setiap orang dewasa dan anak. Setiap toko melayani sekitar 800 pelanggan per hari.",
    ],
  },
  "how-many-years-of-your-life-go-to-the-commute": {
    url: "/work/commute/lifetime.png",
    unit: "years", min: 0, max: 10, step: 0.1, start: 2, answer: 4.3, near: 0.5,
    en: [
      "You commute 90 minutes each way, 240 days a year, for 35 years. How many waking years does that add up to?",
      "About 4.3 years, counting 16 waking hours a day. An hour each way comes to about 2.9.",
    ],
    id: [
      "Kamu menempuh 90 menit sekali jalan, 240 hari setahun, selama 35 tahun. Berapa tahun waktu terjaga yang habis di jalan?",
      "Sekitar 4,3 tahun, dengan hitungan 16 jam terjaga per hari. Satu jam sekali jalan menghabiskan sekitar 2,9 tahun.",
    ],
  },
  "more-motorbikes-more-deaths-indonesia-viet-nam-and-thailand": {
    url: "/work/motorbikes/helmet-law.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 50, answer: 99, near: 5,
    en: [
      "Before Viet Nam’s helmet law of December 2007, 27% of riders in Da Nang wore a helmet. What share wore one after?",
      "99%, and the same for passengers. In the hospitals studied, the risk of death from road crashes fell by 18%.",
    ],
    id: [
      "Sebelum Vietnam mewajibkan helm pada Desember 2007, 27% pengendara motor di Da Nang memakai helm. Berapa persen sesudahnya?",
      "99%, sama untuk penumpang. Di rumah sakit yang diteliti, risiko meninggal karena kecelakaan turun 18%.",
    ],
  },
  "perang-sepatu-lari-kenapa-hoka-dan-on-ada-di-kaki-semua-pelari": {
    url: "/work/running-shoes/growth-vs-margin.png",
    unit: "pct", min: 20, max: 80, step: 0.5, start: 45, answer: 62.8, near: 4,
    en: [
      "Nike keeps 42.9% of its sales after the cost of making its goods. What was On’s gross margin in 2025?",
      "62.8%. From every thousand rupiah of sales, On keeps about 628 and Nike about 429. Deckers, which owns Hoka, is at 57.7%.",
    ],
    id: [
      "Nike menyisakan 42,9% dari penjualannya setelah biaya membuat barang. Berapa margin kotor On pada 2025?",
      "62,8%. Dari setiap seribu rupiah penjualan, On menyisakan sekitar 628 rupiah dan Nike sekitar 429. Deckers, pemilik Hoka, ada di 57,7%.",
    ],
  },
  "orang-new-york-tidak-takut-panas-mereka-takut-basah": {
    url: "/work/citibike-weather/rain-effect.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 50, answer: 25, near: 5,
    en: [
      "When it only drizzles, what share of Citi Bike members’ trips disappear?",
      "About 25%. Non-members lose 35%. In heavy rain the cuts are 69% and 80%.",
    ],
    id: [
      "Saat hanya gerimis, berapa persen perjalanan anggota Citi Bike yang hilang?",
      "Sekitar 25%. Non-anggota kehilangan 35%. Saat hujan lebat, potongannya 69% dan 80%.",
    ],
  },
  "perempuan-belum-menyalip-laki-laki-di-lari-100-mil": {
    url: "/work/ultra-100-mil/women-share.png",
    unit: "pct0", min: 0, max: 50, step: 1, start: 25, answer: 15, near: 3,
    en: [
      "100-mile finishers rose from 8,197 in 2012 to 16,021 in 2019. What share of them were women?",
      "About 15%, and almost the same every year. The boom did not bring more women to the finish line.",
    ],
    id: [
      "Jumlah finisher 100 mil naik dari 8.197 pada 2012 menjadi 16.021 pada 2019. Berapa persen di antaranya perempuan?",
      "Sekitar 15%, dan hampir sama setiap tahun. Ledakan lari ultra tidak membawa lebih banyak perempuan ke garis finis.",
    ],
  },
  "tuan-rumah-olimpiade-menang-lewat-jumlah-atlet-bukan-lebih-hebat": {
    url: "/work/olimpiade-tuan-rumah/indonesia-asian-games.png",
    unit: "dec1", min: 0, max: 30, step: 0.1, start: 15, answer: 10.4, near: 1.5,
    en: [
      "At the 2014 Asian Games, Indonesia won 10.8 medals per 100 athletes. Hosting in 2018, it sent 938 athletes. How many medals per 100 athletes?",
      "10.4, almost the same as 2014. Indonesia’s athletes did not reach the podium more often. More of them got the chance to try.",
    ],
    id: [
      "Di Asian Games 2014, Indonesia meraih 10,8 medali per 100 atlet. Sebagai tuan rumah 2018, Indonesia mengirim 938 atlet. Berapa medali per 100 atlet?",
      "10,4, hampir sama dengan 2014. Atlet Indonesia tidak lebih sering naik podium. Yang bertambah adalah jumlah atlet yang mendapat kesempatan.",
    ],
  },
  "naturalisasi-membeli-satu-anak-tangga-bukan-tiket-ke-piala-dunia": {
    url: "/work/timnas/tim-kuat.png",
    unit: "count", min: 0, max: 13, step: 1, start: 5, answer: 1, near: 1,
    en: [
      "In 2024 and 2025, Indonesia played Asia’s strong teams 13 times. How many did it win?",
      "One, against Saudi Arabia. The rest were two draws and ten losses, conceding 2.85 goals a game on average.",
    ],
    id: [
      "Pada 2024 sampai 2025, timnas 13 kali melawan tim kuat Asia. Berapa kali timnas menang?",
      "Sekali, atas Arab Saudi. Sisanya seri dua kali dan kalah sepuluh kali, dengan rata-rata kebobolan 2,85 gol per laga.",
    ],
  },
  "untung-menendang-pertama-di-adu-penalti-sudah-hilang": {
    url: "/work/adu-penalti/tuan-rumah.png",
    unit: "pct", min: 30, max: 80, step: 0.5, start: 50, answer: 55.9, near: 3,
    en: [
      "When a shootout is played in one team’s own stadium, how often does the home team win?",
      "55.9% of the time, 165 of 295 shootouts. That sits right at the edge of statistical significance, so I read it as a hint, not a certainty.",
    ],
    id: [
      "Kalau adu penalti dimainkan di stadion salah satu tim, berapa persen tuan rumah menang?",
      "55,9%, atau 165 dari 295 adu penalti. Angka ini tepat di batas signifikansi statistik, jadi saya membacanya sebagai petunjuk, bukan kepastian.",
    ],
  },
  "stadion-kosong-membuktikan-penonton-adalah-pemain-ke-12": {
    url: "/work/kandang/hasil.png",
    unit: "pct", min: 0, max: 60, step: 0.5, start: 30, answer: 35.1, near: 2,
    en: [
      "Before the pandemic, away teams won 29.5% of games. In empty stadiums, what share did they win?",
      "35.1%. Home wins fell from 45.6% to 39.5%. In the 2020-21 Premier League, away teams even won more often than home teams.",
    ],
    id: [
      "Sebelum pandemi, tim tamu menang 29,5% laga. Di stadion kosong, berapa persen tim tamu menang?",
      "35,1%. Kemenangan tuan rumah turun dari 45,6% ke 39,5%. Di Liga Inggris 2020-21, tim tamu bahkan menang lebih sering daripada tuan rumah.",
    ],
  },
  "belanja-besar-di-liga-inggris-membeli-gengsi-bukan-lompatan": {
    url: "/work/belanja-liga-inggris/pembelanja-terbesar.png",
    unit: "count", min: 0, max: 36, step: 1, start: 10, answer: 11, near: 2,
    en: [
      "In 36 cases, a club was one of its season’s three biggest net spenders. In how many did its points go down?",
      "11. Another 23 went up and 2 stayed the same. Big spenders do rise more often, but nearly one in three fell.",
    ],
    id: [
      "Ada 36 kasus klub yang menjadi tiga pembelanja bersih terbesar di musimnya. Berapa yang poinnya justru turun?",
      "11. Sebanyak 23 naik dan 2 tetap. Pembelanja terbesar memang lebih sering naik, tapi hampir satu dari tiga justru turun.",
    ],
  },
  "f1-makin-mudah-ditebak-dan-penontonnya-justru-makin-banyak": {
    url: "/work/f1-mudah-ditebak/pole.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 40, answer: 57, near: 5,
    en: [
      "In the 1980s, the driver starting from pole won 28% of races. What share in the 2020s?",
      "57%, about twice as often. Modern cars find it hard to overtake, so the starting order decides more of the finishing order.",
    ],
    id: [
      "Pada 1980-an, pembalap yang start dari pole position menang 28% balapan. Berapa persen pada 2020-an?",
      "57%, sekitar dua kali lipat. Mobil modern sulit menyalip, jadi urutan start makin menentukan urutan finis.",
    ],
  },
  "medali-olimpiade-indonesia-terjebak-di-kolam-yang-terlalu-kecil": {
    url: "/work/medali-olimpiade/pdb-medali.png",
    unit: "count", min: 0, max: 40, step: 1, start: 5, answer: 16, near: 2,
    en: [
      "If you predicted Paris 2024 medals from the size of each economy alone, how many medals should Indonesia have won?",
      "About 16. It won three. Economic size alone explains about 76% of the difference in medals between countries.",
    ],
    id: [
      "Kalau medali Paris 2024 hanya ditebak dari besar ekonomi, berapa medali yang seharusnya didapat Indonesia?",
      "Sekitar 16. Kenyataannya tiga. Besar ekonomi saja menjelaskan sekitar 76% perbedaan jumlah medali antarnegara.",
    ],
  },
  "everest-makin-ramai-tapi-justru-makin-aman": {
    url: "/work/everest/makin-aman.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 30, answer: 60, near: 6,
    en: [
      "In the 1990s, about a quarter of the people who tried for Everest’s summit reached it. Since 2000, what share?",
      "About six in ten. Deaths per 100 people reaching the top also fell, from about seven to one or one and a half.",
    ],
    id: [
      "Pada 1990-an, sekitar seperempat orang yang mencoba sampai ke puncak Everest berhasil. Sejak 2000, berapa persen?",
      "Sekitar enam dari sepuluh. Kematian per 100 orang yang sampai ke puncak juga turun, dari sekitar tujuh menjadi satu sampai satu setengah.",
    ],
  },
  "bpjs-menyelamatkan-dompet-masalahnya-kini-di-tempat-lain": {
    url: "/work/bpjs-dompet/per-orang.png",
    unit: "usd", min: 0, max: 100, step: 1, start: 60, answer: 41, near: 4,
    en: [
      "In 2013, a year before national health insurance began, each Indonesian paid 52 dollars a year for health straight from their pocket. What about in 2023?",
      "41 dollars, in 2023 prices. That is about a fifth less, while money from the state and compulsory insurance rose from 30 to 71 dollars.",
    ],
    id: [
      "Pada 2013, setahun sebelum JKN dimulai, setiap orang Indonesia membayar 52 dolar setahun untuk kesehatan langsung dari kantong. Berapa pada 2023?",
      "41 dolar, dengan harga tetap 2023. Turun sekitar seperlima, sementara uang dari negara dan jaminan wajib naik dari 30 menjadi 71 dolar.",
    ],
  },
  "zona-biru-lebih-banyak-dijual-daripada-dibuktikan": {
    url: "/work/zona-biru/daftar-tertua.png",
    unit: "count", min: 0, max: 100, step: 1, start: 20, answer: 46, near: 6,
    en: [
      "The list of the oldest people with verified ages holds 200 names. How many of them are Japanese?",
      "46. But Greece and Costa Rica, home of Ikaria and Nicoya, have none at all.",
    ],
    id: [
      "Daftar manusia tertua yang umurnya terverifikasi berisi 200 orang. Berapa di antaranya orang Jepang?",
      "46 orang. Tapi Yunani dan Kosta Rika, rumah Ikaria dan Nicoya, tidak punya satu pun.",
    ],
  },
  "cappuccino-indonesia-murah-bagi-turis-mahal-bagi-baristanya": {
    url: "/work/cappuccino-barista/harga-upah.png",
    unit: "times", min: 1, max: 40, step: 0.5, start: 15, answer: 4, near: 1,
    en: [
      "A barista in Switzerland earns about 35 times what a barista in Vietnam earns. How many times more does a cappuccino cost there?",
      "Only about 4 times. On average, when wages rise 10%, the price of a coffee rises only about 2.8%.",
    ],
    id: [
      "Upah barista di Swiss sekitar 35 kali upah barista di Vietnam. Berapa kali lipat harga cappuccino di Swiss?",
      "Hanya sekitar 4 kali. Rata-rata, setiap kali upah naik 10%, harga kopi hanya naik sekitar 2,8%.",
    ],
  },
};

export const slider = (a: Ask, [question, explain]: [string, string]): SliderGuess => ({
  kind: "slider",
  question,
  explain,
  min: a.min,
  max: a.max,
  step: a.step,
  start: a.start,
  answer: a.answer,
  unit: a.unit,
  near: a.near,
});

export const GUESSES: Record<string, ReadingConfig> = Object.fromEntries(
  Object.entries(ASKS).map(([slug, a]) => [slug, {
    en: { guess: { [a.url]: slider(a, a.en) } },
    id: { guess: { [a.url]: slider(a, a.id) } },
  }]),
);
