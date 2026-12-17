// app/lib/projectArguments/partD.ts
// Argumentative Indonesian rewrites (Dec 2026). Numbers from projectDrafts.ts.
import type { ArgumentRewrite } from "./types";
import { p, h, b, q, fn, img } from "./blocks";

export const PART_D: ArgumentRewrite[] = [
  // ── The commute ───────────────────────────────────────────────────────
  {
    short: "The commute",
    title: "Rumah murah di pinggir kota dibayar dengan tiga tahun hidupmu",
    kicker: "Data · Des 2026",
    claim:
      "Rumah yang lebih murah di pinggir Jabodetabek sering tidak benar-benar murah. Satu jam perjalanan sekali jalan menghabiskan hampir tiga tahun waktu terjaga sepanjang karier, ditambah uang dan suasana hati. Macet bukan sekadar gangguan harian. Macet adalah bagian dari harga rumah yang tidak tertulis di brosur.",
    method:
      "Data · Survei Komuter Jabodetabek BPS 2023, TomTom Traffic Index 2025, riset terbitan tentang perjalanan kerja dan kesejahteraan, hitungan skenario dengan Python",
    facts: ["Studi data publik", "BPS, TomTom", "Skenario, bukan ramalan"],
    made: [
      { label: "Peran", value: "Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude" },
      {
        label: "Data",
        value:
          "Survei Komuter Jabodetabek BPS 2023, seperti dilaporkan Tirto, Katadata dan GoodStats; halaman kota TomTom Traffic Index 2025; Kahneman dan rekan (Science, 2004); Stutzer dan Frey (2008)",
      },
      { label: "Alat", value: "Python, matplotlib" },
      { label: "Sumber", value: "Hanya data publik. Tidak ada data klien atau proyek pribadi" },
    ],
    blocks: [
      h("Macet kita keluhkan setiap hari, tapi jarang kita hitung"),
      p("Bayangkan seorang pekerja kantoran yang tinggal di Bekasi dan bekerja di Sudirman. Ia berangkat sebelum subuh selesai dan pulang setelah anaknya tidur. Kalau ditanya bagaimana harinya, jawaban pertamanya hampir pasti soal jalan: “Macet parah.”"),
      p("Kita mengeluhkan macet begitu sering sampai keluhan itu tidak lagi terdengar seperti angka. Kebanyakan dari kita menerimanya sebagai harga yang wajar. Rumah di pinggir kota lebih murah dan lebih luas, jadi perjalanan panjang terasa seperti kompromi yang masuk akal."),
      p("Saya ingin membantah anggapan itu. Klaim saya: perjalanan kerja yang panjang adalah biaya rumah yang paling sering lupa dihitung. Biaya itu dibayar dalam tiga mata uang sekaligus, yaitu tahun hidup, rupiah dan suasana hati."),
      p("Studi ini pasangan dari studi saya tentang biaya menunda hidup. Studi itu menghitung tahun yang kita habiskan untuk menunda sesuatu. Studi ini menghitung jam yang tidak pernah bisa kita pakai sama sekali. Pertanyaannya sederhana: berapa sebenarnya harga satu perjalanan ke kantor?"),

      h("Sepertiga komuter Jabodetabek butuh satu jam atau lebih sekali jalan"),
      p("Mulai dari ukuran paling dasar, yaitu lama perjalanan. Perhatikan batang paling kanan di grafik berikut, yaitu komuter yang butuh satu jam atau lebih."),
      img("/work/commute/commute-time.png", 1600, 840,
        "Grafik batang lama perjalanan sekali jalan komuter Jabodetabek: 25,8% kurang dari 30 menit, 38,7% antara 30 dan 59 menit, 35,5% satu jam atau lebih.",
        "Hanya sekitar seperempat komuter Jabodetabek sampai di tempat kerja dalam kurang dari setengah jam, menurut survei BPS Oktober 2023."),
      p("Badan Pusat Statistik (BPS) mensurvei 19.050 rumah tangga di Jabodetabek pada Oktober 2023. [1] Sekitar 3,6 juta orang pergi bekerja ke kota lain setiap hari. Dari semua komuter, 38,7% butuh 30 menit sampai satu jam sekali jalan. Sebanyak 35,5% butuh satu jam atau lebih."),
      p("Artinya, perjalanan satu jam bukan kasus ekstrem. Perjalanan satu jam adalah pengalaman sepertiga komuter. Hanya sekitar seperempat yang sampai dalam kurang dari setengah jam."),

      h("Jakarta bukan lagi kota termacet di Indonesia"),
      p("Lalu seberapa lambat jalannya? TomTom mengukurnya dari GPS jutaan mobil. [2] Pada grafik berikut, perhatikan posisi kota-kota Indonesia yang berwarna oranye dibanding tetangganya."),
      img("/work/commute/cities.png", 1900, 1000,
        "Dua grafik batang untuk sembilan kota Asia pada 2025. Waktu menempuh 10 km: Bandung 32 menit 26 detik, Medan 31 menit 55 detik, Manila 31 menit 45 detik, Surabaya 27 menit 54 detik, Tokyo 27 menit 31 detik, Jakarta 26 menit 19 detik, Bangkok 22 menit 59 detik, Singapura 21 menit 21 detik, Kuala Lumpur 17 menit 55 detik. Jam yang hilang di jam sibuk per tahun: Manila 143, Medan 132, Bandung 129, Jakarta 125, Bangkok 115, Tokyo 100, Surabaya 94, Kuala Lumpur 84, Singapura 81.",
        "Pada 2025 Bandung dan Medan lebih lambat daripada Jakarta, dan pengemudi di empat kota Indonesia kehilangan lebih banyak jam di jam sibuk daripada pengemudi Kuala Lumpur atau Singapura."),
      p("Pada 2025, rata-rata butuh 26 menit 19 detik untuk menempuh 10 kilometer di Jakarta. Seorang pengemudi Jakarta kehilangan 125 jam di jam sibuk sepanjang tahun itu. Angka itu 2,5 jam lebih banyak daripada 2024. Kecepatan di jam sibuk hanya 17,8 kilometer per jam. Pesepeda yang cukup terlatih bisa lebih cepat."),
      p("Kejutannya ada di luar ibu kota. Bandung (32 menit 26 detik per 10 km) dan Medan (31 menit 55 detik) sekarang lebih lambat daripada Jakarta. Pengemudi Medan kehilangan 132 jam, sementara pengemudi Kuala Lumpur hanya 84 jam."),
      p("Singapura dan Tokyo juga punya macet. Bedanya, kota-kota itu membangun kereta lebih awal, jadi warganya punya cara lain untuk pergi bekerja. Petunjuk ini penting untuk bagian akhir tulisan."),

      h("Satu jam sekali jalan sama dengan hampir tiga tahun waktu terjaga"),
      p("Jam per tahun masih terasa abstrak. Jadi saya menjumlahkannya sepanjang karier. [3] Lihat batang ketiga di grafik berikut, yaitu satu jam sekali jalan."),
      img("/work/commute/lifetime.png", 1700, 960,
        "Grafik batang tahun terjaga yang habis untuk perjalanan kerja selama 35 tahun bekerja: 1,4 tahun untuk 30 menit sekali jalan, 2,2 tahun untuk 45 menit, 2,9 tahun untuk 60 menit, dan 4,3 tahun untuk 90 menit.",
        "Perjalanan 90 menit sekali jalan menghabiskan 4,3 tahun waktu terjaga dalam satu karier, lebih lama dari kebanyakan kuliah sarjana; ini skenario, bukan pengukuran."),
      p("Saya memakai karier yang biasa saja: 240 hari kerja setahun selama 35 tahun. Satu jam sekali jalan berarti 480 jam setahun. Sepanjang karier, jumlahnya sekitar 2,9 tahun waktu terjaga, dengan hitungan 16 jam terjaga per hari."),
      p("Pada 90 menit sekali jalan, jumlahnya 4,3 tahun. Banyak orang dari Bogor atau Bekasi mengenal perjalanan selama itu. Waktu itu lebih lama daripada masa kuliah sarjana pada umumnya. Semuanya dihabiskan dengan duduk di tengah macet atau berdiri di kereta."),
      p("Angka 125 jam per tahun dari TomTom juga bisa dijumlahkan dengan cara yang sama. Itu hanya keterlambatan di atas perjalanan normal. Selama karier yang sama, keterlambatan itu saja mencapai sekitar tiga perempat tahun waktu terjaga."),

      h("Jalan juga memotong gaji, sekitar Rp 6 juta setahun"),
      p("Biaya kedua adalah uang. Dalam survei BPS yang sama, 43,99% komuter dari Tangerang Selatan mengeluarkan lebih dari Rp 25 ribu per hari untuk perjalanan. [1] Porsinya 37,86% untuk komuter dari Depok dan 34,74% dari Kota Bogor."),
      p("Dalam 240 hari kerja, Rp 25 ribu per hari menjadi Rp 6 juta setahun. Itu sebelum pengeluaran lain apa pun. Selisih harga rumah yang terasa besar mulai tergerus oleh biaya yang dibayar sedikit demi sedikit setiap pagi."),

      h("Perjalanan pagi adalah bagian hari yang paling tidak disukai"),
      p("Di sinilah perjalanan kerja berhenti menjadi soal logistik dan menjadi soal kesejahteraan. Pada 2004, Daniel Kahneman dan rekan meminta 909 perempuan pekerja di Texas menyusun ulang hari sebelumnya, jam demi jam. [4] Mereka lalu menilai perasaan mereka di setiap bagian hari itu."),
      p("Perjalanan pagi mendapat nilai paling rendah dari semua kegiatan yang mereka nilai. Nilainya bahkan di bawah bekerja itu sendiri."),
      p("Ekonom Alois Stutzer dan Bruno Frey kemudian menemukan apa yang mereka sebut paradoks komuter. [5] Orang dengan perjalanan lebih panjang melaporkan kepuasan hidup yang lebih rendah. Gaji lebih tinggi atau rumah lebih murah tidak sepenuhnya menutup kekurangan itu. Saat memilih tempat tinggal, kita cenderung meremehkan seberapa besar perjalanan harian akan menguras kita."),
      p("Riset di Indonesia menunjuk ke arah yang sama. Sebuah studi Universitas Indonesia yang dilaporkan Tirto mengaitkan setiap tambahan 10 menit perjalanan dengan kecenderungan stres 0,8 sampai 1,8% lebih tinggi. [6] Generasi yang rajin mencatat langkah dan jam tidur hampir tidak pernah mencatat kebiasaan harian terbesarnya, yaitu perjalanan ke kantor."),
      q("Setiap jam di jalan adalah satu jam yang tidak dipakai untuk tidur, berolahraga, memasak, atau bersama orang yang kamu sayangi. Perjalanan kerja tidak muncul di aplikasi kebugaran, tapi perjalanan itu membentuk semua yang muncul di sana."),

      h("Argumen tandingan terkuat: orang memilih rumah jauh dengan sadar"),
      p("Argumen tandingan yang paling kuat begini. Orang dewasa tidak bodoh. Mereka tahu perjalanannya panjang, dan mereka tetap memilih rumah yang lebih luas dan lebih murah. Kalau pilihan itu buruk, mengapa jutaan orang membuatnya?"),
      p("Sebagian argumen ini benar. Banyak orang memang tidak punya pilihan yang lebih baik dengan gaji yang ada. Tapi riset Stutzer dan Frey justru menjawab bagian lainnya. Orang yang perjalanannya lebih panjang tidak mendapat ganti yang cukup dari gaji atau harga rumah. Artinya, pilihan itu sering dibuat dengan perkiraan biaya yang terlalu rendah."),
      p("Ada juga batas yang harus saya akui. Saya tidak punya data selisih harga rumah antara Jakarta dan pinggirannya. Jadi saya tidak bisa menghitung titik impas untuk satu keluarga. Saya hanya bisa menunjukkan sisi biaya yang biasanya tidak ikut dihitung."),
      p("Keberatan kedua juga masuk akal. Penumpang KRL atau MRT bisa membaca atau beristirahat, tidak seperti pengemudi mobil. Data TomTom memang hanya mencakup mobil, jadi angka keterlambatannya tidak berlaku untuk mereka. Tapi data lama perjalanan BPS mencakup semua komuter, dan sepertiganya tetap butuh satu jam atau lebih."),

      h("Yang tidak bisa ditunjukkan data ini"),
      b("TomTom hanya mencakup mobil. Pengendara motor dan penumpang KRL, MRT dan TransJakarta tidak ada di angkanya, padahal merekalah sebagian besar orang yang benar-benar bergerak."),
      b("Survei BPS memberi lama perjalanan dalam rentang, jadi saya tidak bisa menghitung rata-rata perjalanan yang tepat. Angka seumur hidup adalah skenario dengan angka bulat, bukan perjalanan nyata siapa pun."),
      b("Studi stres dan riset kesejahteraan menunjukkan hubungan, bukan bukti bahwa perjalanan kerja menyebabkan stres pada satu orang tertentu. Orang memilih tempat tinggal, dan pilihan itu datang bersama perbedaan lain."),
      b("Saya tidak bisa membuka laporan BPS itu sendiri. Saya memakai angka seperti yang dilaporkan Tirto, Katadata dan GoodStats."),

      h("Sikap saya: hitung perjalanan sebagai bagian dari harga rumah"),
      p("Tidak ada orang yang memilih perjalanan panjang demi perjalanan itu sendiri. Perjalanan datang bersama pekerjaan, sewa dan rumah yang terjangkau. Tapi saya yakin perjalanan itu harus dihitung jujur saat kita membuat pilihan tersebut."),
      p("Satu jam sekali jalan berarti sekitar tiga tahun waktu terjaga dan pukulan nyata pada suasana hati. Bagi komuter yang membayar Rp 25 ribu sehari, biayanya juga sekitar Rp 6 juta setahun. Rumah yang lebih murah di pinggir kota hanya benar-benar murah kalau tahun-tahun itu bernilai lebih kecil bagimu daripada selisih harganya."),
      p("Untuk kamu yang sedang mencari rumah: tulis lama perjalanan dalam tahun, bukan dalam menit, lalu letakkan di samping harga rumah. Untuk pembuat kebijakan: kota yang membangun kereta lebih awal tetap macet, tapi warganya punya jalan keluar. Bandung dan Medan sekarang lebih lambat daripada Jakarta, jadi masalah ini tidak lagi milik ibu kota saja."),
      p("Yang masih belum pasti: seberapa besar biaya ini untuk pengendara motor dan penumpang kereta, yang tidak tercakup data TomTom. Saya juga belum tahu seberapa besar selisih harga rumah yang bisa menebusnya."),

      h("Metode, sumber dan batasan"),
      fn("Lama perjalanan: BPS, Survei Komuter Jabodetabek 2023, pengambilan data Oktober 2023, 19.050 rumah tangga. Angka 38,7% dan 35,5% seperti dilaporkan Tirto; porsi di bawah 30 menit adalah sisanya. Sekitar 3,6 juta komuter kerja seperti dilaporkan GoodStats. Porsi biaya harian seperti dilaporkan Katadata."),
      fn("Lalu lintas kota: TomTom Traffic Index 2025, halaman masing-masing kota. Waktu per 10 km adalah rata-rata tahunan; jam yang hilang adalah waktu yang hilang di jam sibuk untuk perjalanan kerja yang biasa."),
      fn("Skenario seumur hidup: dua perjalanan per hari, 240 hari kerja per tahun, 35 tahun bekerja, 16 jam terjaga per hari (5.840 jam terjaga per tahun). Angka TomTom 125 jam per tahun selama 35 tahun menjadi sekitar 0,75 tahun terjaga."),
      fn("Kesejahteraan: Kahneman, Krueger, Schkade, Schwarz dan Stone, “A survey method for characterizing daily life experience: the day reconstruction method”, Science, 2004."),
      fn("Stutzer dan Frey, “Stress that doesn’t pay: the commuting paradox”, Scandinavian Journal of Economics, 2008."),
      fn("Temuan stres Universitas Indonesia seperti dilaporkan Tirto."),
    ],
  },

  // ── The motorbike ─────────────────────────────────────────────────────
  {
    short: "The motorbike",
    title: "Bukan jumlah motornya, tapi cara berkendara yang membuat jalan mematikan",
    kicker: "Data · Des 2026",
    claim:
      "Banyak orang mengira jalan di Indonesia mematikan karena motornya terlalu banyak. Data WHO 2021 berkata lain: Vietnam punya motor paling banyak per orang dan Thailand paling sedikit, tapi jalan Thailand yang paling mematikan. Yang menentukan adalah cara orang berkendara dan sistem di sekitarnya, dan hal itu bisa diubah dengan aturan.",
    method:
      "Data · profil negara WHO Global Status Report on Road Safety 2023, studi WHO tentang undang-undang helm Vietnam, Python",
    facts: ["Studi data publik", "Data keselamatan jalan WHO, 2021", "Korelasi bukan sebab-akibat"],
    made: [
      { label: "Peran", value: "Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude" },
      {
        label: "Data",
        value:
          "WHO Global Status Report on Road Safety 2023, profil negara Indonesia, Vietnam, Thailand, Filipina, Malaysia dan Jepang (data 2021); Passmore dan rekan, Bulletin of the World Health Organization, 2010",
      },
      { label: "Alat", value: "Python, matplotlib" },
      { label: "Sumber", value: "Hanya data publik. Tidak ada data klien atau proyek pribadi" },
    ],
    blocks: [
      h("Di Indonesia, motor bukan sekadar kendaraan"),
      p("Bayangkan satu pagi biasa di jalan mana pun di Indonesia. Satu motor membawa ayah, ibu, dua anak dan sekarung beras. Di sebelahnya, pengemudi ojek daring mengejar order pertama. Di Indonesia, motor bukan sekadar kendaraan. Motor adalah infrastruktur."),
      p("Pada 2021 ada sekitar 122 juta kendaraan roda dua dan roda tiga terdaftar di Indonesia, dari 147 juta kendaraan dari semua jenis. [1] Dan setiap Lebaran, berita menghitung korban meninggal di jalan."),
      p("Jadi kesimpulannya terasa jelas: jalan kita berbahaya karena motornya terlalu banyak. Saya ingin membantah kesimpulan itu. Klaim saya: jumlah motor bukan penentu utama berapa banyak orang meninggal di jalan. Penentunya adalah cara orang berkendara dan sistem di sekitar mereka."),
      p("Untuk mengujinya, saya membandingkan Indonesia dengan dua tetangga yang juga hidup di atas motor, yaitu Vietnam dan Thailand. Filipina saya pakai sebagai pembanding yang berbeda."),

      h("Vietnam punya motor terbanyak, tapi Thailand yang paling mematikan"),
      p("Grafik berikut punya dua panel. Perhatikan urutan negaranya di panel kiri, lalu bandingkan dengan urutan di panel kanan."),
      img("/work/motorbikes/bikes-vs-deaths.png", 1900, 920,
        "Dua grafik batang untuk 2021. Motor terdaftar per 1.000 penduduk: Vietnam 719, Indonesia 444, Thailand 305, Filipina 71. Kematian di jalan per 100.000 penduduk: Thailand 25,4, Vietnam 17,7, Indonesia 11,3, Filipina 9,7.",
        "Pada 2021 Thailand punya motor per orang lebih sedikit daripada Vietnam dan Indonesia, tapi angka kematian di jalannya paling tinggi."),
      p("Vietnam punya motor paling banyak, sekitar 719 motor terdaftar untuk setiap 1.000 penduduk. [2] Indonesia punya 444. Thailand punya 305, dan Filipina hanya 71."),
      p("Sekarang lihat angka kematiannya. Saya memakai estimasi WHO, yang sudah mengoreksi kematian yang tidak masuk catatan resmi. Thailand, dengan motor paling sedikit di antara tiga negara itu, punya kematian paling tinggi: 25,4 per 100.000 penduduk. Vietnam 17,7, Indonesia 11,3, dan Filipina 9,7."),
      p("Kalau jumlah motor saja yang menentukan angka kematian, urutannya akan terbalik. Data ini tidak membuktikan apa yang menentukannya. Tapi data ini cukup untuk menggugurkan cerita yang paling sederhana."),

      h("Tapi korban di jalan tetap kebanyakan pengendara motor"),
      p("Di sinilah ceritanya jadi lebih rumit. Jumlah motor mungkin tidak menentukan angka kematian. Tapi orang yang meninggal di jalan sebagian besar memang berada di atas motor."),
      p("Dari kematian di jalan yang dilaporkan Indonesia pada 2021, 80% adalah pengendara atau penumpang kendaraan roda dua dan roda tiga. Hanya 2% berada di dalam mobil. Sisanya pejalan kaki, pesepeda, pengguna jalan lain, atau tidak tercatat. Di Thailand, WHO mencatat pengguna sepeda motor sebagai 83,8% dari semua kematian di jalan. [3]"),
      p("Dua hal ini tidak bertentangan. Motor adalah tempat paling rentan untuk berada saat kecelakaan terjadi. Tapi seberapa sering kecelakaan fatal terjadi bergantung pada hal lain: kecepatan, alkohol, helm, kondisi jalan, dan jarak ke rumah sakit terdekat."),

      h("Seperlima kematian di jalan Indonesia tidak masuk catatan resmi"),
      p("Grafik berikut adalah grafik yang paling sering saya pikirkan. Grafik ini membandingkan kematian yang dilaporkan dengan estimasi WHO. Perhatikan seberapa jauh Indonesia dan Vietnam dari angka 100%."),
      img("/work/motorbikes/counted-deaths.png", 1700, 960,
        "Grafik batang kematian di jalan yang dilaporkan sebagai porsi dari estimasi WHO, 2021: Jepang 97%, Malaysia 97%, Thailand 93%, Indonesia 81%, Filipina 79% (laporan 2020), dan Vietnam 33%.",
        "Catatan resmi Indonesia hanya memuat sekitar empat dari lima kematian di jalan yang diestimasi WHO, dan catatan Vietnam hanya sepertiganya."),
      p("Indonesia melaporkan 25.266 kematian di jalan pada 2021. WHO mengestimasi angka sebenarnya sekitar 31.063. Sekitar satu dari lima kematian hilang dari catatan. Vietnam melaporkan 5.699 kematian, sementara estimasinya sekitar 17.229. Dua dari tiga kematian di Vietnam hilang dari catatan."),
      p("Kematian yang hilang biasanya adalah orang yang meninggal belakangan di rumah sakit, di rumah, atau jauh dari tempat polisi membuat laporan. Karena itu angka resmi sering terlihat lebih baik daripada kenyataan di jalan. Negara yang memperbaiki pencatatannya bahkan bisa terlihat makin berbahaya selama beberapa tahun."),

      h("Satu aturan helm mengubah perilaku hampir dalam semalam"),
      p("Kalau cara berkendara yang menentukan, apakah aturan bisa mengubahnya? Vietnam memberi satu jawaban. Perhatikan selisih antara batang sebelum dan sesudah di grafik berikut."),
      img("/work/motorbikes/helmet-law.png", 1600, 840,
        "Grafik batang berkelompok pemakaian helm di Da Nang, Vietnam: pengendara 27% sebelum undang-undang dan 99% sesudahnya; penumpang 21% sebelum dan 99% sesudahnya.",
        "Setelah Vietnam mewajibkan helm pada Desember 2007, pemakaian helm di Da Nang naik ke 99% untuk pengendara maupun penumpang."),
      p("Vietnam mewajibkan helm di semua jalan pada Desember 2007. Sebuah studi yang diterbitkan WHO mengamati pengendara di Da Nang sebelum dan sesudah aturan itu. [4] Pemakaian helm naik dari 27% ke 99% untuk pengendara, dan dari 21% ke 99% untuk penumpang."),
      p("Di dua puluh rumah sakit yang diteliti, risiko cedera kepala akibat kecelakaan lalu lintas turun 16%. Risiko kematian turun 18%."),
      p("Para penulisnya berhati-hati. Mereka menyatakan desain studinya tidak bisa membuktikan bahwa undang-undang itu menyebabkan seluruh penurunan tersebut. Saya juga tidak akan mengklaim lebih. Tapi ini kasus langka ketika perilaku berubah hampir dalam semalam. Perilaku itu berubah karena aturannya sederhana, ditegakkan, dan berlaku untuk semua orang."),
      p("Estimasi angka kematian di Vietnam turun dari 25,4 per 100.000 penduduk pada 2010 menjadi 17,7 pada 2021. [5] Penurunan itu terjadi di negara dengan motor per orang terbanyak di antara empat negara ini."),

      h("Argumen tandingan terkuat: empat negara terlalu sedikit untuk membuktikan apa pun"),
      p("Keberatan paling kuat terhadap tulisan ini adalah ukuran sampelnya. Empat negara bukan sampel. Negara kaya dan miskin, padat dan jarang penduduk, berbeda dalam seratus hal selain motornya. Thailand mungkin mematikan karena alasan yang sama sekali tidak terkait dengan motor."),
      p("Saya setuju, dan saya tidak akan berpura-pura sebaliknya. Data ini tidak bisa mengukur hubungan antara jumlah motor dan kematian. Data ini juga tidak bisa menunjukkan faktor mana yang paling berpengaruh."),
      p("Tapi klaim saya memang lebih sempit dari itu. Saya tidak mengatakan motor aman. Saya mengatakan bahwa “terlalu banyak motor” tidak cukup untuk menjelaskan perbedaan antarnegara. Untuk menggugurkan penjelasan sesederhana itu, satu contoh yang berlawanan sudah cukup. Vietnam dan Thailand memberi contoh tersebut."),
      p("Keberatan kedua: mungkin angka Vietnam rendah karena banyak kematiannya tidak tercatat. Keberatan ini sudah dijawab oleh pilihan data. Perbandingan di atas memakai estimasi WHO, bukan angka yang dilaporkan, justru untuk mengoreksi masalah tersebut."),

      h("Yang tidak bisa ditunjukkan data ini"),
      b("Empat negara bukan sampel. Negara kaya, miskin, padat dan jarang penduduk berbeda dalam seratus hal selain motornya."),
      b("Kendaraan terdaftar mencakup banyak kendaraan yang sudah tidak dipakai, karena sedikit orang mencabut registrasi motor lamanya. Jumlah motor yang benar-benar dipakai lebih rendah, dengan selisih yang tidak diketahui siapa pun."),
      b("Estimasi WHO adalah hasil model. Estimasi ini adalah angka terbaik yang bisa dibandingkan antarnegara, tapi setiap angka punya rentang, dan selisih antarnegara tidak persis."),
      b("Saya tidak menemukan deret tahunan yang konsisten tentang kematian di jalan Indonesia per jenis pengguna jalan. Jadi saya tidak bisa menunjukkan bagaimana porsi pengendara motor berubah dari waktu ke waktu."),
      b("Profil WHO untuk Vietnam dan Thailand menyajikan siapa yang meninggal dengan cara yang tidak bisa saya baca dengan yakin, jadi saya tidak memakainya."),

      h("Sikap saya: berhenti menyalahkan jumlah motor, mulai mengurus cara berkendara"),
      p("“Terlalu banyak motor” adalah penjelasan yang mudah, dan data ini tidak mendukungnya. Vietnam lebih banyak naik motor dan lebih sedikit meninggal di jalan daripada Thailand. Indonesia berada di antara keduanya."),
      p("Yang membedakan mereka adalah cara orang berkendara dan cara sistem di sekitar mereka bekerja. Menurut saya ini kabar baik. Jumlah motor sulit dikurangi di negara yang bergantung padanya, tapi perilaku dan sistem bisa diubah."),
      p("Untuk pembuat kebijakan, ada dua pelajaran. Pertama, hitung dengan benar: kematian yang tidak tercatat membuat masalahnya tampak lebih kecil. Kedua, aturan yang sederhana, ditegakkan dan berlaku untuk semua orang terbukti bisa mengubah perilaku dengan cepat, seperti di Da Nang."),
      q("Helm adalah kebiasaan yang sebagian besar sudah dimiliki Indonesia. Kebiasaan berikutnya lebih sulit: kecepatan, pulang dalam keadaan lelah, dan anak kecil yang duduk di depan tanpa helm sama sekali."),
      p("Yang masih belum pasti: faktor mana yang paling besar pengaruhnya, entah kecepatan, alkohol, jalan, atau jarak ke rumah sakit. Data empat negara tidak bisa memisahkannya."),

      h("Metode, sumber dan batasan"),
      fn("Semua angka negara: WHO Global Status Report on Road Safety 2023, profil negara, data 2021. Estimasi kematian dan angka per 100.000 penduduk; kematian yang dilaporkan (angka laporan Filipina untuk 2020); kendaraan terdaftar serta kendaraan roda dua dan roda tiga; rincian kematian yang dilaporkan Indonesia menurut jenis pengguna jalan."),
      fn("Motor per 1.000 penduduk memakai jumlah penduduk yang tercetak di setiap profil: Indonesia 273,8 juta, Vietnam 97,5 juta, Thailand 71,6 juta, Filipina 113,9 juta."),
      fn("Porsi pengguna sepeda motor dalam kematian di Thailand: halaman keselamatan jalan WHO untuk Thailand, 83,8%."),
      fn("Undang-undang helm: Passmore dan rekan, “Impact of mandatory motorcycle helmet wearing legislation on head injuries in Viet Nam”, Bulletin of the World Health Organization 88(10), 2010. Pengamatan di Da Nang dan dua puluh rumah sakit, bukan angka nasional."),
      fn("Angka Vietnam 25,4 pada 2010 dari WHO seperti dikutip Viet Nam News Agency."),
    ],
  },

  // ── Korea's birth rate ────────────────────────────────────────────────
  {
    short: "Korea’s missing babies",
    title: "Bayi Korea yang hilang: masalahnya ada di pernikahan, bukan jam kerja",
    kicker: "Data · Des 2026",
    claim:
      "Kebanyakan orang menyalahkan jam kerja panjang dan harga rumah atas angka kelahiran Korea Selatan yang terendah di dunia. Data menunjukkan cerita lain: jam kerja turun sekitar sepertiga sementara kelahiran terus jatuh, dan hampir semua bayi Korea lahir dari pasangan menikah. Kunci ceritanya ada di pernikahan, dan ketika pernikahan melonjak pada 2024, kelahiran ikut naik untuk pertama kalinya dalam sembilan tahun.",
    method:
      "Data · Statistics Korea, Penn World Table 10.0, OECD Family Database, model Bank of Korea, Python",
    facts: ["Studi data publik", "Statistics Korea, PWT, OECD, Bank of Korea", "Tren, bukan satu penyebab"],
    made: [
      { label: "Peran", value: "Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude" },
      {
        label: "Data",
        value:
          "Statistics Korea, lewat indikator index.go.kr dan pemberitaan Korea Herald serta Korea Times; jam kerja per pekerja dari Penn World Table 10.0; kelahiran di luar nikah dari OECD Family Database, lewat Our World in Data; laporan Bank of Korea tentang fertilitas sangat rendah (2023), seperti dilaporkan Asia Economy",
      },
      { label: "Alat", value: "Python, pandas, matplotlib" },
      { label: "Sumber", value: "Hanya data publik. Tidak ada data klien atau proyek pribadi" },
    ],
    blocks: [
      h("Seratus orang dewasa, tiga puluh enam anak, tiga belas cucu"),
      p("Bayangkan seratus orang dewasa di Seoul. Kalau mereka punya anak dengan laju Korea Selatan pada 2023, mereka akan punya sekitar 36 anak bersama-sama. Ke-36 anak itu kemudian akan punya sekitar 13 anak. [1] Dalam dua generasi, seratus orang menyusut menjadi tiga belas."),
      p("Pada 1970, seorang perempuan Korea Selatan rata-rata punya 4,53 anak. Pada 2023 angkanya 0,72. [2] Ukuran ini disebut angka kelahiran total (total fertility rate, TFR), dan 0,72 adalah yang terendah di dunia. Perhatikan garis titik-titik di grafik berikut, yaitu batas 2,1 anak."),
      img("/work/korea-births/tfr.png", 1700, 960,
        "Grafik garis angka kelahiran total Korea Selatan: 4,53 pada 1970, 2,06 pada 1983, 1,48 pada 2000, 1,23 pada 2010, 1,24 pada 2015, 0,72 pada 2023, 0,75 pada 2024, dan 0,80 pada 2025. Garis titik-titik menandai tingkat pengganti 2,1.",
        "Angka kelahiran Korea Selatan jatuh di bawah tingkat pengganti 2,1 sejak awal 1980-an dan baru mulai naik sedikit setelah 2023."),
      p("Angka 2,1 adalah tingkat yang menjaga jumlah penduduk tetap stabil tanpa migrasi. Korea Selatan turun di bawahnya sejak awal 1980-an. Sejak itu angkanya hampir terus turun selama empat dekade."),
      p("Siapa pun yang pernah menonton drama Korea tahu latar belakangnya. Jam kerja yang brutal, apartemen yang tidak terjangkau, karier yang tidak bisa dijeda untuk anak. Penjelasan itu memuaskan. Tapi menurut saya penjelasan itu menunjuk ke tempat yang salah."),
      p("Klaim saya: kelahiran di Korea jatuh terutama lewat pernikahan. Tekanan kerja dan biaya hidup tidak langsung menghentikan orang punya bayi. Tekanan itu membuat pernikahan terasa tidak terjangkau, dan di Korea pernikahan hampir selalu datang lebih dulu. Ini penting bagi kita, karena banyak negara di sekitar Indonesia, dan mungkin Indonesia sendiri suatu hari, sedang menuju ke arah yang sama."),

      h("Tersangka pertama, jam kerja, punya alibi"),
      p("Mulai dari tersangka yang paling populer. Grafik berikut punya dua panel: jam kerja di atas dan kelahiran di bawah. Perhatikan arah kedua garis itu."),
      img("/work/korea-births/hours-and-births.png", 1700, 1200,
        "Dua panel sejak 1970. Atas: jam kerja per pekerja per tahun turun dari 2.919 pada 1970 ke 1.980 pada 2019. Bawah: angka kelahiran total turun dari 4,53 pada 1970 ke 0,72 pada 2023.",
        "Orang Korea bekerja sekitar sepertiga lebih sedikit dibanding 1970, tapi kelahiran tetap turun sepanjang periode itu."),
      p("Orang Korea memang bekerja lama. Tapi mereka bekerja jauh lebih sedikit daripada dulu. Pada 1970, rata-rata pekerja Korea bekerja sekitar 2.919 jam setahun. [3] Pada 2019 angkanya 1.980, turun sekitar sepertiga. Selama itu, kelahiran terus turun."),
      p("Ini tidak membuktikan bahwa jam kerja tidak penting. Korea masih bekerja lebih lama daripada Jepang (1.691 jam) dan jauh lebih lama daripada Jerman (1.386 jam). Jam yang paling penting bagi orang tua muda mungkin adalah malam hari dan acara minum setelah kerja, yang tidak terlihat di rata-rata."),
      p("Tapi data ini berarti “mereka terlalu banyak bekerja” tidak bisa menjadi seluruh cerita. Kalau itu seluruh ceritanya, lima puluh tahun terakhir seharusnya bergerak ke arah sebaliknya."),

      h("Petunjuk yang mengubah gambaran: di Korea, bayi hampir selalu datang setelah pernikahan"),
      p("Grafik berikut membandingkan porsi bayi yang lahir di luar pernikahan di beberapa negara. Perhatikan dua batang paling bawah, yaitu Jepang dan Korea Selatan."),
      img("/work/korea-births/outside-marriage.png", 1700, 960,
        "Grafik batang porsi kelahiran di luar nikah sekitar 2014: Chili 71,1%, Prancis 56,7%, Swedia 54,6%, Inggris 47,6%, Amerika Serikat 40,2%, Jerman 35,0%, Italia 28,8%, Jepang 2,3%, dan Korea Selatan 1,9%.",
        "Di banyak negara kaya sepertiga sampai separuh bayi lahir di luar nikah, sedangkan di Korea Selatan porsinya hanya 1,9% pada 2014."),
      p("Di kebanyakan negara kaya, sepertiga sampai separuh bayi lahir dari orang tua yang tidak menikah. Di Korea, porsinya 1,9% pada 2014 [4] dan masih hanya 5,8% pada 2024. [5] Sekitar 94% bayi Korea lahir dari pasangan menikah, rata-rata dua setengah tahun setelah pernikahan."),
      p("Jadi di Korea, lebih sedikit pernikahan berarti lebih sedikit bayi, hampir satu banding satu. Dan pernikahan memang runtuh. Jumlahnya turun dari sekitar 400.000 pada 1996 menjadi sekitar 193.000 pada 2021 dan sekitar 192.000 pada 2022. Angka 2022 itu yang terendah sejak pencatatan dimulai pada 1970."),
      p("Orang juga menikah makin terlambat. Pada 2023, usia rata-rata menikah pertama adalah 34,0 tahun untuk laki-laki dan 31,5 tahun untuk perempuan. Usia itu menyisakan lebih sedikit waktu untuk anak kedua."),
      p("Temuan ini mengubah cara melihat soal jam kerja dan rumah. Tekanan hidup tidak perlu menghentikan orang punya bayi secara langsung. Tekanan itu cukup membuat pernikahan terasa di luar jangkauan, lengkap dengan apartemen, tabungan dan harapan keluarga yang menyertainya."),

      h("Ketika pernikahan kembali, bayi ikut kembali"),
      p("Kalau cerita pernikahan ini benar, ada satu ramalan yang bisa diuji. Kenaikan pernikahan seharusnya diikuti kenaikan kelahiran satu atau dua tahun kemudian. Lalu sesuatu bergerak."),
      p("Pernikahan naik menjadi 222.422 pada 2024, naik 14,9%. Itu lonjakan terbesar sejak 1970. Pejabat Korea menyebut sebagian penyebabnya adalah pernikahan yang tertunda karena pandemi, dan sebagian lagi insentif baru untuk pasangan."),
      p("Kelahiran mengikuti. Jumlah kelahiran naik 3,6% pada 2024, kenaikan pertama dalam sembilan tahun. Pada 2025 kelahiran naik lagi 6,7% menjadi sekitar 254.300. Angka kelahiran total bergerak dari 0,72 ke 0,75, lalu ke 0,80."),
      p("Dua tahun belum menjadi tren, dan 0,80 masih jauh di bawah negara mana pun. Tapi urutan kejadiannya, pernikahan dulu lalu bayi setahun atau dua tahun kemudian, persis seperti yang diramalkan cerita pernikahan."),

      h("Tersangka ketiga, harga rumah, hampir tidak berpengaruh di model bank sentral"),
      p("Bagaimana dengan rumah? Bank of Korea, bank sentral Korea Selatan, membuat model tentang hal ini. Perhatikan batang paling atas dan paling bawah di grafik berikut."),
      img("/work/korea-births/bok-levers.png", 1700, 1000,
        "Grafik batang horizontal kenaikan angka kelahiran total menurut model jika Korea mencapai rata-rata OECD untuk satu faktor: kepadatan kota yang lebih rendah +0,41, lebih banyak kelahiran di luar nikah +0,16, lebih banyak anak muda yang bekerja +0,12, cuti orang tua yang lebih panjang dan benar-benar dipakai +0,10, belanja keluarga yang lebih besar +0,06, dan harga rumah kembali ke tingkat 2015 +0,002.",
        "Dalam model Bank of Korea, menurunkan kepadatan kota ke rata-rata OECD menaikkan angka kelahiran 0,41, sedangkan mengembalikan harga rumah ke tingkat 2015 hanya menaikkannya 0,002."),
      p("Pada Desember 2023, Bank of Korea memodelkan apa yang terjadi jika Korea bergerak ke rata-rata OECD dalam beberapa hal, satu per satu. [6] Pengungkit terbesarnya bukan rumah. Pengungkit terbesarnya adalah kepadatan."),
      p("Begitu banyak anak muda Korea tinggal di dalam dan sekitar Seoul, bersaing untuk pekerjaan, sekolah dan apartemen yang sama. Menurut model itu, menurunkan konsentrasi perkotaan ke rata-rata OECD saja akan menambah sekitar 0,41 pada angka kelahiran."),
      p("Lebih banyak kelahiran di luar nikah menambah 0,16. Lebih banyak anak muda yang bekerja menambah 0,12. Cuti orang tua yang benar-benar dipakai menambah 0,10. Jika digabung, bank itu mengestimasi kenaikan sampai 0,85."),
      p("Harga rumah yang kembali ke tingkat 2015 hampir tidak menambah apa pun: 0,002. Ini tidak berarti rumah tidak penting. Artinya, dalam model bank itu, masalahnya bukan label harga, melainkan seluruh persaingan di sekitar Seoul, dan harga rumah hanya salah satu bagiannya."),
      p("Laporan yang sama mengutip sebuah survei Gallup. Orang dewasa muda dengan tekanan persaingan tinggi menginginkan lebih sedikit anak (0,73) dibanding yang tekanannya lebih rendah (0,87)."),

      h("Argumen tandingan terkuat: pernikahan hanya perantara, penyebab aslinya tetap uang dan kerja"),
      p("Keberatan paling kuat terhadap klaim saya begini. Pernikahan bukan penyebab. Pernikahan hanya saluran. Orang menunda menikah karena kerja, persaingan dan biaya hidup, jadi penyebab aslinya tetap di sana."),
      p("Saya setuju dengan sebagian besar keberatan ini. Data saya tidak bisa memisahkan apakah orang tidak menikah karena tekanan ekonomi, karena perubahan pendidikan dan pekerjaan perempuan, atau karena hal lain. Semua itu bergerak bersamaan selama lima puluh tahun."),
      p("Tapi saluran itu tetap penting, karena menentukan di mana kebijakan bekerja. Bantuan yang hanya diberikan setelah bayi lahir melewatkan langkah sebelumnya, yaitu pernikahan. Lonjakan 2024 menunjukkan bahwa ketika pernikahan naik, kelahiran ikut naik."),
      p("Ada juga keberatan yang belum bisa saya jawab. Sebagian lonjakan pernikahan 2024 berasal dari pernikahan yang tertunda karena pandemi. Kalau begitu, kenaikan ini bisa saja sementara. Saya baru akan yakin setelah melihat beberapa tahun lagi."),

      h("Yang tidak bisa ditunjukkan data ini"),
      b("Setiap grafik di sini adalah tren atau perbandingan, bukan sebab-akibat. Jam kerja, rumah, pernikahan dan kelahiran bergerak bersama selama lima puluh tahun, bersama pendidikan, pekerjaan perempuan, kehidupan kota dan banyak hal lain."),
      b("Angka Bank of Korea adalah estimasi model, bukan dampak yang teramati. Saya membacanya lewat berita karena tidak bisa membuka laporannya sendiri."),
      b("Saya tidak bisa mendapatkan deret panjang harga rumah Korea dari sumber yang bisa saya buka. Jadi rumah hanya muncul di sini lewat model bank sentral."),
      b("Deret jam kerja adalah rata-rata semua pekerja. Deret itu tidak bisa menunjukkan jam kerja pasangan muda yang paling relevan di sini."),

      h("Sikap saya: pertanyaannya bukan kenapa tidak punya bayi, tapi kenapa menikah terasa harus serba siap"),
      p("Angka kelahiran Korea biasanya diceritakan sebagai cerita tentang kerja. Angka-angkanya bercerita tentang pernikahan. Di Korea, bayi hampir selalu datang setelah menikah. Jadi apa pun yang membuat pernikahan terasa seperti garis finis yang tidak terjangkau akan terlihat di ruang bersalin setahun atau dua tahun kemudian."),
      p("Menurut saya, pembuat kebijakan sebaiknya melihat apa yang membuat pasangan muda menunda menikah, bukan hanya apa yang membuat mereka menunda punya anak. Model Bank of Korea menunjuk ke persaingan di sekitar satu kota besar, bukan ke harga rumah saja."),
      p("Ini juga layak diingat di Indonesia, tempat porsi anak muda yang belum menikah sedang naik cepat."),
      q("Pertanyaannya bukan hanya “kenapa mereka tidak punya bayi?” Pertanyaannya adalah “kenapa membangun keluarga terasa harus menunggu semuanya siap lebih dulu?”"),
      p("Yang masih belum pasti: apakah kenaikan 2024 dan 2025 akan bertahan setelah efek pandemi habis. Saya juga belum bisa memisahkan seberapa besar peran ekonomi dibanding perubahan budaya dalam keputusan menunda menikah."),

      h("Metode, sumber dan batasan"),
      fn("Angka 36 anak dan 13 cucu adalah aritmetika sederhana dengan angka tetap 0,72: 100 orang dewasa membentuk 50 pasangan dan 36 anak; 36 anak itu membentuk 18 pasangan dan sekitar 13 anak."),
      fn("Fertilitas: Statistics Korea. Angka 4,53 (1970), 2,06 (1983), 1,48 (2000) dan 1,23 (2010) dari index.go.kr; 1,24 (2015), 0,72 (2023), 0,75 (2024) dan 0,80 (2025) seperti dilaporkan Korea Herald dan Korea Times."),
      fn("Jam kerja: Penn World Table 10.0, rata-rata jam kerja tahunan per orang yang bekerja, lewat Our World in Data; deretnya berakhir pada 2019. Jepang 1.691 dan Jerman 1.386 adalah angka 2019 dari tabel yang sama."),
      fn("Kelahiran di luar nikah: OECD Family Database lewat Our World in Data, tahun terbaru untuk setiap negara antara 2012 dan 2014."),
      fn("Kelahiran, pernikahan dan usia: Statistics Korea seperti dilaporkan Korea Herald dan Korea Times. Kelahiran naik 3,6% pada 2024 dan 6,7% pada 2025 (sekitar 254.300); pernikahan sekitar 192.000 pada 2022, terendah sejak 1970 (Korea Herald, 16 Maret 2023), dan 222.422 pada 2024; 5,8% kelahiran 2024 di luar nikah; usia rata-rata ibu 33,7 tahun (2024); usia menikah pertama 34,0 dan 31,5 tahun (2023)."),
      fn("Bank of Korea: laporan Desember 2023 tentang penyebab fertilitas sangat rendah, seperti dilaporkan Asia Economy. Setiap angka adalah perubahan angka kelahiran total menurut model jika satu faktor itu dipindahkan ke rata-rata OECD, dengan harga rumah dikembalikan ke tingkat 2015."),
    ],
  },
];
