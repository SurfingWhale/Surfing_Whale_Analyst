// app/lib/reading/scenes/c.ts
// Scenes for studies 27–39: blue zones, cappuccino, London Marathon,
// passports, measles, fruity coffee, birth month in hockey, Netflix,
// dark chocolate, number-one songs, women's football crowds, green cities
// and IELTS. Every number is one the study states.
import type { Scene } from "../types";
import type { SceneSet } from "./index";

type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);
const both = (url: string, make: (l: L) => Scene) => ({ id: { [url]: make("id") }, en: { [url]: make("en") } });

// 27 ── Blue zones: the verified oldest
const blue = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "person",
  cols: 20,
  title: t(l, "Daftar 200 manusia tertua yang umurnya terverifikasi. Cari orang dari zona biru", "The list of the 200 oldest people with verified ages. Look for anyone from a blue zone"),
  alt: t(l,
    "Dua ratus orang. 46 dari Jepang. Yunani, rumah Ikaria, punya 0 padahal dengan tingkat seperti Spanyol seharusnya sekitar 2. Kosta Rika, rumah Nicoya, punya 0, seharusnya sekitar 1.",
    "Two hundred people. 46 from Japan. Greece, home of Ikaria, has 0 where Spain's rate would give about 2. Costa Rica, home of Nicoya, has 0 where about 1 would be expected."),
  source: t(l, "Sumber: daftar manusia tertua terverifikasi, seperti di studi ini. Angka harapan memakai tingkat Spanyol.", "Source: the list of verified oldest people, as in this study. Expected counts use Spain's rate."),
  unit: t(l, "Satu gambar = satu orang", "One picture = one person"),
  steps: [
    { text: t(l, "Dua ratus orang tertua di dunia yang umurnya sudah diperiksa dokumennya.", "The two hundred oldest people in the world whose ages were checked against documents."),
      groups: [{ n: 200, tone: "grey", label: t(l, "200 orang", "200 people") }] },
    { text: t(l, "46 di antaranya orang Jepang. Okinawa memang di Jepang, tapi Jepang secara keseluruhan juga berumur panjang.", "46 of them are Japanese. Okinawa is in Japan, but Japan as a whole lives long too."),
      groups: [{ n: 46, tone: "point", label: t(l, "Jepang 46", "Japan 46") }, { n: 154, tone: "grey", label: t(l, "Negara lain", "Other countries") }] },
    { text: t(l, "Garis putus-putus adalah orang yang seharusnya ada dari Yunani dan Kosta Rika kalau mereka seperti Spanyol. Kenyataannya tidak ada satu pun. Rumah Ikaria dan Nicoya tidak muncul di daftar yang diperiksa.", "The dashed outlines are the people Greece and Costa Rica should have if they matched Spain. In fact there are none. The homes of Ikaria and Nicoya do not appear on the checked list."),
      groups: [{ n: 46, tone: "point", label: t(l, "Jepang 46", "Japan 46") }, { n: 2, tone: "ghost", label: t(l, "Yunani: diharapkan 2, nyatanya 0", "Greece: 2 expected, 0 found") }, { n: 1, tone: "ghost", label: t(l, "Kosta Rika: diharapkan 1, nyatanya 0", "Costa Rica: 1 expected, 0 found") }, { n: 151, tone: "grey", label: t(l, "Negara lain", "Other countries") }] },
  ],
});

// 28 ── Cappuccino: minutes of a barista's work
const cappuccino = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "clock",
  cols: 10,
  title: t(l, "Berapa lama barista harus bekerja untuk membeli satu cappuccino yang ia buat?", "How long must a barista work to buy one cappuccino they make?"),
  alt: t(l,
    "Satu jam = 2 menit kerja. Australia 5 jam (10 menit), Italia 6 (12 menit), Indonesia 39 (78 menit, dengan rentang 46 sampai 130 menit).",
    "One clock = 2 minutes of work. Australia 5 clocks (10 minutes), Italy 6 (12 minutes), Indonesia 39 (78 minutes, range 46 to 130)."),
  source: t(l, "Sumber: Cappuccino Index, 87 negara, seperti di studi ini.", "Source: the Cappuccino Index, 87 countries, as in this study."),
  unit: t(l, "Satu jam = 2 menit kerja", "One clock = 2 minutes of work"),
  steps: [
    { text: t(l, "Australia: 10 menit kerja.", "Australia: 10 minutes of work."),
      groups: [{ n: 5, tone: "second", label: t(l, "Australia, 10 menit", "Australia, 10 minutes") }] },
    { text: t(l, "Italia, negara asal cappuccino: 12 menit.", "Italy, where the cappuccino comes from: 12 minutes."),
      groups: [{ n: 6, tone: "second", label: t(l, "Italia, 12 menit", "Italy, 12 minutes") }] },
    { text: t(l, "Indonesia: 78 menit. Harga cappuccinonya termasuk yang paling murah di survei, tapi upah baristanya jauh lebih murah lagi.", "Indonesia: 78 minutes. The cappuccino is among the cheapest in the survey, but the barista's wage is cheaper still."),
      groups: [{ n: 39, tone: "point", label: t(l, "Indonesia, 78 menit", "Indonesia, 78 minutes") }] },
  ],
});

// 29 ── London Marathon: forms, not feet
const london = (l: L): Scene => ({
  kind: "icons",
  world: "track",
  icon: "person",
  title: t(l, "Dari setiap 100 pendaftar undian London Marathon, berapa yang sampai garis finis?", "Of every 100 London Marathon ballot entrants, how many reach the finish?"),
  alt: t(l,
    "Seratus pendaftar. Pada 1990-an, sekitar 34 finis. Pada 2025, 7. Lalu 100 orang yang diterima pada 2019: 76 mulai berlari, 24 tidak datang.",
    "A hundred entrants. In the 1990s about 34 finished. In 2025, 7. Then 100 people accepted in 2019: 76 started, 24 did not turn up."),
  source: t(l, "Sumber: data undian dan hasil London Marathon, seperti di studi ini. Angka 2025 adalah batas atas.", "Source: London Marathon ballot and results data, as in this study. The 2025 figure is an upper bound."),
  unit: t(l, "Satu gambar = satu orang", "One picture = one person"),
  steps: [
    { text: t(l, "1990-an: dari 100 pendaftar, sekitar 34 akhirnya finis.", "1990s: of 100 entrants, about 34 ended up finishing."),
      groups: [{ n: 34, tone: "point", label: t(l, "Finis, sekitar 34", "Finished, about 34"), icon: "runner" }, { n: 66, tone: "grey", label: t(l, "Hanya mendaftar", "Only entered") }] },
    { text: t(l, "2025: tinggal 7. Pendaftar naik 67 kali lipat sejak awal, pelari finis hanya 9 kali lipat. Ledakannya ada di formulir.", "2025: just 7. Entrants grew 67-fold since the start, finishers only 9-fold. The boom is in the forms."),
      groups: [{ n: 7, tone: "point", label: t(l, "Finis, 7", "Finished, 7"), icon: "runner" }, { n: 93, tone: "grey", label: t(l, "Hanya mendaftar", "Only entered") }] },
    { text: t(l, "Bahkan yang sudah diterima tidak semua datang. Pada 2019, dari 100 yang diterima, 24 tidak muncul di garis start.", "Even those accepted do not all come. In 2019, of 100 accepted, 24 never reached the start line."),
      groups: [{ n: 76, tone: "second", label: t(l, "Mulai berlari", "Started"), icon: "runner" }, { n: 24, tone: "ghost", label: t(l, "Tidak datang, hampir 24%", "No-show, almost 24%") }] },
  ],
});

// 30 ── Passport: where the gap is
const passport = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "flag",
  cols: 14,
  title: t(l, "Paspor Indonesia tertinggal di mana? Hitung benderanya", "Where does Indonesia's passport fall behind? Count the flags"),
  alt: t(l,
    "Langkah pertama: dengan pendapatan Indonesia, paspor diperkirakan membuka sekitar 96 tujuan tanpa visa sebelumnya; kenyataannya 74. Langkah kedua: 98 tujuan yang wajib visa bagi Indonesia tetapi tidak bagi Malaysia: 29 Schengen, 11 Eropa lain, 20 wilayah seberang laut, 38 lainnya.",
    "Step one: at Indonesia's income, the passport would be expected to open about 96 destinations without a visa in advance; in fact 74. Step two: the 98 destinations that need a visa for Indonesia but not for Malaysia: 29 Schengen, 11 other European, 20 overseas territories, 38 others."),
  source: t(l, "Sumber: data akses visa dan pendapatan per orang, seperti di studi ini.", "Source: visa access data and income per person, as in this study."),
  unit: t(l, "Satu bendera = satu tujuan", "One flag = one destination"),
  steps: [
    { text: t(l, "Dengan pendapatan seperti Indonesia, paspor biasanya membuka sekitar 96 tujuan tanpa visa sebelumnya. Paspor kita membuka 74.", "At Indonesia's income, a passport usually opens about 96 destinations without a visa in advance. Ours opens 74."),
      groups: [{ n: 74, tone: "point", label: t(l, "Terbuka, 74", "Open, 74") }, { n: 22, tone: "ghost", label: t(l, "Kurang dari perkiraan, 22", "Short of the estimate, 22") }] },
    { text: t(l, "Lalu 98 tujuan yang wajib visa bagi kita tapi tidak bagi Malaysia. 60 di antaranya ada di Eropa atau wilayah seberang laut negara Eropa. Kuncinya satu: bebas visa Schengen.", "Then the 98 destinations that need a visa for us but not for Malaysia. 60 of them are in Europe or its overseas territories. The key is one deal: visa-free Schengen."),
      groups: [{ n: 29, tone: "point", label: t(l, "Schengen 29", "Schengen 29") }, { n: 11, tone: "second", label: t(l, "Eropa lain 11", "Other Europe 11") }, { n: 20, tone: "dark", label: t(l, "Wilayah seberang laut 20", "Overseas territories 20") }, { n: 38, tone: "grey", label: t(l, "Lainnya 38", "Others 38") }] },
  ],
});

// 31 ── Measles: the children who were missed
const measles = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "baby",
  title: t(l, "Dari setiap 100 anak, berapa yang mendapat dosis kedua vaksin campak?", "Of every 100 children, how many got the second measles dose?"),
  alt: t(l,
    "Seratus anak. 2019: 71 mendapat dosis kedua. 2021: 50; 21 anak terlewat saat pandemi.",
    "A hundred children. 2019: 71 got the second dose. 2021: 50; 21 children were missed during the pandemic."),
  source: t(l, "Sumber: cakupan imunisasi WHO dan UNICEF, laporan CDC, seperti di studi ini.", "Source: WHO and UNICEF immunisation coverage and a CDC report, as in this study."),
  unit: t(l, "Satu gambar = satu dari setiap 100 anak", "One picture = one in every 100 children"),
  steps: [
    { text: t(l, "2019: 71 dari 100 anak mendapat dosis kedua.", "2019: 71 of 100 children got the second dose."),
      groups: [{ n: 71, tone: "green", label: t(l, "Dosis kedua, 71%", "Second dose, 71%") }, { n: 29, tone: "grey", label: t(l, "Belum", "Not yet") }] },
    { text: t(l, "2021: 50. Posyandu tutup dan petugas dialihkan ke COVID. Dua tahun kemudian, kasus campak naik dari 1.822 ke 19.879.", "2021: 50. Health posts closed and staff moved to COVID. Two years later, measles cases rose from 1,822 to 19,879."),
      groups: [{ n: 50, tone: "green", label: t(l, "Dosis kedua, 50%", "Second dose, 50%") }, { n: 21, tone: "point", label: t(l, "Terlewat saat pandemi, 21", "Missed in the pandemic, 21") }, { n: 29, tone: "grey", label: t(l, "Belum", "Not yet") }] },
  ],
});

// 32 ── Fruity coffee: experts and beginners
const coffee = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "cup",
  title: t(l, "Seratus peminum kopi mencicipi empat kopi tanpa tahu mereknya. Siapa memilih kopi yang fruity?", "A hundred coffee drinkers taste four coffees blind. Who picks the fruity one?"),
  alt: t(l,
    "Seratus cangkir. Peserta dengan keahlian 1–3: 22 memilih kopi D yang fruity. Keahlian 8–10: 51. Semua kelompok menilai asamnya sama, 3,8 sampai 3,9 dari 5.",
    "A hundred cups. Tasters rating their expertise 1–3: 22 pick fruity coffee D. Expertise 8–10: 51. Every group rates its acidity the same, 3.8 to 3.9 out of 5."),
  source: t(l, "Sumber: uji rasa buta James Hoffmann dan Cometeer, 4.042 peserta, seperti di studi ini.", "Source: James Hoffmann and Cometeer's blind tasting, 4,042 tasters, as in this study."),
  unit: t(l, "Satu cangkir = satu dari setiap 100 peserta", "One cup = one in every 100 tasters"),
  steps: [
    { text: t(l, "Peminum kopi pemula: 22 dari 100 memilih kopi D, yang asam dan fruity.", "Beginners: 22 of 100 pick coffee D, the sour and fruity one."),
      groups: [{ n: 22, tone: "point", label: t(l, "Pilih kopi D, 22%", "Pick coffee D, 22%") }, { n: 78, tone: "grey", label: t(l, "Pilih kopi lain", "Pick another") }] },
    { text: t(l, "Para ahli: 51 dari 100. Padahal pemula merasakan asamnya sama jelasnya. Mereka hanya tidak menyukainya. Itu selera, bukan lidah yang belum terlatih.", "Experts: 51 of 100. Yet beginners taste the acidity just as clearly. They just do not like it. That is taste, not an untrained tongue."),
      groups: [{ n: 51, tone: "point", label: t(l, "Pilih kopi D, 51%", "Pick coffee D, 51%") }, { n: 49, tone: "grey", label: t(l, "Pilih kopi lain", "Pick another") }] },
  ],
});

// 33 ── Hockey: birth month
const hockey = (l: L): Scene => ({
  kind: "icons",
  world: "stadium",
  icon: "puck",
  title: t(l, "Seratus pemain NHL kelahiran Kanada. Kapan mereka lahir?", "A hundred Canadian-born NHL players. When were they born?"),
  alt: t(l,
    "Seratus keping. Kalau bulan lahir tidak berpengaruh, sekitar 24 lahir Januari–Maret dan 24 Oktober–Desember. Kenyataannya 31 lahir Januari–Maret dan 18 Oktober–Desember.",
    "A hundred pucks. If birth month did not matter, about 24 would be born January–March and 24 October–December. In fact 31 are born January–March and 18 October–December."),
  source: t(l, "Sumber: 3.696 pemain NHL kelahiran Kanada sejak 1950, seperti di studi ini.", "Source: 3,696 Canadian-born NHL players since 1950, as in this study."),
  unit: t(l, "Satu keping = satu dari setiap 100 pemain", "One puck = one in every 100 players"),
  steps: [
    { text: t(l, "Kalau yang dipilih murni bakat, setiap tiga bulan akan menyumbang sekitar 24 dari 100 pemain, sama seperti kelahiran di Kanada.", "If talent alone decided, each quarter of the year would give about 24 of 100 players, just like births in Canada."),
      groups: [{ n: 24, tone: "point", label: t(l, "Jan–Mar, sekitar 24", "Jan–Mar, about 24") }, { n: 52, tone: "grey", label: t(l, "Apr–Sep", "Apr–Sep") }, { n: 24, tone: "second", label: t(l, "Okt–Des, sekitar 24", "Oct–Dec, about 24") }] },
    { text: t(l, "Kenyataannya 31 lahir di awal tahun dan hanya 18 di akhir. Anak yang lahir Januari lebih besar saat seleksi tim usia muda. Yang lahir Desember tersaring sebelum sempat tumbuh.", "In fact 31 were born early in the year and only 18 late. A January child is bigger at youth team trials. A December child is cut before they can grow."),
      groups: [{ n: 31, tone: "point", label: t(l, "Jan–Mar, 31%", "Jan–Mar, 31%") }, { n: 51, tone: "grey", label: t(l, "Apr–Sep", "Apr–Sep") }, { n: 18, tone: "second", label: t(l, "Okt–Des, 18%", "Oct–Dec, 18%") }] },
  ],
});

// 34 ── Netflix: catalogue versus viewing
const netflix = (l: L): Scene => ({
  kind: "icons",
  world: "cinema",
  icon: "tv",
  title: t(l, "Seratus layar untuk katalog Netflix, lalu seratus layar untuk jam tontonannya", "A hundred screens for Netflix's catalogue, then a hundred for its viewing hours"),
  alt: t(l,
    "Langkah pertama: katalog 16.182 judul sebagai 100 layar: 1 untuk 1% judul teratas, 9 untuk 9% berikutnya, 40 untuk 40% berikutnya, 50 untuk separuh terbawah. Langkah kedua: jam tontonan sebagai 100 layar: 24, 41, 30 dan 5.",
    "Step one: the catalogue of 16,182 titles as 100 screens: 1 for the top 1% of titles, 9 for the next 9%, 40 for the next 40%, 50 for the bottom half. Step two: viewing hours as 100 screens: 24, 41, 30 and 5."),
  source: t(l, "Sumber: laporan tontonan Netflix Januari–Juni 2025, seperti di studi ini.", "Source: Netflix's engagement report for January–June 2025, as in this study."),
  unit: t(l, "Satu layar = 1%", "One screen = 1%"),
  steps: [
    { text: t(l, "Ini katalognya: 16.182 judul, dibagi dari yang paling banyak ditonton sampai yang paling sedikit.", "This is the catalogue: 16,182 titles, sorted from most watched to least."),
      groups: [{ n: 1, tone: "point", label: t(l, "1% teratas, 161 judul", "Top 1%, 161 titles") }, { n: 9, tone: "second", label: t(l, "9% berikutnya", "Next 9%") }, { n: 40, tone: "grey", label: t(l, "40% berikutnya", "Next 40%") }, { n: 50, tone: "dark", label: t(l, "Separuh terbawah", "Bottom half") }] },
    { text: t(l, "Ini jam tontonannya. 161 judul teratas mendapat 24 dari 100 jam. Separuh katalog hanya 5. Belasan ribu pilihan tidak membuat selera kita menyebar.", "This is the viewing. The top 161 titles get 24 of every 100 hours. Half the catalogue gets 5. Thousands of choices did not spread our taste."),
      groups: [{ n: 24, tone: "point", label: t(l, "1% teratas, 24%", "Top 1%, 24%") }, { n: 41, tone: "second", label: t(l, "9% berikutnya, 41%", "Next 9%, 41%") }, { n: 30, tone: "grey", label: t(l, "40% berikutnya, 30%", "Next 40%, 30%") }, { n: 5, tone: "dark", label: t(l, "Separuh terbawah, 5%", "Bottom half, 5%") }] },
  ],
});

// 35 ── Dark chocolate
const chocolate = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "star",
  title: t(l, "Dari setiap 100 batang cokelat, berapa yang dinilai bagus?", "Of every 100 chocolate bars, how many are rated good?"),
  alt: t(l,
    "Seratus batang. Kadar 66–69%: 53 dinilai 3,5 ke atas. Kadar 90–100%: 6. Kata pahit muncul di 89 dari 100 ulasan batang 90–100%.",
    "A hundred bars. 66–69% cocoa: 53 rated 3.5 or more. 90–100%: 6. The word bitter appears in 89 of every 100 reviews of 90–100% bars."),
  source: t(l, "Sumber: 2.530 ulasan Flavors of Cacao, seperti di studi ini. Kelompok 90–100% hanya 35 batang.", "Source: 2,530 Flavors of Cacao reviews, as in this study. The 90–100% group has only 35 bars."),
  unit: t(l, "Satu gambar = satu dari setiap 100 batang", "One picture = one in every 100 bars"),
  steps: [
    { text: t(l, "Kadar 66–69%: lebih dari separuh batang dinilai bagus.", "66–69% cocoa: more than half the bars are rated good."),
      groups: [{ n: 53, tone: "green", label: t(l, "Nilai 3,5 ke atas, 53%", "Rated 3.5+, 53%") }, { n: 47, tone: "grey", label: t(l, "Di bawahnya", "Below") }] },
    { text: t(l, "Kadar 90–100%: hanya 6. Makin pekat ternyata tidak makin enak.", "90–100% cocoa: only 6. Darker is not tastier."),
      groups: [{ n: 6, tone: "green", label: t(l, "Nilai 3,5 ke atas, 6%", "Rated 3.5+, 6%") }, { n: 94, tone: "grey", label: t(l, "Di bawahnya", "Below") }] },
    { text: t(l, "Dan kata yang paling sering dipakai pengulas untuk batang itu: pahit, di 89 dari 100 ulasan.", "And the word reviewers use most for those bars: bitter, in 89 of every 100 reviews."),
      groups: [{ n: 89, tone: "second", label: t(l, "Menyebut pahit, 89%", "Says bitter, 89%"), icon: "chat" }, { n: 11, tone: "grey", label: t(l, "Tidak", "Does not"), icon: "chat" }] },
  ],
});

// 36 ── Number-one songs: the fade-out vanished first
const songs = (l: L): Scene => ({
  kind: "icons",
  icon: "music",
  title: t(l, "Dari setiap 100 lagu nomor 1 Billboard, berapa yang ditutup dengan fade-out?", "Of every 100 Billboard number-one songs, how many end with a fade-out?"),
  alt: t(l,
    "Seratus not. 1975–1984: 73 lagu ditutup fade-out. 1995–2004: 54. 2005–2013, sebelum TikTok: 15. Lagu di bawah 3 menit: 6 pada 2014–2018, 29 pada 2019–2024.",
    "A hundred notes. 1975–1984: 73 songs end with a fade-out. 1995–2004: 54. 2005–2013, before TikTok: 15. Songs under 3 minutes: 6 in 2014–2018, 29 in 2019–2024."),
  source: t(l, "Sumber: 1.176 lagu nomor 1 Billboard Hot 100, seperti di studi ini.", "Source: 1,176 Billboard Hot 100 number-one songs, as in this study."),
  unit: t(l, "Satu not = satu dari setiap 100 lagu", "One note = one in every 100 songs"),
  steps: [
    { text: t(l, "1975–1984: hampir tiga perempat lagu nomor 1 memudar pelan di akhir.", "1975–1984: almost three quarters of number-one songs fade slowly at the end."),
      groups: [{ n: 73, tone: "point", label: t(l, "Fade-out, 73%", "Fade-out, 73%") }, { n: 27, tone: "grey", label: t(l, "Berhenti tegas", "Hard ending") }] },
    { text: t(l, "1995–2004: tinggal separuh lebih sedikit.", "1995–2004: just over half."),
      groups: [{ n: 54, tone: "point", label: t(l, "Fade-out, 54%", "Fade-out, 54%") }, { n: 46, tone: "grey", label: t(l, "Berhenti tegas", "Hard ending") }] },
    { text: t(l, "2005–2013: 15. Perubahan paling tajam terjadi satu dekade sebelum TikTok, dan tidak pernah kembali.", "2005–2013: 15. The sharpest change came a decade before TikTok, and it never came back."),
      groups: [{ n: 15, tone: "point", label: t(l, "Fade-out, 15%", "Fade-out, 15%") }, { n: 85, tone: "grey", label: t(l, "Berhenti tegas", "Hard ending") }] },
    { text: t(l, "Baru di era TikTok lagunya ikut pendek: lagu di bawah 3 menit naik dari 6 menjadi 29 dari 100.", "Only in the TikTok era did songs get short: those under 3 minutes went from 6 to 29 in 100."),
      groups: [{ n: 29, tone: "second", label: t(l, "Di bawah 3 menit, 2019–2024: 29%", "Under 3 minutes, 2019–2024: 29%"), icon: "clock" }, { n: 71, tone: "grey", label: t(l, "Lebih panjang", "Longer"), icon: "clock" }] },
  ],
});

// 37 ── Women's Super League: the quiet matches disappeared
const wsl = (l: L): Scene => ({
  kind: "icons",
  world: "stadium",
  icon: "ball",
  title: t(l, "Dari setiap 100 laga liga perempuan Inggris, berapa yang ditonton kurang dari 1.000 orang?", "Of every 100 Women's Super League matches, how many drew fewer than 1,000 fans?"),
  alt: t(l,
    "Seratus bola. 2017–18: 72 laga sepi di bawah 1.000 penonton. 2021–22: 33. 2023–24: 4.",
    "A hundred balls. 2017–18: 72 quiet matches under 1,000 fans. 2021–22: 33. 2023–24: 4."),
  source: t(l, "Sumber: data penonton liga sepak bola perempuan Inggris, seperti di studi ini.", "Source: Women's Super League attendance data, as in this study."),
  unit: t(l, "Satu bola = satu dari setiap 100 laga", "One ball = one in every 100 matches"),
  steps: [
    { text: t(l, "2017–18: hampir tiga perempat laga ditonton kurang dari 1.000 orang.", "2017–18: almost three quarters of matches drew fewer than 1,000."),
      groups: [{ n: 72, tone: "grey", label: t(l, "Di bawah 1.000, 72%", "Under 1,000, 72%") }, { n: 28, tone: "point", label: t(l, "1.000 ke atas", "1,000 or more") }] },
    { text: t(l, "2021–22: sepertiga.", "2021–22: a third."),
      groups: [{ n: 33, tone: "grey", label: t(l, "Di bawah 1.000, 33%", "Under 1,000, 33%") }, { n: 67, tone: "point", label: t(l, "1.000 ke atas", "1,000 or more") }] },
    { text: t(l, "2023–24: hanya 4. Ini bukan cuma laga final yang penuh. Laga biasa pun ramai.", "2023–24: only 4. This is not just the big finals filling up. Ordinary matches got busy too."),
      groups: [{ n: 4, tone: "grey", label: t(l, "Di bawah 1.000, 4%", "Under 1,000, 4%") }, { n: 96, tone: "point", label: t(l, "1.000 ke atas", "1,000 or more") }] },
  ],
});

// 38 ── Green cities
const green = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "tree",
  title: t(l, "Seratus petak lahan kota. Lihat berapa yang masih hijau", "A hundred plots of city land. See how many are still green"),
  alt: t(l,
    "Seratus petak. Median 15 kota Indonesia: 35 petak hijau pada 1990, 19 pada 2020. Cirebon: 51 pada 1990, 15 pada 2020.",
    "A hundred plots. Median of 15 Indonesian cities: 35 green plots in 1990, 19 in 2020. Cirebon: 51 in 1990, 15 in 2020."),
  source: t(l, "Sumber: data satelit UN-Habitat, seperti di studi ini.", "Source: UN-Habitat satellite data, as in this study."),
  unit: t(l, "Satu pohon = 1% lahan kota", "One tree = 1% of city land"),
  steps: [
    { text: t(l, "1990, median 15 kota Indonesia: 35 dari 100 petak tertutup tumbuhan.", "1990, median of 15 Indonesian cities: 35 of 100 plots covered in plants."),
      groups: [{ n: 35, tone: "green", label: t(l, "Hijau, 35%", "Green, 35%") }, { n: 65, tone: "grey", label: t(l, "Bangunan dan lainnya", "Buildings and other") }] },
    { text: t(l, "2020: tinggal 19. Garis putus-putus adalah hijau yang hilang. Kota dunia pada umumnya hanya kehilangan 1,7 poin.", "2020: just 19. The dashed outlines are the green that went. Cities worldwide typically lost 1.7 points."),
      groups: [{ n: 19, tone: "green", label: t(l, "Hijau, 19%", "Green, 19%") }, { n: 16, tone: "ghost", label: t(l, "Hilang sejak 1990", "Lost since 1990") }, { n: 65, tone: "grey", label: t(l, "Bangunan dan lainnya", "Buildings and other") }] },
    { text: t(l, "Cirebon, 1990: lebih dari separuh lahannya hijau.", "Cirebon, 1990: more than half its land was green."),
      groups: [{ n: 51, tone: "green", label: t(l, "Hijau, 51%", "Green, 51%") }, { n: 49, tone: "grey", label: t(l, "Bangunan dan lainnya", "Buildings and other") }] },
    { text: t(l, "Cirebon, 2020: 15. Kota kita tidak gersang dari sananya. Hijaunya hilang dalam satu generasi.", "Cirebon, 2020: 15. Our cities were not born barren. The green went within one generation."),
      groups: [{ n: 15, tone: "green", label: t(l, "Hijau, 15%", "Green, 15%") }, { n: 36, tone: "ghost", label: t(l, "Hilang sejak 1990", "Lost since 1990") }, { n: 49, tone: "grey", label: t(l, "Bangunan dan lainnya", "Buildings and other") }] },
  ],
});

// 39 ── IELTS: rank among 40 countries
const ielts = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "flag",
  cols: 10,
  title: t(l, "Empat puluh negara diurutkan dari skor IELTS tertinggi. Temukan Indonesia", "Forty countries ranked by IELTS score. Find Indonesia"),
  alt: t(l,
    "Empat puluh bendera. Di listening, Indonesia di urutan 7. Di speaking, urutan 20.",
    "Forty flags. In listening, Indonesia ranks 7th. In speaking, 20th."),
  source: t(l, "Sumber: statistik IELTS Academic 2024–25, seperti di studi ini.", "Source: IELTS Academic statistics 2024–25, as in this study."),
  unit: t(l, "Satu bendera = satu negara", "One flag = one country"),
  steps: [
    { text: t(l, "Listening: Indonesia urutan 7 dari 40. Kita paham bahasa Inggris dengan baik.", "Listening: Indonesia ranks 7th of 40. We understand English well."),
      groups: [{ n: 6, tone: "grey", label: t(l, "Di atas Indonesia", "Above Indonesia") }, { n: 1, tone: "point", label: t(l, "Indonesia, urutan 7", "Indonesia, 7th") }, { n: 33, tone: "grey", label: t(l, "Di bawah", "Below") }] },
    { text: t(l, "Speaking: urutan 20. Jarak ini bertahan tiga tahun berturut-turut. Writing memang sulit bagi semua negara. Yang khas Indonesia adalah berbicara.", "Speaking: 20th. The gap has held for three years running. Writing is hard for every country. What is special to Indonesia is speaking."),
      groups: [{ n: 19, tone: "grey", label: t(l, "Di atas Indonesia", "Above Indonesia") }, { n: 1, tone: "point", label: t(l, "Indonesia, urutan 20", "Indonesia, 20th") }, { n: 20, tone: "grey", label: t(l, "Di bawah", "Below") }] },
  ],
});

export const SCENES_C: SceneSet = {
  "zona-biru-lebih-banyak-dijual-daripada-dibuktikan": both("/work/zona-biru/daftar-tertua.png", blue),
  "cappuccino-indonesia-murah-bagi-turis-mahal-bagi-baristanya": both("/work/cappuccino-barista/menit-kerja.png", cappuccino),
  "ledakan-maraton-lebih-ramai-di-formulir-daripada-di-garis-start": both("/work/london-marathon/peluang.png", london),
  "paspor-indonesia-lemah-bukan-hanya-karena-kita-belum-kaya": both("/work/paspor/98-tujuan.png", passport),
  "campak-kembali-karena-anak-yang-terlewat-saat-pandemi": both("/work/campak/cakupan.png", measles),
  "kopi-fruity-bukan-kopi-terbaik-hanya-favorit-para-ahli": both("/work/uji-rasa-kopi/asam-dan-suka.png", coffee),
  "bulan-lahir-ikut-memilih-siapa-yang-jadi-atlet-hoki": both("/work/hoki-bulan-lahir/bulan-lahir.png", hockey),
  "katalog-netflix-tidak-membuat-selera-kita-makin-beragam": both("/work/netflix-ekor-panjang/seratus-tontonan.png", netflix),
  "cokelat-makin-pekat-tidak-makin-enak": both("/work/cokelat-pekat/rapor.png", chocolate),
  "lagu-hit-tidak-dipendekkan-tiktok-pembukanya-yang-hilang-duluan": both("/work/lagu-hit-billboard/fade-out.png", songs),
  "penonton-sepak-bola-perempuan-inggris-bukan-sekadar-euforia": both("/work/penonton-wsl/kelompok.png", wsl),
  "kota-indonesia-tidak-gersang-dari-sananya-hijaunya-hilang-cepat": both("/work/kota-hijau/per-kota.png", green),
  "kita-paham-bahasa-inggris-lebih-baik-daripada-yang-kita-ucapkan": both("/work/ielts-bicara/peringkat.png", ielts),
};
