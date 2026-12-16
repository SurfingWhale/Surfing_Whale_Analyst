// app/lib/reading/scenes/a.ts
// Scenes for the first thirteen studies: electricity, power plants, the
// rupiah, emissions, the Titanic, waiting, the achievement society, cafés,
// marathons, minimarkets, the commute, motorbikes and Korea's births. Every
// number is one the study's text, chart or existing story states.
import type { Scene } from "../types";
import type { SceneSet } from "./index";

type L = "id" | "en";
const t = (l: L, id: string, en: string) => (l === "id" ? id : en);
const both = (url: string, make: (l: L) => Scene) => ({ id: { [url]: make("id") }, en: { [url]: make("en") } });

// 1 ── Electricity: where each new unit came from
const elec = (l: L): Scene => ({
  kind: "icons",
  icon: "bolt",
  title: t(l, "Dari setiap 100 kWh listrik tambahan Indonesia sejak 2015, 81 datang dari batu bara", "Of every 100 kWh of new electricity in Indonesia since 2015, 81 came from coal"),
  alt: t(l,
    "Seratus petir mewakili listrik yang bertambah dari 2015 sampai 2024. Di Indonesia 81 dari batu bara, 1 dari surya dan angin, 18 dari sumber lain. Di dunia 18 dari batu bara dan 52 dari surya dan angin.",
    "A hundred bolts stand for the electricity added from 2015 to 2024. In Indonesia 81 came from coal, 1 from solar and wind, 18 from other sources. For the world, 18 from coal and 52 from solar and wind."),
  source: t(l, "Sumber: Ember dan Energy Institute, listrik tambahan 2015–2024, seperti di studi ini. Satu gambar = 1% dari tambahan.", "Source: Ember and the Energy Institute, electricity added 2015–2024, as in this study. One picture = 1% of the addition."),
  unit: t(l, "Satu petir = 1% dari listrik yang bertambah", "One bolt = 1% of the electricity added"),
  steps: [
    { text: t(l, "Indonesia menambah 128,3 TWh listrik setahun antara 2015 dan 2024. Coba tebak dari mana sebagian besar datangnya.", "Indonesia added 128.3 TWh a year of electricity between 2015 and 2024. Guess where most of it came from."),
      groups: [{ n: 100, tone: "grey", label: t(l, "128,3 TWh tambahan", "128.3 TWh added") }] },
    { text: t(l, "Delapan puluh satu dari setiap seratus datang dari batu bara. Surya dan angin hanya satu.", "Eighty-one in every hundred came from coal. Solar and wind gave one."),
      groups: [{ n: 81, tone: "dark", label: t(l, "Batu bara 80,9%", "Coal 80.9%") }, { n: 1, tone: "green", label: t(l, "Surya dan angin 1,4%", "Solar and wind 1.4%") }, { n: 18, tone: "grey", label: t(l, "Lainnya", "Other") }] },
    { text: t(l, "Dunia menambah listrik dengan cara yang hampir terbalik: separuh dari surya dan angin, kurang dari seperlima dari batu bara.", "The world added power almost the other way round: half from solar and wind, under a fifth from coal."),
      groups: [{ n: 18, tone: "dark", label: t(l, "Batu bara 18,1%", "Coal 18.1%") }, { n: 52, tone: "green", label: t(l, "Surya dan angin 51,5%", "Solar and wind 51.5%") }, { n: 30, tone: "grey", label: t(l, "Lainnya", "Other") }] },
  ],
});

// 1b ── Electricity: the whole system, moving. Plants on the left, SUTET
// towers across the middle, a city on the right; pulses of current run
// along the lines, one colour per source, in proportion to the study's
// shares, and there are more pulses as generation grows (about 36 for
// 371.5 TWh).
const elecGrid = (l: L): Scene => {
  const coal = t(l, "Batu bara", "Coal");
  const fossil = t(l, "Gas dan minyak", "Gas and oil");
  const renew = t(l, "Terbarukan", "Renewables");
  return {
    kind: "grid",
    title: t(l, "Listrik Indonesia hampir empat kali lipat sejak 2000, dan makin banyak yang lewat kabel datang dari batu bara", "Indonesia's electricity nearly quadrupled since 2000, and more and more of what runs down the wires comes from coal"),
    alt: t(l,
      "Gambar isometrik: pembangkit di kiri, menara SUTET di tengah, kota di kanan. Titik cahaya mengalir di kabel, warnanya menurut sumber. Tahun 2000 98 TWh dengan batu bara 34,7%, 2015 243,3 TWh dengan batu bara 51,2%, 2024 371,5 TWh dengan batu bara 61,5%. Dari 128,3 TWh yang bertambah sejak 2015, 80,9% dari batu bara.",
      "Isometric picture: power plants on the left, SUTET high-voltage towers in the middle, a city on the right. Dots of light run along the cables, coloured by source. In 2000, 98 TWh with coal at 34.7%; in 2015, 243.3 TWh with coal at 51.2%; in 2024, 371.5 TWh with coal at 61.5%. Of the 128.3 TWh added since 2015, 80.9% came from coal."),
    source: t(l, "Sumber: Ember dan Energy Institute, seperti di studi ini. Jumlah titik mengikuti TWh, warnanya mengikuti bagian tiap sumber. Ilustrasi digambar sendiri.", "Source: Ember and the Energy Institute, as in this study. The number of dots follows TWh and their colours follow each source's share. Illustration drawn for this site."),
    labels: {
      coal: t(l, "PLTU batu bara", "Coal plant"),
      fossil: t(l, "Gas & minyak", "Gas & oil"),
      renew: t(l, "PLTA & panas bumi", "Hydro & geothermal"),
      solar: t(l, "Surya", "Solar"),
      line: "SUTET",
      city: t(l, "Kota", "City"),
    },
    steps: [
      { year: "2000", total: "98 TWh",
        text: t(l, "Tahun 2000 Indonesia membangkitkan 98 TWh. Batu bara baru sepertiganya (34,7%). Energi terbarukan memberi 20,0%, dan sisanya gas dan minyak.", "In 2000 Indonesia generated 98 TWh. Coal was only a third of it (34.7%). Renewables gave 20.0%, and the rest was gas and oil."),
        flows: { coal: 34.7, fossil: 45.3, renew: 20.0 }, pulses: 10, coalUnits: 1, smoke: 2, cityStep: 0, lit: 0.26,
        legend: [{ label: t(l, `${coal} 34,7%`, `${coal} 34.7%`), src: "coal" }, { label: fossil, src: "fossil" }, { label: t(l, `${renew} 20,0%`, `${renew} 20.0%`), src: "renew" }] },
      { year: "2015", total: t(l, "243,3 TWh", "243.3 TWh"),
        text: t(l, "Lima belas tahun kemudian listriknya sudah 243,3 TWh. Lampu kota makin banyak yang menyala, dan separuh arusnya kini dari batu bara (51,2%).", "Fifteen years later it was 243.3 TWh. More of the city is lit, and half the current now comes from coal (51.2%)."),
        flows: { coal: 51.2, fossil: 35.0, renew: 13.8 }, pulses: 24, coalUnits: 2, smoke: 4, cityStep: 1, lit: 0.65,
        legend: [{ label: t(l, `${coal} 51,2%`, `${coal} 51.2%`), src: "coal" }, { label: fossil, src: "fossil" }, { label: t(l, `${renew} 13,8%`, `${renew} 13.8%`), src: "renew" }] },
      { year: "2024", total: t(l, "371,5 TWh", "371.5 TWh"), camera: "city", dimFossil: true,
        text: t(l, "Tahun 2024: 371,5 TWh, hampir empat kali tahun 2000. Batu bara memberi 61,5%. Surya dan angin baru 0,5%, terlalu kecil untuk satu titik pun di gambar ini.", "In 2024: 371.5 TWh, almost four times 2000. Coal gave 61.5%. Solar and wind were just 0.5%, too small for even one dot in this picture."),
        flows: { coal: 61.5, fossil: 20.4, renew: 17.6, solar: 0.5 }, pulses: 36, coalUnits: 3, smoke: 5, cityStep: 2, lit: 1,
        legend: [{ label: t(l, `${coal} 61,5%`, `${coal} 61.5%`), src: "coal" }, { label: fossil, src: "fossil" }, { label: t(l, `${renew} 18,1%`, `${renew} 18.1%`), src: "renew" }] },
      { year: "2015 → 2024", total: t(l, "+128,3 TWh", "+128.3 TWh"), camera: "coal", dimFossil: true,
        text: t(l, "Sekarang lihat hanya yang baru. Titik abu-abu adalah listrik yang sudah ada di 2015. Dari 128,3 TWh tambahan, 103,8 TWh (80,9%) dari batu bara. Minyak turun 23,8 TWh, surya dan angin cuma naik 1,8 TWh.", "Now look only at what's new. Grey dots are the power that already existed in 2015. Of the 128.3 TWh added, 103.8 TWh (80.9%) came from coal. Oil fell by 23.8 TWh; solar and wind rose by just 1.8 TWh."),
        flows: { coal: 80.9, renew: 19.1 }, pulses: 12, base: { coal: 51.2, fossil: 35.0, renew: 13.8 }, basePulses: 24,
        coalUnits: 3, smoke: 6, cityStep: 2, lit: 1,
        legend: [{ label: t(l, "Sudah ada di 2015", "Already there in 2015"), src: "ghost" }, { label: t(l, "Tambahan dari batu bara 80,9%", "Added from coal 80.9%"), src: "coal" }, { label: t(l, "Tambahan dari sumber lain", "Added from other sources"), src: "renew" }] },
    ],
  };
};

// 2 ── Power plants: thirteen at one wrong point. The plants stand on the
// islands; thirteen pile up on one spot in Sulawesi, then five walk to the
// islands their names point to (the study names them: Kaur and Keramasan in
// Sumatra, Tabalong and Sanggau in Kalimantan, Kupang in East Nusa Tenggara).
const plants = (l: L): Scene => {
  const java = { n: 81, tone: "point" as const, zone: "java", label: t(l, "Jawa: 81 pembangkit, 75,0% kapasitas", "Java: 81 plants, 75.0% of capacity") };
  const others = { n: 84, tone: "point" as const, zone: "others", pin: false, label: t(l, "Pulau lain", "Other islands") };
  return {
    kind: "icons",
    icon: "factory",
    world: "islands",
    title: t(l, "178 pembangkit di daftar. Tiga belas di antaranya tercatat di satu titik yang sama, dan titik itu salah", "178 plants on the list. Thirteen of them sit at one point, and that point is wrong"),
    alt: t(l,
      "Peta kepulauan Indonesia dengan 178 pabrik kecil, satu per pembangkit. 81 berdiri di Jawa. Tiga belas menumpuk di satu titik di Sulawesi Selatan, koordinat PLTA Balambano, dengan total 451 MW. Lima kemudian pindah ke pulau yang ditunjuk namanya: dua ke Sumatra, dua ke Kalimantan, satu ke Nusa Tenggara Timur. Delapan dengan 122 MW tetap menumpuk tanpa tempat.",
      "A map of the Indonesian islands with 178 small factories, one per plant. 81 stand on Java. Thirteen pile up on one spot in South Sulawesi, the coordinates of the Balambano hydro plant, 451 MW together. Five then move to the islands their names point to: two to Sumatra, two to Kalimantan, one to East Nusa Tenggara. Eight, with 122 MW, stay piled up with no place."),
    source: t(l, "Sumber: WRI Global Power Plant Database v1.3.0 (2021); pemeriksaan lokasi sendiri. Letak di gambar hanya kira-kira.", "Source: WRI Global Power Plant Database v1.3.0 (2021); my own location check. Positions in the picture are rough."),
    unit: t(l, "Satu pabrik = satu pembangkit", "One factory = one plant"),
    steps: [
      { text: t(l, "Daftar publik WRI mencatat 178 pembangkit listrik di Indonesia, lengkap dengan koordinatnya. Jawa memegang 81 pembangkit dan 75,0% kapasitas. Coba lihat Sulawesi: ada yang aneh di sana.", "The WRI public list has 178 Indonesian power plants, each with coordinates. Java holds 81 plants and 75.0% of capacity. Look at Sulawesi: something there is odd."),
        groups: [java, others, { n: 13, tone: "point", zone: "balambano", stack: true, pin: false, label: "" }] },
      { text: t(l, "Tiga belas pembangkit berbagi koordinat yang persis sama dengan PLTA Balambano. Di peta mereka tampak seperti satu pabrik. Tidak satu pun dari mereka adalah Balambano.", "Thirteen plants share the exact coordinates of the Balambano hydro plant. On a map they look like one factory. None of them is Balambano."),
        groups: [java, others, { n: 13, tone: "second", zone: "balambano", stack: true, label: t(l, "13 di satu titik yang salah, 451 MW", "13 at one wrong point, 451 MW") }] },
      { text: t(l, "Lima bisa saya tempatkan menurut nama tempatnya: dua ke Sumatra, dua ke Kalimantan, satu ke Kupang. Delapan, 122 MW, tetap menumpuk, karena saya tidak mau menebak.", "Five I could place by their names: two to Sumatra, two to Kalimantan, one to Kupang. Eight, 122 MW, stay piled up, because I would not guess."),
        groups: [
          java,
          others,
          { n: 2, tone: "green", zone: "sumatra", pin: false, label: t(l, "5 ditempatkan menurut nama", "5 placed by name") },
          { n: 2, tone: "green", zone: "kalimantan", pin: false, label: "" },
          { n: 1, tone: "green", zone: "nusa", pin: false, label: "" },
          { n: 8, tone: "ghost", zone: "balambano", stack: true, label: t(l, "8 tanpa tempat, 122 MW", "8 with no place, 122 MW") },
        ] },
    ],
  };
};

// 3 ── A million rupiah, year by year
const rupiah = (l: L): Scene => ({
  kind: "whatif",
  title: t(l, "Geser tahunnya dan lihat sejuta rupiah dari tahun 2000 menyusut", "Slide the year and watch a million rupiah from 2000 shrink"),
  alt: t(l,
    "Penggeser tahun dari 2000 sampai 2025. Nilai Rp 1 juta tahun 2000 dalam harga tahun itu: Rp 1.000.000 pada 2000, sekitar Rp 500.000 pada 2008, Rp 440.160 pada 2010, Rp 285.672 pada 2020 dan Rp 250.025 pada 2025.",
    "A year slider from 2000 to 2025. What Rp 1 million from 2000 buys in that year: Rp 1,000,000 in 2000, about Rp 500,000 in 2008, Rp 440,160 in 2010, Rp 285,672 in 2020 and Rp 250,025 in 2025."),
  source: t(l, "Sumber: indeks harga konsumen Bank Dunia untuk Indonesia, seperti di studi ini. Tahun di antara titik yang diketahui diperkirakan dengan garis lurus.", "Source: World Bank consumer price index for Indonesia, as in this study. Years between the known points are estimated with straight lines."),
  input: { label: t(l, "Tahun", "Year"), min: 2000, max: 2025, step: 1, start: 2010, unit: "yr" },
  outputs: [
    { label: t(l, "Daya beli Rp 1 juta dari tahun 2000", "What Rp 1 million from 2000 buys"), unit: "rupiah", max: 1_000_000,
      table: [[2000, 1_000_000], [2008, 500_000], [2010, 440_160], [2020, 285_672], [2025, 250_025]] },
    { label: t(l, "Harga dibanding tahun 2000", "Prices against 2000"), unit: "times", tone: "second", max: 4,
      table: [[2000, 1], [2008, 2], [2010, 2.27], [2020, 3.5], [2025, 4]] },
  ],
  say: [
    { upTo: 2000, text: t(l, "Di tahun 2000, sejuta rupiah ya sejuta rupiah. Sekarang geser ke kanan.", "In 2000 a million rupiah is a million rupiah. Now slide right.") },
    { upTo: 2008, text: t(l, "Pada {x}, uang yang sama tinggal membeli sekitar {0}. Separuh daya belinya hilang dalam delapan tahun pertama.", "By {x} the same money buys about {0}. Half its power went in the first eight years.") },
    { upTo: 2019, text: t(l, "Pada {x}, harga sudah sekitar {1}. Angka di amplopnya tidak berubah, isinya yang menyusut.", "By {x} prices are about {1}. The number on the envelope never changed; what it buys did.") },
    { upTo: 2025, text: t(l, "Pada {x}, sejuta rupiah tahun 2000 hanya membeli sekitar {0}. Kerusakan terbesar terjadi sebelum 2010.", "By {x}, a million rupiah from 2000 buys about {0}. Most of the damage came before 2010.") },
  ],
});

// 4 ── Emissions: the fire year and after
const co2 = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "cloud",
  title: t(l, "Total CO₂ Indonesia turun hampir separuh sejak 2015, padahal asap dari bahan bakar fosil terus naik", "Indonesia's total CO₂ fell by almost half after 2015, while fossil smoke kept rising"),
  alt: t(l,
    "Awan, masing-masing 50 juta ton CO₂. Pada 2015: 35 awan dari lahan dan 11 dari bahan bakar fosil, total 2.314 juta ton. Pada 2025: 9 dari lahan dan 16 dari fosil, total 1.291 juta ton; 21 awan hilang.",
    "Clouds of 50 million tonnes of CO₂ each. In 2015: 35 from land and 11 from fossil fuels, 2,314 million tonnes in all. In 2025: 9 from land and 16 from fossil fuels, 1,291 million tonnes; 21 clouds gone."),
  source: t(l, "Sumber: Global Carbon Budget, CO₂ fosil dan perkiraan CO₂ dari lahan, seperti di studi ini. Dibulatkan ke 50 juta ton terdekat.", "Source: Global Carbon Budget, fossil CO₂ and estimated land-use CO₂, as in this study. Rounded to the nearest 50 million tonnes."),
  unit: t(l, "Satu awan = 50 juta ton CO₂", "One cloud = 50 million tonnes of CO₂"),
  steps: [
    { text: t(l, "2015 adalah tahun kebakaran hutan dan lahan. Indonesia melepas 2.314 juta ton CO₂, kebanyakan dari lahan yang terbakar.", "2015 was the year of the forest fires. Indonesia released 2,314 million tonnes of CO₂, most of it from burning land."),
      groups: [{ n: 35, tone: "second", label: t(l, "Dari lahan", "From land") }, { n: 11, tone: "dark", label: t(l, "Dari bahan bakar fosil", "From fossil fuels") }] },
    { text: t(l, "Sepuluh tahun kemudian totalnya tinggal 1.291 juta ton. Awan dari lahan menyusut jauh.", "Ten years later the total is 1,291 million tonnes. The land clouds shrank a lot."),
      groups: [{ n: 9, tone: "second", label: t(l, "Dari lahan", "From land") }, { n: 16, tone: "dark", label: t(l, "Dari bahan bakar fosil", "From fossil fuels") }, { n: 21, tone: "ghost", label: t(l, "Hilang sejak 2015", "Gone since 2015") }] },
    { text: t(l, "Tapi lihat awan gelapnya: emisi fosil justru naik separuh. Kabar baiknya datang dari hutan, bukan dari cerobong.", "But look at the dark clouds: fossil emissions rose by half. The good news came from the forests, not the chimneys."),
      groups: [{ n: 9, tone: "grey", label: t(l, "Dari lahan", "From land") }, { n: 16, tone: "dark", label: t(l, "Fosil: naik dari 11 ke 16 awan", "Fossil: up from 11 to 16 clouds") }] },
  ],
});

// 5 ── Titanic: the empty seats
const titanic = (l: L): Scene => ({
  kind: "icons",
  world: "ship",
  icon: "seat",
  cols: 12,
  title: t(l, "Kursi sekoci yang tidak diduduki siapa pun", "The lifeboat seats nobody sat in"),
  alt: t(l,
    "Satu gambar mewakili sekitar 10 kursi sekoci. Enam sekoci pertama: 37 kursi-gambar, 20 terisi menurut hitungan 1912 dan 16 menurut perkiraan modern. Semua 20 sekoci: 118 kursi-gambar, 71 terisi oleh 711 orang yang selamat, 47 kosong untuk 467 kursi.",
    "One picture is about 10 lifeboat seats. The first six boats: 37 seat-pictures, 20 filled by the 1912 count and 16 by modern estimates. All 20 boats: 118 seat-pictures, 71 filled by the 711 saved, 47 empty for 467 seats."),
  source: t(l, "Sumber: penyelidikan Inggris 1912 dan Encyclopedia Titanica, seperti di studi ini. Dibulatkan ke 10 kursi terdekat.", "Source: the 1912 British inquiry and Encyclopedia Titanica, as in this study. Rounded to the nearest 10 seats."),
  unit: t(l, "Satu gambar = sekitar 10 kursi", "One picture = about 10 seats"),
  steps: [
    { text: t(l, "Enam sekoci pertama turun saat kapal masih terang dan nyaris tidak miring. Keenamnya punya 365 kursi.", "The first six boats went down while the ship was still bright and barely tilting. They had 365 seats."),
      groups: [{ n: 37, tone: "ghost", label: t(l, "365 kursi", "365 seats") }] },
    { text: t(l, "Menurut hitungan 1912, mereka membawa 197 orang. Hampir separuh kursinya kosong.", "By the 1912 count they carried 197 people. Almost half the seats were empty."),
      groups: [{ n: 20, tone: "point", label: t(l, "197 terisi", "197 filled"), icon: "person" }, { n: 17, tone: "ghost", label: t(l, "Kosong", "Empty") }] },
    { text: t(l, "Perkiraan modern lebih rendah lagi: 158 orang.", "Modern estimates are lower still: 158 people."),
      groups: [{ n: 16, tone: "point", label: t(l, "158 terisi", "158 filled"), icon: "person" }, { n: 21, tone: "ghost", label: t(l, "Kosong", "Empty") }] },
    { text: t(l, "Untuk kedua puluh sekoci: 1.178 kursi, 711 orang selamat, dan 467 kursi tidak pernah terisi.", "Across all twenty boats: 1,178 seats, 711 people saved, and 467 seats never filled."),
      groups: [{ n: 71, tone: "point", label: t(l, "711 selamat", "711 saved"), icon: "person" }, { n: 47, tone: "ghost", label: t(l, "467 kursi kosong", "467 empty seats") }] },
  ],
});

// 6 ── Waiting: one year as a share of the healthy years left
const shareOf = (left: number) => 100 / left;
const ages = [25, 30, 35, 40, 45];
const waiting = (l: L): Scene => ({
  kind: "whatif",
  title: t(l, "Geser umurmu: setahun menunggu makin mahal setiap tahun", "Slide your age: a year of waiting costs more every year"),
  alt: t(l,
    "Penggeser umur dari 25 sampai 45 tahun. Setahun menunggu memakai sekitar 2,0 sampai 2,6% tahun sehat yang tersisa pada umur 25, 2,5 sampai 3,5% pada umur 35, dan 3,4 sampai 5,3% pada umur 45.",
    "An age slider from 25 to 45. One year of waiting uses about 2.0 to 2.6% of the healthy years left at 25, 2.5 to 3.5% at 35, and 3.4 to 5.3% at 45."),
  source: t(l, "Sumber: angka harapan hidup sehat WHO untuk Indonesia (63,7 tahun sejak lahir, sekitar 74,6 bagi yang sudah mencapai 60), seperti di studi ini. Dua garis adalah dua perkiraan itu.", "Source: WHO healthy life expectancy for Indonesia (63.7 years from birth, about 74.6 for those who reach 60), as in this study. The two bars are those two readings."),
  input: { label: t(l, "Umurmu sekarang", "Your age now"), min: 25, max: 45, step: 1, start: 25, unit: "age" },
  outputs: [
    { label: t(l, "Satu tahun menunggu, perkiraan pendek", "One year of waiting, shorter reading"), unit: "pct", tone: "second", max: 6,
      table: ages.map((a) => [a, shareOf(63.7 - a)] as [number, number]) },
    { label: t(l, "Satu tahun menunggu, perkiraan panjang", "One year of waiting, longer reading"), unit: "pct", tone: "point", max: 6,
      table: ages.map((a) => [a, shareOf(74.6 - a)] as [number, number]) },
  ],
  say: [
    { upTo: 29, text: t(l, "Di umur {x}, setahun menunggu memakai {1} sampai {0} dari tahun sehat yang tersisa. Menunggu sepuluh tahun memakai seperlima sampai seperempatnya.", "At {x}, a year of waiting uses {1} to {0} of the healthy years left. Ten years of waiting uses a fifth to a quarter of them.") },
    { upTo: 39, text: t(l, "Di umur {x}, setahun yang sama sudah bernilai {1} sampai {0}. Potongannya membesar karena kuenya mengecil.", "At {x} the same year is worth {1} to {0}. The slice grows because the cake shrinks.") },
    { upTo: 45, text: t(l, "Di umur {x}, setahun menunggu bisa memakai sampai {0}. Ini bukan alasan untuk terburu-buru, tapi menunggu punya harga.", "At {x} a year of waiting can use up to {0}. That is no reason to rush, but waiting has a price.") },
  ],
});

// 7 ── The achievement society: who goes home with a medal
const medals = (l: L): Scene => ({
  kind: "icons",
  world: "track",
  icon: "runner",
  title: t(l, "Kebanyakan atlet Olimpiade pulang tanpa medali, dan mereka yang menang biasanya datang berkali-kali", "Most Olympians go home with nothing, and the winners mostly came back again and again"),
  alt: t(l,
    "Seratus atlet. Di Rio 2016, 17 dari 100 pulang membawa medali. Di antara atlet yang hanya ikut sekali sejak 1896, 16 dari 100 pernah meraih medali; di antara yang ikut empat kali atau lebih, 60 dari 100.",
    "A hundred athletes. At Rio 2016, 17 in 100 went home with a medal. Among athletes who went once since 1896, 16 in 100 ever won one; among those who went four times or more, 60 in 100."),
  source: t(l, "Sumber: 114.985 atlet Olimpiade Musim Panas 1896–2016 (Kaggle, data sejarah Olimpiade), seperti di studi ini.", "Source: 114,985 Summer Olympians 1896–2016 (Kaggle Olympic history data), as in this study."),
  unit: t(l, "Satu gambar = satu dari setiap 100 atlet", "One picture = one in every 100 athletes"),
  steps: [
    { text: t(l, "Di Rio 2016 ada 11.179 atlet. Bayangkan seratus di antaranya berdiri di garis start.", "Rio 2016 had 11,179 athletes. Picture a hundred of them on the start line."),
      groups: [{ n: 100, tone: "grey", label: t(l, "100 atlet", "100 athletes") }] },
    { text: t(l, "Hanya 17 yang pulang membawa medali. 83 lainnya pulang dengan tangan kosong, dan porsi itu hampir tidak berubah selama enam puluh tahun.", "Only 17 went home with a medal. The other 83 went home with nothing, and that share has hardly moved in sixty years."),
      groups: [{ n: 17, tone: "point", label: t(l, "Medali 16,6%", "Medal 16.6%"), icon: "medal" }, { n: 83, tone: "grey", label: t(l, "Tanpa medali", "No medal") }] },
    { text: t(l, "Di antara atlet yang hanya sekali ikut Olimpiade, 16 dari 100 pernah meraih medali.", "Among athletes who went to one Games, 16 in 100 ever won a medal."),
      groups: [{ n: 16, tone: "point", label: t(l, "Ikut sekali: 16,1%", "Went once: 16.1%"), icon: "medal" }, { n: 84, tone: "grey", label: t(l, "Tanpa medali", "No medal") }] },
    { text: t(l, "Di antara yang ikut empat kali atau lebih, 60 dari 100. Medali datang kepada yang terus kembali, dan itu hanya 2% dari semua atlet.", "Among those who went four times or more, 60 in 100. Medals go to the ones who keep coming back, and they are only 2% of all athletes."),
      groups: [{ n: 60, tone: "point", label: t(l, "Empat kali atau lebih: 60,4%", "Four times or more: 60.4%"), icon: "medal" }, { n: 40, tone: "grey", label: t(l, "Tanpa medali", "No medal") }] },
  ],
});

// 8 ── Cafés: where Fore's 100 rupiah went
const cafe = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "coin",
  title: t(l, "Kopinya tidak berubah harganya. Yang menyusut adalah biaya menjalankan kedai", "The coffee did not get cheaper. Running the shop did"),
  alt: t(l,
    "Koin, masing-masing satu rupiah dari setiap 100 rupiah penjualan Fore Coffee. 2021: 43 untuk bahan dan 88 untuk menjalankan usaha, 31 di atas penjualan. 2022: 41 dan 68. 2023: 37 dan 63, impas. Sembilan bulan pertama 2024: 39 dan 55, sisa 7 sebagai laba usaha.",
    "Coins, each one rupiah of every 100 rupiah of Fore Coffee's sales. 2021: 43 on ingredients and 88 on running the business, 31 over sales. 2022: 41 and 68. 2023: 37 and 63, break-even. First nine months of 2024: 39 and 55, with 7 left as operating profit."),
  source: t(l, "Sumber: prospektus Fore Coffee di Bursa Efek Indonesia (2025), seperti di studi ini. Dibulatkan per rupiah.", "Source: Fore Coffee's Indonesia Stock Exchange prospectus (2025), as in this study. Rounded to the rupiah."),
  unit: t(l, "Satu koin = Rp 1 dari setiap Rp 100 penjualan", "One coin = Rp 1 of every Rp 100 of sales"),
  steps: [
    { text: t(l, "Tahun 2021. Dari setiap 100 rupiah yang dijual Fore, 43 habis untuk kopi, susu, gula dan gelas, dan 88 untuk gaji, sewa, aplikasi dan kantor pusat. Totalnya 131: rugi 31.", "2021. Of every 100 rupiah Fore sold, 43 went on coffee, milk, sugar and cups, and 88 on staff, rent, apps and head office. That is 131: a loss of 31."),
      groups: [{ n: 43, tone: "dark", label: t(l, "Bahan 43", "Ingredients 43") }, { n: 88, tone: "second", label: t(l, "Menjalankan usaha 88", "Running the business 88") }] },
    { text: t(l, "2022: bahan 41, biaya menjalankan usaha 68. Masih rugi 9.", "2022: ingredients 41, running the business 68. Still 9 short."),
      groups: [{ n: 41, tone: "dark", label: t(l, "Bahan 41", "Ingredients 41") }, { n: 68, tone: "second", label: t(l, "Menjalankan usaha 68", "Running the business 68") }] },
    { text: t(l, "2023: 37 dan 63. Pas seratus. Impas setelah bertahun-tahun ditopang investor.", "2023: 37 and 63. Exactly a hundred. Break-even after years of investors paying the gap."),
      groups: [{ n: 37, tone: "dark", label: t(l, "Bahan 37", "Ingredients 37") }, { n: 63, tone: "second", label: t(l, "Menjalankan usaha 63", "Running the business 63") }] },
    { text: t(l, "Sembilan bulan pertama 2024: bahan 39, biaya lain 55, dan 7 tersisa sebagai laba. Bahannya hampir tidak bergerak. Yang menentukan adalah biaya lainnya.", "First nine months of 2024: ingredients 39, the rest 55, and 7 left as profit. The ingredients barely moved. Everything else decided it."),
      groups: [{ n: 39, tone: "dark", label: t(l, "Bahan 39", "Ingredients 39") }, { n: 55, tone: "second", label: t(l, "Menjalankan usaha 55", "Running the business 55") }, { n: 7, tone: "green", label: t(l, "Laba 7", "Profit 7") }] },
  ],
});

// 9 ── Marathon: the crowd grew
const marathon = (l: L): Scene => ({
  kind: "icons",
  world: "track",
  icon: "runner",
  title: t(l, "Pelarinya tidak makin lambat. Barisannya yang berubah", "The runners did not get slower. The crowd changed"),
  alt: t(l,
    "Satu gambar = 1.000 finisher Maraton New York. 1980: 13 gambar untuk 12.507 finisher. 2013: 50 gambar untuk 50.062, dengan 20 perempuan (39,0%) dan 30 laki-laki.",
    "One picture = 1,000 New York Marathon finishers. 1980: 13 pictures for 12,507. 2013: 50 pictures for 50,062, with 20 women (39.0%) and 30 men."),
  source: t(l, "Sumber: hasil resmi Maraton New York, seperti di studi ini. Dibulatkan ke 1.000 finisher terdekat.", "Source: official New York Marathon results, as in this study. Rounded to the nearest 1,000 finishers."),
  unit: t(l, "Satu gambar = 1.000 finisher", "One picture = 1,000 finishers"),
  steps: [
    { text: t(l, "1980: 12.507 orang finis di New York, dengan rata-rata waktu 3 jam 46 menit.", "1980: 12,507 people finished in New York, averaging 3 hours 46 minutes."),
      groups: [{ n: 13, tone: "point", label: t(l, "12.507 finisher", "12,507 finishers") }] },
    { text: t(l, "2013: 50.062 orang finis, empat kali lipat. Rata-ratanya 4 jam 29 menit, 43 menit lebih lambat.", "2013: 50,062 finished, four times as many. The average was 4 hours 29 minutes, 43 minutes slower."),
      groups: [{ n: 50, tone: "point", label: t(l, "50.062 finisher", "50,062 finishers") }] },
    { text: t(l, "Siapa yang datang? Lebih banyak perempuan, lebih banyak orang yang lebih tua, dan lebih banyak yang berlari untuk dirinya sendiri. Begitu komposisinya disamakan, sekitar 70% perlambatan hilang.", "Who came? More women, more older runners, more people running for themselves. Match the mix and about 70% of the slowdown disappears."),
      groups: [{ n: 20, tone: "second", label: t(l, "Perempuan 39,0%", "Women 39.0%") }, { n: 30, tone: "point", label: t(l, "Laki-laki", "Men") }] },
  ],
});

// 10 ── Minimarkets: how many people share one shop
const shops = (l: L): Scene => ({
  kind: "icons",
  world: "street",
  icon: "person",
  cols: 10,
  title: t(l, "Berapa orang berbagi satu toko di dekat rumah?", "How many people share one corner shop?"),
  alt: t(l,
    "Satu gambar orang = 100 penduduk per toko. Korea Selatan 943 orang (9 gambar), Jepang 2.201 (22 gambar), Indonesia dengan tiga jaringan besar 6.102 (61 gambar).",
    "One person picture = 100 residents per shop. South Korea 943 (9 pictures), Japan 2,201 (22), Indonesia with its three big chains 6,102 (61)."),
  source: t(l, "Sumber: jumlah toko dari laporan jaringan dan asosiasi, penduduk dari Bank Dunia, seperti di studi ini.", "Source: store counts from chain and industry reports, population from the World Bank, as in this study."),
  unit: t(l, "Satu orang = 100 penduduk untuk satu toko", "One person = 100 residents per shop"),
  steps: [
    { text: t(l, "Korea Selatan: satu toko untuk setiap 943 orang.", "South Korea: one shop for every 943 people."),
      groups: [{ n: 1, tone: "point", label: t(l, "Satu toko", "One shop"), icon: "shop" }, { n: 9, tone: "dark", label: t(l, "943 orang", "943 people") }] },
    { text: t(l, "Jepang: satu konbini untuk setiap 2.201 orang.", "Japan: one konbini for every 2,201 people."),
      groups: [{ n: 1, tone: "point", label: t(l, "Satu toko", "One shop"), icon: "shop" }, { n: 22, tone: "dark", label: t(l, "2.201 orang", "2,201 people") }] },
    { text: t(l, "Indonesia: satu Indomaret, Alfamart atau Alfamidi untuk setiap 6.102 orang. Rasanya ada di setiap sudut, padahal warunglah yang mengisi celahnya.", "Indonesia: one Indomaret, Alfamart or Alfamidi for every 6,102 people. It feels like one on every corner; the warung fills the gap."),
      groups: [{ n: 1, tone: "point", label: t(l, "Satu toko", "One shop"), icon: "shop" }, { n: 61, tone: "dark", label: t(l, "6.102 orang", "6,102 people") }] },
  ],
});

// 11 ── Commute: years of your life
const commute = (l: L): Scene => ({
  kind: "whatif",
  title: t(l, "Geser lama perjalananmu dan lihat berapa tahun hidup yang habis di jalan", "Slide your commute and see how many years of life it takes"),
  alt: t(l,
    "Penggeser menit sekali jalan, 0 sampai 120. Dengan 240 hari kerja setahun selama 35 tahun dan 16 jam terjaga sehari: 60 menit menghabiskan sekitar 2,9 tahun terjaga dan 480 jam setahun; 90 menit sekitar 4,3 tahun dan 720 jam setahun.",
    "A slider of minutes each way, 0 to 120. At 240 working days a year for 35 years and 16 waking hours a day: 60 minutes costs about 2.9 waking years and 480 hours a year; 90 minutes about 4.3 years and 720 hours a year."),
  source: t(l, "Hitungan sendiri: menit × 2 × 240 hari × 35 tahun, dibagi 16 jam terjaga per hari, seperti di studi ini.", "My own sum: minutes × 2 × 240 days × 35 years, divided by 16 waking hours a day, as in this study."),
  input: { label: t(l, "Menit sekali jalan", "Minutes each way"), min: 0, max: 120, step: 5, start: 60, unit: "minutes" },
  outputs: [
    { label: t(l, "Jam di jalan setiap tahun", "Hours on the road each year"), unit: "hours", tone: "second", table: [[0, 0], [120, 960]] },
    { label: t(l, "Tahun terjaga selama 35 tahun kerja", "Waking years over 35 working years"), unit: "years", tone: "point", table: [[0, 0], [120, 5.75]] },
  ],
  say: [
    { upTo: 25, text: t(l, "Dengan {x} sekali jalan, perjalanan memakan {0} setahun. Itu masih ringan.", "At {x} each way the trip takes {0} a year. That is still light.") },
    { upTo: 55, text: t(l, "Dengan {x} sekali jalan, kamu menghabiskan {1} hidup terjaga di jalan.", "At {x} each way you spend {1} of waking life on the road.") },
    { upTo: 85, text: t(l, "Satu jam sekali jalan, seperti sepertiga komuter Jabodetabek, menghabiskan hampir tiga tahun terjaga. Dengan {x}: {1}.", "An hour each way, like a third of Jabodetabek commuters, costs nearly three waking years. At {x}: {1}.") },
    { upTo: 120, text: t(l, "Dengan {x} sekali jalan, {1} hidup terjaga habis di jalan: {0} setiap tahun.", "At {x} each way, {1} of waking life goes to the road: {0} every year.") },
  ],
});

// 12 ── Motorbikes: one rule
const helmets = (l: L): Scene => ({
  kind: "icons",
  world: "road",
  icon: "person",
  title: t(l, "Satu aturan mengubah kepala hampir semua pengendara dalam semalam", "One rule changed almost every rider's head overnight"),
  alt: t(l,
    "Seratus pengendara motor di Da Nang, Vietnam. Sebelum helm diwajibkan pada Desember 2007, 27 dari 100 memakai helm. Sesudahnya, 99 dari 100.",
    "A hundred motorbike riders in Da Nang, Viet Nam. Before helmets became compulsory in December 2007, 27 in 100 wore one. Afterwards, 99 in 100."),
  source: t(l, "Sumber: studi pemakaian helm di Da Nang dan data rumah sakit, seperti di studi ini.", "Source: the Da Nang helmet-use study and hospital data, as in this study."),
  unit: t(l, "Satu gambar = satu dari setiap 100 pengendara", "One picture = one in every 100 riders"),
  steps: [
    { text: t(l, "Da Nang, sebelum Desember 2007. Dari setiap 100 pengendara motor, 27 memakai helm.", "Da Nang, before December 2007. Of every 100 motorbike riders, 27 wore a helmet."),
      groups: [{ n: 27, tone: "point", label: t(l, "Pakai helm 27%", "Helmet 27%") }, { n: 73, tone: "ghost", label: t(l, "Tanpa helm", "No helmet") }] },
    { text: t(l, "Sesudah helm diwajibkan: 99 dari 100, sama untuk penumpang. Di rumah sakit yang diteliti, risiko meninggal karena kecelakaan turun 18%.", "After the law: 99 in 100, passengers too. In the hospitals studied, the risk of dying in a crash fell 18%."),
      groups: [{ n: 99, tone: "point", label: t(l, "Pakai helm 99%", "Helmet 99%") }, { n: 1, tone: "ghost", label: t(l, "Tanpa helm", "No helmet") }] },
  ],
});

// 13 ── Korea: babies per ten women
const korea = (l: L): Scene => ({
  kind: "icons",
  world: "town",
  icon: "baby",
  title: t(l, "Sepuluh perempuan Korea, dulu dan sekarang", "Ten Korean women, then and now"),
  alt: t(l,
    "Bayi untuk setiap 10 perempuan Korea Selatan sepanjang hidupnya. 1970: 45 bayi (4,53 anak per perempuan). Tingkat yang menjaga penduduk stabil: 21 bayi (2,1). 2023: 7 bayi (0,72), terendah di dunia.",
    "Babies for every 10 South Korean women over their lives. 1970: 45 babies (4.53 children per woman). The rate that keeps a population steady: 21 babies (2.1). 2023: 7 babies (0.72), the lowest in the world."),
  source: t(l, "Sumber: Statistics Korea dan Bank Dunia, seperti di studi ini. Dibulatkan ke bayi terdekat.", "Source: Statistics Korea and the World Bank, as in this study. Rounded to the nearest baby."),
  unit: t(l, "Bayi untuk setiap 10 perempuan", "Babies for every 10 women"),
  steps: [
    { text: t(l, "1970: sepuluh perempuan Korea rata-rata punya 45 anak sepanjang hidupnya.", "1970: ten Korean women had, on average, 45 children between them."),
      groups: [{ n: 45, tone: "point", label: t(l, "4,53 per perempuan", "4.53 per woman") }] },
    { text: t(l, "Untuk menjaga jumlah penduduk tetap tanpa migrasi, sepuluh perempuan perlu sekitar 21 anak.", "To keep a population steady without migration, ten women need about 21 children."),
      groups: [{ n: 21, tone: "green", label: t(l, "2,1 per perempuan", "2.1 per woman") }, { n: 24, tone: "ghost", label: "" }] },
    { text: t(l, "2023: tujuh. Jam kerja turun sepertiga dan kelahiran tetap jatuh. Hampir semua bayi Korea lahir setelah pernikahan, jadi ceritanya lewat pernikahan.", "2023: seven. Working hours fell by a third and births kept falling. Almost every Korean baby follows a wedding, so the story runs through weddings."),
      groups: [{ n: 7, tone: "point", label: t(l, "0,72 per perempuan", "0.72 per woman") }, { n: 38, tone: "ghost", label: t(l, "Bayi yang tidak lahir dibanding 1970", "Babies not born, against 1970") }] },
  ],
});

export const SCENES_A: SceneSet = {
  "where-indonesia-s-new-electricity-came-from": {
    id: { "/work/electricity/mix-2000-2024.png": elecGrid("id"), "/work/electricity/where-growth-came-from.png": elec("id") },
    en: { "/work/electricity/mix-2000-2024.png": elecGrid("en"), "/work/electricity/where-growth-came-from.png": elec("en") },
  },
  "mapping-indonesia-s-power-plants-and-where-the-map-goes-wrong": both("/work/power-plants/capacity-by-fuel.png", plants),
  "what-a-million-rupiah-from-2000-buys-today": both("/work/purchasing-power/rp1-million-since-2000.png", rupiah),
  "indonesia-s-economy-and-its-emissions-grew-in-step": both("/work/emissions/fossil-vs-land-use.png", co2),
  "staying-aboard-the-titanic-the-lifeboat-seats-nobody-took": both("/work/titanic-stayed/seats-vs-people.png", titanic),
  "what-waiting-costs-putting-life-off-in-healthy-years-and-rupiah": both("/work/cost-of-waiting/healthy-years-share.png", waiting),
  "you-can-so-you-must-the-achievement-society-in-public-data": both("/work/achievement-society/who-gets-a-medal.png", medals),
  "the-third-place-economy-what-it-takes-to-keep-a-coffee-shop-open": both("/work/third-places/where-100-rupiah-goes.png", cafe),
  "marathons-got-slower-because-more-of-us-started-running": both("/work/marathon/nyc-boom.png", marathon),
  "indomaret-alfamart-and-the-konbini-how-far-is-the-nearest-shop": both("/work/minimarket/people-per-store.png", shops),
  "how-many-years-of-your-life-go-to-the-commute": both("/work/commute/lifetime.png", commute),
  "more-motorbikes-more-deaths-indonesia-viet-nam-and-thailand": both("/work/motorbikes/helmet-law.png", helmets),
  "korea-s-missing-babies-shorter-hours-later-weddings": both("/work/korea-births/tfr.png", korea),
};
