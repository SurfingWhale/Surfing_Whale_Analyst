// app/lib/reading/sure/batch2.ts
//
// "How sure I am" boxes for the older studies (sorts 80–104 and 200–209).
// Lessons from the padel study, written into guides/aturan-menulis-studi.md
// on 12 Dec 2026. Each box sorts the study's own findings and limits into
// three tiers and adds one way to prove the study wrong. Every number is the
// study's own, in the notation of that language's version. These studies
// already have something to press or move, so this batch adds no guesses.
// The ledger study (101) is left out because its data is a made-up persona.
import type { ReadingConfig, Sure } from "../types";

type Pair = { id: Sure; en: Sure };

const BOXES: Record<string, Pair> = {
  "where-indonesia-s-new-electricity-came-from": {
    id: {
      solid: ["Dari 128,3 TWh listrik yang bertambah pada 2015 sampai 2024, 80,9% datang dari batu bara."],
      careful: [
        "Data ini mengukur listrik yang dibangkitkan, bukan kapasitas pembangkit.",
        "Angka 2024 masih bisa direvisi.",
      ],
      hunch: ["Porsi batu bara mendatar sejak 2020. Saya membacanya sebagai jeda, belum belokan, tapi itu masih tafsiran."],
      test: "Kalau porsi batu bara dalam listrik baru turun jelas beberapa tahun berturut-turut setelah 2024, bacaan “jeda” saya salah.",
    },
    en: {
      solid: ["Of the 128.3 TWh of electricity added between 2015 and 2024, 80.9% came from coal."],
      careful: [
        "This data measures electricity generated, not plant capacity.",
        "The 2024 figures may still be revised.",
      ],
      hunch: ["Coal’s share has gone flat since 2020. I read that as a pause, not yet a turn, but that is still a reading."],
      test: "If coal’s share of new electricity falls clearly for several years in a row after 2024, my “pause” reading is wrong.",
    },
  },
  "mapping-indonesia-s-power-plants-and-where-the-map-goes-wrong": {
    id: {
      solid: [
        "75,0% kapasitas pembangkit di daftar ini ada di Jawa.",
        "13 pembangkit tercatat di satu koordinat yang sama, dan koordinat itu salah.",
      ],
      careful: [
        "Daftar ini hanya mencakup sekitar dua pertiga kapasitas, dan datanya dari 2021.",
        "Wilayah ditentukan dengan kotak koordinat, jadi batasnya kasar.",
      ],
      hunch: ["Ke mana 13 pembangkit itu seharusnya berada belum saya ketahui."],
      test: "Kalau daftar kapasitas nasional yang lengkap menunjukkan porsi Jawa jauh di bawah tiga perempat, angka utama saya salah.",
    },
    en: {
      solid: [
        "75.0% of the capacity in this list is in Java.",
        "13 plants share one coordinate, and that coordinate is wrong.",
      ],
      careful: [
        "The list covers only about two-thirds of capacity, and the data is from 2021.",
        "Regions are drawn as coordinate boxes, so their edges are rough.",
      ],
      hunch: ["Where those 13 plants really belong, I don’t know yet."],
      test: "If a complete national capacity list puts Java’s share well below three-quarters, my headline number is wrong.",
    },
  },
  "what-a-million-rupiah-from-2000-buys-today": {
    id: {
      solid: [
        "Satu juta rupiah dari tahun 2000 sekarang hanya membeli sekitar 250 ribu rupiah barang.",
        "Kerusakan terbesar terjadi sebelum 2010.",
      ],
      careful: [
        "Inflasi sepuluh tahun terakhir lebih rendah daripada Filipina dan Vietnam, tapi uang dari 2010 tetap kehilangan lebih dari 40% nilainya sampai 2025.",
        "IHK adalah keranjang rata-rata, jadi belanja keluargamu bisa naik lebih cepat atau lebih lambat.",
      ],
      hunch: [],
      test: "Kalau harga barang yang benar-benar kamu beli naik jauh lebih lambat daripada IHK sejak 2000, gambaran ini terlalu muram untukmu.",
    },
    en: {
      solid: [
        "A million rupiah from 2000 now buys only about 250 thousand rupiah of goods.",
        "Most of the damage was done before 2010.",
      ],
      careful: [
        "Inflation over the last decade was lower than in the Philippines and Viet Nam, but money from 2010 still lost more than 40% of its value by 2025.",
        "The CPI is an average basket, so your own family’s spending can rise faster or slower.",
      ],
      hunch: [],
      test: "If the prices of what you actually buy rose much more slowly than the CPI since 2000, this picture is too gloomy for you.",
    },
  },
  "indonesia-s-economy-and-its-emissions-grew-in-step": {
    id: {
      solid: [
        "Dari 1990 sampai 2022, PDB tumbuh 4,9 kali dan CO₂ fosil 4,8 kali.",
        "Porsi batu bara naik dari sekitar 36% ke sekitar 56% antara 2015 dan 2025.",
      ],
      careful: [
        "Total emisi turun setelah 2015 karena sektor lahan, dan estimasi lahan itu kasar.",
        "Data PDB berhenti di 2022, dan yang dihitung hanya CO₂.",
      ],
      hunch: [],
      test: "Kalau CO₂ fosil berhenti naik selama beberapa tahun sementara PDB terus tumbuh, keduanya sudah lepas dan argumen saya perlu diperbarui.",
    },
    en: {
      solid: [
        "From 1990 to 2022, GDP grew 4.9 times and fossil CO₂ 4.8 times.",
        "Coal’s share rose from about 36% to about 56% between 2015 and 2025.",
      ],
      careful: [
        "Total emissions fell after 2015 because of land use, and the land-use estimates are rough.",
        "The GDP data ends in 2022, and only CO₂ is counted.",
      ],
      hunch: [],
      test: "If fossil CO₂ stops rising for several years while GDP keeps growing, the two have come apart and my argument needs updating.",
    },
  },
  "staying-aboard-the-titanic-the-lifeboat-seats-nobody-took": {
    id: {
      solid: [
        "467 kursi sekoci tidak pernah terisi.",
        "Enam sekoci pertama punya 365 kursi dan membawa 197 orang menurut hitungan 1912, atau 158 menurut perkiraan modern.",
        "Lightoller bersaksi bahwa saat itu dia belum tahu keadaannya darurat.",
      ],
      careful: [
        "Perbandingan sisi kanan dan kiri hanya memakai enam sekoci dan hitungan 1912 yang kasar: 55% lawan 52%.",
        "Hasil soal tarif memakai 891 penumpang dan hanya mengukur siapa yang selamat, bukan siapa yang naik sekoci.",
      ],
      hunch: ["Penilaian saya atas label psikologi mana yang cocok adalah tafsiran, bukan hasil hitungan."],
      test: "Kalau daftar nama per sekoci menunjukkan sekoci-sekoci pertama hampir hanya berisi penumpang yang kabinnya dekat dek sekoci, kursi kosong lebih banyak soal jarak daripada soal penolakan.",
    },
    en: {
      solid: [
        "467 lifeboat seats were never filled.",
        "The first six boats had 365 seats and carried 197 people by the 1912 count, or 158 by the modern estimate.",
        "Lightoller testified that at that point he did not know it was an emergency.",
      ],
      careful: [
        "The starboard and port comparison uses only six boats and the rough 1912 counts: 55% against 52%.",
        "The fare result uses 891 passengers and measures only who survived, not who boarded.",
      ],
      hunch: ["My judgement of which psychological label fits is a reading, not a calculation."],
      test: "If the lists of names per boat show the first boats held almost only passengers whose cabins were near the boat deck, the empty seats were more about distance than refusal.",
    },
  },
  "what-waiting-costs-putting-life-off-in-healthy-years-and-rupiah": {
    id: {
      solid: ["Porsi pemuda 16 sampai 30 tahun yang belum menikah naik dari 55,8% ke 71,0%."],
      careful: [
        "Hitungan tabungan dan tahun sehat adalah skenario, bukan ramalan.",
        "Batas harga rumah subsidi diambil dari berita, dan perbandingan upah hanya untuk satu tahun.",
      ],
      hunch: [],
      test: "Kalau kamu memasukkan angka hidupmu sendiri ke skenario ini dan biaya menunggu hampir hilang, kesimpulan saya tidak berlaku untukmu.",
    },
    en: {
      solid: ["The share of 16 to 30-year-olds who are not married rose from 55.8% to 71.0%."],
      careful: [
        "The savings and healthy-years figures are scenarios, not forecasts.",
        "The subsidised-house price cap comes from news reports, and the wage comparison covers one year.",
      ],
      hunch: [],
      test: "If you put your own numbers into these scenarios and the cost of waiting nearly disappears, my conclusion does not apply to you.",
    },
  },
  "you-can-so-you-must-the-achievement-society-in-public-data": {
    id: {
      solid: [
        "Median usia peraih medali senam artistik putri turun dari 25 ke 16, bertahan di 16 sampai 17, lalu naik ke 19 pada 2016.",
        "83% atlet Olimpiade pulang tanpa medali.",
      ],
      careful: [
        "Korelasi di sini hanya antarnegara, dan setiap Olimpiade hanya punya sekitar 20 peraih medali senam.",
        "Sebagian usia atlet pernah dipalsukan.",
      ],
      hunch: ["Bahwa angka-angka ini mencerminkan masyarakat yang menuntut kita terus berprestasi adalah bacaan saya. Kelelahan tidak diukur di data ini."],
      test: "Kalau data per orang menunjukkan bahwa tekanan untuk berprestasi tidak berhubungan dengan kelelahan, bacaan saya melemah.",
    },
    en: {
      solid: [
        "The median age of women’s artistic gymnastics medallists fell from 25 to 16, held at 16 to 17, then rose to 19 in 2016.",
        "83% of Olympians go home without a medal.",
      ],
      careful: [
        "The correlations here are between countries only, and each Games has only about 20 gymnastics medallists.",
        "Some athletes’ ages were falsified.",
      ],
      hunch: ["That these numbers reflect a society that keeps asking us to achieve is my reading. Burnout is not measured in this data."],
      test: "If person-level data shows that pressure to achieve has nothing to do with burnout, my reading weakens.",
    },
  },
  "the-third-place-economy-what-it-takes-to-keep-a-coffee-shop-open": {
    id: {
      solid: [
        "Biaya bahan Fore hampir tidak bergerak. Biaya lainnya yang menentukan apakah Fore untung.",
        "Fore dan Kenangan butuh lima sampai delapan tahun untuk mulai untung.",
      ],
      careful: [
        "Angka ketahanan usaha berasal dari Amerika Serikat. Indonesia tidak menerbitkan data serupa.",
        "Grafik balik modal dan kalkulator adalah model dengan nilai contoh, bukan data.",
      ],
      hunch: [
        "Bahwa kebanyakan kafe di Indonesia tutup karena kehabisan kas, bukan karena persaingan, masih bersandar pada data negara lain.",
        "Padel tidak harus mengikuti Swedia, karena cuaca, kota dan harga kita berbeda.",
      ],
      test: "Kalau BPS menerbitkan data ketahanan usaha dan kafe di Indonesia ternyata paling banyak tutup di tahun pertama, cerita kehabisan kas pelan-pelan saya salah.",
    },
    en: {
      solid: [
        "Fore’s ingredient costs barely moved. Its other costs decide whether it makes a profit.",
        "Fore and Kenangan needed five to eight years to turn a profit.",
      ],
      careful: [
        "The survival figures are American. Indonesia publishes no equivalent.",
        "The payback chart and calculator are models with example values, not data.",
      ],
      hunch: [
        "That most Indonesian cafés close because they run out of cash, not because of competition, still rests on another country’s data.",
        "Padel need not follow Sweden, because our weather, cities and prices are different.",
      ],
      test: "If BPS publishes business survival data and Indonesian cafés turn out to close mostly in their first year, my slow cash-drain story is wrong.",
    },
  },
  "marathons-got-slower-because-more-of-us-started-running": {
    id: {
      solid: [
        "Dalam perbandingan 1999 dan 2013, sekitar 70% perlambatan hilang begitu komposisi pelari disamakan.",
        "Untuk London Marathon 2027, 1.338.544 orang mendaftar undian.",
      ],
      careful: ["Data kebanyakan dari Amerika Serikat, berhenti di 2013, dan hanya mencatat pelari yang finis."],
      hunch: ["Sisa 1,7 menit saya baca sebagai lebih banyak orang yang berlari untuk finis. Data tidak mengukur alasan orang berlari."],
      test: "Kalau hasil per pelari dari lomba di Indonesia menunjukkan rata-rata melambat padahal komposisi pelarinya tetap, argumen saya tidak berlaku di sini.",
    },
    en: {
      solid: [
        "Comparing 1999 and 2013, about 70% of the slowdown disappears once the mix of runners is held fixed.",
        "For the 2027 London Marathon, 1,338,544 people entered the ballot.",
      ],
      careful: ["The data is mostly American, stops in 2013, and only records runners who finished."],
      hunch: ["I read the remaining 1.7 minutes as more people running to finish. The data does not measure why people run."],
      test: "If runner-level results from Indonesian races show average times slowing while the mix of runners stays the same, my argument does not hold here.",
    },
  },
  "indomaret-alfamart-and-the-konbini-how-far-is-the-nearest-shop": {
    id: {
      solid: ["Dihitung per orang, Indonesia punya satu toko dari tiga jaringan besar untuk setiap 6.100 orang, dibanding satu per 2.200 orang di Jepang dan satu per 940 orang di Korea."],
      careful: [
        "Hitungan antarnegara tidak setara: Indonesia hanya tiga jaringan terbesar, Thailand hanya 7-Eleven.",
        "Rasio per orang tidak mengukur jarak ke toko, dan survei belanjanya condong ke kota.",
      ],
      hunch: ["Bahwa warung membuat Indonesia tidak perlu menyusul Jepang masih dugaan. Belum ada hitungan nasional jumlah warung."],
      test: "Kalau hitungan warung nasional menunjukkan jumlahnya kecil, celah itu tidak diisi warung dan argumen saya salah.",
    },
    en: {
      solid: ["Per person, Indonesia has one store from the three big chains for every 6,100 people, against one per 2,200 people in Japan and one per 940 in Korea."],
      careful: [
        "The country counts are not like for like: Indonesia counts only the three biggest chains, Thailand only 7-Eleven.",
        "A per-person ratio says nothing about distance to a shop, and the shopping survey leans urban.",
      ],
      hunch: ["That warung mean Indonesia never needs to catch Japan is still a guess. There is no national count of warung."],
      test: "If a national warung count shows there are few of them, warung are not filling the gap and my argument is wrong.",
    },
  },
  "how-many-years-of-your-life-go-to-the-commute": {
    id: {
      solid: ["Menurut TomTom, Bandung dan Medan sekarang lebih lambat daripada Jakarta."],
      careful: [
        "Hampir tiga tahun waktu terjaga untuk satu jam perjalanan sekali jalan adalah skenario dengan angka bulat, bukan perjalanan nyata siapa pun.",
        "TomTom hanya mengukur mobil, dan studi stres menunjukkan hubungan, bukan sebab.",
      ],
      hunch: ["Seberapa besar selisih harga rumah yang bisa menebus tahun-tahun itu belum saya ketahui."],
      test: "Kalau komuter jarak jauh ternyata sama bahagianya dengan yang tinggal dekat setelah pendapatan disamakan, biaya tersembunyi itu lebih kecil dari yang saya bilang.",
    },
    en: {
      solid: ["By TomTom’s measure, Bandung and Medan are now slower than Jakarta."],
      careful: [
        "Nearly three waking years for a one-hour commute each way is a round-number scenario, not anyone’s real journey.",
        "TomTom only measures cars, and the stress studies show a link, not a cause.",
      ],
      hunch: ["How big a gap in house prices it takes to make up for those years, I don’t know yet."],
      test: "If long-distance commuters turn out to be as happy as those who live close once income is held equal, the hidden cost is smaller than I say.",
    },
  },
  "more-motorbikes-more-deaths-indonesia-viet-nam-and-thailand": {
    id: {
      solid: ["Dalam data WHO 2021, Vietnam punya motor paling banyak per orang dan Thailand paling sedikit, tapi jalan Thailand yang paling mematikan."],
      careful: [
        "Empat negara bukan sampel, dan estimasi kematian WHO adalah hasil model dengan rentang.",
        "Kendaraan terdaftar mencakup motor yang sudah tidak dipakai.",
      ],
      hunch: ["Faktor mana yang paling berpengaruh, entah kecepatan, alkohol, jalan, atau jarak ke rumah sakit, belum bisa dipisahkan."],
      test: "Kalau data dari jauh lebih banyak negara menunjukkan bahwa motor per orang memang meramalkan kematian di jalan, saya keliru menyuruh berhenti menyalahkan jumlah motor.",
    },
    en: {
      solid: ["In WHO’s 2021 data, Viet Nam has the most motorbikes per person and Thailand the fewest, yet Thailand’s roads are the deadliest."],
      careful: [
        "Four countries are not a sample, and WHO’s death estimates are modelled, with ranges.",
        "Registered vehicles include bikes that are no longer used.",
      ],
      hunch: ["Which factor matters most, whether speed, alcohol, roads or distance to a hospital, cannot be separated yet."],
      test: "If data from many more countries shows that motorbikes per person do predict road deaths, I was wrong to say stop blaming the number of bikes.",
    },
  },
  "korea-s-missing-babies-shorter-hours-later-weddings": {
    id: {
      solid: [
        "Jam kerja turun sekitar sepertiga sementara kelahiran terus jatuh.",
        "Hanya 5,8% kelahiran 2024 terjadi di luar nikah.",
      ],
      careful: [
        "Semua grafik adalah tren, bukan sebab-akibat.",
        "Angka Bank of Korea adalah estimasi model yang saya baca lewat berita, dan deret jam kerja adalah rata-rata semua pekerja.",
      ],
      hunch: ["Apakah kenaikan 2024 dan 2025 bertahan setelah efek pandemi habis."],
      test: "Kalau pernikahan terus naik tapi kelahiran turun lagi, kunci ceritanya bukan di pernikahan.",
    },
    en: {
      solid: [
        "Working hours fell by about a third while births kept falling.",
        "Only 5.8% of 2024 births were outside marriage.",
      ],
      careful: [
        "Every chart is a trend, not cause and effect.",
        "The Bank of Korea figures are model estimates I read through the news, and the hours series is an average of all workers.",
      ],
      hunch: ["Whether the rise in 2024 and 2025 lasts once the pandemic effect wears off."],
      test: "If marriages keep rising but births fall again, the key to the story is not marriage.",
    },
  },
  "perang-sepatu-lari-kenapa-hoka-dan-on-ada-di-kaki-semua-pelari": {
    id: {
      solid: ["Hoka dan On tumbuh tujuh kali lipat sejak 2020, dengan margin kotor yang jauh lebih tebal daripada Nike."],
      careful: [
        "Tahun fiskal tiap perusahaan berbeda, dan hari persediaan adalah perkiraan kasar dari saldo akhir tahun.",
        "Laporan keuangan tidak memisahkan sepatu lari dari sepatu untuk gaya.",
      ],
      hunch: ["Bahwa Nike sendiri yang membuka celah lewat rak toko yang ia tinggalkan adalah tafsiran dari korelasi antar perusahaan dan antar tahun."],
      test: "Kalau suatu hari penjualan sepatu lari dilaporkan terpisah dan pertumbuhan Hoka dan On ternyata datang dari sepatu gaya, argumen saya perlu diubah.",
    },
    en: {
      solid: ["Hoka and On grew sevenfold since 2020, with much thicker gross margins than Nike."],
      careful: [
        "Each company’s fiscal year is different, and inventory days are a rough estimate from year-end balances.",
        "The accounts do not separate running shoes from lifestyle shoes.",
      ],
      hunch: ["That Nike opened the gap itself, through the store shelves it left, is a reading of correlations across companies and years."],
      test: "If running shoe sales are one day reported separately and Hoka and On’s growth turns out to come from lifestyle shoes, my argument needs to change.",
    },
  },
  "orang-new-york-tidak-takut-panas-mereka-takut-basah": {
    id: {
      solid: ["Dari 44,3 juta perjalanan Citi Bike 2024, panas sampai 32 °C hanya memotong beberapa persen perjalanan, sedangkan dingin memotong separuh."],
      careful: [
        "Data hujan per jam mungkin mencatat sebagian jam hujan sebagai kering, jadi efek hujan kemungkinan sedikit lebih kecil dari yang sebenarnya.",
        "Satu stasiun cuaca mewakili seluruh kota, dan hubungan porsi non-anggota dengan penurunan saat hujan adalah korelasi.",
      ],
      hunch: ["Perilaku pesepeda di udara panas dan lembap setiap hari, seperti di Jakarta, belum teruji."],
      test: "Kalau operator sepeda sewa di kota tropis membuka datanya dan perjalanan turun tajam di atas 30 °C, sikap saya soal panas salah.",
    },
    en: {
      solid: ["Across 44.3 million Citi Bike trips in 2024, heat up to 32 °C cut trips by only a few percent, while cold cut them by half."],
      careful: [
        "The hourly rain record may log some rainy hours as dry, so the rain effect is probably a little smaller than the real one.",
        "One weather station stands for the whole city, and the link between non-member share and the drop in rain is a correlation.",
      ],
      hunch: ["How riders behave in heat and humidity every day, as in Jakarta, is still untested."],
      test: "If a bike share operator in a tropical city opens its data and trips drop sharply above 30 °C, my stance on heat is wrong.",
    },
  },
  "perempuan-belum-menyalip-laki-laki-di-lari-100-mil": {
    id: {
      solid: ["Di barisan depan lomba 100 mil, perempuan masih 8 sampai 10% lebih lambat daripada laki-laki."],
      careful: [
        "Data hanya berisi pelari yang finis di lomba yang tercatat di ITRA, dan perbandingan selisih memakai 251 lomba.",
        "Selisih yang hampir hilang di barisan belakang saya jelaskan dengan batas waktu, bukan dengan perempuan yang menyalip.",
      ],
      hunch: ["Apakah perempuan lebih jarang menyerah, dan kenapa porsi perempuan tetap 15%."],
      test: "Kalau data setelah 2021 menunjukkan perempuan di barisan depan menyamai laki-laki, judul saya sudah kedaluwarsa.",
    },
    en: {
      solid: ["At the front of 100-mile races, women are still 8 to 10% slower than men."],
      careful: [
        "The data holds only finishers in races listed with ITRA, and the gap comparison uses 251 races.",
        "I explain the gap nearly vanishing at the back with cut-off times, not with women overtaking.",
      ],
      hunch: ["Whether women give up less often, and why the women’s share stays at 15%."],
      test: "If data after 2021 shows women at the front matching men, my headline is out of date.",
    },
  },
  "tuan-rumah-olimpiade-menang-lewat-jumlah-atlet-bukan-lebih-hebat": {
    id: {
      solid: ["Semua 16 tuan rumah Olimpiade musim panas dari 1948 sampai 2016 memenangi porsi medali lebih besar, dan tambahan itu terutama datang dari jumlah atlet yang jauh lebih banyak."],
      careful: [
        "Meksiko 1968 adalah pencilan, jadi saya memakai median.",
        "Uji nomor yang sama hanya memakai nomor perorangan, dan nama nomor bisa berubah antar Olimpiade.",
      ],
      hunch: ["Apakah atlet terbaik tuan rumah sedikit terbantu oleh penonton dan arena yang mereka kenal."],
      test: "Kalau data per atlet menunjukkan peringkat dunia atlet tuan rumah naik jelas saat bertanding di rumah, efek penonton lebih besar dari yang saya bilang.",
    },
    en: {
      solid: ["All 16 Summer Olympic hosts from 1948 to 2016 won a bigger share of medals, and the extra came mostly from fielding far more athletes."],
      careful: [
        "Mexico 1968 is an outlier, so I use the median.",
        "The same-event test uses individual events only, and event names can change between Games.",
      ],
      hunch: ["Whether the host’s best athletes get a small lift from the crowd and a venue they know."],
      test: "If athlete-level data shows host athletes’ world rankings rising clearly when they compete at home, the crowd effect is bigger than I say.",
    },
  },
  "naturalisasi-membeli-satu-anak-tangga-bukan-tiket-ke-piala-dunia": {
    id: {
      solid: ["Generasi lokal 2021 sampai 2022 menaklukkan tim yang lebih lemah, dan era naturalisasi menaklukkan tim setara."],
      careful: [
        "Sampelnya kecil: melawan tim kuat hanya ada 3 laga di setiap periode sebelum 2024.",
        "Data tidak mencatat susunan pemain, jadi efek naturalisasi tidak bisa dipisahkan dari pelatih atau taktik.",
      ],
      hunch: ["Bahwa membeli pemain lagi tidak cukup untuk anak tangga ketiga adalah tafsiran dari pola kebobolan, bukan hasil uji statistik."],
      test: "Kalau timnas mulai rutin menang atau seri melawan tim kuat Asia dengan susunan pemain yang sama, tafsiran saya salah.",
    },
    en: {
      solid: ["The home-grown 2021 to 2022 side beat weaker teams, and the naturalised era beat teams of equal strength."],
      careful: [
        "The sample is small: against strong teams there are only 3 matches in each period before 2024.",
        "The data has no line-ups, so naturalisation cannot be separated from the coach or tactics.",
      ],
      hunch: ["That buying more players will not reach the third step is a reading of the goals conceded, not a statistical test."],
      test: "If the national team starts regularly winning or drawing against Asia’s strong sides with the same squad, my reading is wrong.",
    },
  },
  "untung-menendang-pertama-di-adu-penalti-sudah-hilang": {
    id: {
      solid: [
        "Sejak 2010, tim yang menendang pertama menang 47,7% dari adu penalti yang urutannya tercatat.",
        "Untuk 1990 sampai 2009, penendang pertama menang 55 dari 86, atau 64%.",
      ],
      careful: [
        "Urutan tendangan hanya tercatat di 268 dari 734 adu penalti, dan sampel ini tidak acak.",
        "Batas di 2010 saya pilih sendiri, dan pembagian lain memberi angka yang sedikit berbeda.",
      ],
      hunch: ["Bahwa yang masih membantu adalah penonton sendiri."],
      test: "Kalau urutan tendangan untuk lebih banyak adu penalti sejak 2010 menunjukkan penendang pertama masih unggul jelas, saya salah.",
    },
    en: {
      solid: [
        "Since 2010, the team kicking first has won 47.7% of the shootouts whose order was recorded.",
        "From 1990 to 2009, the first kicker won 55 of 86, or 64%.",
      ],
      careful: [
        "The kicking order was recorded in only 268 of 734 shootouts, and that sample is not random.",
        "I chose the 2010 split myself, and other splits give slightly different numbers.",
      ],
      hunch: ["That what still helps is the home crowd."],
      test: "If the kicking order for more shootouts since 2010 shows the first kicker still clearly ahead, I am wrong.",
    },
  },
  "stadion-kosong-membuktikan-penonton-adalah-pemain-ke-12": {
    id: {
      solid: ["Di lima liga terbesar Eropa, sekitar tiga perempat keuntungan kandang hilang ketika stadion kosong."],
      careful: [
        "Pandemi juga mengubah jadwal, pramusim, dan aturan pergantian pemain.",
        "Angka kartu kuning berasal dari dua studi lain dengan sampel dan periode berbeda.",
      ],
      hunch: ["Bahwa VAR sedang mengikis keuntungan kandang secara perlahan belum diuji."],
      test: "Kalau keuntungan kandang tidak kembali setelah penonton kembali, penonton bukan penjelasannya.",
    },
    en: {
      solid: ["In Europe’s five biggest leagues, about three-quarters of home advantage vanished when stadiums were empty."],
      careful: [
        "The pandemic also changed the schedule, pre-season and substitution rules.",
        "The yellow card figures come from two other studies with different samples and periods.",
      ],
      hunch: ["That VAR is slowly wearing home advantage down is untested."],
      test: "If home advantage did not come back once crowds returned, crowds are not the explanation.",
    },
  },
  "belanja-besar-di-liga-inggris-membeli-gengsi-bukan-lompatan": {
    id: {
      solid: ["Dari 260 musim klub antara 2010 dan 2023, klub yang belanja banyak cenderung finis tinggi, tapi belanja bersih musim itu hampir tidak meramalkan apakah klub naik atau turun."],
      careful: [
        "Biaya transfer adalah perkiraan media dari Transfermarkt, tanpa gaji, bonus, dan biaya agen.",
        "Klub yang baru promosi tidak masuk analisis perubahan poin.",
      ],
      hunch: ["Efek belanja jangka panjang, dua atau tiga musim kemudian."],
      test: "Kalau belanja bersih ternyata meramalkan perubahan poin dua atau tiga musim kemudian, belanja besar memang membeli lompatan, hanya lebih lambat.",
    },
    en: {
      solid: ["Across 260 club seasons between 2010 and 2023, big spenders tend to finish high, but a season’s net spend barely predicts whether a club rises or falls."],
      careful: [
        "Transfer fees are media estimates from Transfermarkt, without wages, bonuses or agent fees.",
        "Newly promoted clubs are left out of the points-change analysis.",
      ],
      hunch: ["The long-run effect of spending, two or three seasons later."],
      test: "If net spend turns out to predict points changes two or three seasons later, big spending does buy a jump, just a slower one.",
    },
  },
  "f1-makin-mudah-ditebak-dan-penontonnya-justru-makin-banyak": {
    id: {
      solid: ["Dari 1.172 Grand Prix sejak 1950, pemenang makin sering sudah terlihat sejak hari Sabtu, dan 2023 adalah musim paling didominasi satu tim dalam sejarah."],
      careful: [
        "Angka penonton berasal dari rilis Formula 1 sendiri, bukan audit independen.",
        "Penonton di sirkuit bukan penonton televisi.",
      ],
      hunch: ["Apakah pertumbuhan penonton bertahan setelah efek Netflix memudar."],
      test: "Kalau fase dominasi berikutnya datang dan penonton di sirkuit turun, keyakinan lama soal hasil yang tidak pasti ternyata benar.",
    },
    en: {
      solid: ["Across 1,172 Grands Prix since 1950, the winner is more and more often clear by Saturday, and 2023 was the most dominated season by one team in history."],
      careful: [
        "The attendance figures come from Formula 1’s own releases, not an independent audit.",
        "Trackside crowds are not television audiences.",
      ],
      hunch: ["Whether the growth in crowds lasts once the Netflix effect fades."],
      test: "If the next era of dominance comes and trackside crowds fall, the old belief about uncertain outcomes was right after all.",
    },
  },
  "medali-olimpiade-indonesia-terjebak-di-kolam-yang-terlalu-kecil": {
    id: {
      solid: ["38 dari 40 medali Olimpiade Indonesia datang dari dua cabang yang hanya membagikan sekitar 45 medali."],
      careful: [
        "Modelnya hanya memakai satu Olimpiade, Paris 2024, dan satu edisi bisa dipengaruhi kebetulan.",
        "PDB hanya pendekatan untuk uang yang benar-benar dibelanjakan untuk olahraga.",
      ],
      hunch: ["Bahwa Indonesia bisa sukses di cabang bela diri. Saya hanya bisa menunjukkan negara dengan pendapatan serupa sukses di sana."],
      test: "Kalau beberapa Olimpiade berikutnya menunjukkan negara dengan pendapatan serupa jarang mendapat medali bela diri, saran saya keliru.",
    },
    en: {
      solid: ["38 of Indonesia’s 40 Olympic medals came from two sports that award only about 45 medals."],
      careful: [
        "The model uses a single Games, Paris 2024, and one edition can turn on luck.",
        "GDP is only a stand-in for what is really spent on sport.",
      ],
      hunch: ["That Indonesia can succeed in combat sports. I can only show that countries with similar incomes do."],
      test: "If the next few Games show countries with similar incomes rarely winning combat sports medals, my advice is wrong.",
    },
  },
  "everest-makin-ramai-tapi-justru-makin-aman": {
    id: {
      solid: ["Everest tiga kali lebih ramai dibanding tahun 1990-an, tapi peluang meninggal per orang yang sampai ke puncak turun dari sekitar 7 menjadi sekitar 1 per 100."],
      careful: [
        "Pencatatan staf yang dibayar pada 1980-an dan 1990-an kemungkinan kurang lengkap.",
        "Data 2020 sampai 2024 dihitung per ekspedisi, data sebelumnya per orang.",
      ],
      hunch: ["Berapa kematian yang disebabkan langsung oleh antrean, karena lama menunggu tidak dicatat."],
      test: "Kalau data lama menunggu menunjukkan kematian naik tajam di hari-hari paling ramai, keramaian lebih berbahaya dari yang saya bilang.",
    },
    en: {
      solid: ["Everest is three times as crowded as in the 1990s, yet the chance of dying per person who reaches the top fell from about 7 to about 1 in 100."],
      careful: [
        "Records of paid staff in the 1980s and 1990s are probably incomplete.",
        "Data for 2020 to 2024 is counted per expedition, earlier data per person.",
      ],
      hunch: ["How many deaths the queues cause directly, because waiting time is not recorded."],
      test: "If waiting-time data shows deaths rising sharply on the busiest days, crowding is more dangerous than I say.",
    },
  },
  "bpjs-menyelamatkan-dompet-masalahnya-kini-di-tempat-lain": {
    id: {
      solid: ["Sejak 2014, porsi biaya kesehatan yang dibayar langsung dari kantong rumah tangga turun dari 51% menjadi 31%."],
      careful: [
        "Angkanya rata-rata per orang, jadi tidak menunjukkan apakah keluarga miskin di daerah terpencil merasakan penurunan yang sama.",
        "Data ini tidak mengukur kualitas layanan, antrean, atau ketersediaan obat.",
      ],
      hunch: ["Bahwa JKN penyebab utama penurunan. Waktu dan besarnya perubahan menunjuk ke sana, tapi pendapatan dan program daerah juga berperan."],
      test: "Kalau negara tetangga tanpa program serupa mengalami penurunan yang sama pada periode itu, JKN bukan penjelasannya.",
    },
    en: {
      solid: ["Since 2014, the share of health spending paid straight out of household pockets fell from 51% to 31%."],
      careful: [
        "The figures are per-person averages, so they cannot show whether poor families in remote areas saw the same drop.",
        "This data does not measure quality of care, queues or medicine supply.",
      ],
      hunch: ["That JKN is the main cause of the drop. The timing and size point there, but rising incomes and regional programmes played a part too."],
      test: "If neighbouring countries without a similar programme saw the same drop over the same years, JKN is not the explanation.",
    },
  },
  "zona-biru-lebih-banyak-dijual-daripada-dibuktikan": {
    id: {
      solid: ["Negara yang punya zona biru memang berumur panjang, tapi tidak lebih panjang dari Spanyol, Chili, atau Korea Selatan."],
      careful: [
        "Data per negara tidak bisa membandingkan Okinawa atau Sardinia dengan daerah lain di negaranya sendiri.",
        "Daftar manusia tertua hanya memuat orang yang dokumennya lengkap, jadi punya bias ke negara kaya.",
      ],
      hunch: ["Berapa dari 46 orang Jepang di daftar itu berasal dari Okinawa belum saya ketahui."],
      test: "Kalau data per daerah menunjukkan Okinawa atau Sardinia jauh mengungguli daerah lain di negaranya setelah pendapatan disamakan, klaim zona biru lebih kuat dari yang saya bilang.",
    },
    en: {
      solid: ["Countries with a blue zone do live long, but no longer than Spain, Chile or South Korea."],
      careful: [
        "Country data cannot compare Okinawa or Sardinia with other regions of their own country.",
        "The oldest-people list only includes those with complete documents, so it leans towards rich countries.",
      ],
      hunch: ["How many of the 46 Japanese people on that list come from Okinawa, I don’t know yet."],
      test: "If regional data shows Okinawa or Sardinia far ahead of the rest of their countries once income is held equal, the blue zone claim is stronger than I say.",
    },
  },
  "cappuccino-indonesia-murah-bagi-turis-mahal-bagi-baristanya": {
    id: {
      solid: ["Cappuccino di Indonesia termasuk yang paling murah di survei 87 negara, tapi barista Indonesia harus bekerja sekitar 78 menit untuk membeli satu gelas. Barista di Australia cukup 10 menit."],
      careful: [
        "Data berasal dari laporan sukarela, dan Indonesia hanya punya 8 kafe di data.",
        "Upah tidak termasuk tip, uang makan, bonus, atau tunjangan lain.",
      ],
      hunch: [],
      test: "Kalau survei upah barista yang lebih besar di Indonesia memberi angka jauh di atas laporan ini, menit kerja per gelas akan turun dan argumen saya melemah.",
    },
    en: {
      solid: ["A cappuccino in Indonesia is among the cheapest in the 87-country survey, yet an Indonesian barista must work about 78 minutes to buy one. A barista in Australia needs 10 minutes."],
      careful: [
        "The data comes from voluntary reports, and Indonesia has only 8 cafés in it.",
        "Wages leave out tips, meal money, bonuses and other benefits.",
      ],
      hunch: [],
      test: "If a bigger survey of Indonesian barista wages gives much higher figures than these reports, the minutes per cup would fall and my argument would weaken.",
    },
  },
};

export const SURE_2: Record<string, ReadingConfig> = Object.fromEntries(
  Object.entries(BOXES).map(([slug, b]) => [slug, { id: { sure: b.id }, en: { sure: b.en } }]),
);
