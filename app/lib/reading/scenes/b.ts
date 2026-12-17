// app/lib/reading/scenes/b.ts
// Scenes for studies 14–26: running shoes, the ledger, Citi Bike in the
// rain, 100-mile races, Olympic hosts, the national team, penalty
// shoot-outs, empty stadiums, Premier League spending, F1, Indonesia's
// Olympic medals, Everest and BPJS. Every number is one the study states.
import type { Scene } from "../types";
import type { SceneSet } from "./index";

type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);
const both = (url: string, make: (l: L) => Scene) => ({ id: { [url]: make("id") }, en: { [url]: make("en") } });

// 14 ── Running shoes: what is left of each sale
const shoes = (l: L): Scene => ({
  kind: "icons",
  world: "track",
  icon: "coin",
  title: t(l, "Dari setiap 100 rupiah sepatu yang terjual, berapa yang tersisa setelah biaya membuatnya?", "Of every 100 rupiah of shoes sold, how much is left after making them?"),
  alt: t(l,
    "Seratus koin per merek. Nike menyisakan 43 (margin kotor 42,9%), Deckers, pemilik Hoka, 58 (57,7%), dan On 63 (62,8%).",
    "A hundred coins per brand. Nike keeps 43 (gross margin 42.9%), Deckers, which owns Hoka, 58 (57.7%), and On 63 (62.8%)."),
  source: t(l, "Sumber: laporan tahunan Nike, Deckers dan On, tahun fiskal terakhir, seperti di studi ini.", "Source: Nike, Deckers and On annual reports, latest fiscal year, as in this study."),
  unit: t(l, "Satu koin = Rp 1 dari setiap Rp 100 penjualan", "One coin = Rp 1 of every Rp 100 of sales"),
  steps: [
    { text: t(l, "Nike: dari setiap 100 rupiah penjualan, 43 tersisa setelah biaya membuat dan mengirim sepatu.", "Nike: of every 100 rupiah of sales, 43 are left after making and shipping the shoes."),
      groups: [{ n: 43, tone: "point", label: t(l, "Tersisa 42,9%", "Kept 42.9%") }, { n: 57, tone: "grey", label: t(l, "Biaya barang", "Cost of goods") }] },
    { text: t(l, "Deckers, pemilik Hoka: 58.", "Deckers, which owns Hoka: 58."),
      groups: [{ n: 58, tone: "point", label: t(l, "Tersisa 57,7%", "Kept 57.7%") }, { n: 42, tone: "grey", label: t(l, "Biaya barang", "Cost of goods") }] },
    { text: t(l, "On: 63. Merek kecil yang tumbuh tujuh kali lipat sejak 2020 juga menyisakan uang jauh lebih banyak dari setiap pasang.", "On: 63. The small brands that grew sevenfold since 2020 also keep far more from every pair."),
      groups: [{ n: 63, tone: "green", label: t(l, "Tersisa 62,8%", "Kept 62.8%") }, { n: 37, tone: "grey", label: t(l, "Biaya barang", "Cost of goods") }] },
  ],
});

// 15 ── The ledger: same money, a different story
const ledger = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "coin",
  title: t(l, "Uang yang sama, dua cerita: daftar pengeluaran dan buku besar", "The same money, two stories: a spending list and a ledger"),
  alt: t(l,
    "Seratus koin untuk setiap 100 rupiah pendapatan Dita, tokoh rekaan, selama 24 bulan. Dibaca sebagai daftar pengeluaran, ia menabung 7,7%. Dibaca dengan buku besar, ia menabung 31,9%. Lalu 100 koin untuk naik turunnya pengeluaran bulanan: 79 dijelaskan tiga peristiwa besar yang jarang, 10 oleh makan di luar termasuk kopi.",
    "A hundred coins for every 100 rupiah Dita, a made-up persona, earned over 24 months. Read as a spending list, she saves 7.7%. Read as a ledger, 31.9%. Then 100 coins for the ups and downs of her monthly spending: 79 come from three rare big events, 10 from eating out, coffee included."),
  source: t(l, "Sumber: buku besar dua sisi sintetis untuk satu persona selama 24 bulan, dianalisis dengan SQL, seperti di studi ini. Angkanya tidak berlaku untuk orang sungguhan.", "Source: a synthetic double-entry ledger for one persona over 24 months, analysed with SQL, as in this study. The numbers do not describe a real person."),
  unit: t(l, "Satu gambar = 1%", "One picture = 1%"),
  steps: [
    { text: t(l, "Kalau semua uang yang keluar dari rekening dianggap belanja, Dita hanya menabung 8 dari setiap 100 rupiah.", "Count every rupiah that leaves the account as spending, and Dita saves only 8 of every 100."),
      groups: [{ n: 8, tone: "green", label: t(l, "Ditabung 7,7%", "Saved 7.7%") }, { n: 92, tone: "second", label: t(l, "Dianggap belanja", "Counted as spending") }] },
    { text: t(l, "Buku besar memisahkan uang yang cuma pindah tempat: isi dompet digital, bayar kartu kredit, dana darurat, reksa dana. Tabungannya ternyata 32 dari 100.", "A ledger separates money that only moved: wallet top-ups, card bills, the emergency fund, funds. Her savings turn out to be 32 in 100."),
      groups: [{ n: 32, tone: "green", label: t(l, "Ditabung 31,9%", "Saved 31.9%") }, { n: 68, tone: "second", label: t(l, "Beban sebenarnya", "Real expenses") }] },
    { text: t(l, "Lalu apa yang membuat satu bulan terasa boros? 79 dari setiap 100 bagian naik turunnya datang dari tiga peristiwa besar yang jarang. Kopi dan makan di luar hanya 10.", "So what makes a month feel wasteful? 79 of every 100 parts of the swing come from three rare big events. Coffee and eating out give 10."),
      groups: [{ n: 79, tone: "point", label: t(l, "Tiga peristiwa besar 78,6%", "Three big events 78.6%"), icon: "plane" }, { n: 10, tone: "second", label: t(l, "Makan di luar 10,3%", "Eating out 10.3%"), icon: "cup" }, { n: 11, tone: "grey", label: t(l, "Lainnya", "Other") }] },
  ],
});

// 16 ── Citi Bike: rain, not heat
const citibike = (l: L): Scene => ({
  kind: "icons",
  world: "road",
  icon: "bike",
  title: t(l, "Seratus perjalanan sepeda anggota Citi Bike. Lihat mana yang hilang saat hujan, dan mana yang hilang saat panas", "A hundred Citi Bike member rides. Watch which go missing in rain, and which in heat"),
  alt: t(l,
    "Seratus sepeda dibanding jam kering yang sama. Gerimis menghapus 25, hujan sedang 54, hujan lebat 69. Panas 32 °C hanya menghapus 7.",
    "A hundred bikes against a dry hour like it. Drizzle removes 25, moderate rain 54, heavy rain 69. Heat of 32 °C removes only 7."),
  source: t(l, "Sumber: 44,3 juta perjalanan Citi Bike 2024 dan cuaca setiap jam, model sendiri, seperti di studi ini. Angka untuk anggota.", "Source: 44.3 million Citi Bike trips in 2024 and hourly weather, my own model, as in this study. Figures for members."),
  unit: t(l, "Satu sepeda = 1% dari perjalanan anggota", "One bike = 1% of member rides"),
  steps: [
    { text: t(l, "Satu jam kering yang nyaman: seratus perjalanan anggota.", "A pleasant dry hour: a hundred member rides."),
      groups: [{ n: 100, tone: "point", label: t(l, "100 perjalanan", "100 rides") }] },
    { text: t(l, "Gerimis saja sudah menghapus seperempatnya.", "Drizzle alone wipes out a quarter."),
      groups: [{ n: 75, tone: "point", label: t(l, "Tetap jalan", "Still riding") }, { n: 25, tone: "ghost", label: t(l, "Hilang 25%", "Gone 25%") }] },
    { text: t(l, "Hujan lebat menghapus lebih dari dua pertiga.", "Heavy rain wipes out more than two thirds."),
      groups: [{ n: 31, tone: "point", label: t(l, "Tetap jalan", "Still riding") }, { n: 69, tone: "ghost", label: t(l, "Hilang 69%", "Gone 69%") }] },
    { text: t(l, "Sekarang panas 32 °C, alasan yang paling sering kita dengar. Hanya tujuh yang hilang. Orang New York tidak takut panas. Mereka takut basah.", "Now 32 °C heat, the excuse we hear most. Only seven go missing. New Yorkers are not afraid of heat. They are afraid of getting wet."),
      groups: [{ n: 93, tone: "second", label: t(l, "Tetap jalan", "Still riding") }, { n: 7, tone: "ghost", label: t(l, "Hilang 7%", "Gone 7%") }] },
  ],
});

// 17 ── 100 miles: the gap by position in the field
const ultra = (l: L): Scene => ({
  kind: "whatif",
  title: t(l, "Geser posisimu di barisan pelari: selisih perempuan dan laki-laki menyusut ke arah belakang", "Slide your place in the field: the gap between women and men shrinks toward the back"),
  alt: t(l,
    "Penggeser persentil finisher dari 5 (paling depan) sampai 95 (paling belakang). Selisih waktu perempuan dibanding laki-laki di persentil yang sama: 10,1% di persentil 5, 8,5% di persentil 10, 5,4% di median, 0,9% di persentil 90, 0,5% di persentil 95.",
    "A slider for finishing percentile from 5 (the front) to 95 (the back). How much slower women are than men at the same percentile: 10.1% at the 5th, 8.5% at the 10th, 5.4% at the median, 0.9% at the 90th, 0.5% at the 95th."),
  source: t(l, "Sumber: 111.865 finisher di 1.107 lomba 100 mil, 2012–2021, median 251 lomba, seperti di studi ini. Titik antara diperkirakan dengan garis lurus.", "Source: 111,865 finishers in 1,107 100-mile races, 2012–2021, median of 251 races, as in this study. Points between are straight-line estimates."),
  input: { label: t(l, "Posisimu: persentil finisher", "Your place: finishing percentile"), min: 5, max: 95, step: 5, start: 5, unit: "num0" },
  outputs: [
    { label: t(l, "Perempuan lebih lambat daripada laki-laki di posisi yang sama", "Women slower than men at the same place"), unit: "pct", tone: "second", max: 11,
      table: [[5, 10.1], [10, 8.5], [50, 5.4], [90, 0.9], [95, 0.5]] },
  ],
  say: [
    { upTo: 10, text: t(l, "Di barisan depan, perempuan masih {0} lebih lambat. Celahnya belum tertutup.", "At the front, women are still {0} slower. The gap has not closed.") },
    { upTo: 60, text: t(l, "Di tengah barisan, selisihnya {0}.", "In the middle of the field the gap is {0}.") },
    { upTo: 95, text: t(l, "Di belakang, selisihnya tinggal {0}. Bukan karena perempuan menyalip, tapi karena batas waktu menekan semua pelari ke garis yang sama.", "At the back it is only {0}. Not because women overtake, but because the cut-off squeezes everyone toward the same line.") },
  ],
});

// 18 ── Olympic hosts: more athletes, same rate
const hosts = (l: L): Scene => ({
  kind: "icons",
  world: "stadium",
  icon: "person",
  cols: 12,
  title: t(l, "Tuan rumah menang lebih banyak karena mengirim lebih banyak atlet, bukan karena atletnya lebih sering naik podium", "Hosts win more because they send more athletes, not because those athletes win more often"),
  alt: t(l,
    "Satu gambar = 10 atlet Indonesia di Asian Games. 2014: 19 gambar untuk 186 atlet, 2 berwarna medali (10,8 medali per 100 atlet). 2018 sebagai tuan rumah: 94 gambar untuk 938 atlet, 10 berwarna medali (10,4 per 100).",
    "One picture = 10 Indonesian athletes at the Asian Games. 2014: 19 pictures for 186 athletes, 2 in medal colour (10.8 medals per 100 athletes). 2018 as host: 94 pictures for 938 athletes, 10 in medal colour (10.4 per 100)."),
  source: t(l, "Sumber: data resmi Asian Games dan Olimpiade, seperti di studi ini. Dibulatkan ke 10 atlet terdekat.", "Source: official Asian Games and Olympic data, as in this study. Rounded to the nearest 10 athletes."),
  unit: t(l, "Satu gambar = 10 atlet", "One picture = 10 athletes"),
  steps: [
    { text: t(l, "Asian Games 2014: Indonesia mengirim 186 atlet dan meraih 10,8 medali untuk setiap 100 atlet.", "Asian Games 2014: Indonesia sent 186 athletes and won 10.8 medals per 100 of them."),
      groups: [{ n: 2, tone: "point", label: t(l, "Medali", "Medals"), icon: "medal" }, { n: 17, tone: "grey", label: t(l, "186 atlet", "186 athletes") }] },
    { text: t(l, "2018, sebagai tuan rumah: 938 atlet, lima kali lipat. Medali per 100 atlet: 10,4, hampir sama. Yang bertambah adalah kesempatan, bukan kehebatan.", "2018, as host: 938 athletes, five times as many. Medals per 100 athletes: 10.4, almost the same. What grew was the number of chances, not the skill."),
      groups: [{ n: 10, tone: "point", label: t(l, "Medali", "Medals"), icon: "medal" }, { n: 84, tone: "grey", label: t(l, "938 atlet", "938 athletes") }] },
  ],
});

// 19 ── The national team: one rung
const timnas = (l: L): Scene => ({
  kind: "icons",
  world: "stadium",
  icon: "ball",
  cols: 12,
  title: t(l, "Satu anak tangga per era: siapa yang bisa dikalahkan timnas", "One rung per era: who the national team can beat"),
  alt: t(l,
    "Bola mewakili laga. Melawan tim lebih lemah: 11 menang dari 24 pada 2015–2019, 18 dari 24 pada 2020–2023. Melawan tim kuat Asia pada 2024–2025: 1 menang, 2 seri, 10 kalah dari 13 laga.",
    "Balls stand for matches. Against weaker teams: 11 wins in 24 in 2015–2019, 18 in 24 in 2020–2023. Against strong Asian teams in 2024–2025: 1 win, 2 draws, 10 losses in 13."),
  source: t(l, "Sumber: hasil laga internasional dan rating Elo, seperti di studi ini.", "Source: international results and Elo ratings, as in this study."),
  unit: t(l, "Satu bola = satu laga", "One ball = one match"),
  steps: [
    { text: t(l, "2015–2019, melawan tim yang lebih lemah: menang 11 dari 24.", "2015–2019, against weaker teams: 11 wins in 24."),
      groups: [{ n: 11, tone: "green", label: t(l, "Menang", "Won") }, { n: 13, tone: "grey", label: t(l, "Seri atau kalah", "Drew or lost") }] },
    { text: t(l, "2020–2023, generasi lokal: menang 18 dari 24 melawan tim yang lebih lemah. Anak tangga pertama dinaiki sebelum era naturalisasi.", "2020–2023, the home-grown generation: 18 wins in 24 against weaker teams. The first rung was climbed before naturalisation."),
      groups: [{ n: 18, tone: "green", label: t(l, "Menang", "Won") }, { n: 6, tone: "grey", label: t(l, "Seri atau kalah", "Drew or lost") }] },
    { text: t(l, "2024–2025, melawan tim kuat Asia: menang sekali, seri dua kali, kalah sepuluh kali. Naturalisasi membeli satu anak tangga, bukan tiket.", "2024–2025, against strong Asian teams: one win, two draws, ten defeats. Naturalisation bought one rung, not a ticket."),
      groups: [{ n: 1, tone: "green", label: t(l, "Menang 1", "Won 1") }, { n: 2, tone: "dark", label: t(l, "Seri 2", "Drew 2") }, { n: 10, tone: "second", label: t(l, "Kalah 10", "Lost 10") }] },
  ],
});

// 20 ── Penalties: luck in small samples
const penalty = (l: L): Scene => ({
  kind: "sample",
  icon: "ball",
  title: t(l, "Lempar koinnya sendiri: berapa sering 50:50 terlihat seperti 60:40?", "Flip the coin yourself: how often does 50:50 look like 60:40?"),
  alt: t(l,
    "Simulasi adu penalti dengan peluang menang yang sama, 50%, untuk tim yang menendang pertama. Pembaca memilih 30, 129, 268 atau 2.000 adu penalti dan menjalankannya berulang. Dengan sampel kecil hasilnya melompat jauh dari 50%; dengan 2.000 hampir selalu dekat 50%.",
    "A simulation of shoot-outs where the team kicking first wins exactly 50% of the time. The reader picks 30, 129, 268 or 2,000 shoot-outs and runs it again and again. Small samples land far from 50%; at 2,000 they stay close."),
  source: t(l, "Simulasi di peramban dengan peluang 50%. Ukuran 129 dan 268 adalah jumlah adu penalti di studi 2010 dan di data saya.", "A simulation in your browser with a 50% chance. The sizes 129 and 268 are the shoot-outs in the 2010 study and in my data."),
  outcomes: [
    { label: t(l, "Penendang pertama menang", "First kicker wins"), p: 0.5, tone: "point" },
    { label: t(l, "Penendang kedua menang", "Second kicker wins"), p: 0.5, tone: "grey" },
  ],
  sizes: [30, 129, 268, 2000],
  truth: { value: 50, label: t(l, "50%, tanpa keuntungan", "50%, no edge") },
  range: [20, 80],
  explain: t(l,
    "Dengan 129 adu penalti, hasil seperti 55% atau 45% sering muncul dari keberuntungan saja, dan 60% sesekali. Untuk membuktikan keuntungan 55% dibutuhkan sekitar 783 adu penalti. Datanya hanya 268, dan sejak 2010 penendang pertama menang 47,7%.",
    "With 129 shoot-outs, 55% or 45% turns up often from luck alone, and 60% now and then. Proving a 55% edge takes about 783 shoot-outs. The data has 268, and since 2010 the first kicker has won 47.7%."),
});

// 21 ── Empty stadiums
const empty = (l: L): Scene => ({
  kind: "icons",
  world: "stadium",
  icon: "ball",
  title: t(l, "Seratus laga sebelum pandemi, seratus laga di stadion kosong", "A hundred matches before the pandemic, a hundred in empty stadiums"),
  alt: t(l,
    "Seratus laga di lima liga terbesar Eropa. Sebelum pandemi: tuan rumah menang 46, seri 24, tamu menang 30. Tanpa penonton: tuan rumah 40, seri 25, tamu 35.",
    "A hundred matches in Europe's top five leagues. Before the pandemic: home wins 46, draws 24, away wins 30. Without fans: home 40, draws 25, away 35."),
  source: t(l, "Sumber: hasil laga lima liga terbesar Eropa, termasuk 2.079 laga tanpa penonton, seperti di studi ini. Dibulatkan per laga.", "Source: results in Europe's top five leagues, including 2,079 matches without fans, as in this study. Rounded per match."),
  unit: t(l, "Satu bola = satu dari setiap 100 laga", "One ball = one in every 100 matches"),
  steps: [
    { text: t(l, "Sebelum pandemi: dari 100 laga, tuan rumah menang 46 dan tamu 30.", "Before the pandemic: of 100 matches, the home side won 46 and the visitors 30."),
      groups: [{ n: 46, tone: "point", label: t(l, "Tuan rumah 45,6%", "Home 45.6%") }, { n: 24, tone: "grey", label: t(l, "Seri", "Draw") }, { n: 30, tone: "second", label: t(l, "Tamu 29,5%", "Away 29.5%") }] },
    { text: t(l, "Stadion kosong. Tim yang sama, lapangan yang sama, perjalanan yang sama. Tuan rumah menang 40, tamu 35. Sekitar tiga perempat keuntungan kandang hilang bersama penonton.", "Empty stadiums. Same teams, same pitches, same travel. Home wins 40, away wins 35. About three quarters of home advantage left with the crowd."),
      groups: [{ n: 40, tone: "point", label: t(l, "Tuan rumah 39,5%", "Home 39.5%") }, { n: 25, tone: "grey", label: t(l, "Seri", "Draw") }, { n: 35, tone: "second", label: t(l, "Tamu 35,1%", "Away 35.1%") }] },
  ],
});

// 22 ── Premier League: the biggest spenders
const spend = (l: L): Scene => ({
  kind: "icons",
  world: "stadium",
  icon: "coin",
  cols: 12,
  title: t(l, "36 kali sebuah klub menjadi pembelanja terbesar. Berapa yang benar-benar naik?", "36 times a club was among the biggest spenders. How many actually went up?"),
  alt: t(l,
    "36 koin, satu per kasus klub yang menjadi tiga pembelanja bersih terbesar di musimnya, 2010–2023. 23 naik poinnya, 2 tetap, 11 turun.",
    "36 coins, one per case of a club among the season's three biggest net spenders, 2010–2023. 23 gained points, 2 stayed level, 11 fell."),
  source: t(l, "Sumber: 260 musim klub Liga Inggris 2010–2023, belanja bersih dan poin, seperti di studi ini.", "Source: 260 Premier League club seasons 2010–2023, net spending and points, as in this study."),
  unit: t(l, "Satu koin = satu musim pembelanja terbesar", "One coin = one biggest-spender season"),
  steps: [
    { text: t(l, "Sejak 2010, ada 36 kasus klub yang menjadi tiga pembelanja bersih terbesar di musimnya.", "Since 2010 there have been 36 cases of a club being among the season's three biggest net spenders."),
      groups: [{ n: 36, tone: "dark", label: t(l, "36 pembelanja terbesar", "36 biggest spenders") }] },
    { text: t(l, "23 naik poinnya, 2 tetap, dan 11 justru turun. Hampir satu dari tiga. Belanja musim itu hampir tidak meramalkan lompatan.", "23 gained points, 2 stayed level, and 11 fell. Almost one in three. That season's spending barely predicts a jump."),
      groups: [{ n: 23, tone: "green", label: t(l, "Naik 23", "Up 23") }, { n: 2, tone: "grey", label: t(l, "Tetap 2", "Level 2") }, { n: 11, tone: "second", label: t(l, "Turun 11", "Down 11") }] },
  ],
});

// 23 ── F1: Saturday decides Sunday
const f1 = (l: L): Scene => ({
  kind: "icons",
  world: "circuit",
  icon: "flag",
  title: t(l, "Start dari pole position: dulu satu dari empat menang, sekarang lebih dari separuh", "Starting on pole: once one in four won, now more than half"),
  alt: t(l,
    "Seratus balapan. Pada 1980-an, pembalap dari pole position menang 28. Pada 2020-an, 57.",
    "A hundred races. In the 1980s the driver on pole won 28. In the 2020s, 57."),
  source: t(l, "Sumber: 1.172 Grand Prix sejak 1950, seperti di studi ini.", "Source: 1,172 Grands Prix since 1950, as in this study."),
  unit: t(l, "Satu bendera = satu dari setiap 100 balapan", "One flag = one in every 100 races"),
  steps: [
    { text: t(l, "1980-an: dari 100 balapan, pembalap yang start paling depan menang 28 kali.", "1980s: of 100 races, the driver starting first won 28."),
      groups: [{ n: 28, tone: "point", label: t(l, "Menang dari pole 28%", "Won from pole 28%") }, { n: 72, tone: "grey", label: t(l, "Pemenang lain", "Someone else won") }] },
    { text: t(l, "2020-an: 57 kali. Mobil modern sulit menyalip, jadi hasil Sabtu makin menentukan hari Minggu. Anehnya, penonton di sirkuit naik dari 4,16 juta pada 2019 ke 6,7 juta pada 2025.", "2020s: 57. Modern cars struggle to overtake, so Saturday decides Sunday. Oddly, trackside crowds rose from 4.16 million in 2019 to 6.7 million in 2025."),
      groups: [{ n: 57, tone: "point", label: t(l, "Menang dari pole 57%", "Won from pole 57%") }, { n: 43, tone: "grey", label: t(l, "Pemenang lain", "Someone else won") }] },
  ],
});

// 24 ── Indonesia's medals: the pool is small
const pool = (l: L): Scene => ({
  kind: "icons",
  world: "stadium",
  icon: "medal",
  cols: 10,
  title: t(l, "Indonesia memancing di dua kolam kecil, padahal ikannya ada di kolam lain", "Indonesia fishes in two small ponds while the fish are elsewhere"),
  alt: t(l,
    "Langkah pertama: 40 medali Olimpiade Indonesia, 22 bulu tangkis, 16 angkat besi, 2 lainnya. Langkah kedua: medali yang dibagikan di Paris 2024, satu gambar untuk 5 medali: bulu tangkis 3 gambar (sekitar 15), angkat besi 6 (sekitar 30), empat cabang bela diri 43 (sekitar 216).",
    "Step one: Indonesia's 40 Olympic medals, 22 badminton, 16 weightlifting, 2 other. Step two: medals handed out in Paris 2024, one picture per 5: badminton 3 (about 15), weightlifting 6 (about 30), four combat sports 43 (about 216)."),
  source: t(l, "Sumber: data medali Olimpiade dan jadwal nomor Paris 2024, seperti di studi ini.", "Source: Olympic medal data and the Paris 2024 event list, as in this study."),
  // Each step says its own unit; this is the first one, for the type.
  unit: t(l, "Satu medali = satu medali Indonesia", "One medal = one of Indonesia's medals"),
  steps: [
    { text: t(l, "Semua 40 medali Olimpiade Indonesia. 38 datang dari bulu tangkis dan angkat besi.", "All 40 of Indonesia's Olympic medals. 38 came from badminton and weightlifting."),
      unit: t(l, "Satu medali = satu medali Indonesia", "One medal = one of Indonesia's medals"),
      groups: [{ n: 22, tone: "point", label: t(l, "Bulu tangkis 22", "Badminton 22") }, { n: 16, tone: "second", label: t(l, "Angkat besi 16", "Weightlifting 16") }, { n: 2, tone: "grey", label: t(l, "Lainnya 2", "Other 2") }] },
    { text: t(l, "Sekarang lihat berapa medali yang dibagikan di Paris. Satu gambar = 5 medali. Bulu tangkis dan angkat besi bersama-sama hanya sekitar 45. Empat cabang bela diri membagikan sekitar 216.", "Now see how many medals Paris handed out. One picture = 5 medals. Badminton and weightlifting together gave about 45. Four combat sports gave about 216."),
      unit: t(l, "Satu medali = 5 medali yang dibagikan di Paris 2024", "One medal = 5 medals handed out in Paris 2024"),
      groups: [{ n: 3, tone: "point", label: t(l, "Bulu tangkis ±15", "Badminton ±15") }, { n: 6, tone: "second", label: t(l, "Angkat besi ±30", "Weightlifting ±30") }, { n: 43, tone: "green", label: t(l, "Empat cabang bela diri ±216", "Four combat sports ±216") }] },
  ],
});

// 25 ── Everest: busier and safer
const everest = (l: L): Scene => ({
  kind: "icons",
  world: "mountain",
  icon: "person",
  title: t(l, "Dari setiap 100 pendaki Everest, dulu dan sekarang", "Of every 100 Everest climbers, then and now"),
  alt: t(l,
    "Seratus pendaki. 1990-an: sekitar 25 sampai puncak. Sejak 2000: sekitar 60. Kematian per 100 orang yang sampai puncak: sekitar 7 pada 1990-an, sekitar 1 sampai 1,5 sejak 2000.",
    "A hundred climbers. 1990s: about 25 reached the top. Since 2000: about 60. Deaths per 100 who reached the top: about 7 in the 1990s, about 1 to 1.5 since 2000."),
  source: t(l, "Sumber: Himalayan Database, seperti di studi ini. Angka dibulatkan.", "Source: the Himalayan Database, as in this study. Figures rounded."),
  unit: t(l, "Satu gambar = satu orang", "One picture = one person"),
  steps: [
    { text: t(l, "1990-an: dari 100 orang yang mencoba, sekitar seperempat sampai ke puncak.", "1990s: of 100 people who tried, about a quarter reached the top."),
      groups: [{ n: 25, tone: "point", label: t(l, "Sampai puncak", "Reached the top"), icon: "mountain" }, { n: 75, tone: "grey", label: t(l, "Turun sebelum puncak", "Turned back") }] },
    { text: t(l, "Sejak 2000: sekitar enam dari sepuluh. Gunungnya tiga kali lebih ramai, tapi lebih banyak yang berhasil.", "Since 2000: about six in ten. The mountain is three times busier, and more people make it."),
      groups: [{ n: 60, tone: "point", label: t(l, "Sampai puncak", "Reached the top"), icon: "mountain" }, { n: 40, tone: "grey", label: t(l, "Turun sebelum puncak", "Turned back") }] },
    { text: t(l, "Sekarang hitung yang tidak pulang. 1990-an: sekitar 7 kematian untuk setiap 100 orang yang sampai puncak.", "Now count those who did not come home. 1990s: about 7 deaths for every 100 who reached the top."),
      groups: [{ n: 7, tone: "second", label: t(l, "Meninggal, sekitar 7", "Died, about 7") }, { n: 93, tone: "grey", label: t(l, "100 orang di puncak", "100 at the top") }] },
    { text: t(l, "Sejak 2000: sekitar satu sampai satu setengah. Foto antrean itu nyata, tapi gunungnya justru makin aman.", "Since 2000: about one to one and a half. The queue photos are real, and the mountain got safer anyway."),
      groups: [{ n: 1, tone: "second", label: t(l, "Meninggal, sekitar 1–1,5", "Died, about 1–1.5") }, { n: 99, tone: "grey", label: t(l, "100 orang di puncak", "100 at the top") }] },
  ],
});

// 26 ── BPJS: who pays
const bpjs = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "coin",
  cols: 10,
  title: t(l, "Uang kesehatan setiap orang Indonesia, sebelum dan sesudah JKN", "Health money per Indonesian, before and after JKN"),
  alt: t(l,
    "Satu koin = 2 dolar per orang per tahun, harga tetap 2023. 2013: 26 koin dari kantong keluarga (52 dolar) dan 15 dari negara dan jaminan wajib (30 dolar). 2023: 21 dari kantong (41 dolar) dan 36 dari negara dan jaminan (71 dolar).",
    "One coin = 2 dollars per person per year, constant 2023 prices. 2013: 26 coins from household pockets (52 dollars) and 15 from the state and compulsory insurance (30 dollars). 2023: 21 from pockets (41 dollars) and 36 from the state and insurance (71 dollars)."),
  source: t(l, "Sumber: Global Health Expenditure Database WHO, seperti di studi ini. Dibulatkan ke 2 dolar terdekat.", "Source: WHO Global Health Expenditure Database, as in this study. Rounded to the nearest 2 dollars."),
  unit: t(l, "Satu koin = 2 dolar per orang per tahun", "One coin = 2 dollars per person per year"),
  steps: [
    { text: t(l, "2013, setahun sebelum JKN: setiap orang membayar 52 dolar setahun langsung dari kantong, dan negara serta jaminan wajib menambah 30.", "2013, a year before JKN: each person paid 52 dollars a year straight from their pocket, and the state and compulsory insurance added 30."),
      groups: [{ n: 26, tone: "second", label: t(l, "Dari kantong, 52 dolar", "From pocket, 52 dollars") }, { n: 15, tone: "point", label: t(l, "Negara dan jaminan, 30 dolar", "State and insurance, 30 dollars") }] },
    { text: t(l, "2023: dari kantong turun ke 41 dolar, dari negara dan jaminan naik ke 71. Dompet keluarga terselamatkan. Masalahnya sekarang: totalnya, 132 dolar, masih jauh di bawah Thailand dengan 327 dolar.", "2023: from pockets down to 41 dollars, from the state and insurance up to 71. Household wallets were saved. The problem now is the total, 132 dollars, far below Thailand's 327."),
      groups: [{ n: 21, tone: "second", label: t(l, "Dari kantong, 41 dolar", "From pocket, 41 dollars") }, { n: 36, tone: "point", label: t(l, "Negara dan jaminan, 71 dolar", "State and insurance, 71 dollars") }] },
  ],
});

export const SCENES_B: SceneSet = {
  "perang-sepatu-lari-kenapa-hoka-dan-on-ada-di-kaki-semua-pelari": both("/work/running-shoes/growth-vs-margin.png", shoes),
  "berhenti-menghitung-kopi-catat-keuanganmu-seperti-perusahaan": both("/work/ledger/net-worth.png", ledger),
  "orang-new-york-tidak-takut-panas-mereka-takut-basah": both("/work/citibike-weather/rain-effect.png", citibike),
  "perempuan-belum-menyalip-laki-laki-di-lari-100-mil": both("/work/ultra-100-mil/gap-by-percentile.png", ultra),
  "tuan-rumah-olimpiade-menang-lewat-jumlah-atlet-bukan-lebih-hebat": both("/work/olimpiade-tuan-rumah/indonesia-asian-games.png", hosts),
  "naturalisasi-membeli-satu-anak-tangga-bukan-tiket-ke-piala-dunia": both("/work/timnas/tangga.png", timnas),
  "untung-menendang-pertama-di-adu-penalti-sudah-hilang": both("/work/adu-penalti/ukuran-sampel.png", penalty),
  "stadion-kosong-membuktikan-penonton-adalah-pemain-ke-12": both("/work/kandang/hasil.png", empty),
  "belanja-besar-di-liga-inggris-membeli-gengsi-bukan-lompatan": both("/work/belanja-liga-inggris/pembelanja-terbesar.png", spend),
  "f1-makin-mudah-ditebak-dan-penontonnya-justru-makin-banyak": both("/work/f1-mudah-ditebak/pole.png", f1),
  "medali-olimpiade-indonesia-terjebak-di-kolam-yang-terlalu-kecil": both("/work/medali-olimpiade/kolam-medali.png", pool),
  "everest-makin-ramai-tapi-justru-makin-aman": both("/work/everest/makin-aman.png", everest),
  "bpjs-menyelamatkan-dompet-masalahnya-kini-di-tempat-lain": both("/work/bpjs-dompet/per-orang.png", bpjs),
};
