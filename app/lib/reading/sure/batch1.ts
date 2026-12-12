// app/lib/reading/sure/batch1.ts
//
// The 18 newest studies (sorts 210–227), which had nothing to press or move:
// one guess each that carries the argument, and a "How sure I am" box.
// Lessons from the padel study, written into guides/aturan-menulis-studi.md
// on 12 Dec 2026.
//
// Same rules as guesses.ts: every number is the study's own, the answer is
// said in the paragraph right after that chart, and nothing before the chart
// gives it away (checked against each study's claim and earlier blocks). The
// box sorts each study's own findings and limits; it adds no new numbers.
// These studies exist in Indonesian only, so the box is Indonesian only; the
// guesses carry English too, ready for an English copy.
import type { ReadingConfig, Sure } from "../types";
import { type Ask, slider } from "../guesses";

const ASKS: Record<string, Ask> = {
  "ledakan-maraton-lebih-ramai-di-formulir-daripada-di-garis-start": {
    url: "/work/london-marathon/peluang.png",
    unit: "count", min: 0, max: 50, step: 1, start: 25, answer: 7, near: 2,
    en: [
      "In the 1990s, about 34 runners finished the London Marathon for every 100 who applied. How many for every 100 in 2025?",
      "Seven, and that is an upper bound, because many runners get in some other way than the ballot.",
    ],
    id: [
      "Pada 1990-an, ada sekitar 34 pelari yang finis di London Marathon untuk setiap 100 pendaftar. Berapa pada 2025?",
      "Tinggal 7, dan itu pun batas atas, karena banyak pelari masuk lewat jalur lain, bukan undian.",
    ],
  },
  "paspor-indonesia-lemah-bukan-hanya-karena-kita-belum-kaya": {
    url: "/work/paspor/pendapatan-sama.png",
    unit: "count", min: 0, max: 200, step: 1, start: 90, answer: 129, near: 12,
    en: [
      "Among 55 countries earning 3,000 to 10,000 dollars a person, the 38 without visa-free Schengen access have a median passport of 65 destinations. What is the median for the 17 that have it?",
      "129 destinations, almost double, at the same income. It is a correlation, but it matches the UAE’s jump after 2015.",
    ],
    id: [
      "Di antara 55 negara berpendapatan 3.000 sampai 10.000 dolar per orang, 38 negara tanpa bebas visa Schengen punya median paspor 65 tujuan. Berapa median 17 negara yang punya bebas visa Schengen?",
      "129 tujuan, hampir dua kali lipat, dengan pendapatan yang setara. Ini korelasi, tetapi cocok dengan lompatan paspor UEA setelah 2015.",
    ],
  },
  "campak-kembali-karena-anak-yang-terlewat-saat-pandemi": {
    url: "/work/campak/cakupan.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 60, answer: 50, near: 5,
    en: [
      "In 2019, 71% of Indonesian children got their second measles-rubella dose. What was the share in 2021?",
      "50%. The first dose fell too, from 88% to 72%. The CDC report names the reasons: health posts closed and staff moved to COVID work.",
    ],
    id: [
      "Pada 2019, 71% anak Indonesia mendapat dosis kedua vaksin campak-rubela. Berapa persen pada 2021?",
      "50%. Dosis pertama juga turun, dari 88% ke 72%. Laporan CDC menyebut penyebabnya: posyandu tutup dan petugas dialihkan ke penanganan COVID.",
    ],
  },
  "kopi-fruity-bukan-kopi-terbaik-hanya-favorit-para-ahli": {
    url: "/work/uji-rasa-kopi/asam-dan-suka.png",
    unit: "dec1", min: 1, max: 5, step: 0.1, start: 3, answer: 2.7, near: 0.3,
    en: [
      "Every group rated the acidity of fruity coffee D at 3.8 to 3.9 out of 5, and the most expert tasters rated how much they liked it at 4.0. What did beginners give it for liking?",
      "2.7. Beginners taste the acidity as clearly as the experts. They just don’t like it, which is taste, not an untrained tongue.",
    ],
    id: [
      "Semua kelompok menilai keasaman kopi D, yang fruity, 3,8 sampai 3,9 dari 5. Peminum paling ahli memberi nilai suka 4,0. Berapa nilai suka dari pemula?",
      "2,7. Pemula merasakan asamnya sejelas para ahli. Mereka hanya tidak menyukainya. Itu soal selera, bukan lidah yang belum terlatih.",
    ],
  },
  "bulan-lahir-ikut-memilih-siapa-yang-jadi-atlet-hoki": {
    url: "/work/hoki-bulan-lahir/setelah-lolos.png",
    unit: "pct0", min: 0, max: 60, step: 1, start: 20, answer: 31, near: 4,
    en: [
      "Of NHL players born January to March, 27% played ten seasons or more. What share of those born October to December did?",
      "31%. The gap is small, but it does not favour the early-born. Players born late in the year who make it are not worse, so the filter at age eight throws away players who could have lasted.",
    ],
    id: [
      "Di antara pemain NHL yang lahir Januari–Maret, 27% bermain 10 musim atau lebih. Berapa persen untuk yang lahir Oktober–Desember?",
      "31%. Selisihnya kecil, tetapi tidak memihak yang lahir awal tahun. Yang lahir akhir tahun dan berhasil lolos tidak kalah, jadi saringan di usia anak membuang pemain yang sebenarnya bisa bertahan.",
    ],
  },
  "katalog-netflix-tidak-membuat-selera-kita-makin-beragam": {
    url: "/work/netflix-ekor-panjang/rilisan-baru.png",
    unit: "pct0", min: 0, max: 60, step: 1, start: 10, answer: 20, near: 4,
    en: [
      "Titles that premiered on Netflix in January to June 2025 were only 3% of the catalogue. What share of all viewing did they get?",
      "20%. Our attention leans hard towards what is new and talked about, not towards the long tail of the catalogue.",
    ],
    id: [
      "Judul yang tayang perdana di Netflix pada Januari–Juni 2025 hanya 3% dari katalog. Berapa persen tontonan yang mereka dapat?",
      "20%. Perhatian kita sangat condong ke yang baru dan sedang ramai, bukan ke ekor panjang katalog.",
    ],
  },
  "cokelat-makin-pekat-tidak-makin-enak": {
    url: "/work/cokelat-pekat/rapor.png",
    unit: "pct0", min: 0, max: 70, step: 1, start: 30, answer: 6, near: 4,
    en: [
      "Of chocolate bars at 66–69% cocoa, 53% scored 3.5 or more. What share of bars at 90–100% did?",
      "Only 6%. After 70% the share falls at every step: 44%, 38%, 34%, 25%, then 6%. There are only 35 bars at 90–100%, so that number is less certain, but the direction is clear.",
    ],
    id: [
      "Di kelompok kadar 66–69%, 53% batang cokelat mendapat nilai 3,5 ke atas. Berapa persen di kelompok 90–100%?",
      "Hanya 6%. Setelah 70%, porsinya turun terus: 44%, 38%, 34%, 25%, lalu 6%. Hanya ada 35 batang di kelompok 90–100%, jadi angkanya kurang pasti, tetapi arahnya jelas.",
    ],
  },
  "lagu-hit-tidak-dipendekkan-tiktok-pembukanya-yang-hilang-duluan": {
    url: "/work/lagu-hit-billboard/fade-out.png",
    unit: "pct0", min: 0, max: 80, step: 1, start: 50, answer: 15, near: 5,
    en: [
      "In 1975–1984, 73% of Billboard number 1 songs ended with a fade-out. What share did in 2005–2013, long before TikTok took off?",
      "15%, and it never came back. The sharpest change in the whole dataset happened a decade before TikTok.",
    ],
    id: [
      "Pada 1975–1984, 73% lagu nomor 1 Billboard ditutup dengan fade-out. Berapa persen pada 2005–2013, jauh sebelum TikTok ramai?",
      "15%, dan tidak pernah kembali. Perubahan paling tajam di seluruh data terjadi satu dekade sebelum TikTok.",
    ],
  },
  "penonton-sepak-bola-perempuan-inggris-bukan-sekadar-euforia": {
    url: "/work/penonton-wsl/klub.png",
    unit: "count", min: 0, max: 10, step: 1, start: 5, answer: 9, near: 1,
    en: [
      "Ten clubs played in England’s top women’s league in both 2021–22 and 2023–24. How many raised the median crowd at their home games?",
      "Nine. Aston Villa went from 496 to 4,086. Only West Ham stayed flat, so the rise is not just the big clubs’.",
    ],
    id: [
      "Sepuluh klub bermain di liga teratas perempuan Inggris pada 2021–22 dan 2023–24. Berapa klub yang menambah median penonton laga kandangnya?",
      "Sembilan. Aston Villa naik dari 496 ke 4.086. Hanya West Ham yang datar, jadi kenaikannya bukan milik klub besar saja.",
    ],
  },
  "kota-indonesia-tidak-gersang-dari-sananya-hijaunya-hilang-cepat": {
    url: "/work/kota-hijau/dunia.png",
    unit: "dec1", min: 0, max: 20, step: 0.1, start: 8, answer: 1.7, near: 1.5,
    en: [
      "Between 1990 and 2020, the Indonesian cities in this data lost about 15 percentage points of green cover. How many points did the typical (median) city in the world lose?",
      "About 1.7 points. Most cities did lose some green, but far more slowly. 12 of the 15 Indonesian cities are among the 16% of cities with the biggest drops.",
    ],
    id: [
      "Antara 1990 dan 2020, kota Indonesia di data ini kehilangan sekitar 15 poin persen tutupan hijau. Berapa poin yang hilang dari kota dunia pada umumnya (median)?",
      "Sekitar 1,7 poin. Kebanyakan kota memang kehilangan hijau, tetapi jauh lebih pelan. 12 dari 15 kota Indonesia masuk 16% kota dengan penurunan terbesar.",
    ],
  },
  "kita-paham-bahasa-inggris-lebih-baik-daripada-yang-kita-ucapkan": {
    url: "/work/ielts-bicara/bahasa-ibu.png",
    unit: "dec1", min: 0, max: 2, step: 0.1, start: 1, answer: 0.6, near: 0.2,
    en: [
      "Writing is Indonesian test-takers’ lowest IELTS score. For test-takers whose first language is English, how many bands below their overall score is their writing?",
      "About 0.6 bands. Writing sits below the overall score for all 40 first languages. It is hard for everyone, so it is not an Indonesian weakness. Speaking is.",
    ],
    id: [
      "Writing adalah skor IELTS terendah peserta Indonesia. Untuk peserta yang bahasa ibunya bahasa Inggris, berapa band skor writing mereka di bawah skor overall?",
      "Sekitar 0,6 band. Writing berada di bawah skor overall untuk semua 40 bahasa ibu. Writing sulit bagi semua orang, jadi itu bukan kelemahan khas Indonesia. Speaking yang khas.",
    ],
  },
  "kejutan-besar-di-ufc-lebih-jarang-daripada-harga-taruhannya": {
    url: "/work/ufc-kejutan/dua-periode.png",
    unit: "pct", min: 0, max: 30, step: 0.5, start: 18, answer: 12.6, near: 2,
    en: [
      "In 2010–2017, big UFC underdogs were priced at 19.6% and won 16.7% of the time. In 2018–2026 they were priced almost the same, at 19.4%. How often did they win?",
      "12.6% of the time. The gap grew, so this is not one era’s fluke. In close fights the odds were right in both periods.",
    ],
    id: [
      "Pada 2010–2017, underdog besar di UFC dihargai odds 19,6% dan menang 16,7%. Pada 2018–2026, harganya hampir sama, 19,4%. Berapa persen mereka menang?",
      "12,6%. Selisihnya justru melebar, jadi ini bukan kebetulan satu era. Di laga ketat, odds tetap tepat di kedua periode.",
    ],
  },
  "kata-mungkin-tidak-punya-angka-yang-disepakati": {
    url: "/work/kata-peluang/likely-probable.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 50, answer: 22, near: 6,
    en: [
      "The UK intelligence dictionary treats “likely” and “probable” as the same, and respondents’ median for both is 75%. What share of people gave the two words exactly the same number?",
      "Only 22%. 42% put “likely” higher and 36% put “probable” higher. Order only holds when two words are far apart.",
    ],
    id: [
      "Kamus intelijen Inggris menganggap “likely” dan “probable” sama, dan median responden untuk keduanya sama-sama 75%. Berapa persen orang yang memberi angka persis sama untuk kedua kata?",
      "Hanya 22%. Sebanyak 42% menganggap “likely” lebih besar, 36% menganggap “probable” lebih besar. Urutan hanya bisa diandalkan kalau dua kata berjauhan.",
    ],
  },
  "anak-perempuan-berhenti-main-catur-lalu-kita-sebut-itu-bakat": {
    url: "/work/catur-perempuan/federasi.png",
    unit: "count", min: 0, max: 600, step: 5, start: 300, answer: 186, near: 40,
    en: [
      "In Denmark and Norway, women are 2 to 5% of rated chess players, and the rating gap between the top ten men and top ten women is almost 490 points. In China, women are about 26%. How big is the gap there?",
      "186 points, less than half. In Georgia, with a similar share of women, it is 141. The pattern is not perfect, but countries with more women players tend to have smaller gaps.",
    ],
    id: [
      "Di Denmark dan Norwegia, perempuan hanya 2 sampai 5% pecatur ber-rating, dan jarak rating 10 laki-laki dan 10 perempuan terbaiknya hampir 490 poin. Di Tiongkok, perempuan sekitar 26%. Berapa jaraknya?",
      "186 poin, kurang dari separuh. Di Georgia, dengan porsi perempuan serupa, jaraknya 141. Polanya tidak sempurna, tetapi negara dengan lebih banyak pemain perempuan cenderung punya jarak lebih kecil.",
    ],
  },
  "barang-rusak-lebih-sering-bisa-hidup-lagi-dari-yang-kita-kira": {
    url: "/work/servis-barang/kategori.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 30, answer: 46, near: 6,
    en: [
      "At Repair Cafés, clothes, hand tools and bikes were fixed more than 80% of the time. What share of computers, phones, TVs and audio gear were fixed?",
      "46%, almost half. Electronics are the hardest, but far from hopeless. The next section looks at why the rest failed.",
    ],
    id: [
      "Di Repair Café, pakaian, perkakas manual dan sepeda berhasil diperbaiki lebih dari 80% kali. Untuk komputer, ponsel, TV dan perangkat audio, berapa persen?",
      "46%, hampir separuh. Elektronik memang paling sulit, tetapi jauh dari mustahil. Bagian berikutnya melihat kenapa sisanya gagal.",
    ],
  },
  "serial-tv-tidak-menciptakan-nama-bayi-ia-cuma-menumpang": {
    url: "/work/nama-bayi/makin-beragam.png",
    unit: "pct0", min: 0, max: 100, step: 1, start: 60, answer: 44, near: 5,
    en: [
      "In 1996, 71% of babies in England and Wales had one of the 100 most popular names. What share did in 2024?",
      "44%. Parents are steering away from common names, a trend far bigger than any one show’s effect.",
    ],
    id: [
      "Pada 1996, 71% bayi di Inggris dan Wales memakai salah satu dari 100 nama teratas. Berapa persen pada 2024?",
      "44%. Orang tua makin menghindari nama pasaran, dan tren ini jauh lebih besar dari efek serial mana pun.",
    ],
  },
  "bintang-5-0-biasanya-berarti-belum-banyak-yang-mencoba": {
    url: "/work/bintang-resep/lima-bintang.png",
    unit: "pct0", min: 0, max: 50, step: 1, start: 20, answer: 0, near: 3,
    en: [
      "Of Allrecipes recipes with one to four ratings, 38% have exactly 5.0 stars. What share of recipes with 250 ratings or more do?",
      "None at all. A perfect score nearly always means few people rated it: 95% of 5.0-star recipes had fewer than ten ratings.",
    ],
    id: [
      "Di antara resep Allrecipes dengan satu sampai empat penilai, 38% berbintang persis 5,0. Berapa persen di antara resep dengan 250 penilai atau lebih?",
      "Nol, tidak ada satu pun. Bintang sempurna hampir selalu berarti penilainya sedikit: 95% resep berbintang 5,0 dinilai kurang dari 10 orang.",
    ],
  },
  "indonesia-sudah-cukup-makan-tapi-anaknya-belum-cukup-tumbuh": {
    url: "/work/gizi-indonesia/perubahan.png",
    unit: "pct", min: 0, max: 40, step: 0.5, start: 20, answer: 26.7, near: 2.5,
    en: [
      "The share of Indonesians without enough to eat fell by 65% since 2005–2007. Anaemia in women aged 15 to 49 was 30.9%. What is it in FAO’s latest figures?",
      "26.7%, down only about a seventh. If the problem were the amount of food, anaemia should have fallen as fast. It did not.",
    ],
    id: [
      "Penduduk Indonesia yang kurang makan turun 65% sejak 2005–2007. Anemia pada perempuan umur 15–49 tahun dulu 30,9%. Berapa di data terbaru FAO?",
      "26,7%, hanya turun sekitar sepertujuh. Kalau masalahnya jumlah makanan, anemia seharusnya ikut turun secepat itu. Ternyata tidak.",
    ],
  },
};

const SURE: Record<string, Sure> = {
  "ledakan-maraton-lebih-ramai-di-formulir-daripada-di-garis-start": {
    solid: [
      "Pendaftar undian London Marathon naik jauh lebih cepat daripada pelari yang finis: 67 kali lipat berbanding 9 kali lipat.",
      "Sekitar seperempat orang yang diterima tidak datang, dan angka itu stabil di 23–31% sejak 1986.",
    ],
    careful: [
      "Peluang 7 dari 100 adalah batas atas. Pembagian jalur amal dan undian saya perkirakan sendiri, dan banyak orang mendaftar lebih dari sekali.",
      "Donasi ditulis dalam pound nominal, belum disesuaikan dengan inflasi.",
    ],
    hunch: ["Bahwa kelangkaan kursi sengaja dijadikan mesin donasi. Itu tafsiran saya, bukan sesuatu yang diukur data."],
    test: "Kalau data per orang tersedia, hitung pendaftar unik per tahun. Kalau sebagian besar pendaftar adalah orang yang sama yang mencoba berulang kali, ledakan keinginan itu lebih kecil daripada yang saya tulis.",
  },
  "paspor-indonesia-lemah-bukan-hanya-karena-kita-belum-kaya": {
    solid: [
      "Pendapatan menjelaskan sebagian besar kekuatan paspor, yaitu 68% perbedaan antarnegara.",
      "Selisih Indonesia dan Malaysia menumpuk di Eropa: 60 dari 98 tujuan, 29 di antaranya negara Schengen.",
    ],
    careful: ["Perbandingan 129 dan 65 tujuan di negara berpendapatan setara adalah korelasi. Negara yang mendapat bebas visa Schengen bisa berbeda dalam hal lain, misalnya arus migrasi."],
    hunch: ["Bahwa satu perjanjian bisa membuka puluhan tujuan untuk Indonesia. Itu dugaan dari contoh UEA dan Timor-Leste, bukan hasil uji."],
    test: "Lihat negara lain yang mendapat bebas visa Schengen setelah 2015. Kalau paspor mereka tidak melonjak seperti UEA, peran perjanjian lebih kecil daripada dugaan saya.",
  },
  "campak-kembali-karena-anak-yang-terlewat-saat-pandemi": {
    solid: ["Kasus campak melonjak dari 1.822 pada 2019 ke 19.879 pada 2023, setelah cakupan imunisasi jatuh pada 2020 dan 2021."],
    careful: [
      "Tahun 2020–2021 tampak sepi sebagian karena lebih sedikit anak yang diperiksa: kasus suspek yang diperiksa turun dari 8.427 ke 2.689.",
      "Sekitar 1,3 juta anak tambahan yang tidak divaksin adalah perkiraan kasar saya.",
    ],
    hunch: ["Bahwa utang imunisasi lebih penting daripada gerakan antivaksin. Malaysia dan Thailand juga kambuh tanpa penurunan cakupan, jadi ada penyebab lain yang belum saya jelaskan."],
    test: "Bandingkan provinsi. Kalau lonjakan 2023 paling besar di daerah yang cakupannya paling jatuh pada 2020–2021, cerita saya kuat. Kalau tidak, saya salah.",
  },
  "kopi-fruity-bukan-kopi-terbaik-hanya-favorit-para-ahli": {
    solid: ["Pemula dan ahli merasakan asam kopi D sama jelasnya, 3,8 sampai 3,9 dari 5. Bedanya ada di rasa suka: 2,7 berbanding 4,0."],
    careful: ["Pesertanya 3.770 orang yang memilih ikut sendiri, kebanyakan penggemar berat, dan tingkat keahlian mereka dinilai sendiri."],
    hunch: ["Bahwa kebiasaan minum kopi hitam menjelaskan sebagian besar kemenangan kopi fruity. Datanya cocok, tetapi kebiasaan dan keahlian saling terkait."],
    test: "Ulangi uji buta yang sama di satu kedai kopi susu di Indonesia. Kalau kopi fruity tetap menang di sana, kesimpulan saya keliru.",
  },
  "bulan-lahir-ikut-memilih-siapa-yang-jadi-atlet-hoki": {
    solid: ["Di antara 3.696 pemain NHL kelahiran Kanada sejak 1950, 10,3% lahir Januari dan hanya 5,7% Desember, padahal kelahiran per bulan hampir rata."],
    careful: [
      "Data kelahiran Kanada hanya ada untuk 1991–2022. Untuk pemain yang lahir lebih awal, saya mengasumsikan polanya sama.",
      "Panjang karier juga dipengaruhi cedera dan kontrak, bukan hanya kemampuan.",
    ],
    hunch: ["Bahwa saringan ini membuang bakat. Anak yang tersaring tidak ada di data, jadi besarnya bakat yang hilang tidak bisa dihitung."],
    test: "Ambil daftar pemain satu akademi atau kompetisi usia muda di Indonesia dan hitung bulan lahirnya. Kalau tidak menumpuk di awal tahun, pola ini tidak berlaku di sini.",
  },
  "katalog-netflix-tidak-membuat-selera-kita-makin-beragam": {
    solid: ["Tontonan sangat menumpuk: 1% judul teratas mendapat 24%, separuh katalog hanya 5%, dan polanya sama di film, serial, judul lama maupun baru."],
    careful: [
      "Judul dengan tontonan di bawah 50.000 jam tidak masuk laporan, jadi ekor yang sebenarnya sedikit lebih panjang.",
      "Data ini global. Pola penonton di Indonesia bisa berbeda.",
    ],
    hunch: ["Bahwa pemusatan ini makin tajam. Kenaikan porsi 1% teratas dari 21% ke 24% baru terlihat antara paruh kedua 2023 dan paruh pertama 2025."],
    test: "Ulangi hitungan dengan laporan Netflix paruh tahun berikutnya. Kalau porsi 1% teratas turun kembali, kata “makin tajam” harus saya cabut.",
  },
  "cokelat-makin-pekat-tidak-makin-enak": {
    solid: ["Dari 2.530 ulasan, porsi nilai bagus memuncak di kadar 66–69% dan turun terus di atas 80%."],
    careful: [
      "Semua nilai datang dari satu penilai, dan untuk kadar 90–100% hanya ada 35 batang.",
      "Penurunannya mengecil setelah setiap produsen dibandingkan dengan dirinya sendiri, walaupun tidak hilang.",
    ],
    hunch: ["Bahwa rasa pahit adalah penyebab nilai rendah. Kata “bitter” memang makin sering muncul, tetapi itu catatan rasa, bukan bukti sebab."],
    test: "Ajak beberapa teman mencicipi tanpa label dua batang dari satu merek, 70% dan 85%. Kalau sebagian besar memilih yang 85%, selera penilai ini tidak mewakili kita.",
  },
  "lagu-hit-tidak-dipendekkan-tiktok-pembukanya-yang-hilang-duluan": {
    solid: ["Pembuka panjang dan fade-out sudah hampir hilang dari lagu nomor 1 pada 2005–2013, sebelum TikTok ramai."],
    careful: [
      "Lagu nomor 1 hanya 8 sampai 20 per tahun setelah 2015, jadi angka per tahun bisa melonjak karena satu dua lagu.",
      "Durasi, pembuka dan fade-out dicatat oleh satu orang dengan mendengarkan.",
    ],
    hunch: ["Bahwa penyebabnya kebiasaan mendengarkan yang makin tidak sabar. Data hanya menunjukkan waktunya, bukan sebabnya."],
    test: "Cek lagu yang paling lama bertahan di puncak tangga lagu Indonesia. Kalau pembuka panjang masih umum di sini, pola ini khas Amerika.",
  },
  "penonton-sepak-bola-perempuan-inggris-bukan-sekadar-euforia": {
    solid: ["Laga biasa sekarang jauh lebih ramai: median 3.414 penonton pada 2023–24, dan laga di bawah 1.000 penonton tinggal 4%."],
    careful: [
      "Data tidak mencatat tiket gratis atau murah, yang bisa membesarkan angka.",
      "Jumlah klub dan format liga berubah beberapa kali sejak 2011.",
    ],
    hunch: ["Bahwa ini kebiasaan yang bertahan, bukan euforia. Datanya berhenti di musim 2023–24."],
    test: "Lihat median penonton musim 2024–25 dan sesudahnya. Kalau median kembali ke tingkat 2021–22, saya salah menyebutnya kebiasaan.",
  },
  "kota-indonesia-tidak-gersang-dari-sananya-hijaunya-hilang-cepat": {
    solid: ["Semua 15 kota Indonesia di data ini kehilangan hijau antara 1990 dan 2020, dan kebanyakan jauh lebih cepat daripada kota dunia pada umumnya."],
    careful: [
      "“Hijau” berarti semua tumbuhan yang terlihat dari satelit, termasuk sawah dan semak, bukan hanya taman.",
      "Kota terbesar seperti Jakarta, Surabaya dan Bandung tidak ada di data.",
    ],
    hunch: ["Penyebabnya. Permukiman, jalan, industri dan perubahan pertanian tidak bisa dipisahkan di sini."],
    test: "Bandingkan citra satelit satu kota, misalnya Cirebon, pada 2010 dan 2020. Kalau hijau yang hilang hampir semuanya sawah di pinggir kota, cerita soal ruang hijau warga terlalu besar.",
  },
  "kita-paham-bahasa-inggris-lebih-baik-daripada-yang-kita-ucapkan": {
    solid: ["Peserta Indonesia masuk 7 besar dari 40 negara di listening tetapi hanya peringkat 20 di speaking, dan jarak itu bertahan tiga tahun berturut-turut."],
    careful: [
      "Peserta IELTS bukan gambaran semua orang Indonesia. Mereka biasanya sudah cukup mahir.",
      "Data hanya rata-rata per negara, tanpa jumlah peserta, jadi tidak bisa dilihat siapa gagal di bagian mana.",
    ],
    hunch: ["Penyebab jaraknya. Cara belajar di sekolah atau jarangnya kesempatan berbicara masih dugaan."],
    test: "Tanyakan skor per bagian ke beberapa teman yang pernah tes IELTS. Kalau kebanyakan tertahan di writing, bukan speaking, saran saya untuk fokus ke speaking perlu dikoreksi.",
  },
  "kejutan-besar-di-ufc-lebih-jarang-daripada-harga-taruhannya": {
    solid: [
      "Untuk laga ketat, odds hampir tepat. Underdog menang 33,4% dari semua laga, dekat dengan perkiraan odds 34,0%.",
      "Underdog besar menang lebih jarang daripada harganya: 191 kali dari 1.309 laga, padahal odds menjanjikan sekitar 255.",
    ],
    careful: ["Tidak jelas apakah odds yang dicatat adalah odds pembukaan atau terakhir, dan dari bandar mana."],
    hunch: ["Penyebabnya. Penjelasan soal suka risiko atau salah menilai peluang kecil berasal dari penelitian lain, bukan dari data ini."],
    test: "Ambil odds dari bandar lain untuk satu musim UFC terbaru. Kalau underdog besar menang sesuai harganya, pola ini mungkin hanya milik satu sumber odds.",
  },
  "kata-mungkin-tidak-punya-angka-yang-disepakati": {
    solid: ["Orang sepakat soal urutan kata yang berjauhan, tetapi tidak soal angkanya: 64% membaca “realistic possibility” di atas 50%."],
    careful: ["Respondennya 5.174 peserta kuis sukarela, kebanyakan berpendidikan tinggi, dan pertanyaannya tanpa konteks."],
    hunch: ["Bahwa kata peluang dalam bahasa Indonesia menyebar sama lebarnya. Datanya berbahasa Inggris."],
    test: "Tanyakan ke beberapa teman berapa persen arti “kemungkinan besar” dan “bisa jadi”. Kalau jawaban mereka rapat, masalah ini lebih kecil dalam bahasa Indonesia.",
  },
  "anak-perempuan-berhenti-main-catur-lalu-kita-sebut-itu-bakat": {
    solid: ["Bagian perempuan turun tajam menurut umur: 19% di bawah 15 tahun, 8,5% di umur 25–34."],
    careful: [
      "Ini foto satu bulan, bukan orang yang sama diikuti bertahun-tahun, jadi sebagian penurunan bisa perbedaan generasi.",
      "Hanya pemain dengan rating FIDE 1400 ke atas yang tercatat.",
    ],
    hunch: ["Penyebab sisa jarak di puncak paling atas. Pelatih, biaya dan suasana turnamen tidak tercatat di data."],
    test: "Ikuti satu angkatan pecatur anak di daftar FIDE beberapa tahun lalu dan hitung siapa yang masih aktif sekarang. Kalau anak perempuan tidak lebih sering berhenti, cerita saya keliru.",
  },
  "barang-rusak-lebih-sering-bisa-hidup-lagi-dari-yang-kita-kira": {
    solid: ["Dari 178.746 percobaan, 63% barang berhasil diperbaiki, dan dua pertiga kegagalan bukan karena barangnya mati."],
    careful: [
      "Orang hanya membawa barang yang menurut mereka layak dicoba, jadi tingkat keberhasilan untuk semua barang rusak mungkin lebih rendah.",
      "Sebagian besar data berasal dari Eropa, terutama Belanda.",
    ],
    hunch: ["Bahwa angkanya mirip di Indonesia. Ketersediaan suku cadang di sini bisa sangat berbeda."],
    test: "Catat beberapa barang rusak yang dibawa ke tukang servis di sekitar rumah. Kalau kurang dari separuh berhasil, angka Eropa ini terlalu optimis untuk kita.",
  },
  "serial-tv-tidak-menciptakan-nama-bayi-ia-cuma-menumpang": {
    solid: [
      "Nama yang hampir tidak dipakai sebelum serial tayang tidak pernah lewat 200 bayi setahun dalam lima tahun sesudahnya.",
      "Nama makin beragam: bayi dengan nama 100 besar turun dari 71% ke 44%.",
    ],
    careful: [
      "Daftar 19 nama dari layar adalah pilihan saya. Nama lain bisa berperilaku berbeda.",
      "Ejaan berbeda dihitung sebagai nama berbeda.",
    ],
    hunch: ["Bahwa serial hanya mempercepat nama yang sudah naik. Selebriti atau keluarga kerajaan pada waktu yang sama tidak bisa dipisahkan."],
    test: "Catat nama tokoh serial yang tayang tahun ini dan cek data nama bayi beberapa tahun lagi. Kalau ada nama dari nol yang lewat 200 bayi setahun, saya salah.",
  },
  "bintang-5-0-biasanya-berarti-belum-banyak-yang-mencoba": {
    solid: ["Bintang hampir tidak membedakan: 94% resep berbintang 4,0 ke atas, dan mediannya sekitar 4,6 berapa pun jumlah penilainya."],
    careful: [
      "Resep dengan lebih dari 997 rating tidak ikut terambil.",
      "Data hanya memuat rata-rata bintang, bukan sebaran bintang dari setiap penilai.",
    ],
    hunch: ["Bahwa pola yang sama berlaku untuk warung dan toko di aplikasi Indonesia. Data ini hanya resep di satu situs Amerika."],
    test: "Buka beberapa warung berbintang 5,0 di aplikasi pesan antar dan lihat jumlah ulasannya. Kalau kebanyakan punya ratusan ulasan, aturan 25 penilai saya terlalu ketat.",
  },
  "indonesia-sudah-cukup-makan-tapi-anaknya-belum-cukup-tumbuh": {
    solid: ["Kurang makan turun dari sekitar 18% ke 6,3%, tetapi stunting masih 22,6% dan anemia perempuan hanya turun dari 30,9% ke 26,7%."],
    careful: [
      "Angka stunting FAO adalah perkiraan model. Survei Kementerian Kesehatan memakai metode lain dan angkanya tidak persis sama.",
      "Pasokan kalori adalah makanan yang tersedia, bukan yang benar-benar dimakan.",
    ],
    hunch: ["Bahwa air bersih dan sanitasi ikut menjelaskan stunting. Itu baru korelasi antarnegara."],
    test: "Bandingkan provinsi di survei kesehatan nasional. Kalau provinsi dengan air minum dan sanitasi lebih baik tidak punya stunting lebih rendah, bagian lingkungan dari argumen saya lemah.",
  },
};

export const SURE_1: Record<string, ReadingConfig> = Object.fromEntries(
  Object.keys(ASKS).map((slug) => {
    const a = ASKS[slug];
    return [slug, {
      en: { guess: { [a.url]: slider(a, a.en) } },
      id: { guess: { [a.url]: slider(a, a.id) }, ...(SURE[slug] ? { sure: SURE[slug] } : {}) },
    }];
  }),
);
