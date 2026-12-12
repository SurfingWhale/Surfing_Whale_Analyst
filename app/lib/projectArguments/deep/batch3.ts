// app/lib/projectArguments/deep/batch3.ts
// Deeper versions, batch 3: the corner shop, the commute, the motorbike and
// Korea's missing babies. Every number was recomputed from the public
// datasets named in the footnotes (Dec 2026); the charts come from
// scripts/charts/deep-batch-3/charts.py.
import type { Deepening } from "../deepen";
import { p, h, img, tbl } from "../blocks";

const S_URBAN = "/work/minimarket/urban-only.png";
const C_HOUR = "/work/commute/an-hour-a-day.png";
const B_GERMANY = "/work/motorbikes/germany-crashes-deaths.png";
const K_ASIA = "/work/korea-births/marriage-age-asia.png";

export const DEEP_3: Deepening[] = [
  // ── The corner shop ───────────────────────────────────────────────────
  {
    short: "The corner shop",
    inserts: [
      {
        before: 6,
        id: [
          h("Kalau hanya penduduk kota yang dihitung, celahnya menyempit tapi tidak hilang"),
          p("Bantahan kedua tadi bilang toko kita menumpuk di kota. Jadi saya menguji versi yang paling menguntungkan Indonesia. Bagaimana kalau semua toko dianggap berada di kota, dan hanya penduduk kota yang dihitung?"),
          p("Perkiraan PBB menyebut sekitar 59,8% penduduk Indonesia tinggal di kota pada 2025. [1] Di Jepang porsinya 92,2%, di Korea 81,5% dan di Taiwan 80,1%. Thailand mirip Indonesia, yaitu 55,0%."),
          img(S_URBAN, 1600, 960,
            "Grafik titik berpasangan jumlah orang per toko. Semua penduduk lalu hanya penduduk kota: Korea Selatan 943 lalu 769, Taiwan 1.703 lalu 1.363, Jepang 2.201 lalu 2.030, Thailand (hanya 7-Eleven) 4.492 lalu 2.472, Indonesia (tiga jaringan) 6.102 lalu 3.651.",
            "Kalau hanya penduduk kota yang dihitung, Indonesia masih paling jarang tokonya, tapi selisihnya dengan Jepang menyusut."),
          p("Dengan hitungan ini, satu toko di Indonesia melayani 3.651 penduduk kota. [2] Di Jepang angkanya 2.030 dan di Korea 769. Selisih dengan Jepang menyusut dari hampir 2,8 kali menjadi sekitar 1,8 kali."),
          p("Ingat, ini hitungan yang paling murah hati untuk Indonesia. Banyak Indomaret dan Alfamart berdiri di kecamatan yang tidak dihitung sebagai kota. Jadi kepadatan sebenarnya di kota kita ada di antara dua titik itu."),
          p("Thailand memberi pelajaran yang menarik. Porsi penduduk kotanya mirip Indonesia. Tapi 7-Eleven sendirian sudah punya satu toko per 2.472 penduduk kota, lebih rapat daripada tiga jaringan terbesar kita digabung."),

          h("Indonesia akan menambah sekitar 30 juta penduduk kota dalam sepuluh tahun"),
          p("Perkiraan PBB yang sama juga melihat ke depan. Penduduk kota Indonesia naik dari 170,4 juta pada 2025 menjadi 200,1 juta pada 2035. Penduduk desa justru turun dari 114,4 juta menjadi 104,7 juta."),
          tbl([
            "Tahun | Penduduk kota | Penduduk desa | Porsi kota",
            "2000 | 88,9 juta | 122,7 juta | 42,0%",
            "2025 | 170,4 juta | 114,4 juta | 59,8%",
            "2035 | 200,1 juta | 104,7 juta | 65,6%",
            "2050 | 234,1 juta | 87,4 juta | 72,8%",
          ]),
          p("Kalau rasio kota sekarang dipertahankan, tambahan 29,7 juta penduduk kota butuh sekitar 8.100 toko baru. Itu hanya untuk menjaga kepadatan tetap sama, belum untuk menyusul Jepang."),
          p("Dua jaringan terbesar menambah sekitar 1.900 toko setahun. Dengan laju itu, 8.100 toko tercapai dalam sekitar empat tahun. Jadi jaringan tumbuh lebih cepat daripada kotanya."),
          p("Menurut saya, ini juga menjelaskan kenapa kesan “di setiap sudut” makin kuat. Kita tinggal di kota yang tokonya makin rapat, sementara rasio nasional bergerak pelan."),
        ],
        en: [
          h("Count only city residents and the gap shrinks, but it does not close"),
          p("The second objection said our shops crowd into cities. So I tested the version that is kindest to Indonesia. What if every shop is counted as a city shop, and only city residents are counted?"),
          p("UN estimates put about 59.8% of Indonesians in cities in 2025. [1] In Japan the share is 92.2%, in Korea 81.5% and in Taiwan 80.1%. Thailand is close to Indonesia, at 55.0%."),
          img(S_URBAN, 1600, 960,
            "Paired dot chart of people per store. All residents, then city residents only: South Korea 943 then 769, Taiwan 1,703 then 1,363, Japan 2,201 then 2,030, Thailand (7-Eleven only) 4,492 then 2,472, Indonesia (three chains) 6,102 then 3,651.",
            "Counting only city residents, Indonesia still has the fewest shops per person, but its gap with Japan shrinks."),
          p("On this count, one shop in Indonesia serves 3,651 city residents. [2] In Japan the figure is 2,030 and in Korea 769. The gap with Japan shrinks from almost 2.8 times to about 1.8 times."),
          p("Remember that this is the kindest possible count for Indonesia. Many Indomaret and Alfamart shops stand in districts that are not counted as urban. So the real density in our cities sits between the two dots."),
          p("Thailand teaches something interesting here. Its city share is close to Indonesia’s. Yet 7-Eleven alone already has one shop per 2,472 city residents, denser than our three biggest chains together."),

          h("Indonesia will add about 30 million city residents in ten years"),
          p("The same UN estimates also look ahead. Indonesia’s city population rises from 170.4 million in 2025 to 200.1 million in 2035. The rural population falls, from 114.4 million to 104.7 million."),
          tbl([
            "Year | City residents | Rural residents | City share",
            "2000 | 88.9 million | 122.7 million | 42.0%",
            "2025 | 170.4 million | 114.4 million | 59.8%",
            "2035 | 200.1 million | 104.7 million | 65.6%",
            "2050 | 234.1 million | 87.4 million | 72.8%",
          ]),
          p("At today’s city ratio, 29.7 million more city residents need about 8,100 new shops. That only keeps density where it is, before any catching up with Japan."),
          p("The two biggest chains add about 1,900 shops a year. At that pace, 8,100 shops take about four years. So the chains are growing faster than the cities."),
          p("In my view, this also explains why the “on every corner” feeling keeps getting stronger. We live in cities where shops are getting denser, while the national ratio moves slowly."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: Urban and rural population 1950–2050, UN World Urbanization Prospects 2018, lewat repositori owid-datasets milik Our World in Data di GitHub, diunduh 12 Desember 2026. Angka 2023 ke atas adalah proyeksi yang dibuat PBB pada 2018, bukan hitungan sensus. Definisi kota mengikuti tiap negara.",
        "Penduduk kota per toko adalah penduduk per toko di studi ini dikali porsi penduduk kota pada tahun yang sama: 2025 untuk Indonesia, Jepang dan Thailand, 2024 untuk Korea, 2023 untuk Taiwan.",
      ],
      en: [
        "Data: Urban and rural population 1950–2050, UN World Urbanization Prospects 2018, via Our World in Data’s owid-datasets repository on GitHub, downloaded 12 December 2026. Figures from 2023 on are projections the UN made in 2018, not census counts. Each country uses its own definition of urban.",
        "City residents per store is the study’s people per store times the city share in the same year: 2025 for Indonesia, Japan and Thailand, 2024 for Korea, 2023 for Taiwan.",
      ],
    },
  },

  // ── The commute ───────────────────────────────────────────────────────
  {
    short: "The commute",
    inserts: [
      {
        before: 6,
        id: [
          h("Di negara kaya, waktu di jalan bertahan sekitar satu jam sehari selama 50 tahun"),
          p("Ada satu pola lama dalam riset transportasi yang membantu membaca angka Jabodetabek. Fisikawan Cesare Marchetti menulis bahwa manusia di banyak zaman menghabiskan sekitar satu jam sehari untuk bepergian. [7]"),
          p("Kalau jalan makin cepat, orang tidak menghemat waktu. Menurut gagasan itu, mereka memakai kecepatan untuk pergi lebih jauh. Saya mengecek gagasan ini dengan buku harian waktu dari 16 negara."),
          p("Multinational Time Use Study mengumpulkan buku harian orang dewasa usia 21–65 tahun sejak 1960-an. [8] Saya menjumlahkan perjalanan kerja dan perjalanan lain dalam sehari. Perhatikan pita abu-abu di grafik, yaitu 55–70 menit."),
          img(C_HOUR, 1600, 960,
            "Grafik garis menit per hari untuk bepergian, orang dewasa 21–65 tahun. Amerika Serikat 64 menit pada 1965 dan 59 pada 2012. Inggris 55 pada 1961 dan 69 pada 2005. Belanda 69 pada 1975 dan 79 pada 2005. Kanada 58 pada 1971 dan 64 pada 1999. Norwegia 59 pada 1971 dan 68 pada 2001. Korea Selatan 81 pada 2009.",
            "Di negara-negara dengan data panjang, waktu bepergian bertahan sekitar satu jam sehari dari 1960-an sampai 2000-an."),
          p("Di Amerika Serikat, angkanya 64 menit pada 1965 dan 59 menit pada 2012. Selama hampir setengah abad itu, waktu di jalan hampir tidak bergerak."),
          p("Negara lain naik sedikit, tapi tetap di sekitar satu jam. Inggris naik dari 55 menit pada 1961 ke 69 menit pada 2005. Belanda naik dari 69 ke 79 menit antara 1975 dan 2005."),
          p("Korea Selatan, satu-satunya negara Asia Timur di data ini, mencatat 81 menit pada 2009. Dari angka itu, 42 menit adalah perjalanan kerja, salah satu yang tertinggi di data ini."),
          p("Sekarang bandingkan dengan Jabodetabek. Sepertiga komuter di sana butuh satu jam atau lebih sekali jalan. Itu berarti dua jam atau lebih sehari hanya untuk kerja, belum termasuk perjalanan lain."),
          p("Jadi sepertiga komuter Jabodetabek memakai kira-kira dua kali “jatah” bepergian orang di negara kaya. Dugaan saya, banyak dari mereka akan memangkasnya begitu bisa, dengan pindah rumah atau pindah kerja."),
          p("Data ini tidak bisa membuktikan dugaan itu. Buku harian waktu tidak mengikuti orang yang sama dari tahun ke tahun. Tapi pola satu jam memberi satu peringatan untuk kereta baru: sebagian waktu yang dihemat bisa dipakai untuk tinggal lebih jauh."),
        ],
        en: [
          h("In rich countries, time on the move has stayed near an hour a day for 50 years"),
          p("An old pattern in transport research helps read the Jabodetabek numbers. The physicist Cesare Marchetti wrote that people in many eras spend about an hour a day travelling. [7]"),
          p("When roads get faster, people do not save time. On that idea, they spend the speed on going further. I checked it with time-use diaries from 16 countries."),
          p("The Multinational Time Use Study collects diaries of adults aged 21–65 going back to the 1960s. [8] I added up commuting and other travel in a day. Watch the grey band in the chart, which is 55–70 minutes."),
          img(C_HOUR, 1600, 960,
            "Line chart of minutes a day spent travelling, adults aged 21–65. United States 64 minutes in 1965 and 59 in 2012. United Kingdom 55 in 1961 and 69 in 2005. Netherlands 69 in 1975 and 79 in 2005. Canada 58 in 1971 and 64 in 1999. Norway 59 in 1971 and 68 in 2001. South Korea 81 in 2009.",
            "In the countries with long records, travel time stayed around an hour a day from the 1960s to the 2000s."),
          p("In the United States the figure was 64 minutes in 1965 and 59 minutes in 2012. Over almost half a century, time on the move barely moved."),
          p("Other countries rose a little, but stayed around an hour. The UK went from 55 minutes in 1961 to 69 minutes in 2005. The Netherlands went from 69 to 79 minutes between 1975 and 2005."),
          p("South Korea, the only East Asian country in the data, logged 81 minutes in 2009. Of that, 42 minutes was commuting, among the highest in the data."),
          p("Now compare Jabodetabek. A third of commuters there need an hour or more each way. That means two hours or more a day just for work, before any other trip."),
          p("So a third of Jabodetabek commuters use about twice the daily travel “budget” of people in rich countries. My guess is that many of them will cut it when they can, by moving house or changing jobs."),
          p("This data cannot prove that guess. Time-use diaries do not follow the same people from year to year. But the one-hour pattern carries a warning for new rail lines: some of the time saved may go into living further away."),
        ],
      },
    ],
    notes: {
      id: [
        "Cesare Marchetti, “Anthropological invariants in travel behavior”, Technological Forecasting and Social Change 47, 1994, hlm. 75–88.",
        "Data: Multinational Time Use Study (Gershuny dan Fisher, 2013), lewat repositori owid-datasets milik Our World in Data di GitHub, diunduh 12 Desember 2026. Angkanya rata-rata dari orang yang mencatat kegiatan itu, jadi lebih tepat dibaca sebagai batas atas. Waktu bepergian adalah perjalanan kerja ditambah perjalanan lain.",
      ],
      en: [
        "Cesare Marchetti, “Anthropological invariants in travel behavior”, Technological Forecasting and Social Change 47, 1994, pp. 75–88.",
        "Data: Multinational Time Use Study (Gershuny and Fisher, 2013), via Our World in Data’s owid-datasets repository on GitHub, downloaded 12 December 2026. The figures average only the people who logged that activity, so read them as an upper bound. Travel time is commuting plus other travel.",
      ],
    },
  },

  // ── The motorbike ─────────────────────────────────────────────────────
  {
    short: "The motorbike",
    inserts: [
      {
        before: 5,
        id: [
          h("Jerman menunjukkan tabrakan bisa terus bertambah sementara kematian turun"),
          p("Sikap saya nanti adalah mengurus cara berkendara, bukan jumlah motornya. Untuk itu saya perlu bukti bahwa jalan bisa makin ramai tapi makin jarang merenggut nyawa. Jerman punya catatan panjang untuk menguji ini."),
          p("Kantor statistik Jerman mencatat tabrakan yang dilaporkan ke polisi dan kematian di jalan sejak 1950. [6] Sampai 1990 angkanya hanya untuk Jerman Barat, lalu untuk seluruh Jerman. Bandingkan dua panel di grafik berikut."),
          img(B_GERMANY, 1600, 1160,
            "Dua panel garis, 1950 sampai 2016. Atas: tabrakan yang dilaporkan ke polisi naik dari 0,26 juta pada 1950 ke 2,0 juta pada 1990 di Jerman Barat, lalu dari 2,3 juta pada 1991 ke 2,6 juta pada 2016 di seluruh Jerman. Bawah: kematian di jalan memuncak 19.193 pada 1970, turun ke 7.906 pada 1990, lalu dari 11.300 pada 1991 ke 3.206 pada 2016.",
            "Jumlah tabrakan di Jerman terus naik, sedangkan kematian di jalan turun jauh sejak puncaknya pada 1970."),
          p("Kematian di jalan Jerman Barat memuncak pada 1970, yaitu 19.193 orang. Tahun itu polisi mencatat 1.392.007 tabrakan. Pada 1990 tabrakan naik 44% menjadi 2.010.575, tapi kematian turun 59% menjadi 7.906."),
          p("Setelah penyatuan Jerman, polanya berlanjut. Dari 1991 ke 2016, tabrakan naik 12% menjadi 2.585.327. Kematian turun 72%, dari 11.300 menjadi 3.206 orang."),
          tbl([
            "Tahun | Tabrakan dilaporkan | Kematian | Kematian per 1.000 tabrakan",
            "1970 (Jerman Barat) | 1.392.007 | 19.193 | 13,8",
            "1990 (Jerman Barat) | 2.010.575 | 7.906 | 3,9",
            "1991 (seluruh Jerman) | 2.311.466 | 11.300 | 4,9",
            "2016 (seluruh Jerman) | 2.585.327 | 3.206 | 1,2",
          ]),
          p("Jadi orang Jerman tidak berhenti bertabrakan. Tabrakannya yang makin jarang membunuh. Pada 1970 ada sekitar 14 kematian untuk setiap 1.000 tabrakan. Pada 2016 tinggal sekitar satu."),
          p("Data ini tidak bisa memberi tahu apa yang paling berperan. Helm, sabuk pengaman, mobil yang lebih aman, jalan yang lebih baik dan pertolongan yang lebih cepat berubah dalam periode yang sama. [7]"),
          p("Satu catatan penting: Jerman adalah negara mobil, bukan negara motor. Jadi pelajarannya bagi Indonesia adalah arah, bukan resep. Lalu lintas bisa tumbuh sementara kematian turun, kalau setiap tabrakan dibuat lebih sulit membunuh."),
        ],
        en: [
          h("Germany shows crashes can keep rising while deaths fall"),
          p("My stance later is to fix how we ride, not how many motorbikes we have. For that I need proof that roads can get busier yet take fewer lives. Germany has a long record to test this."),
          p("Germany’s statistics office has counted crashes reported to the police and road deaths since 1950. [6] Until 1990 the figures cover West Germany only, then all of Germany. Compare the two panels in the next chart."),
          img(B_GERMANY, 1600, 1160,
            "Two line panels, 1950 to 2016. Top: crashes reported to the police rose from 0.26 million in 1950 to 2.0 million in 1990 in West Germany, then from 2.3 million in 1991 to 2.6 million in 2016 for all of Germany. Bottom: road deaths peaked at 19,193 in 1970, fell to 7,906 in 1990, then went from 11,300 in 1991 to 3,206 in 2016.",
            "Crashes in Germany kept rising, while road deaths fell far below their 1970 peak."),
          p("Road deaths in West Germany peaked in 1970, at 19,193 people. That year the police recorded 1,392,007 crashes. By 1990 crashes had risen 44% to 2,010,575, but deaths had fallen 59% to 7,906."),
          p("After reunification the pattern carried on. From 1991 to 2016, crashes rose 12% to 2,585,327. Deaths fell 72%, from 11,300 to 3,206 people."),
          tbl([
            "Year | Crashes reported | Deaths | Deaths per 1,000 crashes",
            "1970 (West Germany) | 1,392,007 | 19,193 | 13.8",
            "1990 (West Germany) | 2,010,575 | 7,906 | 3.9",
            "1991 (all of Germany) | 2,311,466 | 11,300 | 4.9",
            "2016 (all of Germany) | 2,585,327 | 3,206 | 1.2",
          ]),
          p("So Germans did not stop crashing. Their crashes stopped killing as often. In 1970 there were about 14 deaths for every 1,000 crashes. By 2016 there was about one."),
          p("This data cannot say what mattered most. Helmets, seat belts, safer cars, better roads and faster emergency care all changed over the same years. [7]"),
          p("One important caveat: Germany is a car country, not a motorbike country. So the lesson for Indonesia is a direction, not a recipe. Traffic can grow while deaths fall, if each crash is made harder to die in."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: German road deaths and accidents, Destatis (kantor statistik federal Jerman), lewat repositori owid-datasets milik Our World in Data di GitHub, diunduh 12 Desember 2026. Sampai 1990 hanya Jerman Barat. Kematian per 1.000 tabrakan adalah hitungan saya dari dua kolom itu.",
        "Data ini tidak mencatat jenis kendaraan korban, jadi saya tidak bisa memisahkan pengendara motor dari pengguna jalan lain.",
      ],
      en: [
        "Data: German road deaths and accidents, Destatis (the German federal statistics office), via Our World in Data’s owid-datasets repository on GitHub, downloaded 12 December 2026. Until 1990, West Germany only. Deaths per 1,000 crashes is my own calculation from those two columns.",
        "The data does not record what the victims were riding or driving, so I cannot separate motorcyclists from other road users.",
      ],
    },
  },

  // ── Korea's missing babies ────────────────────────────────────────────
  {
    short: "Korea’s missing babies",
    inserts: [
      {
        before: 5,
        id: [
          h("Jepang lebih dulu jarang menikah, Korea menyusul lebih cepat"),
          p("Kalau kelahiran Korea jatuh lewat pernikahan, angka pernikahan seharusnya menunjukkan kapan semuanya mulai. Ukuran yang bisa dibandingkan antarnegara adalah jumlah pernikahan per 1.000 penduduk. [7]"),
          p("Pada 1980, Korea mencatat 10,6 pernikahan per 1.000 penduduk. Angkanya masih 9,4 pada 1996. Lalu turun hampir tanpa jeda sampai 5,2 pada 2017, separuh angka 1980."),
          p("Jepang mengalami penurunan serupa lebih awal. Angkanya jatuh dari 10,0 pada 1970 ke 6,7 pada 1980. Setelah itu angkanya bertahan di sekitar 6 selama dua puluh tahun, lalu turun pelan ke 4,9 pada 2017."),
          p("Usia menikah bergerak ke arah sebaliknya. Menurut perkiraan PBB, perempuan Korea rata-rata menikah pada usia 23,3 tahun pada 1970 dan 31,5 tahun pada 2015. Laki-laki naik dari 27,2 ke 33,9 tahun. [8]"),

          h("Di Asia, makin tua perempuan menikah, makin sedikit anak"),
          p("Apakah pola ini khas Korea? Saya menaruh 19 negara Asia di satu grafik. Sumbu datar adalah usia rata-rata perempuan menikah, dan sumbu tegak adalah jumlah anak per perempuan."),
          img(K_ASIA, 1600, 1040,
            "Grafik sebar 19 negara Asia. Usia rata-rata perempuan menikah dan anak per perempuan 2010–2015: Bangladesh 18,8 dan 2,23; Laos 20,7 dan 3,10; Indonesia 22,4 dan 2,50; Vietnam 22,8 dan 1,96; Pakistan 23,2 dan 3,72; Filipina 23,4 dan 3,04; Thailand 24,9 dan 1,53; Tiongkok 25,4 dan 1,55; Malaysia 25,7 dan 1,97; Singapura 27,9 dan 1,23; Jepang 29,2 dan 1,40; Hong Kong 29,9 dan 1,20; Korea Selatan 31,5 dan 1,26.",
            "Di Asia, negara tempat perempuan menikah lebih tua cenderung punya lebih sedikit anak. Korea Selatan ada di ujung kanan bawah, Indonesia di kiri atas."),
          p("Setiap negara di grafik ini yang perempuannya rata-rata menikah di usia 25 tahun atau lebih punya kurang dari 2 anak per perempuan. Itu Tiongkok, Malaysia, Singapura, Jepang, Hong Kong dan Korea Selatan."),
          p("Di 179 negara yang punya kedua angka, korelasinya −0,62. Itu hubungan yang cukup kuat, tapi bukan bukti sebab-akibat. Pendidikan, pekerjaan perempuan dan kehidupan kota bisa menunda pernikahan dan kelahiran sekaligus."),
          p("Indonesia ada di sisi lain grafik. Perempuan Indonesia rata-rata menikah pada usia 22,4 tahun, dengan sekitar 2,5 anak per perempuan pada 2010–2015. Kalau usia menikah kita naik seperti Korea, grafik ini menunjukkan arah yang patut diperhatikan."),
        ],
        en: [
          h("Japan stopped marrying first, Korea followed faster"),
          p("If Korean births fell through marriage, marriage rates should show when it all began. The measure that compares across countries is weddings per 1,000 people. [7]"),
          p("In 1980 Korea recorded 10.6 weddings per 1,000 people. It was still 9.4 in 1996. Then it fell almost without a pause to 5.2 in 2017, half the 1980 rate."),
          p("Japan went through a similar fall earlier. Its rate dropped from 10.0 in 1970 to 6.7 in 1980. After that it held around 6 for twenty years, then slid to 4.9 in 2017."),
          p("Age at marriage moved the other way. By UN estimates, Korean women married at 23.3 on average in 1970 and at 31.5 in 2015. Men went from 27.2 to 33.9. [8]"),

          h("In Asia, the later women marry, the fewer children there are"),
          p("Is this pattern only Korean? I put 19 Asian countries on one chart. Across is women’s average age at marriage, and up is children per woman."),
          img(K_ASIA, 1600, 1040,
            "Scatter chart of 19 Asian countries. Women’s average age at marriage and children per woman in 2010–2015: Bangladesh 18.8 and 2.23; Laos 20.7 and 3.10; Indonesia 22.4 and 2.50; Vietnam 22.8 and 1.96; Pakistan 23.2 and 3.72; Philippines 23.4 and 3.04; Thailand 24.9 and 1.53; China 25.4 and 1.55; Malaysia 25.7 and 1.97; Singapore 27.9 and 1.23; Japan 29.2 and 1.40; Hong Kong 29.9 and 1.20; South Korea 31.5 and 1.26.",
            "In Asia, countries where women marry later tend to have fewer children. South Korea sits at the bottom right, Indonesia at the top left."),
          p("Every country on this chart where women marry at 25 or older on average has fewer than 2 children per woman. They are China, Malaysia, Singapore, Japan, Hong Kong and South Korea."),
          p("Across the 179 countries with both figures, the correlation is −0.62. That is a fairly strong link, but not proof of cause. Education, women’s work and city life can delay both marriage and births."),
          p("Indonesia sits at the other end of the chart. Indonesian women marry at 22.4 on average, with about 2.5 children per woman in 2010–2015. If our age at marriage rises the way Korea’s did, this chart shows a direction worth watching."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: Crude marriage rate (Our World in Data, berdasarkan PBB, OECD, Eurostat dan sumber lain), lewat repositori owid-datasets di GitHub, diunduh 12 Desember 2026. Angka terakhir di dataset ini adalah 2017.",
        "Data: Estimated average age at marriage, by gender (UN) dan Fertility, UN Population Division (revisi 2015), lewat repositori owid-datasets di GitHub. Usia menikah PBB diperkirakan dari porsi penduduk yang belum menikah, jadi berbeda dari usia menikah pertama di catatan sipil Korea yang dipakai di bagian sebelumnya.",
      ],
      en: [
        "Data: Crude marriage rate (Our World in Data, based on the UN, OECD, Eurostat and other sources), via the owid-datasets repository on GitHub, downloaded 12 December 2026. The latest year in this dataset is 2017.",
        "Data: Estimated average age at marriage, by gender (UN) and Fertility, UN Population Division (2015 revision), via the owid-datasets repository on GitHub. The UN age at marriage is estimated from the share of people never married, so it differs from the first-marriage age in Korea’s civil records used earlier.",
      ],
    },
  },
];
