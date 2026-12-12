// app/lib/projectArguments/deep/batch2.ts
// Deeper versions, batch 2: the Titanic, what waiting costs, the achievement
// society and the marathon boom. Every number was recomputed from the public
// datasets named in the footnotes (Dec 2026); the charts come from
// scripts/charts/deep-batch-2/charts.py.
import type { Deepening } from "../deepen";
import { p, h, img, tbl } from "../blocks";

const T_FAM = "/work/titanic-stayed/family-size.png";
const W_SICK = "/work/cost-of-waiting/healthy-and-sick-years.png";
const A_GAMES = "/work/achievement-society/how-many-games.png";
const M_RACES = "/work/marathon/races-and-runners.png";

export const DEEP_2: Deepening[] = [
  // ── Staying aboard the Titanic ────────────────────────────────────────
  {
    short: "Staying aboard the Titanic",
    inserts: [
      {
        before: 9,
        id: [
          h("Keluarga besar paling jarang selamat, terutama di kelas tiga"),
          p("Ada satu potongan data lagi yang menguji gagasan bahwa bergerak cepat itu penting. Kalau naik sekoci butuh keputusan cepat, rombongan besar seharusnya paling dirugikan. Rombongan harus menunggu semua anggotanya berkumpul dulu."),
          p("Saya kembali ke dataset latihan berisi 891 penumpang. Dataset ini mencatat jumlah saudara, pasangan, orang tua dan anak yang ikut berlayar bersama setiap penumpang. [1]"),
          img(T_FAM, 1600, 960,
            "Batang berkelompok porsi penumpang yang selamat menurut kelas dan jumlah kerabat di kapal. Kelas satu: sendirian 53%, satu sampai tiga kerabat 73%, empat atau lebih 67% (6 orang). Kelas dua: 35%, 63%, 100% (2 orang). Kelas tiga: 21%, 41%, 7% (54 orang).",
            "Rombongan kecil paling sering selamat, sedangkan keluarga besar di kelas tiga hampir semuanya tidak selamat."),
          p("Penumpang yang bepergian sendirian selamat 30%, yaitu 163 dari 537 orang. Yang membawa satu sampai tiga kerabat selamat 58%, atau 169 dari 292 orang. Yang membawa empat kerabat atau lebih hanya selamat 16%, yaitu 10 dari 62 orang."),
          p("Polanya tetap ada di dalam kelas tiga, jadi ini bukan sekadar soal kelas. Di kelas tiga, 21% penumpang sendirian selamat. Penumpang dengan rombongan kecil selamat 41%. Dari 54 anggota keluarga besar, hanya 4 yang selamat."),
          p("Rombongan kecil justru paling beruntung. Rombongan seperti itu sering berisi perempuan dan anak, yang didahulukan. Sebaliknya, 411 dari 537 penumpang yang bepergian sendirian adalah laki-laki."),
          p("Tafsiran saya untuk keluarga besar adalah waktu. Keluarga berisi enam atau delapan orang harus saling mencari di kapal yang miring, lalu memutuskan bersama. Data ini tidak mencatat hal itu, jadi anggap ini dugaan, bukan temuan."),

          h("Anak-anak juga tidak mendapat peluang yang sama"),
          p("Aturan “perempuan dan anak dulu” ternyata berlaku sangat tidak rata. Tabel berikut memakai dataset yang sama, untuk penumpang yang berusia di bawah 16 tahun. [1] [2]"),
          tbl([
            "Kelas | Anak di bawah 16 tahun | Yang selamat | Persen",
            "Kelas satu | 6 | 5 | 83%",
            "Kelas dua | 19 | 19 | 100%",
            "Kelas tiga | 58 | 25 | 43%",
          ]),
          p("Semua anak kelas dua dalam dataset ini selamat. Di kelas tiga, kurang dari separuh yang selamat. Kelas tiga juga menampung 58 dari 83 anak, jadi ketimpangan ini menyentuh sebagian besar anak di kapal."),
          p("Rasa aman di jam pertama menjelaskan sebagian kursi yang kosong. Jarak dari kabin ke dek sekoci mungkin menjelaskan sebagian yang lain. Kalimat terakhir itu juga dugaan, karena data ini tidak mencatat letak kabin semua penumpang."),
        ],
        en: [
          h("Big families were the least likely to survive, above all in third class"),
          p("One more cut of the data tests the idea that moving fast mattered. If getting into a lifeboat took a quick decision, large groups should have done worst. A group has to wait until everyone is together."),
          p("I went back to the training set of 891 passengers. It records how many siblings, spouses, parents and children sailed with each passenger. [1]"),
          img(T_FAM, 1600, 960,
            "Grouped bars of the share of passengers who survived, by class and number of relatives aboard. First class: alone 53%, one to three relatives 73%, four or more 67% (6 people). Second class: 35%, 63%, 100% (2 people). Third class: 21%, 41%, 7% (54 people).",
            "Small groups survived most often, while almost no one in a large third-class family survived."),
          p("Passengers travelling alone survived 30% of the time, 163 of 537 people. Those with one to three relatives survived 58% of the time, 169 of 292. Those with four or more relatives survived only 16% of the time, 10 of 62."),
          p("The pattern holds inside third class, so this is not just about class. In third class, 21% of those travelling alone survived. Those in small groups survived 41% of the time. Of 54 members of large families, only 4 survived."),
          p("Small groups did best of all. Such groups often included women and children, who went first. By contrast, 411 of the 537 people travelling alone were men."),
          p("My reading of the large families is about time. A family of six or eight had to find each other on a tilting ship and then decide together. The data does not record this, so treat it as a guess, not a finding."),

          h("Children did not get the same chance either"),
          p("The rule of “women and children first” turns out to have been applied very unevenly. The table below uses the same dataset, for passengers younger than 16. [1] [2]"),
          tbl([
            "Class | Children under 16 | Survived | Share",
            "First class | 6 | 5 | 83%",
            "Second class | 19 | 19 | 100%",
            "Third class | 58 | 25 | 43%",
          ]),
          p("Every second-class child in this dataset survived. In third class, fewer than half did. Third class also held 58 of the 83 children, so this gap touched most of the children on board."),
          p("The sense of safety in the first hour explains some of the empty seats. The distance from a cabin to the boat deck may explain some of the rest. That last sentence is also a guess, because this data does not record where every passenger slept."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: dataset latihan Titanic berisi 891 penumpang, salinan seaborn-data di GitHub, diunduh 12 Desember 2026. Ini sebagian dari daftar penumpang, bukan seluruh orang di kapal. Jumlah kerabat adalah kolom saudara dan pasangan ditambah kolom orang tua dan anak.",
        "Anak adalah penumpang yang usianya tercatat di bawah 16 tahun, sesuai kolom who di salinan itu. Sebanyak 177 penumpang tidak punya catatan usia, jadi jumlah anak yang sebenarnya bisa lebih besar.",
      ],
      en: [
        "Data: the Titanic training set of 891 passengers, the seaborn-data copy on GitHub, downloaded 12 December 2026. It is part of the passenger list, not everyone aboard. Relatives are the siblings-and-spouses column plus the parents-and-children column.",
        "Children are passengers whose recorded age is under 16, following the who column in that copy. 177 passengers have no recorded age, so the true number of children may be larger.",
      ],
    },
  },

  // ── What waiting costs ────────────────────────────────────────────────
  {
    short: "What waiting costs",
    inserts: [
      {
        before: 2,
        id: [
          h("Hidup makin panjang, tapi tahun sakit di ujungnya ikut memanjang"),
          p("Ada bantahan yang wajar terhadap hitungan tahun sehat tadi. Harapan hidup terus naik, jadi mungkin menunggu makin murah dari tahun ke tahun."),
          p("Saya mengujinya dengan data Institute for Health Metrics and Evaluation (IHME). Lembaga ini menghitung tahun sehat dan tahun sakit untuk setiap negara. Angkanya sedikit berbeda dari WHO karena metodenya berbeda. [1]"),
          p("Antara 1990 dan 2016, harapan hidup orang Indonesia naik dari 63,6 ke 71,7 tahun. Dari tambahan 8,0 tahun itu, sekitar 6,8 tahun adalah tahun sehat. Sisanya, sekitar 1,2 tahun, adalah tambahan tahun sakit."),
          p("Jadi kabar baiknya nyata, karena sebagian besar tambahan umur adalah umur sehat. Tapi tahun sakit di ujung hidup tidak menyusut. Tahun sakit itu justru bertambah dari 7,5 ke 8,7 tahun."),
          p("Sekarang bandingkan dengan negara lain. Perhatikan panjang batang oranye di setiap baris."),
          img(W_SICK, 1600, 960,
            "Batang bertumpuk tahun sehat dan tahun sakit yang diharapkan sejak lahir, 2016. Indonesia 63,0 tahun sehat ditambah 8,7 tahun sakit, total 71,7. Filipina 61,6 + 8,5. Vietnam 65,9 + 8,6. Malaysia 66,4 + 9,1. Thailand 67,9 + 9,8. Tiongkok 67,8 + 8,5. Korea Selatan 70,8 + 10,2. Jepang 73,2 + 10,8. Dunia 63,1 + 9,4.",
            "Negara yang hidup lebih lama tidak lepas dari tahun sakit; Jepang justru punya ekor sakit terpanjang."),
          p("Jepang punya harapan hidup tertinggi di grafik ini, 83,9 tahun. Tapi Jepang juga punya tahun sakit terpanjang, 10,8 tahun. Di setiap negara di grafik ini, sekitar 11 sampai 13% hidup dijalani dengan sakit."),
          p("Artinya, hidup yang lebih panjang tidak menghapus masa sakit. Masa sakit itu tetap ada, hanya pindah ke usia yang lebih tua."),
          p("Bantahan tadi benar sebagian, karena menunggu sedikit lebih murah daripada tahun 1990. Tapi tahun sehat tetap terbatas. Setiap tahun yang ditunda tetap diambil dari tumpukan yang sama."),
        ],
        en: [
          h("Lives are getting longer, but the sick years at the end are growing too"),
          p("There is a fair objection to the healthy-year arithmetic above. Life expectancy keeps rising, so perhaps waiting gets cheaper every year."),
          p("I tested it with data from the Institute for Health Metrics and Evaluation (IHME). The institute estimates healthy years and sick years for every country. Its numbers differ a little from the WHO's because the methods differ. [1]"),
          p("Between 1990 and 2016, life expectancy in Indonesia rose from 63.6 to 71.7 years. Of those 8.0 extra years, about 6.8 were healthy years. The rest, about 1.2 years, were extra sick years."),
          p("So the good news is real, because most of the added life is healthy life. But the sick years at the end of life did not shrink. They grew from 7.5 to 8.7 years."),
          p("Now compare other countries. Watch the length of the orange bar in each row."),
          img(W_SICK, 1600, 960,
            "Stacked bars of the healthy and sick years expected at birth, 2016. Indonesia 63.0 healthy years plus 8.7 sick years, 71.7 in total. Philippines 61.6 + 8.5. Vietnam 65.9 + 8.6. Malaysia 66.4 + 9.1. Thailand 67.9 + 9.8. China 67.8 + 8.5. South Korea 70.8 + 10.2. Japan 73.2 + 10.8. World 63.1 + 9.4.",
            "Countries that live longer do not escape the sick years; Japan has the longest sick tail of all."),
          p("Japan has the highest life expectancy on this chart, 83.9 years. But Japan also has the most sick years, 10.8. In every country on this chart, about 11 to 13% of life is lived in ill health."),
          p("In other words, a longer life does not remove the sick years. They are still there, only moved to an older age."),
          p("The objection is partly right, because waiting is a little cheaper than in 1990. But healthy years are still limited. Every year you put off still comes out of the same pile."),
        ],
      },
      {
        before: 6,
        id: [
          h("Dibanding tetangga, perempuan Indonesia masih menikah muda"),
          p("Data BPS di atas menunjukkan anak muda yang belum menikah makin banyak. Saya ingin tahu seberapa besar perubahan itu kalau dilihat dari jauh."),
          p("Perserikatan Bangsa-Bangsa (PBB) memperkirakan usia rata-rata saat pertama menikah dari sensus dan survei setiap negara. Data terakhir untuk Indonesia adalah tahun 2017. [2]"),
          tbl([
            "Negara | Tahun data | Perempuan | Laki-laki",
            "Indonesia | 1995 | 22,2 | 25,8",
            "Indonesia | 2017 | 22,4 | 27,1",
            "Vietnam | 2015 | 22,8 | 26,9",
            "Thailand | 2010 | 24,9 | 28,5",
            "Malaysia | 2010 | 25,7 | 28,0",
            "Singapura | 2010 | 27,9 | 30,4",
            "Jepang | 2015 | 29,2 | 30,5",
          ]),
          p("Selama lebih dari dua puluh tahun, usia menikah perempuan Indonesia hampir tidak bergerak, dari 22,2 ke 22,4 tahun. Laki-laki menikah sedikit lebih belakangan, dari 25,8 ke 27,1 tahun."),
          p("Perempuan di Thailand menikah sekitar dua setengah tahun lebih tua. Perempuan di Jepang menikah hampir tujuh tahun lebih tua."),
          p("Jadi lonjakan di data BPS kemungkinan besar perubahan yang baru, terutama setelah 2020. Perubahan itu belum terlihat di perkiraan PBB yang berhenti di 2017."),
          p("Ini mendukung sikap sabar saya soal menikah. Menunda beberapa tahun tidak membuat seseorang jauh dari kebiasaan kawasan ini. Tapi data ini tidak bisa bilang apakah menunda itu pilihan atau keterpaksaan."),
        ],
        en: [
          h("Next to the neighbours, Indonesian women still marry young"),
          p("The BPS data above shows more young people staying unmarried. I wanted to know how big that change looks from further away."),
          p("The United Nations (UN) estimates the average age at first marriage from each country’s censuses and surveys. Its latest figure for Indonesia is from 2017. [2]"),
          tbl([
            "Country | Year of data | Women | Men",
            "Indonesia | 1995 | 22.2 | 25.8",
            "Indonesia | 2017 | 22.4 | 27.1",
            "Vietnam | 2015 | 22.8 | 26.9",
            "Thailand | 2010 | 24.9 | 28.5",
            "Malaysia | 2010 | 25.7 | 28.0",
            "Singapore | 2010 | 27.9 | 30.4",
            "Japan | 2015 | 29.2 | 30.5",
          ]),
          p("For more than twenty years, the age at which Indonesian women marry barely moved, from 22.2 to 22.4. Men married a little later, rising from 25.8 to 27.1."),
          p("Women in Thailand marry about two and a half years older. Women in Japan marry almost seven years older."),
          p("So the jump in the BPS data is most likely a recent change, mostly after 2020. It does not show yet in the UN estimate, which stops in 2017."),
          p("This supports my patient stance on marriage. Waiting a few years does not put anyone far from the habits of this region. But this data cannot say whether waiting is a choice or something people are pushed into."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: Healthy Life Expectancy dari IHME Global Burden of Disease, lewat repositori owid-datasets milik Our World in Data di GitHub, diunduh 12 Desember 2026. Tahun sakit adalah tahun yang dijalani dengan disabilitas. Angka terakhir di dataset ini adalah 2016.",
        "Data: Estimated average age at marriage, by gender (UN), lewat repositori owid-datasets di GitHub. Setiap negara punya tahun data yang berbeda, jadi bandingkan angkanya sebagai perkiraan kasar.",
      ],
      en: [
        "Data: Healthy Life Expectancy from the IHME Global Burden of Disease study, via Our World in Data’s owid-datasets repository on GitHub, downloaded 12 December 2026. Sick years are years lived with disability. The latest year in this dataset is 2016.",
        "Data: Estimated average age at marriage, by gender (UN), via the owid-datasets repository on GitHub. Each country has a different latest year, so compare the figures only roughly.",
      ],
    },
  },

  // ── The achievement society ───────────────────────────────────────────
  {
    short: "The achievement society",
    inserts: [
      {
        before: 9,
        id: [
          h("Tiga dari empat atlet Olimpiade hanya datang sekali"),
          p("Ada uji lain untuk gagasan Han tentang prestasi tanpa batas. Kalau sistemnya terus mencari pemenang baru, kebanyakan atlet seharusnya muncul sekali lalu hilang."),
          p("Saya menghitung berapa kali setiap atlet ikut Olimpiade Musim Panas, dari 1896 sampai 2016. Ada 114.985 atlet dalam data ini. [1]"),
          img(A_GAMES, 1800, 880,
            "Dua grafik batang. Kiri: porsi atlet menurut berapa kali ikut Olimpiade, 73,7% sekali, 18,7% dua kali, 5,6% tiga kali, 2,0% empat kali atau lebih. Kanan: porsi yang pernah meraih medali, 16,1%, 30,2%, 46,1% dan 60,4%.",
            "Kebanyakan atlet Olimpiade hanya datang sekali, dan yang terus kembali kebanyakan adalah peraih medali."),
          p("Sebanyak 73,7% atlet hanya ikut satu kali. Hanya 2,0% yang ikut empat kali atau lebih."),
          p("Sekarang lihat panel kanan. Dari atlet yang hanya datang sekali, 16,1% pernah meraih medali. Dari atlet yang datang empat kali atau lebih, 60,4% pernah meraih medali."),
          p("Hati-hati membaca angka ini. Atlet yang ikut lebih sering punya lebih banyak kesempatan untuk menang. Atlet yang menang juga lebih mungkin dikirim lagi. Data ini tidak bisa memisahkan kedua arah itu."),
          p("Yang bisa saya katakan cocok dengan Han, walau tidak membuktikannya. Panggung prestasi tertinggi diisi terutama oleh orang yang datang sekali lalu pergi. Yang bertahan kebanyakan adalah pemenang."),

          h("Semua medali Olimpiade Indonesia sampai 2016 datang dari tiga cabang"),
          p("Uji kedua lebih dekat dengan rumah. Dari 1952 sampai 2016, Indonesia mengirim 275 atlet ke Olimpiade Musim Panas. Hanya 35 di antaranya pulang membawa medali. [1] [2]"),
          tbl([
            "Cabang | Emas | Perak | Perunggu | Total",
            "Bulu tangkis | 7 | 6 | 6 | 19",
            "Angkat besi | 0 | 5 | 5 | 10",
            "Panahan | 0 | 1 | 0 | 1",
          ]),
          p("Semua 30 medali itu datang dari bulu tangkis, angkat besi dan panahan. Medali pertama baru datang pada 1988, dari panahan beregu putri."),
          p("Bagi saya, ini sisi lain dari masyarakat prestasi. Banyak atlet berangkat, tapi prestasi tertinggi terkumpul di sedikit cabang dan sedikit orang. Sebagian besar atlet kembali tanpa medali, persis seperti desain olahraganya."),
        ],
        en: [
          h("Three in four Olympians come only once"),
          p("There is another test of Han’s idea of achievement without limits. If the system keeps looking for new winners, most athletes should appear once and then vanish."),
          p("I counted how many times each athlete took part in the Summer Olympics, from 1896 to 2016. There are 114,985 athletes in this data. [1]"),
          img(A_GAMES, 1800, 880,
            "Two bar charts. Left: share of athletes by how many Games they attended, 73.7% once, 18.7% twice, 5.6% three times, 2.0% four or more. Right: share who ever won a medal, 16.1%, 30.2%, 46.1% and 60.4%.",
            "Most Olympians come only once, and the ones who keep coming back are mostly medal winners."),
          p("Of all athletes, 73.7% took part only once. Only 2.0% took part four times or more."),
          p("Now look at the right panel. Of the athletes who came once, 16.1% ever won a medal. Of those who came four times or more, 60.4% did."),
          p("Read these numbers with care. Athletes who come more often have more chances to win. Athletes who win are also more likely to be sent again. This data cannot separate the two directions."),
          p("What I can say fits Han, though it does not prove him right. The highest stage of achievement is filled mostly by people who come once and leave. Those who stay are mostly winners."),

          h("All of Indonesia’s Olympic medals up to 2016 came from three sports"),
          p("The second test is closer to home. From 1952 to 2016, Indonesia sent 275 athletes to the Summer Olympics. Only 35 of them came home with a medal. [1] [2]"),
          tbl([
            "Sport | Gold | Silver | Bronze | Total",
            "Badminton | 7 | 6 | 6 | 19",
            "Weightlifting | 0 | 5 | 5 | 10",
            "Archery | 0 | 1 | 0 | 1",
          ]),
          p("All 30 of those medals came from badminton, weightlifting and archery. The first one only came in 1988, from the women’s archery team."),
          p("To me, this is the other side of the achievement society. Many athletes set out, but the top results gather in a few sports and a few people. Most athletes return without a medal, exactly as the sport is designed."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: “120 years of Olympic history”, dari sports-reference.com, diterbitkan ulang oleh TidyTuesday pada 27 Juli 2021, diunduh 12 Desember 2026. Hanya Olimpiade Musim Panas 1896–2016, tanpa kompetisi seni. Setiap atlet dihitung menurut nomor identitasnya di data itu.",
        "Medali Indonesia dihitung sekali per nomor pertandingan, jadi medali ganda bulu tangkis dihitung satu. Data berhenti di 2016, jadi medali Tokyo 2020 dan Paris 2024 belum termasuk.",
      ],
      en: [
        "Data: “120 years of Olympic history”, from sports-reference.com, republished by TidyTuesday on 27 July 2021, downloaded 12 December 2026. Summer Olympics 1896–2016 only, without art competitions. Each athlete is counted by their id number in that data.",
        "Indonesia’s medals are counted once per event, so a badminton doubles medal counts as one. The data stops in 2016, so the Tokyo 2020 and Paris 2024 medals are not included.",
      ],
    },
  },

  // ── The marathon boom ─────────────────────────────────────────────────
  {
    short: "The marathon boom",
    inserts: [
      {
        before: 7,
        id: [
          h("Perempuan naik dari 29% menjadi 39% pelari New York"),
          p("Bagian sebelumnya bilang perlambatan datang dari siapa yang berlari. Dua angka berikut menunjukkan wajah barunya. [1]"),
          p("Pada 1999, perempuan adalah 28,9% finisher di sampel New York. Pada 2013, porsinya 39,0%. Usia tengah pelari naik dari 38 ke 40 tahun. Pelari berusia 50 tahun ke atas naik dari 18,3% ke 20,5%."),
          p("Pada 2013, waktu tengah perempuan di sampel itu 4 jam 38 menit, dan laki-laki 4 jam 11 menit. Jadi kalau porsi perempuan naik, rata-rata seluruh lomba ikut melambat. Itu terjadi bahkan kalau tidak ada satu pelari pun yang melambat."),
          p("Bagi saya, ini kabar baik yang tampak seperti kabar buruk. Lomba makin lambat karena makin banyak orang yang dulu tidak berlari kini ikut."),

          h("Sebagian besar maraton ternyata lomba kecil"),
          p("Foto maraton biasanya foto lautan orang di kota besar. Tabel lomba di data yang sama bercerita lain. [2]"),
          img(M_RACES, 1600, 1160,
            "Dua grafik. Atas: batang jumlah maraton di berkas data per tahun, naik dari 192 pada 2000 ke 775 pada 2013. Bawah: garis jumlah finisher lomba di posisi tengah, 330 pada 2000, lalu sekitar 180 sampai 250 setiap tahun, dan 195 pada 2013.",
            "Jumlah lomba di berkas ini naik empat kali lipat, tapi lomba yang biasa tetap kecil, sekitar dua ratus finisher."),
          p("Pada 2013 ada 775 maraton di berkas ini. Lomba di posisi tengah hanya punya 195 finisher. Sebanyak 627 lomba, atau 81%, punya kurang dari seribu finisher."),
          p("New York, lomba terbesar di berkas itu, punya 50.062 finisher. Satu lomba New York sama dengan lebih dari 250 lomba berukuran tengah."),
          p("Ada catatan penting. Jumlah lomba di berkas ini naik dari 192 ke 775 sebagian karena cakupan datanya makin luas. Jadi jangan membaca batang di atas sebagai jumlah semua maraton di dunia."),
          p("Yang tetap kuat adalah bentuknya. Di setiap tahun sejak 2001, lomba di posisi tengah punya sekitar 180 sampai 250 finisher. Ledakan maraton adalah ledakan banyak lomba kecil, bukan hanya lomba raksasa."),
        ],
        en: [
          h("Women went from 29% to 39% of New York’s runners"),
          p("The earlier section said the slowdown comes from who is running. Two numbers show what the new field looks like. [1]"),
          p("In 1999, women were 28.9% of finishers in the New York sample. By 2013 they were 39.0%. The middle age of runners rose from 38 to 40. Runners aged 50 and over rose from 18.3% to 20.5%."),
          p("In 2013, the middle finish time for women in that sample was 4 hours 38 minutes, and for men 4 hours 11 minutes. So when the share of women rises, the average for the whole race slows. That happens even if not a single runner gets slower."),
          p("To me, this is good news that looks like bad news. Races got slower because more people who never used to run now take part."),

          h("Most marathons turn out to be small races"),
          p("Marathon photos are usually photos of a sea of people in a big city. The race table in the same data tells a different story. [2]"),
          img(M_RACES, 1600, 1160,
            "Two charts. Top: bars of the number of marathons in the data file each year, rising from 192 in 2000 to 775 in 2013. Bottom: a line of finishers in the middle race, 330 in 2000, then about 180 to 250 each year, and 195 in 2013.",
            "The number of races in this file grew fourfold, but the typical race stayed small, at about two hundred finishers."),
          p("In 2013 there were 775 marathons in this file. The middle race had only 195 finishers. 627 races, or 81%, had fewer than a thousand finishers."),
          p("New York, the biggest race in the file, had 50,062 finishers. One New York equals more than 250 middle-sized races."),
          p("One important caveat. The number of races in this file grew from 192 to 775 partly because the data covers more races over time. So do not read the bars above as the number of all marathons in the world."),
          p("What holds up is the shape. In every year since 2001, the middle race had about 180 to 250 finishers. The marathon boom is a boom of many small races, not only of the giant ones."),
        ],
      },
    ],
    notes: {
      id: [
        "Data: catatan pelari New York di paket data4marathons (BYU), sampel separuh dari semua finisher, 1999 sampai 2013, tanpa 2010 dan 2012. Usia tengah dan waktu tengah adalah median.",
        "Data: tabel race_info di paket yang sama, 2000 sampai 2013. Tabel ini mencatat lomba yang dikumpulkan para peneliti, bukan sensus semua maraton. Lomba di posisi tengah adalah median jumlah finisher.",
      ],
      en: [
        "Data: New York runner records in the data4marathons package (BYU), a half sample of all finishers, 1999 to 2013, without 2010 and 2012. Middle age and middle time are medians.",
        "Data: the race_info table in the same package, 2000 to 2013. It records the races the researchers collected, not a census of every marathon. The middle race is the median number of finishers.",
      ],
    },
  },
];
