// app/lib/projectArguments/deep/batch1.ts
// Deeper versions, batch 1: electricity, the power plant map, the rupiah and
// growth versus emissions. Every number was recomputed from the public
// datasets named in the footnotes (Dec 2026); the charts come from
// scripts/charts/deep-batch-1/charts.py.
import type { Deepening } from "../deepen";
import { p, h, img, tbl } from "../blocks";

const E_KWH = "/work/electricity/kwh-per-person.png";
const E_CI = "/work/electricity/carbon-per-kwh.png";
const G_PLACED = "/work/power-plants/placed-by-name.png";
const R_ENV = "/work/purchasing-power/envelopes-by-year.png";
const M_LAND = "/work/emissions/land-use-spikes.png";
const M_PP = "/work/emissions/co2-per-person.png";

export const DEEP_1: Deepening[] = [
  // ── Electricity ───────────────────────────────────────────────────────
  {
    short: "Indonesia’s electricity",
    inserts: [
      {
        before: 6,
        id: [
          h("Indonesia baru membangkitkan kurang dari separuh listrik per orang di Thailand"),
          p("Ada satu angka yang membuat pertanyaan ini makin penting: berapa listrik yang dibangkitkan untuk setiap orang. Pada 2024, angkanya sekitar 1.311 kWh per orang di Indonesia. [1] [2]"),
          p("Angka itu hampir tiga kali lipat dari 454 kWh pada 2000. Sekarang lihat posisinya di antara tetangga."),
          img(E_KWH, 1600, 880,
            "Grafik batang listrik yang dibangkitkan per orang pada 2024: Malaysia 5.572 kWh, dunia 3.790, Vietnam 3.006, Thailand 2.784, India 1.404, Indonesia 1.311 dan Filipina 1.072.",
            "Per orang, Indonesia membangkitkan kurang dari separuh listrik Thailand dan sekitar sepertiga rata-rata dunia."),
          p("Thailand membangkitkan 2.784 kWh per orang, dan Vietnam 3.006 kWh. Malaysia membangkitkan 5.572 kWh, lebih dari empat kali Indonesia. Rata-rata dunia 3.790 kWh."),
          p("Bayangkan rumah di Bekasi tadi menambah satu AC lagi, lalu kompor induksi. Kalau orang Indonesia kelak memakai listrik sebanyak orang Thailand hari ini, pembangkitan per orang harus naik sekitar 2,1 kali."),
          p("Jadi pertanyaan ‘dari mana listrik tambahan datang’ bukan soal masa lalu. Kalau permintaan terus naik, sebagian besar listrik Indonesia di masa depan belum dibangun. Sumber yang dipilih sekarang akan menentukan wajah listrik itu selama puluhan tahun."),

          h("Setiap kWh listrik Indonesia kini lebih kotor daripada tahun 2000"),
          p("Ukuran kedua menguji klaim saya dari arah lain. Kalau transisi sedang berjalan, setiap kWh seharusnya melepas CO₂ yang makin sedikit. Ukuran ini disebut intensitas karbon listrik. [3]"),
          img(E_CI, 1600, 920,
            "Grafik garis intensitas karbon listrik dari 2000 sampai 2024. Indonesia (biru) naik dari 631 ke sekitar 696 gram CO₂ per kWh pada 2015, lalu 680 pada 2024. Dunia (hitam) turun dari 527 ke 471. India berakhir di 705 dan Vietnam di 484.",
            "Sejak 2000 listrik Indonesia menjadi lebih berkarbon per kWh, sementara rata-rata dunia menjadi lebih bersih."),
          p("Pada 2000, setiap kWh di Indonesia melepas sekitar 631 gram CO₂. Pada 2015 angkanya 696 gram, dan pada 2024 masih 680 gram. Rata-rata dunia bergerak ke arah sebaliknya, dari 527 gram ke 471 gram."),
          p("Artinya, satu kWh untuk AC di Bekasi kini sekitar 44% lebih berkarbon daripada satu kWh rata-rata dunia. India masih sedikit lebih kotor, di 705 gram. Tapi India turun dari 751 gram pada 2015, sedangkan Indonesia hanya turun dari 696 ke 680 gram."),
          p("Ukuran ketiga adalah ukuran utama studi ini, tapi diterapkan ke negara-negara besar. Dari listrik yang bertambah antara 2015 dan 2024, berapa yang datang dari batu bara, dan berapa dari surya serta angin?"),
          tbl([
            "Wilayah | Listrik bertambah 2015–2024 | Dari batu bara | Dari surya dan angin",
            "Indonesia | +128,3 TWh | 80,9% | 1,4%",
            "Vietnam | +141,6 TWh | 68,0% | 27,2%",
            "India | +726 TWh | 70,4% | 25,5%",
            "Tiongkok | +4.272 TWh | 41,7% | 37,7%",
            "Dunia | +6.928 TWh | 18,1% | 51,5%",
          ]),
          p("India sering disebut negara paling lapar batu bara. Tapi India tetap mengambil seperempat listrik tambahannya dari surya dan angin. Di tingkat dunia, surya dan angin sudah memasok lebih dari separuh listrik tambahan."),
          p("Indonesia ada di ujung yang berlawanan, dengan 1,4%. Tabel ini tidak menjelaskan sebabnya. Tabel ini hanya menunjukkan bahwa negara yang tumbuh cepat tetap bisa menambah surya dan angin dalam jumlah besar."),
        ],
        en: [
          h("Indonesia generates less than half as much electricity per person as Thailand"),
          p("One more number makes this question matter even more: how much electricity is generated for each person. In 2024 Indonesia generated about 1,311 kWh per person. [1] [2]"),
          p("That is almost three times the 454 kWh of 2000. Now look at where it sits among the neighbours."),
          img(E_KWH, 1600, 880,
            "Bar chart of electricity generated per person in 2024: Malaysia 5,572 kWh, the world 3,790, Vietnam 3,006, Thailand 2,784, India 1,404, Indonesia 1,311 and the Philippines 1,072.",
            "Per person, Indonesia generates less than half of Thailand’s electricity and about a third of the world average."),
          p("Thailand generates 2,784 kWh per person, and Vietnam 3,006 kWh. Malaysia generates 5,572 kWh, more than four times Indonesia. The world average is 3,790 kWh."),
          p("Picture the house in Bekasi adding a second air conditioner, then an induction stove. If Indonesians one day use as much electricity as Thais do today, generation per person has to rise about 2.1 times."),
          p("So the question of where the extra electricity comes from is not about the past. If demand keeps rising, most of Indonesia’s future electricity has not been built yet. The sources chosen now will shape it for decades."),

          h("Each kWh of Indonesian electricity is now dirtier than in 2000"),
          p("A second measure tests my claim from another direction. If a transition is under way, each kWh should release less and less CO₂. This measure is called the carbon intensity of electricity. [3]"),
          img(E_CI, 1600, 920,
            "Line chart of the carbon intensity of electricity from 2000 to 2024. Indonesia (blue) rises from 631 to about 696 grams of CO₂ per kWh in 2015, then 680 in 2024. The world (black) falls from 527 to 471. India ends at 705 and Vietnam at 484.",
            "Since 2000 Indonesia’s electricity has become more carbon-heavy per kWh, while the world average has become cleaner."),
          p("In 2000 each kWh in Indonesia released about 631 grams of CO₂. In 2015 it was 696 grams, and in 2024 it was still 680 grams. The world average moved the other way, from 527 grams to 471 grams."),
          p("So one kWh for an air conditioner in Bekasi now carries about 44% more carbon than the average kWh in the world. India is still slightly dirtier, at 705 grams. But India fell from 751 grams in 2015, while Indonesia only fell from 696 to 680 grams."),
          p("The third measure is this study’s main one, applied to the big economies. Of the electricity added between 2015 and 2024, how much came from coal, and how much from solar and wind?"),
          tbl([
            "Area | Electricity added 2015–2024 | From coal | From solar and wind",
            "Indonesia | +128.3 TWh | 80.9% | 1.4%",
            "Vietnam | +141.6 TWh | 68.0% | 27.2%",
            "India | +726 TWh | 70.4% | 25.5%",
            "China | +4,272 TWh | 41.7% | 37.7%",
            "World | +6,928 TWh | 18.1% | 51.5%",
          ]),
          p("India is often called the most coal-hungry country of all. Yet India still took a quarter of its extra electricity from solar and wind. Across the world, solar and wind already supply more than half of the extra electricity."),
          p("Indonesia sits at the opposite end, with 1.4%. The table does not explain why. It only shows that a fast-growing country can still add solar and wind on a large scale."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: dataset energi Our World in Data, dari repositori energy-data di GitHub, diunduh 12 Desember 2026. OWID menghimpun Ember dan Energy Institute Statistical Review of World Energy. Bagian listrik tambahan dihitung dari selisih pembangkitan 2015 dan 2024 per sumber.",
        "Listrik per orang adalah total pembangkitan dibagi jumlah penduduk. Ini bukan pemakaian rumah tangga, karena sebagian besar listrik dipakai industri dan sebagian hilang di jaringan.",
        "Intensitas karbon listrik dari Ember lewat OWID, dalam gram CO₂-ekuivalen per kWh yang dibangkitkan. Angka 2024 masih bisa direvisi.",
      ],
      en: [
        "Data: the Our World in Data energy dataset, from its energy-data repository on GitHub, downloaded 12 December 2026. OWID combines Ember and the Energy Institute Statistical Review of World Energy. Shares of the added electricity come from the change in generation by source between 2015 and 2024.",
        "Electricity per person is total generation divided by population. It is not household use, because most electricity goes to industry and some is lost in the grid.",
        "Carbon intensity of electricity from Ember via OWID, in grams of CO₂-equivalent per kWh generated. 2024 figures may still be revised.",
      ],
    },
  },

  // ── Power plant map ───────────────────────────────────────────────────
  {
    short: "Power plant map",
    inserts: [
      {
        before: 5,
        id: [
          h("Saya memindahkan lima pembangkit ke pulaunya, dan Kalimantan bertambah 9%"),
          p("Bantahan tadi mengatakan 451 MW terlalu kecil untuk berarti. Untuk mengujinya, saya mencoba memperbaiki kesalahan itu sendiri. Lima dari 13 pembangkit itu memakai nama tempat yang jelas, jadi saya bisa menaruhnya di pulau yang benar. [1]"),
          p("PLTU Kaur ada di Bengkulu dan PLTU Keramasan di Palembang, keduanya di Sumatra. PLTU Tabalong ada di Kalimantan Selatan, dan PLTU Sanggau di Kalimantan Barat. PLTU Kupang ada di Nusa Tenggara Timur."),
          img(G_PLACED, 1600, 880,
            "Grafik batang berpasangan kapasitas tercatat per wilayah di luar Jawa, sebelum dan sesudah lima pembangkit ditempatkan menurut namanya: Sumatra 7.424 menjadi 7.649 MW, Sulawesi tetap 2.076 MW, Bali-Nusa Tenggara 1.195 menjadi 1.225 MW, Kalimantan 810 menjadi 884 MW, Maluku-Papua tetap 216 MW, dan kapasitas tanpa lokasi tepercaya turun dari 451 ke 122 MW.",
            "Memindahkan lima pembangkit hampir tidak mengubah Sumatra, tapi menaikkan Kalimantan sekitar 9%."),
          p("Untuk Sumatra, perubahannya kecil: 7.424 MW menjadi 7.649 MW, naik 3,0%. Bali dan Nusa Tenggara naik 2,5%. Tapi Kalimantan naik dari 810 MW ke 884 MW, atau 9,1%, dengan dua pembangkit tambahan."),
          p("Delapan pembangkit lain, total 122 MW, tidak bisa saya tempatkan dengan yakin dari namanya saja. Saya membiarkannya di luar peta daripada menebak."),
          p("Jadi bantahan itu benar untuk gambaran nasional. Kapasitas 451 MW hanya 0,9% dari seluruh daftar. Tapi bagi pulau dengan total kecil, satu kesalahan yang sama bisa menggeser angkanya hampir sepersepuluh."),

          h("Kesalahan ini punya sidik jari, dan tidak semua titik ganda itu salah"),
          p("Ke-13 pembangkit itu punya dua kesamaan. Semuanya PLTU batu bara. Semua lokasinya juga berasal dari sumber yang sama, yang di dataset ditandai CARMA. [2]"),
          p("Lalu saya memeriksa setiap koordinat yang dipakai lebih dari satu pembangkit. Ada 21 titik seperti itu. Sebagian besar wajar, misalnya tiga blok PLTGU Muara Karang yang memang berada di satu kompleks."),
          p("Dua titik lain patut dicurigai. Lima pembangkit air kecil dengan nama Saguling tercatat di satu titik di tengah kota Bandung. PLTG dan PLTGU Sengkang di Kabupaten Wajo tercatat di koordinat yang sama dengan pembangkit Tello di Makassar."),
          p("Kesalahan jenis ini tidak mengubah total per pulau, karena titiknya masih di pulau yang benar. Tapi peta titiknya jadi menyesatkan. Di peta, Sengkang yang berkapasitas 315 MW tampak seperti bagian dari Makassar."),
          p("Ada juga data yang hilang sama sekali. Tahun mulai beroperasi hanya tercatat untuk 20 dari 178 pembangkit, dan semuanya PLTU. Jadi dataset ini tidak bisa menunjukkan kapan Indonesia membangun apa."),
        ],
        en: [
          h("I moved five plants to their islands, and Kalimantan grew by 9%"),
          p("The objection above says 451 MW is too small to matter. To test it, I tried to fix the error myself. Five of the 13 plants carry a clear place name, so I could put them on the right island. [1]"),
          p("The Kaur plant is in Bengkulu and the Keramasan plant in Palembang, both on Sumatra. The Tabalong plant is in South Kalimantan, and the Sanggau plant in West Kalimantan. The Kupang plant is in East Nusa Tenggara."),
          img(G_PLACED, 1600, 880,
            "Paired bar chart of listed capacity by region outside Java, before and after placing five plants by their names: Sumatra 7,424 to 7,649 MW, Sulawesi unchanged at 2,076 MW, Bali-Nusa Tenggara 1,195 to 1,225 MW, Kalimantan 810 to 884 MW, Maluku-Papua unchanged at 216 MW, and capacity with no reliable location down from 451 to 122 MW.",
            "Moving five plants barely changes Sumatra, but it lifts Kalimantan by about 9%."),
          p("For Sumatra the change is small: 7,424 MW becomes 7,649 MW, up 3.0%. Bali and Nusa Tenggara go up 2.5%. But Kalimantan goes from 810 MW to 884 MW, or 9.1%, with two more plants."),
          p("Eight other plants, 122 MW in all, I could not place with confidence from their names alone. I left them off the map rather than guess."),
          p("So the objection holds for the national picture. The 451 MW is only 0.9% of the whole list. But for an island with a small total, the same kind of error can move its number by almost a tenth."),

          h("The error has a fingerprint, and not every shared point is wrong"),
          p("The 13 plants have two things in common. All of them are coal plants. All of their locations also came from the same source, marked CARMA in the dataset. [2]"),
          p("Then I checked every coordinate used by more than one plant. There are 21 such points. Most are reasonable, for example three Muara Karang gas blocks that really do share one site."),
          p("Two other points look suspicious. Five small hydro plants named after Saguling sit on one point in the middle of Bandung city. The Sengkang gas plants in Wajo regency sit on the same coordinate as the Tello plants in Makassar."),
          p("Errors of this kind do not change the island totals, because the point is still on the right island. But the dot map becomes misleading. On the map, Sengkang’s 315 MW looks like part of Makassar."),
          p("Some data is missing altogether. The year a plant started running is listed for only 20 of 178 plants, all of them coal. So this dataset cannot show when Indonesia built what."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: WRI Global Power Plant Database v1.3.0 (2021), baris Indonesia, diunduh 12 Desember 2026. Lima pembangkit ditempatkan menurut kabupaten atau kota yang menjadi namanya; saya tidak membuat koordinat baru.",
        "Kolom geolocation_source di dataset yang sama. Titik ganda dihitung sebagai pasangan lintang dan bujur yang persis sama.",
      ],
      en: [
        "Data: WRI Global Power Plant Database v1.3.0 (2021), Indonesia rows, downloaded 12 December 2026. Five plants were placed by the regency or city in their names; I made no new coordinates.",
        "The geolocation_source column of the same dataset. Shared points are exactly equal pairs of latitude and longitude.",
      ],
    },
  },

  // ── Rupiah buying power ───────────────────────────────────────────────
  {
    short: "Rupiah buying power",
    inserts: [
      {
        before: 5,
        id: [
          h("Amplop yang mulai di tahun berbeda bernasib sangat berbeda"),
          p("Sampai di sini saya baru mengikuti dua amplop. Sekarang bayangkan lima amplop, masing-masing berisi sejuta rupiah, diselipkan pada 2000, 2005, 2010, 2015 dan 2020. Berapa yang tersisa pada 2025? [1]"),
          img(R_ENV, 1600, 960,
            "Grafik garis daya beli sejuta rupiah yang disimpan mulai lima tahun berbeda, sampai 2025: dari 2000 tersisa 250 ribu, dari 2005 390 ribu, dari 2010 568 ribu, dari 2015 752 ribu, dan dari 2020 875 ribu. Garis putus-putus menandai separuh daya beli.",
            "Amplop dari 2000 kehilangan separuh daya belinya dalam delapan tahun, sedangkan amplop dari 2010 belum sampai separuh pada 2025."),
          p("Amplop 2000 tinggal 250.025 rupiah daya beli. Amplop 2005 tinggal 390.152, amplop 2010 tinggal 568.032, dan amplop 2015 tinggal 751.511. Amplop 2020 tinggal 875.217."),
          p("Ukuran yang lebih mudah diingat adalah waktu sampai separuh daya beli hilang. Amplop 2000 kehilangan separuhnya dalam delapan tahun, pada 2008. Amplop 2005 butuh 12 tahun, dan amplop 2007 butuh 16 tahun."),
          p("Mulai amplop 2008, belum ada yang kehilangan separuh daya belinya sampai 2025. Inilah bukti paling sederhana bahwa kerusakannya melambat."),
          p("Tapi perhatikan juga yang tidak berubah. Amplop 2020 pun sudah kehilangan sekitar 12,5% dalam lima tahun. Inflasi yang tenang tetap bekerja setiap tahun."),

          h("Kenapa inflasi yang jinak terasa tidak berbahaya"),
          p("Ada alasan kenapa kerugian 12,5% itu jarang terasa. Ekonom menyebutnya ilusi uang: orang cenderung menilai uang dari angka nominalnya, bukan dari daya belinya. [2]"),
          p("Eldar Shafir, Peter Diamond dan Amos Tversky mengujinya lewat survei. Dalam salah satu pertanyaan, Ann mendapat kenaikan gaji 2% tanpa inflasi. Barbara mendapat kenaikan 5% dengan inflasi 4%."),
          p("Sebagian besar responden tahu bahwa Ann lebih untung secara riil. Tapi banyak yang menebak Barbara akan merasa lebih senang. Angka yang lebih besar terasa lebih baik, meski nilainya lebih kecil."),
          p("Tabungan di buku rekening bekerja dengan cara yang sama. Angkanya tidak pernah turun, jadi rasanya aman. Yang turun adalah apa yang bisa dibeli dengan angka itu."),
          p("Ini bukan bukti dari data IHK saya. Penelitian itu tentang cara orang berpikir, bukan tentang Indonesia. Saya memakainya hanya untuk menjelaskan kenapa angka 12,5% mudah diabaikan."),
        ],
        en: [
          h("Envelopes started in different years met very different fates"),
          p("So far I have followed only two envelopes. Now picture five envelopes, each holding a million rupiah, tucked away in 2000, 2005, 2010, 2015 and 2020. How much is left in 2025? [1]"),
          img(R_ENV, 1600, 960,
            "Line chart of the buying power of a million rupiah kept from five different years until 2025: from 2000, 250 thousand is left; from 2005, 390 thousand; from 2010, 568 thousand; from 2015, 752 thousand; and from 2020, 875 thousand. A dashed line marks half the buying power.",
            "The envelope from 2000 lost half its buying power in eight years, while the one from 2010 had not reached half by 2025."),
          p("The 2000 envelope keeps 250,025 rupiah of buying power. The 2005 envelope keeps 390,152, the 2010 envelope 568,032 and the 2015 envelope 751,511. The 2020 envelope keeps 875,217."),
          p("An easier measure to remember is the time until half the buying power is gone. The 2000 envelope lost half in eight years, by 2008. The 2005 envelope took 12 years, and the 2007 envelope took 16."),
          p("From the 2008 envelope on, none has lost half its buying power by 2025. This is the simplest evidence that the damage has slowed down."),
          p("But notice what has not changed. Even the 2020 envelope lost about 12.5% in five years. Quiet inflation still works every year."),

          h("Why mild inflation feels harmless"),
          p("There is a reason a 12.5% loss is rarely felt. Economists call it money illusion: people tend to judge money by its face value, not by what it buys. [2]"),
          p("Eldar Shafir, Peter Diamond and Amos Tversky tested this with surveys. In one question, Ann gets a 2% raise with no inflation. Barbara gets a 5% raise with 4% inflation."),
          p("Most respondents knew that Ann was better off in real terms. But many guessed that Barbara would feel happier. The bigger number feels better, even when it is worth less."),
          p("A savings book works the same way. The number never goes down, so it feels safe. What goes down is what that number can buy."),
          p("This is not evidence from my price data. The research is about how people think, not about Indonesia. I use it only to explain why a 12.5% loss is easy to ignore."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: indeks harga konsumen Bank Dunia (rata-rata tahunan), dataset cpi datahub.io di GitHub, diunduh 12 Desember 2026. Daya beli tersisa = sejuta rupiah × IHK tahun mulai ÷ IHK 2025. Waktu sampai separuh adalah tahun pertama ketika rasio itu di bawah 0,5.",
        "Shafir, E., Diamond, P. dan Tversky, A. (1997). Money Illusion. The Quarterly Journal of Economics, 112(2), 341–374.",
      ],
      en: [
        "Data: World Bank consumer price index (annual average), the datahub.io cpi dataset on GitHub, downloaded 12 December 2026. Buying power left = one million rupiah × CPI in the starting year ÷ CPI in 2025. Time to half is the first year that ratio falls below 0.5.",
        "Shafir, E., Diamond, P. and Tversky, A. (1997). Money Illusion. The Quarterly Journal of Economics, 112(2), 341–374.",
      ],
    },
  },

  // ── Growth and emissions ──────────────────────────────────────────────
  {
    short: "Growth and emissions",
    inserts: [
      {
        before: 6,
        id: [
          h("Lonjakan emisi lahan datang bersama kemarau panjang"),
          p("Kalau penurunan total emisi datang dari lahan, kapan lahan melepas karbon paling banyak? Di grafik berikut, cari tiga batang oranye."),
          img(M_LAND, 1600, 920,
            "Grafik batang CO₂ dari lahan di Indonesia per tahun, 1990 sampai 2025, dengan garis CO₂ fosil. Tiga batang oranye menonjol: 2.662 juta ton pada 1997, 1.498 pada 2006 dan 1.765 pada 2015. Sejak 2020 batang lahan berada di bawah garis fosil.",
            "Emisi lahan Indonesia melonjak di tahun-tahun kering, lalu turun lagi, sementara CO₂ fosil naik dengan mantap."),
          p("Tiga tahun menonjol. Emisi lahan mencapai 2.662 juta ton pada 1997, 1.498 juta ton pada 2006 dan 1.765 juta ton pada 2015. [1] Di tahun-tahun biasa di sekitarnya, angkanya kira-kira 800 sampai 1.100 juta ton."),
          p("Ketiganya adalah tahun El Niño, ketika musim kemarau di Indonesia cenderung lebih panjang. [3] Gambut yang kering mudah terbakar, dan api di gambut bisa membara lama di bawah permukaan."),
          p("Penelitian tentang kebakaran 2015 menemukan pola yang sama. Kebakaran dan asapnya melonjak tajam begitu kemarau melewati ambang tertentu. [2] Bagi orang di Riau, Jambi atau Kalimantan, batang oranye itu punya bentuk lain: bulan-bulan kabut asap."),
          p("Pada 1997, CO₂ dari lahan Indonesia sekitar 9,0% dari seluruh CO₂ dunia, termasuk lahan. Pada 2015 angkanya 5,5%, dan pada 2025 tinggal 3,0%. [1]"),
          p("Ada satu kejutan. Pada 2023, tahun El Niño berikutnya, emisi lahan hanya naik ke 637 juta ton. [3] Itu jauh di bawah 2015. Data ini tidak bisa memastikan apakah pencegahan kebakaran membaik atau kemaraunya lebih ringan. Keduanya mungkin."),
          p("Pelajarannya tetap sama: total emisi Indonesia sangat bergantung pada cuaca. Satu tahun basah bisa membuatnya tampak membaik. Satu kemarau ekstrem bisa membaliknya."),

          h("Per orang, Indonesia masih di bawah rata-rata dunia"),
          p("Bantahan lain yang sering muncul: Indonesia negara besar, jadi wajar emisinya besar. Ukuran per orang menguji bantahan itu."),
          img(M_PP, 1600, 880,
            "Grafik batang CO₂ fosil per orang pada 2024: Amerika Serikat 14,22 ton, Tiongkok 8,74, Malaysia 8,44, dunia 4,74, Thailand 3,69, Vietnam 3,54, Indonesia 2,79, India 2,19 dan Filipina 1,51.",
            "Per orang, CO₂ fosil Indonesia masih di bawah rata-rata dunia dan di bawah sebagian besar tetangganya."),
          p("Pada 2024, setiap orang Indonesia rata-rata menghasilkan 2,79 ton CO₂ fosil. [1] Itu di bawah rata-rata dunia 4,74 ton, Vietnam 3,54 ton dan Thailand 3,69 ton. Malaysia di 8,44 ton dan Amerika Serikat di 14,22 ton."),
          p("Jadi Indonesia bukan pencemar besar per orang, setidaknya dari bahan bakar fosil. Tapi angka ini tidak menolong cerita ekonomi yang makin bersih. Angkanya rendah karena pemakaian energi per orang masih rendah, bukan karena energinya bersih."),
          p("Ada satu cek terakhir. Sebagian barang buatan Indonesia diekspor dan dipakai di negara lain. Kalau emisi dihitung menurut tempat barang dipakai, CO₂ Indonesia pada 2024 sekitar 761 juta ton. Menurut tempat produksi, angkanya 792 juta ton. [1]"),
          p("Selisihnya kecil, sekitar 4%. Jadi tidak bisa dibilang bahwa emisi Indonesia sebagian besar ‘milik’ pembeli di luar negeri."),
        ],
        en: [
          h("Land emissions jump with long dry seasons"),
          p("If the fall in total emissions came from land, when does land release the most carbon? In the chart below, look for the three orange bars."),
          img(M_LAND, 1600, 920,
            "Bar chart of CO₂ from land in Indonesia by year, 1990 to 2025, with a line for fossil CO₂. Three orange bars stand out: 2,662 million tonnes in 1997, 1,498 in 2006 and 1,765 in 2015. Since 2020 the land bars sit below the fossil line.",
            "Indonesia’s land emissions jump in dry years and then fall back, while fossil CO₂ climbs steadily."),
          p("Three years stand out. Land emissions reached 2,662 million tonnes in 1997, 1,498 million tonnes in 2006 and 1,765 million tonnes in 2015. [1] In the ordinary years around them, the figure was roughly 800 to 1,100 million tonnes."),
          p("All three were El Niño years, when Indonesia’s dry season tends to run longer. [3] Dry peat catches fire easily, and a peat fire can smoulder under the surface for a long time."),
          p("Research on the 2015 fires found the same pattern. Fires and smoke rose sharply once the drought passed a certain threshold. [2] For people in Riau, Jambi or Kalimantan, those orange bars have another shape: months of haze."),
          p("In 1997, CO₂ from Indonesia’s land was about 9.0% of all CO₂ in the world, land included. In 2015 it was 5.5%, and in 2025 only 3.0%. [1]"),
          p("There is one surprise. In 2023, the next El Niño year, land emissions only rose to 637 million tonnes. [3] That is far below 2015. This data cannot tell whether fire prevention improved or the dry season was milder. Both are possible."),
          p("The lesson stays the same: Indonesia’s total emissions depend heavily on the weather. One wet year can make them look better. One extreme drought can reverse that."),

          h("Per person, Indonesia is still below the world average"),
          p("Another common objection: Indonesia is a big country, so of course its emissions are big. A per-person measure tests that objection."),
          img(M_PP, 1600, 880,
            "Bar chart of fossil CO₂ per person in 2024: the United States 14.22 tonnes, China 8.74, Malaysia 8.44, the world 4.74, Thailand 3.69, Vietnam 3.54, Indonesia 2.79, India 2.19 and the Philippines 1.51.",
            "Per person, Indonesia’s fossil CO₂ is still below the world average and below most of its neighbours."),
          p("In 2024 the average Indonesian produced 2.79 tonnes of fossil CO₂. [1] That is below the world average of 4.74 tonnes, Vietnam’s 3.54 and Thailand’s 3.69. Malaysia is at 8.44 tonnes and the United States at 14.22."),
          p("So Indonesia is not a big polluter per person, at least from fossil fuels. But this number does not help the story of a cleaner economy. It is low because energy use per person is still low, not because the energy is clean."),
          p("One last check. Some goods made in Indonesia are exported and used elsewhere. Counted by where goods are used, Indonesia’s CO₂ in 2024 was about 761 million tonnes. Counted by where they are made, it was 792 million tonnes. [1]"),
          p("The gap is small, about 4%. So it cannot be said that most of Indonesia’s emissions ‘belong’ to buyers abroad."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: dataset CO₂ Our World in Data (Global Carbon Budget), diunduh 12 Desember 2026: kolom co2, land_use_change_co2, co2_per_capita dan consumption_co2. Porsi dunia dihitung dari CO₂ termasuk lahan.",
        "Field, R. D., van der Werf, G. R., dkk. (2016). Indonesian fire activity and smoke pollution in 2015 show persistent nonlinear sensitivity to El Niño-induced drought. PNAS, 113(33), 9204–9209.",
        "Tahun El Niño menurut Oceanic Niño Index dari NOAA Climate Prediction Center (episode 1997–98, 2006–07, 2015–16 dan 2023–24). El Niño tidak selalu berarti kemarau yang sama beratnya di Indonesia.",
      ],
      en: [
        "Data: the Our World in Data CO₂ dataset (Global Carbon Budget), downloaded 12 December 2026: the co2, land_use_change_co2, co2_per_capita and consumption_co2 columns. World shares use CO₂ including land.",
        "Field, R. D., van der Werf, G. R., et al. (2016). Indonesian fire activity and smoke pollution in 2015 show persistent nonlinear sensitivity to El Niño-induced drought. PNAS, 113(33), 9204–9209.",
        "El Niño years from NOAA Climate Prediction Center’s Oceanic Niño Index (the 1997–98, 2006–07, 2015–16 and 2023–24 episodes). An El Niño does not always bring an equally severe dry season to Indonesia.",
      ],
    },
  },
];
