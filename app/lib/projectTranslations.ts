// app/lib/projectTranslations.ts
// Indonesian versions of the studio case studies, ready to load.
//
// None of this reaches the site by itself. In /studio → Projects, a study
// whose English title, address or short name matches an entry here shows
// "Load the prepared translation" on its Indonesia tab. That fills the
// editor only; the visitor sees it once Fauzy presses Save or Update.
//
// Written to the same rules as the English (projectDrafts.ts): every number
// is the English study's own number, in Indonesian notation (61,5%, 29.333
// MW); pictures, charts, maps and links are the same files; source names and
// quotes from documents stay as they were written. The voice is the site's
// Indonesian: "saya", plain and relaxed, no slang.
//
// Since 12 Dec 2026 the published page also shows these directly (Fauzy:
// machine translation read "A tenggelam biaya adalah uang sudah terpakai").
// A reader who picks the other language gets the version written here, as
// long as it still fits the published study (preparedVersionFor below); a
// translation saved in the studio comes first.
//
// Plain data with type-only imports, so the studio can bundle it.
import type { Block } from "./writing";
import type { MadeRow, ProjectTranslation } from "./projects";
import type { Lang } from "./ui-text";
import { EN_PART_A } from "./projectArguments/en/partA";
import { EN_PART_B } from "./projectArguments/en/partB";
import { EN_PART_C } from "./projectArguments/en/partC";
import { EN_CATALOG } from "./projectArguments/en/catalog";
import { EN_FIFTY_1 } from "./projectArguments/en/fifty1";
import { EN_FIFTY_2 } from "./projectArguments/en/fifty2";
import { EN_PART_D } from "./projectArguments/en/partD";
import { deepeningFor } from "./projectArguments/deep";
import { deepenEn } from "./projectArguments/deepen";

export interface PreparedTranslation extends ProjectTranslation {
  /** How a studio row is recognised: its English title, address or short name. */
  match: { titles: string[]; slugs: string[]; shorts?: string[] };
  /** The language this version is in. Indonesian unless it says otherwise. */
  lang?: Lang;
}

const p = (text: string): Block => ({ kind: 'paragraph', text });
const h = (text: string): Block => ({ kind: 'heading', text });
const b = (text: string): Block => ({ kind: 'bullet', text });
const q = (text: string): Block => ({ kind: 'quote', text });
const img = (url: string, width: number, height: number, text: string, caption: string): Block =>
  ({ kind: 'image', url, width, height, text, caption });
const tbl = (rows: string[]): Block => ({ kind: 'table', text: rows.join('\n') });
const emb = (url: string, text: string, caption: string): Block => ({ kind: 'embed', url, text, caption });
// A numbered footnote; the body cites it as [1], [2] …
const fn = (text: string): Block => ({ kind: 'number', text });

const PUBLIC: MadeRow = { label: 'Sumber', value: 'Hanya data publik. Tidak ada data klien atau proyek pribadi' };

const code = (text: string): Block => ({ kind: 'code', text });
const S = '/work/studies';
/** Pictures as the rewrites have them: a caption only where the English has one. */
const pic = (url: string, alt: string, width: number, height: number, caption = ''): Block => ({
  kind: 'image', text: alt, url, width, height, ...(caption ? { caption } : {}),
});

const REWORK_TRANSLATIONS: PreparedTranslation[] = [
  // ── CraftLeadTree ─────────────────────────────────────────────────────
  {
    match: {
      titles: ["A small studio's whole week, on one screen", "A small studio's week, on one screen"],
      slugs: ['craftleadtree'],
      shorts: ['CraftLeadTree'],
    },
    title: 'Seminggu penuh sebuah studio kecil, dalam satu layar',
    kicker: 'Produk · Nov–Des 2026',
    claim:
      'Di studio kecil, pekerjaan tersebar di lima tempat sekaligus. Saya membuat CraftLeadTree untuk menariknya ke satu layar: apa yang jatuh tempo, berapa jam yang masih tersisa, siapa yang jadwalnya sudah penuh, dan kotak masuk tempat aplikasi saya yang lain bisa menitipkan pekerjaan.',
    method: 'Produk · PWA local-first untuk pekerjaan, kapasitas dan publikasi tim kreatif kecil',
    facts: ['Produk + build', 'PWA · local-first', '2026'],
    made: [
      { label: 'Peran', value: 'Produk, desain dan build' },
      { label: 'Teknologi', value: 'React dan Vite, Tailwind, service worker Workbox; disimpan di browser dulu, dengan sinkronisasi Firebase Auth dan Firestore yang opsional' },
      { label: 'Pengujian', value: 'Belum ada tes otomatis. Diaudit terhadap PRD-nya sendiri: 12 temuan, 5 sudah diperbaiki, 4 masih terbuka' },
      { label: 'Periode', value: '30 November sampai 1 Desember 2026, 33 commit' },
      { label: 'Sumber', value: 'Repositori SurfingWhale/craftleadtree di commit f7482b2, dengan docs/PRD.md' },
    ],
    blocks: [
      p('Senin pagi di studio kreatif kecil selalu dimulai dengan tiga pertanyaan yang sama. Apa yang jatuh tempo minggu ini? Berapa jam yang sebenarnya masih tersisa? Dan siapa di tim yang jadwalnya sudah penuh? Jawabannya tersebar di chat, aplikasi catatan, spreadsheet dan ingatan seseorang, jadi satu jam pertama habis hanya untuk mencari tahu posisi kita di mana.'),
      p('CraftLeadTree adalah jawaban saya untuk satu jam itu. Ini aplikasi operasional kecil yang bisa jalan offline, dibangun dalam dua hari yang sangat fokus.'),
      pic(`${S}/craftleadtree/modules.webp`, 'Enam layar CraftLeadTree dan pertanyaan yang dijawab masing-masing', 2400, 1000, 'Digambar dari daftar modul di PRD proyek ini. Label di gambar masih berbahasa Inggris.'),
      h('Apa yang sebenarnya kamu lihat'),
      p('Enam layar, dan masing-masing menjawab satu pertanyaan. Home dibuka di hari ini. Work adalah daftar kartu: ketuk satu untuk mencatat waktu, memperkirakan ulang, atau menandainya selesai. Planning menaruh kapasitas minggu ini di samping jam yang masih terbuka, jadi kelebihan beban kelihatan sebelum terasa sakitnya. Content mengikuti setiap konten dari ide sampai rilis. Clients dibaca langsung dari pekerjaan, jadi tidak ada daftar kedua yang harus disamakan.'),
      h('Tempel saja, tidak usah ketik ulang'),
      p('Brief biasanya datang sebagai pesan chat, dan mengetik ulang ke formulir adalah pekerjaan remeh yang bikin orang menyerah memakai sebuah alat. Jadi formulir New item bisa diisi dengan menempel. Ia memahami kunci berbahasa Inggris atau Indonesia, tanggal seperti “5 Desember 2026” dan estimasi seperti “2,5 jam”, lalu mengisi formulirnya untuk kamu cek sebelum disimpan.'),
      pic(`${S}/craftleadtree/paste-to-fill.webp`, 'Teks berbahasa Indonesia yang ditempel di kiri, formulir New item yang sudah terisi di kanan', 2400, 940, 'Sisi kanan adalah hasil asli parser untuk teks di sebelah kiri.'),
      p('Parsernya berjalan sepenuhnya di browser: tanpa panggilan jaringan, tanpa AI. Itu disengaja. Hasilnya instan, jalan offline, dan kamu selalu bisa melihat kenapa sebuah kolom diisi seperti itu.'),
      h('Aplikasi lain bisa menitipkan pekerjaan'),
      p('Saya tidak mau CraftLeadTree jadi satu-satunya aplikasi yang harus tahu segalanya. Jadi aplikasi lain, seperti SalesPal, alat penjualan saya, menulis pekerjaan ke outbox mereka sendiri. CraftLeadTree mengambilnya ke Work Inbox, seseorang menerima atau menolak tiap item, dan jawabannya dikirim balik ke pengirim. Setiap aplikasi tetap punya database sendiri, dan tidak ada yang diketik dua kali.'),
      pic(`${S}/craftleadtree/work-inbox.webp`, 'Pekerjaan mengalir dari outbox aplikasi pendamping ke Work Inbox, lalu ke daftar pekerjaan; jawabannya kembali ke pengirim', 2400, 1000),
      h('Beberapa keputusan yang saya suka'),
      b('Local first. Semuanya tersimpan di browser lebih dulu, jadi aplikasinya jalan tanpa akun dan tanpa sinyal. Masuk dengan akun hanya menambahkan sinkronisasi.'),
      b('Ponsel dan desktop boleh berbeda. Di ponsel, bilah bawah adalah navigasinya, jadi saya membuang laci hamburger yang hanya mengulanginya.'),
      b('Peran dulu, baru undangan. Setiap anggota tim punya tingkat akses, Owner, Manager, Member atau Viewer, dan antarmukanya menyembunyikan apa yang tidak bisa dilakukan tingkat itu.'),
      h('Dinilai dengan brief-nya sendiri'),
      p('PRD-nya memasang standar dengan kata-kata sederhana: setiap kontrol yang terlihat harus berfungsi, dan pengguna baru bisa membuat pekerjaan dengan dua ketukan atau kurang dari mana saja. Saya mengaudit aplikasinya terhadap standar itu dan mencatat dua belas temuan. Lima sudah diperbaiki, satu kontrol ditarik sampai benar-benar berfungsi, dua setengah jadi dan empat masih terbuka. Semuanya tetap di daftar, tidak diam-diam dihapus.'),
      pic(`${S}/craftleadtree/audit.webp`, 'Dua belas temuan audit: lima diperbaiki, satu dihapus sampai dibangun, dua setengah jadi, empat terbuka', 2400, 1060, 'Dari tabel audit di PRD proyek ini.'),
      h('Posisinya sejujurnya'),
      p('Hasil kerja dua hari kelihatan di tempat-tempat yang memang bisa ditebak. Belum ada tes otomatis. Ruang kerja bersama, undangan lewat email dan aturan peran di Firestore sudah ditulis tapi belum diuji, jadi saya belum menganggap mode tim selesai. Pembagian tugas awalnya memakai nama teks bebas dan baru sebagian pindah ke akun sungguhan. Hari ini ia alat yang solid untuk satu studio, dan alat tim di atas kertas.'),
    ],
  },

  // ── UNTMD Sport ───────────────────────────────────────────────────────
  {
    match: {
      titles: ['A photography business that runs from its own site'],
      slugs: ['untmd-sport'],
      shorts: ['UNTMD Sport'],
    },
    title: 'Bisnis fotografi yang dijalankan dari situsnya sendiri',
    kicker: 'Produk · Agu–Okt 2026',
    claim:
      'Saya memotret olahraga, kebanyakan padel, dan UNTMD Sport adalah seluruh bisnisnya dalam satu tempat: situs yang menjual liputan per jam, dan admin di belakangnya yang mengurus jadwal, harga, cerita, prospek dan pilihan foto klien tanpa saya menyentuh kode.',
    method: 'Produk · situs dan back office jasa fotografi saya sendiri',
    facts: ['Produk + build', 'Web · Indonesia', '2026'],
    made: [
      { label: 'Peran', value: 'Pemilik, produk dan desain; dibangun berpasangan dengan Claude Code' },
      { label: 'Teknologi', value: 'Next.js 15 dan Tailwind v4; Firebase Auth dan Firestore; Supabase Storage; Vercel Analytics' },
      { label: 'Pengujian', value: '13 dari 13 tes server untuk pemilihan foto; 13 dari 13 kasus aturan Firestore untuk formulir prospek, dijalankan terhadap produksi' },
      { label: 'Periode', value: '12 Agustus sampai 29 Oktober 2026, 170 commit' },
      { label: 'Sumber', value: 'Repositori SurfingWhale/untmd_sport di commit d6cabf5, dengan berkas docs/PRD-nya' },
    ],
    blocks: [
      p('Saya memotret olahraga, kebanyakan padel, dan menjual liputan menurut lama sesi, dari satu sampai empat jam. Situsnya punya dua tugas. Pertama, menampilkan karya dengan cukup baik sampai orang mau memesan. Kedua, mengurus semua hal setelah pemesanan, supaya saya tidak bolak-balik di lima aplikasi di sela pemotretan.'),
      pic(`${S}/untmd/home.webp`, 'Beranda UNTMD Sport: pemain padel di depan net di bawah tulisan Untamed on court', 1280, 800, 'Situs live, Desember 2026.'),
      h('Admin yang benar-benar saya pakai'),
      p('Di balik login Google ada panel dengan sepuluh tab: home, analytics, gallery, pricing, schedule, content, stories, collage, watermark dan client selection. Saat saya mengubah harga atau menerbitkan cerita di sana, situsnya langsung berubah. Tanpa deploy, tanpa kode.'),
      h('Hari ketika dasbornya bilang “belum tersambung”'),
      p('Waktu saya minta tab home berisi prospek, jadwal dan harga, ternyata dua dari enam hal itu tidak punya apa-apa di belakangnya. Setiap tombol Book di situs hanyalah tautan email atau WhatsApp. Pengunjung keluar dari situs, dan tidak satu pun pertanyaan pernah masuk ke database.'),
      p('Kartu prospek yang menampilkan 0 akan terbaca seperti bulan yang sepi. Jadi kartunya menyebut apa yang sebenarnya terjadi, bahwa prospek belum tersambung, dan menyebut cara memperbaikinya.'),
      pic(`${S}/untmd/leads.webp`, 'Sebelum: tombol Book mengirim pengunjung keluar dari situs dan tidak ada pertanyaan yang masuk ke database. Sesudah: formulir prospek menulis ke Firestore dan muncul di admin', 2400, 1060),
      p('Perbaikannya rilis berikutnya: formulir prospek yang menulis ke Firestore. Ini satu-satunya koleksi yang bisa ditulisi siapa saja tanpa login, jadi saya menguji aturannya kasus demi kasus terhadap produksi, 13 dari 13, termasuk dua yang paling penting. Tidak ada orang luar yang bisa membaca prospek, dan tidak ada yang bisa menghapusnya.'),
      h('Sinkron kalender, tanpa menyimpan rahasia baru'),
      p('Login dengan Google memberi identitas, bukan akses kalender. Sinkron di latar belakang berarti menyimpan token jangka panjang untuk fitur yang saya pakai beberapa kali sebulan, dan itu tidak sepadan. Jadi tab jadwal menarik data secara manual dan satu arah. Saya memberi izin baca kalender di popup, memilih kalender, dan enam bulan ke depan masuk ke formulir, bukan ke database. Saya hapus yang pribadi, lalu simpan.'),
      h('Klien memilih fotonya sendiri'),
      p('Setelah pemotretan, klien mendapat tautan pribadi, menandai foto yang ingin diedit, lalu mengirim pilihannya. Setelah itu terkunci. Kuota, ID foto yang tidak dikenal dan kuncinya semua dicek di server, bukan di browser, dan ke-13 tesnya lulus.'),
      pic(`${S}/untmd/photo-selection.webp`, 'Pemilihan foto klien: tautan pribadi, tandai foto sampai kuota, kirim dan kunci, lalu proses edit; pengecekan berjalan di server', 2400, 1100),
      p('Setiap sesi adalah satu file JSON di Supabase Storage, bukan tabel database. Itu tidak butuh persiapan sama sekali dan bisa diuji di hari yang sama. Harganya tidak ada penulisan atomik, dan itu masih bisa diterima untuk satu klien per tautan.'),
      p('Supaya jujur: fitur ini baru setengah jadi, dan PRD-nya mengatakan itu di baris pertama. Foto masih harus masuk ke pustaka situs dulu. Membaca langsung dari folder Google Drive pemotretan itulah yang membuatnya berguna untuk pemotretan 200 foto, dan bagian itu belum dibangun.'),
      h('Dibangun ulang sekali, daripada ditambal dua kali'),
      p('Alat kolasenya dimulai sebagai kotak-kotak dalam grid. Lalu tujuh tata letak referensi mematahkan dua asumsinya: latar belakangnya bisa berupa foto, bukan hanya warna, dan foto-foto bisa saling tumpang tindih bebas dengan ukuran berbeda. Menambal keduanya akan meninggalkan dua cara render yang saling bertabrakan, jadi saya mengganti modelnya sekali saja: satu bingkai, satu latar, dan foto serta teks diletakkan bebas di atasnya.'),
      h('Bagaimana semuanya terbentuk'),
      p('170 commit antara 12 Agustus dan 29 Oktober 2026, hampir semuanya dalam empat minggu. Audit aksesibilitas dan UI pada 15 Agustus menemukan lima masalah tingkat tinggi, dan kelimanya sudah diperbaiki. Repositorinya menyimpan pekerjaan yang sudah rilis dan yang masih terbuka di daftar terpisah, jadi yang selesai tidak pernah tercampur dengan yang hampir selesai.'),
      pic(`${S}/untmd/rhythm.webp`, 'Commit per minggu: 69, 4, 48 dan 44 di empat minggu pertama, lalu sedikit-sedikit', 2400, 920, 'Dari riwayat repositori itu sendiri.'),
    ],
  },

  // ── BeUntamed ─────────────────────────────────────────────────────────
  {
    match: {
      titles: ['A photo archive, and the audit that found its dead ends'],
      slugs: ['beuntamed'],
      shorts: ['BeUntamed'],
    },
    title: 'Arsip foto, dan audit yang menemukan jalan buntunya',
    kicker: 'Produk · Agu–Des 2026',
    claim:
      'BeUntamed adalah arsip fotografi saya: galeri terbuka, galeri khusus anggota, buku tamu, dan kamar gelap yang hanya bisa saya masuki. Bagian terbaik ceritanya adalah auditnya: tiga putaran, tujuh belas perbaikan, dan empat hal yang kelihatan rusak padahal tidak.',
    method: 'Produk · arsip foto di Next.js dan Supabase, dengan audit keamanan dan jalan buntu',
    facts: ['Produk + build', 'Web · arsip', '2026'],
    made: [
      { label: 'Peran', value: 'Pemilik, produk dan desain; dibangun berpasangan dengan Claude Code' },
      { label: 'Teknologi', value: 'Next.js 16; Supabase Auth, Postgres dengan row-level security, dan Storage; stylesheet design token; GitHub Actions' },
      { label: 'Pengujian', value: 'Harness pengukuran yang memastikan design brief terpenuhi; pengecekan di setiap push; audit setiap kebijakan row-level security' },
      { label: 'Periode', value: '23 Agustus sampai 6 Desember 2026, 245 commit' },
      { label: 'Sumber', value: 'Repositori SurfingWhale/beuntamedphoto di commit 3c9a7c1, dengan docs/PRD-dead-ends-and-the-audit.md' },
    ],
    blocks: [
      p('Di sinilah foto-foto saya tinggal. Kamu bisa menjelajahi galeri terbuka menurut genre. Beberapa galeri ditahan: kamu bisa lihat galerinya ada, dan anggota yang sudah login membukanya lewat tautan yang kedaluwarsa setelah satu jam. Ada buku tamu untuk meninggalkan catatan, dan kamar gelap tempat saya mengunggah, menyortir dan menampilkan foto. Akun pertama yang pernah dibuat menjadi pemilik, dan tidak ada orang lain yang bisa.'),
      pic(`${S}/beuntamed/home.webp`, 'Beranda BeUntamed di bawah tulisan Frames, not feeds', 1280, 800, 'Situs live, Desember 2026.'),
      p('Arsip ini juga memasok situs saya yang lain. Sebuah feed kecil menyajikan foto per genre, dan studio foto makanan dan produk saya membacanya, jadi satu unggahan muncul di dua tempat.'),
      h('Keamanan yang saya cek, bukan saya anggap'),
      b('Sempat ada celah di mana pengunjung bisa menaikkan dirinya jadi pemilik hanya dengan mengirim satu kolom tambahan. Sekarang sebuah migrasi hanya mengizinkan nama tampilan yang berubah, dan trigger database menolak promosi diri sendiri.'),
      b('Tidak ada service-role key yang di-deploy di mana pun. Setiap penulisan lewat pengguna yang sedang login dan kebijakan database itu sendiri.'),
      b('Kesembilan aksi di kamar gelap mengecek pemilik sebelum melakukan apa pun. Auditnya menyebut satu per satu namanya.'),
      b('Saya membaca setiap kebijakan row-level security dan mencocokkannya dengan apa yang memang boleh dilakukan produk ini. Semua bertahan kecuali satu, dan yang satu itu ditulis lengkap.'),
      h('Tiga putaran, tujuh belas perbaikan'),
      p('Saya minta audit soal jalan buntu, putaran berulang dan bug. Temuan terburuknya nyaris memalukan saking sederhananya: situsnya tidak punya halaman 404 dan halaman error. Lima rute berbeda berakhir di layar kosong bawaan framework, tanpa ada yang bisa diklik.'),
      pic(`${S}/beuntamed/dead-ends.webp`, 'Lima rute yang semuanya berakhir di layar kosong, ditutup dengan satu halaman not-found di root', 2400, 1100, 'Dari laporan audit di repositori.'),
      p('Satu halaman not-found di root menutup kelimanya. Halaman itu sengaja tidak membaca apa pun dari database, karena halaman tempat kamu jatuh terakhir tidak boleh ikut bisa gagal.'),
      p('Sisanya lebih senyap. Pengalihan setelah login bisa diarahkan ke situs lain, dan pengecekan yang salah itu ada di tiga salinan; sekarang alamatnya diurai dengan benar, di satu tempat. Enam komponen masing-masing bertanya ke server siapa pengunjungnya di setiap pemuatan halaman, enam permintaan yang tidak bisa di-cache untuk satu jawaban yang sama, sekarang dibagi jadi satu. Dan pengunggah foto punya enam langkah yang menunggu jaringan tanpa satu pun penanganan error.'),
      pic(`${S}/beuntamed/audit.webp`, 'Audit dalam angka: 3 putaran, 17 perbaikan, 4 alarm palsu, 9 aksi khusus pemilik dicek', 2400, 900),
      h('Empat hal yang kelihatan salah, padahal tidak'),
      q('Curigai alat ukurnya dulu sebelum kodenya.'),
      p('Alat build menandai sebuah selector CSS modern sebagai salah ketik sebanyak delapan kali; stylesheet hasil build menunjukkan semua aturan terkirim dengan baik. Dua file dengan nama nyaris sama terlihat seperti duplikat; padahal tugasnya berbeda. Bug jarak dari catatan desain ternyata sudah diperbaiki oleh aturan yang lebih baru, dan memperbaikinya lagi tidak mengubah apa pun di lima lebar layar. Masing-masing tinggal selangkah lagi dari “diperbaiki” menjadi bug sungguhan, jadi saya biarkan dan saya tulis alasannya.'),
      h('Yang masih terbuka'),
      p('Auditnya ditutup dengan apa yang tidak dicakupnya dan apa yang butuh tangan saya sendiri: dua ekspor ulang gambar, halaman privasi dan ketentuan, dan dua migrasi database yang harus dijalankan. Semuanya dicatat di repo, bukan dibuang dari cerita.'),
      p('Totalnya 245 commit dari 23 Agustus sampai 6 Desember 2026: pembangunan besar di bulan September, jeda yang sepi, lalu kembali di bulan Desember.'),
      pic(`${S}/beuntamed/rhythm.webp`, 'Commit per minggu selama empat bulan', 2400, 920, 'Dari riwayat repositori itu sendiri.'),
      pic(`${S}/beuntamed/food-lane.webp`, 'Foto makanan dari atas, dari arsip', 600, 750, 'Salah satu foto saya sendiri, dari jalur makanan di arsip.'),
    ],
  },

  // ── Visufavor ─────────────────────────────────────────────────────────
  {
    match: {
      titles: ['A studio site with no build step, and nothing kept twice', 'A studio site with no build step and one source of truth'],
      slugs: ['visufavor'],
      shorts: ['Visufavor'],
    },
    title: 'Situs studio tanpa build step, dan tidak ada yang disimpan dua kali',
    kicker: 'Produk · Agu–Okt 2026',
    claim:
      'Visufavor adalah studio fotografi makanan dan produk saya. Situsnya HTML biasa tanpa build step, tapi foto, harga dan prospeknya semua datang dari sistem saya yang lain, jadi saya tidak pernah memperbarui hal yang sama di dua tempat.',
    method: 'Produk · situs studio statis yang tersambung ke feed arsip dan alat penjualan',
    facts: ['Produk + build', 'Web statis · Indonesia', '2026'],
    made: [
      { label: 'Peran', value: 'Pemilik, produk dan desain; dibangun berpasangan dengan Claude Code' },
      { label: 'Teknologi', value: 'HTML, CSS dan JavaScript statis; Supabase untuk unggahan; login Google Firebase untuk admin; skrip sinkronisasi Python; GitHub Actions' },
      { label: 'Pengujian', value: 'Pengecekan konten di setiap push: teks sinkron dengan halaman, seed sinkron, setiap file JSON bisa diurai' },
      { label: 'Periode', value: '18 Agustus sampai 29 Oktober 2026, 47 commit' },
      { label: 'Sumber', value: 'Repositori SurfingWhale/visufavor di commit cec0928' },
    ],
    blocks: [
      p('Visufavor memotret untuk restoran, dapur rumahan dan label makanan. Versi pertama situsnya tampak bagus tapi nyaris tidak melakukan apa-apa: tidak ada tombol WhatsApp, tidak ada paket, tidak ada yang bilang ini studio yang benar-benar bekerja.'),
      pic(`${S}/visufavor/home.webp`, 'Beranda Visufavor: We shoot the moment before the first bite', 1280, 610, 'Situs live, Desember 2026.'),
      p('Riset yang menyusul cukup blak-blakan. Pemilik usaha makanan dan minuman di sini memulai urusan beli apa pun lewat WhatsApp, bukan email. Jadi tujuannya jadi sederhana: orang yang suka karyanya harus bisa memulai obrolan dalam kurang dari 30 detik.'),
      h('Dari mana semuanya datang'),
      p('Situsnya sendiri statis, tapi hampir tidak ada isinya yang diketik langsung di sana. Ini petanya.'),
      pic(`${S}/visufavor/data-flow.webp`, 'Situs statis di tengah; foto datang dari feed arsip, teks dari satu file konten, harga dari SalesPal, dan prospek dikirim ke SalesPal', 2400, 1260),
      h('Foto datang dari arsip'),
      p('Galerinya membaca feed arsip foto saya lebih dulu, jadi foto yang saya unggah di sana muncul di sini tanpa menyentuh repo ini. Kalau feed-nya tidak bisa dijangkau, halamannya kembali ke 14 foto yang tersimpan, jadi tidak ada yang mendarat di galeri kosong.'),
      h('Satu sumber untuk teksnya'),
      p('Semua teks halaman tinggal di satu file konten. Mesin pencari tetap butuh teksnya ada di HTML, jadi sebuah skrip kecil menuliskan konten itu ke halaman, dan pengecekan di setiap push akan gagal kalau keduanya mulai berbeda. Pengecekan yang sama membangun ulang data seed dan memastikan setiap file JSON bisa diurai.'),
      h('Harga dan prospek tinggal di alat penjualan'),
      p('Menu pemotretan membaca harganya dari SalesPal, alat penjualan yang saya buat terpisah, dan saya bisa mengubahnya di sana atau di admin situs ini sendiri. Kalau SalesPal tidak bisa dijangkau, menunya memakai salinan terakhir yang masih bagus, lalu file kontennya.'),
      p('Prospek juga dikirim ke SalesPal: setiap anggota baru saat pertama login, siapa pun yang mengambil penawaran sambutan, dan setiap brief pemotretan yang direncanakan di halaman akun, yang juga membuka WhatsApp dengan brief yang sudah terisi. SalesPal adalah tempat semua situs saya mengirim prospek, jadi tidak ada yang terlupakan di kotak masuk.'),
      h('Kenapa saya tidak pakai framework'),
      p('Situs studio jauh lebih sering mengganti foto dan harganya daripada tata letaknya. Membuatnya statis menjaga situsnya cepat dan murah di-hosting, dan memindahkan bagian yang sering berubah ke arsip dan alat penjualan berarti situsnya sendiri jarang perlu di-deploy. 47 commit, 18 Agustus sampai 29 Oktober 2026.'),
    ],
  },

  // ── Excelsio Learning Camp, site and Instagram (January 2027) ─────────
  // First, so the studio offers this one. The older version below still fits
  // the page as published until the new English is loaded and saved.
  {
    match: {
      titles: ['Free Excel lessons in Bahasa Indonesia'],
      slugs: ['excelsio'],
      shorts: ['Excelsio'],
    },
    title: 'Belajar Excel gratis dalam bahasa Indonesia',
    kicker: 'Produk + AI · Jun 2026 – Jan 2027',
    claim:
      'Excelsio adalah kursus Excel gratis dalam bahasa Indonesia, dengan akun Instagram yang membawa pelajarannya ke orang yang tidak pernah berniat mencari kursus. Keduanya saya bangun memakai AI. Ini cerita tentang apa yang dikerjakan AI, apa yang tetap saya pegang, dan apa yang sempat rusak.',
    method: 'Produk + AI · situs belajar dan akun Instagram yang diisi otomatis dari situsnya',
    facts: ['Produk + konten', 'Dibangun dengan Claude Code', 'Situs + Instagram'],
    made: [
      { label: 'Peran', value: 'Produk, arahan isi dan keputusan akhir; kode, draf pelajaran dan produksi postingan dikerjakan dengan Claude Code' },
      { label: 'Teknologi', value: 'Next.js dan TypeScript di Vercel, Redis, server MCP untuk mengubah konten lewat chat AI, API Instagram untuk posting' },
      { label: 'Periode', value: '23 Juni 2026 sampai 1 Januari 2027, 60 commit' },
      { label: 'Instagram', value: '@excelsio.learncamp' },
      { label: 'Sumber', value: 'Repositori SurfingWhale/ExcelsioLearningCamp di commit dee2df0, dan catatan produksi akunnya' },
    ],
    blocks: [
      p('Kebanyakan tutorial Excel yang bagus berbahasa Inggris, sedangkan yang berbahasa Indonesia tersebar di video dan blog. Excelsio menyusunnya jadi satu urutan, dari belum pernah membuka Excel sampai bisa membuat dashboard. Bulan Agustus isinya baru enam kursus dan delapan belas pelajaran, lebih mirip kerangka yang menunggu isi. Per 1 Januari 2027 sudah ada tiga belas kursus dan tujuh puluh dua pelajaran yang tayang.'),
      pic('/work/excelsio/home.webp', 'Beranda Excelsio yang menampilkan 13 kursus, 72 pelajaran dan biaya baca Rp 0', 1920, 1200, 'Situs live, 1 Januari 2027.'),
      h('Pelajaran yang dikerjakan, bukan cuma ditonton'),
      p('Membaca soal SUMIF tidak membuat orang bisa SUMIF. Karena itu tiap pelajaran punya latihan di spreadsheet kecil di dalam browser: kamu mengetik rumus sungguhan, lalu server memeriksa hasilnya. Banyak pelajaran juga dibuka dengan lembar yang mengetik rumusnya sendiri.'),
      pic('/work/excelsio/lesson.webp', 'Pelajaran SUMIF dan COUNTIF dengan lembar demo yang sedang mengetik rumus', 1920, 1200, 'Pelajaran SUMIF dan COUNTIF: 20 langkah praktik, kuis empat soal dan dua file.'),
      p('Kalau pelajarannya menyebut bagian layar Excel, bagian itu digambar di sebelah teksnya, jadi kamu tahu apa yang dicari sebelum membuka programnya.'),
      pic('/work/excelsio/format-cells.webp', 'Dialog Format Cells yang digambar ulang di dalam pelajaran', 1360, 1104, 'Format Cells, digambar ulang untuk pelajaran tentang tanggal, rupiah dan persen.'),
      p('Begitu juga panel pivot table, tempat kebanyakan orang mulai bingung.'),
      pic('/work/excelsio/pivot-fields.webp', 'Panel PivotTable Fields yang digambar ulang di dalam pelajaran', 1360, 1050, 'Panel PivotTable Fields, di pelajaran pivot table pertama.'),
      p('Ada juga 26 file Excel yang bisa diunduh untuk latihan.'),
      pic('/work/excelsio/practice-files.webp', 'Halaman file latihan Excel yang bisa diunduh', 1920, 1200, 'Halaman file latihan.'),
      p('Semuanya bisa dipakai di HP, karena dari situlah pengunjung Instagram datang.'),
      pic('/work/excelsio/on-a-phone.webp', 'Tiga layar HP: beranda, lembar demo pelajaran dan daftar kursus', 1800, 1245, 'Beranda, lembar demo dan daftar kursus di HP.'),
      p('Materinya terbuka untuk siapa saja. Latihannya perlu masuk dengan Google, karena dari situ progresmu disimpan.'),
      h('Akun Instagram-nya bagian dari produk'),
      p('Tidak ada yang membuka Instagram karena ingin ketemu rumus. Jadi postingan di @excelsio.learncamp dimulai dari orang yang sedang kena masalah: bos menanyakan target Bandung bulan Februari, VLOOKUP menjawab 300, tidak ada error, padahal itu angka Januari. Rumusnya baru muncul setelah masalahnya terasa.'),
      pic('/work/excelsio/instagram-january.webp', 'Sampul dua puluh carousel dan Reel yang tayang Januari 2027', 1572, 1660, 'Dua puluh postingan pertama. Nama dan angka di dalamnya karangan.'),
      p('Ini tiga Reel-nya. Tekan salah satu untuk memutar.'),
      emb('/work/excelsio/reels.html', 'Tiga Reel Excelsio', 'Dua Reel cerita dan satu shortcut, lengkap dengan musiknya.'),
      p('Carousel mengerjakan hal yang sama dengan lebih pelan. Yang ini dimulai dari daftar orang yang harus ditelepon dan selesai di rumus yang menemukan siapa yang terlewat.'),
      pic('/work/excelsio/carousel-1.webp', 'Slide pertama: siapa yang belum dihubungi? Jangan di-scroll satu-satu', 1080, 1350, 'Masalahnya'),
      pic('/work/excelsio/carousel-2.webp', 'Slide kedua dari carousel yang sama', 1080, 1350, 'Slide dua'),
      pic('/work/excelsio/carousel-3.webp', 'Slide ketiga dari carousel yang sama', 1080, 1350, 'Slide tiga'),
      pic('/work/excelsio/carousel-4.webp', 'Slide terakhir dari carousel yang sama', 1080, 1350, 'Slide empat'),
      p('Gambar dan animasinya dibuat dengan kode, begitu juga musik dan efek suaranya. Setelah itu situsnya yang menayangkan sesuai jadwal. Postingan pertama yang terkirim sendiri tayang 1 Januari 2027, dan enam puluh lagi sudah siap untuk Februari dan Maret. Kalau ada yang mau digeser, saya tinggal memintanya lewat chat.'),
      h('Apa yang dikerjakan AI, dan apa yang tetap saya pegang'),
      tbl([
        'Bagian | AI | Saya',
        'Situs | Menulis kode dan tesnya | Memilih apa yang dibangun dan urutannya',
        'Pelajaran | Menyusun draf materi, latihan dan kuis | Menentukan kurikulum dan gaya bahasanya',
        'Instagram | Menulis naskah, menggambar, menganimasikan dan menjadwalkan | Memilih ceritanya dan mengembalikan yang terasa salah',
      ]),
      p('Bagian mengembalikan itu yang paling penting. Caption awalnya benar, tapi terdengar seperti mesin. Reel awalnya terlalu cepat untuk diikuti sambil berpikir. Ada yang dibuka dengan “satu kata di syarat bisa ngubah hasilnya”, kalimat yang benar tapi tidak berarti apa-apa buat orang yang belum tahu itu syarat siapa. Tiap koreksi jadi aturan tertulis yang dibaca sesi berikutnya sebelum mulai bekerja.'),
      h('Yang sempat rusak'),
      b('Konten awalnya disimpan di layanan yang paket gratisnya menghitung setiap pembacaan. Jatahnya habis 28 Desember dan penyimpanannya terkunci tiga puluh hari, jadi semuanya dipindah ke Redis tiga hari kemudian.'),
      b('Posting otomatis bisa mengirim hal yang sama dua kali. Karena itu sebelum mengirim, captionnya dibandingkan dengan lima belas postingan terakhir, dan hanya satu proses yang boleh berjalan di satu waktu.'),
      h('Yang belum bisa saya klaim'),
      p('Akun Instagram-nya masih baru, jadi belum ada hasil yang bisa ditunjukkan, dan saya tidak mau menyamarkan jumlah postingan sebagai hasil. Pelajarannya juga belum ada yang punya video rekaman. Yang bisa ditunjukkan dari sini adalah sejauh apa satu orang bisa membawa sebuah produk dengan AI, selama keputusan dan pemeriksaannya tetap dipegang orang itu.'),
    ],
  },

  // ── Excelsio Learning Camp ────────────────────────────────────────────
  {
    match: {
      titles: ['Free Excel lessons in Bahasa Indonesia'],
      slugs: ['excelsio'],
      shorts: ['Excelsio'],
    },
    title: 'Belajar Excel gratis dalam bahasa Indonesia',
    kicker: 'Produk · Jun–Agu 2026',
    claim:
      'Excelsio Learning Camp adalah tempat gratis untuk belajar Excel dalam bahasa Indonesia: enam kursus, delapan belas pelajaran, dan progresmu tersimpan tanpa akun. Strukturnya sudah jadi; videonya belum direkam, dan saya lebih suka bilang itu dari awal.',
    method: 'Produk · situs belajar dengan konten berbasis file dan tanpa akun',
    facts: ['Produk + build', 'Web · Bahasa Indonesia', '2026'],
    made: [
      { label: 'Peran', value: 'Produk, desain dan struktur konten; dibangun berpasangan dengan Claude Code' },
      { label: 'Teknologi', value: 'Next.js dan TypeScript; konten kursus di satu file data bertipe; progres di local storage browser' },
      { label: 'Periode', value: '23 Juni sampai 3 Agustus 2026, 18 commit' },
      { label: 'Sumber', value: 'Repositori SurfingWhale/excelsiolearningcamp di commit 77037ba' },
    ],
    blocks: [
      p('Kebanyakan tutorial Excel yang bagus berbahasa Inggris. Yang berbahasa Indonesia tersebar di video dan blog acak, dan platform kursus berbayar menaruh pendaftaran dan pembayaran di antara kamu dan pelajaran pertama. Excelsio adalah jalur belajar yang gratis dan terstruktur dalam bahasa Indonesia, dari belum pernah membuka Excel sampai bisa membuat template arus kas bulanan.'),
      pic(`${S}/excelsio/home.webp`, 'Beranda Excelsio Learning Camp dengan hitungan langsungnya: 6 kursus, 18 pelajaran', 1280, 800, 'Situs live, Desember 2026.'),
      p('Aturan untuk seluruh pengalamannya tiga langkah: buka, tonton, lanjutkan. Itulah kenapa tidak ada akun.'),
      h('Kurikulumnya'),
      p('Enam kursus, delapan belas pelajaran, sekitar lima jam empat puluh menit yang direncanakan. Dasar-dasarnya sengaja paling berat porsinya, karena di situlah kebanyakan orang menyerah.'),
      pic(`${S}/excelsio/courses.webp`, 'Menit dan jumlah pelajaran per kursus, diwarnai menurut level', 2400, 1280, 'Dari file data kursus di repositori.'),
      h('Yang sudah dibangun'),
      b('Setiap kursus dan pelajaran tinggal di satu file konten bertipe, jadi menambah pelajaran cukup dengan mengedit, bukan migrasi database.'),
      b('Progres tersimpan di browsermu. Tanpa akun, tanpa pendaftaran, tidak ada apa pun di antara kamu dan pelajaran pertama.'),
      b('Filter kategori, ditambah pencarian ala command palette yang rilis pada 3 Agustus 2026.'),
      b('Tampilan risograf, cetak dua warna dengan tekstur kertas, supaya situsnya mudah diingat.'),
      pic(`${S}/excelsio/banner.webp`, 'Banner dan logo Excelsio Learning Camp', 1200, 630),
      h('Yang berikutnya, berurutan'),
      p('Rencana fitur interaktif disetujui pada 1 Agustus 2026 dengan urutan yang sudah ditetapkan: pencarian dulu, lalu kuis empat soal di akhir tiap pelajaran, lalu sertifikat untuk skor 70 persen atau lebih. Pencarian sudah jadi. Kuis dan sertifikatnya belum dibangun.'),
      pic(`${S}/excelsio/roadmap.webp`, 'Pencarian sudah rilis; kuis dan sertifikat belum dibangun', 2400, 740),
      h('Bagian jujurnya'),
      p('Setiap pelajaran punya tempat untuk videonya, dan belum satu pun dari kedelapan belasnya direkam. Saat ini Excelsio adalah struktur yang sudah jadi, menunggu isinya. Saya lebih suka bilang ini di sini daripada membiarkan daftar kursus yang rapi memberi kesan lain.'),
    ],
  },

  // ── vibing-director ───────────────────────────────────────────────────
  {
    match: {
      titles: ['A director for AI coding sessions'],
      slugs: ['vibing-director'],
      shorts: ['vibing-director'],
    },
    title: 'Sutradara untuk sesi coding dengan AI',
    kicker: 'Alat · Mei 2026',
    claim:
      'vibing-director adalah alat command-line kecil yang menjalankan Claude Code sebagai tim bertiga, Advisor, Dev dan Prod, yang berbagi satu memori proyek di disk, jadi setiap sesi baru dimulai dengan sudah tahu apa yang dipelajari sesi sebelumnya.',
    method: 'Alat · CLI yang memberi sesi coding AI peran masing-masing dan memori bersama',
    facts: ['Alat', 'CLI Node.js', '2026'],
    made: [
      { label: 'Peran', value: 'Desain dan build' },
      { label: 'Teknologi', value: 'Alat command-line Node.js; file Markdown dan JSON biasa untuk memori' },
      { label: 'Status', value: 'Versi 0.0.1, kerangka pra-rilis, belum diterbitkan ke npm' },
      { label: 'Sumber', value: 'Repositori SurfingWhale/vibing_director di commit fc80334' },
    ],
    blocks: [
      p('Sesi coding dengan AI punya ingatan ikan mas koki. Begitu satu sesi selesai, sesi berikutnya menemukan ulang file yang sama, mengulang kesalahan yang sama, dan menanyakan hal yang sama. Dan satu sesi yang diminta merencanakan, membangun dan merilis sekaligus biasanya mengerjakan ketiganya sedikit lebih buruk.'),
      pic(`${S}/vibing-director/memory-loop.webp`, 'Tiga peran, Advisor, Dev dan Prod, semuanya membaca satu folder memori .wolf; sesi baru mendapat brief peran dan log-nya', 2400, 1140, 'Digambar dari kode sumber alat itu sendiri.'),
      h('Cara kerjanya'),
      p('Jalankan vd init dan ia membuat folder .wolf di proyekmu: siapa proyek ini, peta file-nya, aturan dan keputusan yang harus dijaga, log sesi yang hanya bisa ditambah, riwayat bug dan daftar anggota tim. Lalu setiap peran punya perintahnya sendiri.'),
      code('vd init      # buat .wolf/ di proyek ini\nvd advisor   # pikirkan dulu sebelum menulis kode\nvd dev       # tulis kodenya\nvd commit    # commit dan rilis'),
      p('Setiap perintah peran menyusun prompt dari brief peran itu, baris-baris terakhir log, dan daftar hal yang jangan diulang, lalu menyalinnya ke clipboard untuk ditempel ke sesi baru. Sesinya diminta menambahkan apa yang sudah dikerjakan, jadi sesi berikutnya melanjutkan dari titik terakhir.'),
      h('Posisinya sekarang'),
      p('Ini kerangka awal: satu commit, versi 0.0.1, belum ada di npm. Saya tetap memasukkannya karena ide di baliknya, peran yang terpisah ditambah memori bersama yang ditulisi balik oleh setiap sesi, adalah cara saya bekerja dengan alat coding AI di setiap proyek sejak itu.'),
    ],
  },
];

/** The deepening for an English version, found by the short name it matches. */
function deepeningForEn(t: PreparedTranslation) {
  for (const s of t.match.shorts ?? []) { const d = deepeningFor(s); if (d) return d; }
  return undefined;
}
/** The English version with its study's deepening applied, if there is one. */
function deepenedEn(t: PreparedTranslation): PreparedTranslation {
  const d = deepeningForEn(t);
  if (!d) return t;
  const out = deepenEn(t, d);
  // The deeper Indonesian rewrite may carry a new title; match it too.
  return { ...out, match: { ...t.match, titles: d.title ? [...t.match.titles, d.title.id] : t.match.titles } };
}

export const PREPARED_TRANSLATIONS: PreparedTranslation[] = [
  // ── Listrik Indonesia ─────────────────────────────────────────────────
  {
    match: {
      titles: ['Where Indonesia’s new electricity came from'],
      slugs: ['where-indonesia-s-new-electricity-came-from'],
      shorts: ['Indonesia’s electricity'],
    },
    title: 'Dari mana datangnya listrik baru Indonesia',
    kicker: 'Data · Des 2026',
    claim:
      'Indonesia sekarang membangkitkan listrik hampir empat kali lipat dibanding tahun 2000. Saya ingin tahu tambahannya datang dari mana. Kebanyakan dari batu bara, dan dalam sepuluh tahun terakhir porsi batu bara dalam pertumbuhan itu malah makin besar.',
    method: 'Data · statistik energi publik, 2000–2024, lima negara ASEAN, Python dan matplotlib',
    facts: ['Studi data publik', 'Data energi Our World in Data', '2000–2024'],
    made: [
      { label: 'Peran', value: 'Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude' },
      { label: 'Data', value: 'Dataset energi Our World in Data (dihimpun dari Energy Institute dan Ember), diunduh 12 Desember 2026' },
      { label: 'Alat', value: 'Python, pandas, matplotlib' },
      PUBLIC,
    ],
    blocks: [
      h('Pertanyaannya'),
      p('Setiap beberapa bulan ada saja berita soal transisi energi Indonesia. Saya ingin melihat angka polos di baliknya. Sejak 2000, setiap kali negara ini butuh listrik lebih banyak, tambahannya sebenarnya datang dari mana?'),
      p('Saya memakai dataset energi Our World in Data. Dataset ini mengumpulkan angka pembangkitan nasional dari Energy Institute dan Ember dalam satu tabel yang rapi, gratis, dan siapa pun bisa mencocokkan angka saya dengannya.'),
      h('Listrik hampir empat kali lipat'),
      p('Indonesia membangkitkan 98,0 TWh pada 2000, 243,3 TWh pada 2015, dan 371,5 TWh pada 2024. Di tahun-tahun yang sama, porsi batu bara naik dari 34,7% ke 51,2% lalu ke 61,5%.'),
      img('/work/electricity/mix-2000-2024.png', 1600, 1000,
        'Grafik area bertumpuk pembangkitan listrik Indonesia per sumber dari 2000 sampai 2024. Batu bara tumbuh dari sekitar 34 TWh ke 228 TWh dan jadi pita paling lebar; gas mencapai 69, air 27, minyak 7, sedangkan panas bumi, bioenergi, surya dan angin bersama-sama 40.',
        'Pembangkitan per sumber, 2000–2024. Pita batu bara yang paling banyak melebar.'),
      h('Sebagian besar pertumbuhannya dari batu bara'),
      p('Porsi bisa menyembunyikan apa yang sebenarnya terjadi, jadi saya melihat tambahannya saja. Dari 273,5 TWh yang bertambah antara 2000 dan 2024, batu bara menyumbang 71,1%. Kalau dipersempit ke 2015–2024, hasilnya makin tajam: dari 128,3 TWh tambahan, 103,8 TWh dari batu bara, atau 80,9%.'),
      img('/work/electricity/where-growth-came-from.png', 1600, 920,
        'Grafik batang perubahan pembangkitan tahunan dari 2015 ke 2024 per sumber: batu bara +103,8 TWh, gas +14,6, air +13,5, bioenergi dan panas bumi +18,3, surya dan angin +1,8, minyak −23,8.',
        'Perubahan pembangkitan tahunan, 2015 ke 2024. Minyak satu-satunya sumber yang menyusut.'),
      tbl([
        'Sumber | Perubahan 2015 ke 2024 (TWh)',
        'Batu bara | +103,8',
        'Bioenergi dan panas bumi | +18,3',
        'Gas | +14,6',
        'Air | +13,5',
        'Surya dan angin | +1,8',
        'Minyak | −23,8',
      ]),
      p('Energi terbarukan tidak hilang. Porsinya 20,0% pada 2000, turun ke 13,8% pada 2015, lalu naik lagi ke 18,1% pada 2024, kebanyakan lewat bioenergi, panas bumi dan tenaga air. Surya dan angin digabung hanya 0,5% dari listrik Indonesia pada 2024.'),
      h('Dibanding tetangga'),
      p('Indonesia tidak sendirian. Filipina naik dari 44,5% batu bara pada 2015 ke 63,9% pada 2024, dan Vietnam dari 34,9% ke 50,3%. Thailand justru turun, dari 19,4% ke 16,7%, sementara Malaysia nyaris tidak bergerak, dari 42,3% ke 43,1%.'),
      img('/work/electricity/coal-share-asean.png', 1600, 1000,
        'Grafik garis porsi batu bara dalam listrik di lima negara ASEAN dari 2000 sampai 2024. Indonesia (disorot) naik dari sekitar 35% ke 61%; Filipina berakhir di 64%, Vietnam 50%, Malaysia 43% dan Thailand 17%.',
        'Porsi batu bara dalam listrik, 2000–2024. Indonesia berwarna biru.'),
      p('Yang benar-benar membedakan Indonesia adalah surya dan angin. Pada 2024 keduanya menghasilkan 12,7% listrik Vietnam, 4,4% listrik Thailand, 2,9% listrik Filipina, 2,1% listrik Malaysia, dan 0,5% listrik Indonesia.'),
      img('/work/electricity/solar-wind-2024.png', 1600, 840,
        'Grafik batang porsi surya dan angin dalam listrik pada 2024: Vietnam 12,7%, Thailand 4,4%, Filipina 2,9%, Malaysia 2,1%, Indonesia 0,5%.',
        'Surya dan angin, porsi dalam listrik pada 2024.'),
      h('Yang bisa dan tidak bisa saya simpulkan'),
      p('Sejak 2020 porsi batu bara di Indonesia tertahan di sekitar 61–62%. Itu garis datar, bukan belokan. Artinya porsinya berhenti naik; bukan berarti trennya sudah berbalik.'),
      p('Ini data pembangkitan, bukan kapasitas atau emisi, dan tidak menjelaskan alasannya. Untuk menjelaskan kenapa, perlu data per pembangkit dan data kebijakan yang tidak saya analisis di sini, jadi saya biarkan sebagai pertanyaan daripada menebak.'),
      h('Metode, sumber dan batasan'),
      b('Data: dataset energi Our World in Data, dari repositori energy-data publiknya di GitHub, diunduh 12 Desember 2026. OWID menghimpun Energy Institute Statistical Review of World Energy dan Ember.'),
      b('Porsi batu bara adalah pembangkitan batu bara dibagi total pembangkitan. Energi terbarukan mengikuti pengelompokan OWID: air, surya, angin, bioenergi dan terbarukan lain, termasuk panas bumi.'),
      b('2024 adalah tahun terbaru di dataset dan masih bisa direvisi.'),
      b('Angka dibulatkan satu desimal, jadi jumlah tambahannya bisa tidak persis sama dengan totalnya.'),
    ],
  },

  // ── Peta pembangkit listrik ───────────────────────────────────────────
  {
    match: {
      titles: ['Mapping Indonesia’s power plants, and where the map goes wrong'],
      slugs: ['mapping-indonesia-s-power-plants-and-where-the-map-goes-wrong'],
      shorts: ['Power plant map'],
    },
    title: 'Memetakan pembangkit listrik Indonesia, dan di mana petanya keliru',
    kicker: 'Data · Des 2026',
    claim:
      'Sebuah basis data publik mencatat 178 pembangkit listrik di Indonesia. Taruh di peta, tiga perempat kapasitas yang tercatat ada di Jawa. Lihat lebih dekat, ada 13 pembangkit yang berbagi satu koordinat yang salah, dan justru itu pelajaran yang lebih berguna.',
    method: 'Data · basis data publik per pembangkit (2021), dipetakan dengan Leaflet, dicek manual',
    facts: ['Studi data publik', 'Basis data pembangkit WRI', 'Peta interaktif'],
    made: [
      { label: 'Peran', value: 'Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude' },
      { label: 'Data', value: 'WRI Global Power Plant Database v1.3.0 (2021), diunduh 12 Desember 2026' },
      { label: 'Alat', value: 'Python, pandas, matplotlib, peta Leaflet yang berdiri sendiri' },
      PUBLIC,
    ],
    blocks: [
      h('Kenapa pakai peta'),
      p('Angka nasional memberi tahu berapa banyak listrik yang dibuat sebuah negara. Angka itu tidak memberi tahu di mana listriknya dibuat, atau seberapa jauh ia harus mengalir. Saya ingin melihat pembangkit Indonesia sebagai titik-titik di atas pulau, jadi saya ambil Global Power Plant Database dari World Resources Institute dan menaruh setiap entri Indonesia di peta.'),
      emb('/work/power-plants/plant-map.html',
        'Peta 178 pembangkit listrik Indonesia dari WRI Global Power Plant Database, ukurannya menurut kapasitas dan warnanya menurut bahan bakar',
        'Setiap pembangkit di daftar, ukurannya menurut kapasitas. Pakai tombol di bagian atas untuk menampilkan satu bahan bakar saja, dan ketuk lingkaran untuk melihat nama dan ukurannya. Pembangkit dengan cincin putus-putus adalah yang lokasinya tidak bisa saya percaya. Label di dalam peta masih berbahasa Inggris.'),
      h('Isi daftarnya'),
      p('Daftarnya berisi 178 pembangkit dengan total 48.751 MW. Batu bara 70 pembangkit dan 29.333 MW, atau 60,2% dari kapasitas yang tercatat. Gas 41 pembangkit dan 26,3%. Air dan panas bumi bersama-sama 51 pembangkit tapi hanya 12,1%, karena kebanyakan kecil.'),
      img('/work/power-plants/capacity-by-fuel.png', 1600, 840,
        'Grafik batang kapasitas tercatat per bahan bakar: batu bara 29,3 GW dari 70 pembangkit, gas 12,8 GW dari 41, air 4,6 GW dari 41, panas bumi 1,3 GW dari 10, minyak 0,7 GW dari 16.',
        'Kapasitas tercatat per bahan bakar. Batu bara 60% darinya.'),
      p('Per pulau, gambarnya timpang. Jawa punya 81 pembangkit dan 36.580 MW, 75,0% dari kapasitas tercatat. Sumatra 15,2%. Sulawesi, Kalimantan, Bali dan Nusa Tenggara, Maluku dan Papua digabung kurang dari 9%. Sepuluh pembangkit terbesar saja sudah memegang 38,0% dari seluruh kapasitas tercatat; Paiton 5.355 MW dan Suralaya 3.400 MW.'),
      img('/work/power-plants/capacity-by-region.png', 1600, 920,
        'Grafik batang kapasitas tercatat per wilayah: Jawa 36,6 GW (75%), Sumatra 7,4 GW (15%), Sulawesi 2,1 GW, Bali dan Nusa Tenggara 1,2 GW, Kalimantan 0,8 GW, lokasi tidak andal 0,5 GW, Maluku dan Papua 0,2 GW.',
        'Kapasitas tercatat per wilayah. Tiga perempatnya di Jawa.'),
      h('Di mana petanya keliru'),
      p('Versi pertama peta saya punya kumpulan titik yang aneh di Sulawesi Selatan. Tiga belas pembangkit berbagi koordinat yang persis sama dengan PLTA Balambano, padahal tidak satu pun dari mereka adalah Balambano. Itu pembangkit batu bara yang dari namanya jelas ada di tempat lain, misalnya Kaur di Bengkulu, Keramasan di Palembang, Tabalong di Kalimantan Selatan, Sanggau di Kalimantan Barat dan Kupang di Nusa Tenggara Timur.'),
      p('Saya tidak memindahkannya, karena saya hanya bisa menebak di mana seharusnya masing-masing berada. Saya tetap menaruhnya di peta dengan cincin putus-putus dan peringatan, lalu menghitung 451 MW miliknya sebagai “lokasi tidak andal” di total per wilayah. PLTU Kupang ikut di dalamnya. Satu pembangkit minyak lain di Kupang, Tenau Kupang, koordinatnya benar, jadi saya masukkan ke wilayah Bali dan Nusa Tenggara berdasarkan namanya. Beberapa pembangkit di sekitar Sengkang dan Wajo juga tercatat di koordinat Makassar, jadi titik-titik di Sulawesi hanya kira-kira benar.'),
      q('Sebuah dataset bisa lengkap dan tetap menaruh pembangkit di pulau yang salah. Petalah yang membuat itu kelihatan.'),
      h('Seberapa besar bagian sistem yang sebenarnya?'),
      p('Lebih kecil dari kelihatannya. Databoks dari Katadata melaporkan kapasitas terpasang 73.736 MW per November 2021, dengan 36,98 GW batu bara, meskipun halaman itu tidak menyebut sumbernya sendiri. Kalau angka itu benar, daftar ini mencakup sekitar dua pertiga kapasitas dan sekitar 79% batu bara. Jadi porsi di atas menggambarkan daftarnya, bukan seluruh jaringan.'),
      p('Daftarnya juga nyaris tidak tahu soal umur. Hanya 20 dari 70 pembangkit batu bara yang punya tahun mulai beroperasi, jadi saya tidak membuat klaim apa pun soal seberapa tua armadanya.'),
      h('Metode, sumber dan batasan'),
      b('Data: World Resources Institute Global Power Plant Database v1.3.0, terbit 2021, dari repositori GitHub publiknya, diunduh 12 Desember 2026. 158 baris Indonesia berasal dari “Indonesia Power Generation” dan 20 dari Global Coal Plant Tracker.'),
      b('Wilayah ditentukan dari koordinat. Jawa adalah kotak dari bujur 105 sampai 114,42 dan lintang −8,9 sampai −5,8, yang mencakup Madura dan tidak mencakup Bali. Pulau lain memakai kotak kasar yang saya cek acak secara manual.'),
      b('Ini data 2021. Pembangkit yang dibangun atau dipensiunkan setelahnya tidak ada di sini.'),
      b('Peta memakai Leaflet dengan tile CARTO light. Ukuran lingkaran mengikuti akar kuadrat kapasitas, jadi pembangkit yang dua kali lebih besar tidak digambar dua kali lebih lebar.'),
    ],
  },

  // ── Daya beli rupiah ──────────────────────────────────────────────────
  {
    match: {
      titles: ['What a million rupiah from 2000 buys today'],
      slugs: ['what-a-million-rupiah-from-2000-buys-today'],
      shorts: ['Rupiah buying power'],
    },
    title: 'Sejuta rupiah dari tahun 2000, hari ini bisa beli apa',
    kicker: 'Data · Des 2026',
    claim:
      'Simpan sejuta rupiah di bawah kasur pada 2000, dan pada 2025 uang itu hanya bisa membeli apa yang dulu bisa dibeli sekitar seperempat juta. Tulisan singkat soal inflasi, kenapa angka yang tetap sebenarnya angka yang menurun, dan bagaimana empat negara tetangga dibandingkan.',
    method: 'Data · indeks harga konsumen Bank Dunia, 1990–2025, lima negara ASEAN',
    facts: ['Studi data publik', 'IHK Bank Dunia', '2000–2025'],
    made: [
      { label: 'Peran', value: 'Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude' },
      { label: 'Data', value: 'Indeks harga konsumen Bank Dunia (rata-rata tahunan), lewat dataset cpi datahub.io di GitHub, diunduh 12 Desember 2026' },
      { label: 'Alat', value: 'Python, pandas, matplotlib' },
      PUBLIC,
    ],
    blocks: [
      h('Uji kasur'),
      p('Karena latar belakang saya akuntansi, saya suka pertanyaan yang jawabannya satu angka. Ini salah satunya. Kalau kamu menyimpan sejuta rupiah pada 2000 dan membiarkannya begitu saja, pada 2025 uang itu bisa beli apa?'),
      p('Jawabannya, sekitar seperempat dari yang bisa dibelinya dulu. Dalam uang 2025, sejuta itu setara 250.025 rupiah daya beli tahun 2000. Harga naik sekitar empat kali lipat, rata-rata 5,70% per tahun selama 25 tahun.'),
      img('/work/purchasing-power/rp1-million-since-2000.png', 1600, 1000,
        'Grafik garis daya beli sejuta rupiah dari tahun 2000, tahun demi tahun: sekitar 440 ribu pada 2010, 286 ribu pada 2020 dan 250 ribu pada 2025, dalam rupiah tahun 2000.',
        'Lembar uang yang sama, nilainya turun sedikit setiap tahun. Ditandai: 2010, 2020 dan 2025.'),
      p('Kerusakan terbesarnya terjadi di awal. Pada 2010, sejuta itu sudah hanya bisa membeli apa yang dulu dibeli sekitar 440 ribu pada 2000. Sepuluh tahun terakhir lebih ramah: dari 2015 sampai 2025 harga naik rata-rata 2,90% per tahun. Sejuta rupiah dari 2010 masih menyimpan daya beli 568.032 rupiah pada 2025.'),
      h('Tahun-tahun yang paling merusak'),
      p('Satu batang menjelaskan banyak hal. Pada 1998, saat krisis keuangan Asia, harga naik 58,5% dalam satu tahun, disusul 20,5% pada 1999. Tahun 2000-an masih punya tahun dengan inflasi dua digit: 10,5% pada 2005, 13,1% pada 2006 dan 10,2% pada 2008. Sejak 2020 inflasi tetap rendah, antara 1,6% dan 4,2% per tahun, dan 1,9% pada 2025.'),
      img('/work/purchasing-power/inflation-yearly.png', 1600, 920,
        'Grafik batang inflasi harga konsumen tahunan Indonesia dari 1990 sampai 2025. 1998 menonjol di 58,5%; sebagian besar tahun setelahnya di bawah 10%, dan 2025 1,9%.',
        'Kenaikan harga tahunan, 1990–2025. 1998 batang yang paling menonjol.'),
      h('Empat tetangga, uji yang sama'),
      p('Saya menjalankan uji yang sama dengan mata uang masing-masing negara. Indonesia ada di dekat urutan bawah, bersebelahan dengan Vietnam. Thailand dan Malaysia mempertahankan sebagian besar daya belinya.'),
      img('/work/purchasing-power/asean-kept.png', 1600, 840,
        'Grafik batang porsi daya beli tahun 2000 yang tersisa pada 2025, tiap negara dalam mata uangnya sendiri: Thailand 63%, Malaysia 60%, Filipina 39%, Indonesia 25%, Vietnam 25%.',
        'Porsi daya beli 2000 yang tersisa pada 2025, tiap negara dalam mata uangnya sendiri.'),
      tbl([
        'Negara | Tersisa pada 2025 | Harga sejak 2000 | Rata-rata 2015–2025',
        'Thailand | 63,2% | ×1,58 | 1,04% per tahun',
        'Malaysia | 59,8% | ×1,67 | 1,78% per tahun',
        'Filipina | 39,2% | ×2,55 | 3,47% per tahun',
        'Indonesia | 25,0% | ×4,00 | 2,90% per tahun',
        'Vietnam | 24,5% | ×4,08 | 3,09% per tahun',
      ]),
      p('Kolom terakhir yang paling menarik. Selama sepuluh tahun terakhir inflasi Indonesia lebih rendah daripada Filipina dan Vietnam. Skornya yang rendah sebagian besar berasal dari apa yang terjadi sebelum 2010.'),
      h('Apa yang dikatakan, dan apa yang tidak'),
      p('Ini soal uang tunai yang diam. Tidak ada yang menyimpan tabungan di bawah kasur selama 25 tahun, dan gaji, bunga serta investasi juga ikut bergerak. Jadi ini bukan vonis atas taraf hidup siapa pun. Ini pengingat bahwa angka yang tetap sebenarnya diam-diam mengecil.'),
      h('Metode, sumber dan batasan'),
      b('Data: indeks harga konsumen Bank Dunia (2010 = 100, rata-rata tahunan), seperti diterbitkan ulang di dataset cpi datahub.io di GitHub, diunduh 12 Desember 2026.'),
      b('Daya beli tersisa = IHK tahun 2000 dibagi IHK tahun 2025. Laju rata-rata tahunan adalah laju majemuk selama periode itu.'),
      b('IHK mengukur sekeranjang harga konsumen. Keranjang belanjamu sendiri bisa naik lebih cepat atau lebih lambat.'),
      b('Setiap negara diukur dalam mata uangnya sendiri, jadi ini membandingkan inflasi, bukan kurs.'),
    ],
  },

  // ── Pertumbuhan dan emisi ─────────────────────────────────────────────
  {
    match: {
      titles: ['Indonesia’s economy and its emissions grew in step'],
      slugs: ['indonesia-s-economy-and-its-emissions-grew-in-step'],
      shorts: ['Growth and emissions'],
    },
    title: 'Ekonomi Indonesia dan emisinya tumbuh seiring',
    kicker: 'Data · Des 2026',
    claim:
      'Dari 1990 sampai 2022 ekonomi Indonesia tumbuh 4,9 kali dan CO₂ fosilnya tumbuh 4,8 kali. Setiap dolar output membawa karbon yang kurang lebih sama di akhir seperti di awal. Lalu penggunaan lahan membalik ceritanya.',
    method: 'Data · emisi Global Carbon Budget dan PDB Maddison, 1990–2025',
    facts: ['Studi data publik', 'Data CO₂ Our World in Data', '1990–2025'],
    made: [
      { label: 'Peran', value: 'Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude' },
      { label: 'Data', value: 'Dataset CO₂ Our World in Data (emisi Global Carbon Budget, PDB Maddison Project), diunduh 12 Desember 2026' },
      { label: 'Alat', value: 'Python, pandas, matplotlib' },
      PUBLIC,
    ],
    blocks: [
      h('Pertanyaannya'),
      p('Ekonomi katanya makin bersih seiring tumbuhnya: lebih banyak jasa, mesin lebih baik, lebih sedikit karbon untuk setiap satuan output. Saya ingin melihat apakah itu terjadi di Indonesia, dengan satu dataset yang memuat PDB sekaligus emisi.'),
      h('Dua garis yang nyaris tidak berpisah'),
      p('Jadikan keduanya 100 pada 1990. Pada 2022 PDB ada di 487 dan CO₂ fosil di 478. Dengan kata lain, ekonomi tumbuh 4,87 kali dan emisi fosilnya tumbuh 4,78 kali. Karbon per dolar output bergerak dari 0,219 kg ke 0,215 kg, hampir persis di titik awalnya.'),
      img('/work/emissions/gdp-vs-co2-index.png', 1600, 1000,
        'Grafik garis yang mengindeks PDB dan CO₂ fosil Indonesia ke 100 pada 1990. Keduanya naik ke sekitar 480 pada 2022, PDB berakhir di 487 dan CO₂ fosil di 478, bergerak sangat berdekatan.',
        'PDB dan CO₂ fosil, keduanya diindeks ke 1990 = 100.'),
      p('Sempat ada penurunan. Pada 2021 angkanya sekitar 0,19 kg, lalu 2022 melonjak lagi. Satu tahun yang rendah bukan tren, jadi saya tidak akan bersandar padanya.'),
      h('Di samping tetangga'),
      p('Pada 2022, 0,215 kg per dolar milik Indonesia lebih rendah daripada Vietnam, Malaysia dan Thailand, dan lebih tinggi daripada Filipina. Vietnam di 0,388, naik dari 0,195 pada 1990. Malaysia di 0,324, Thailand 0,238 dan Filipina 0,147.'),
      img('/work/emissions/co2-per-gdp-asean.png', 1600, 1000,
        'Grafik garis CO₂ fosil per dolar PDB dari 1990 sampai 2022 untuk lima negara ASEAN. Vietnam berakhir di 0,39 kg, Malaysia 0,32, Thailand 0,24, Indonesia 0,21 dan Filipina 0,15.',
        'CO₂ fosil per dolar output, 1990–2022. Indonesia berwarna biru.'),
      h('Batu bara mengambil porsi makin besar'),
      p('Data emisinya sampai 2025, beberapa tahun lebih jauh dari data PDB-nya. CO₂ fosil naik dari 549 juta ton pada 2015 ke 822 juta pada 2025. Bagian batu bara naik dari 198 ke 463 juta ton, dari sekitar 36% ke sekitar 56%. Ini cocok dengan studi listrik: tambahan listriknya sebagian besar dari batu bara.'),
      img('/work/emissions/coal-co2.png', 1600, 920,
        'Grafik area bertumpuk CO₂ fosil Indonesia dari 2000 sampai 2025, dibagi menjadi batu bara dan sisanya. Batu bara tumbuh ke 463 juta ton pada 2025; minyak, gas, semen dan lainnya 359.',
        'CO₂ fosil per sumber, 2000–2025.'),
      h('Lalu penggunaan lahan membalik ceritanya'),
      p('Bahan bakar fosil hanya sebagian dari emisi Indonesia. Membuka hutan dan mengeringkan gambut juga melepas karbon, dan di beberapa tahun jumlahnya melebihi seluruh bahan bakar fosil digabung. Pada 2015, tahun kebakaran besar, perubahan penggunaan lahan diperkirakan 1.765 juta ton. Pada 2025 diperkirakan 470 juta.'),
      img('/work/emissions/fossil-vs-land-use.png', 1600, 1000,
        'Grafik batang bertumpuk CO₂ Indonesia dari 2000 sampai 2025, dibagi menjadi bahan bakar fosil dan industri serta perkiraan perubahan penggunaan lahan. Perubahan penggunaan lahan memuncak pada 2015, tahun kebakaran, dengan total lebih dari 2.300 juta ton.',
        'CO₂ fosil dan perkiraan CO₂ dari lahan, 2000–2025. 2015 adalah tahun kebakaran.'),
      p('Kalau keduanya dihitung, total CO₂ turun dari 2.314 juta ton pada 2015 ke 1.291 juta pada 2025, padahal emisi fosil naik setengahnya. Angka mana yang kamu kutip benar-benar mengubah judul beritanya. Itu hal utama yang saya ambil dari studi ini.'),
      h('Metode, sumber dan batasan'),
      b('Data: dataset CO₂ Our World in Data, dari repositori co2-data publiknya di GitHub, diunduh 12 Desember 2026. Emisi dari Global Carbon Budget; PDB dari Maddison Project dalam dolar internasional 2011, tersedia sampai 2022.'),
      b('Karbon per dolar hanya memakai CO₂ fosil dan industri, dibagi PDB.'),
      b('Emisi perubahan penggunaan lahan adalah perkiraan model dengan ketidakpastian yang lebar, dan naik turun mengikuti tahun kebakaran. Anggap sebagai ukuran kasar, bukan hitungan pasti.'),
      b('Ini hanya CO₂, tidak termasuk metana atau gas lain.'),
    ],
  },

  // ── Bertahan di atas Titanic ──────────────────────────────────────────
  {
    match: {
      titles: ['Staying aboard the Titanic: the lifeboat seats nobody took'],
      slugs: ['staying-aboard-the-titanic-the-lifeboat-seats-nobody-took'],
      shorts: ['Staying aboard the Titanic'],
    },
    title: 'Bertahan di atas Titanic: kursi sekoci yang tidak diambil siapa pun',
    kicker: 'Data · Des 2026',
    claim:
      'Titanic kekurangan sekoci, tapi tetap saja 467 kursinya tidak terpakai. Enam sekoci pertama pergi dengan sekitar separuh kursi kosong, di jam ketika kapal masih terasa aman, hangat dan sudah dibayar. Salah satu tafsirannya adalah sunk cost: orang berpegang pada apa yang sudah mereka punya. Catatannya menunjukkan kursi yang kosong, bukan alasannya, jadi saya letakkan tafsiran itu di samping tafsiran lain.',
    method: 'Data · tabel sekoci dan penyintas dari penyelidikan Inggris 1912, dengan perkiraan modern per sekoci, Python',
    facts: ['Studi data publik', 'Catatan penyelidikan 1912', 'Tafsiran perilaku'],
    made: [
      { label: 'Peran', value: 'Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude' },
      { label: 'Data', value: 'Laporan British Wreck Commissioner’s Inquiry (1912): sekoci, jumlah yang selamat, awak dan penumpang; perkiraan modern dari Wormstedt dan Fitch (2011)' },
      { label: 'Alat', value: 'Python, pandas, matplotlib' },
      PUBLIC,
    ],
    blocks: [
      h('Kapal yang sudah terasa seperti tempat paling aman'),
      p('Bayangkan dek sekoci sedikit sebelum jam satu pagi, 15 April 1912. Kapalnya besar, terang, dan nyaris tidak miring. Kamu punya kabin, koper, tiket yang sudah dibayar, lalu kamu disuruh naik ke perahu kayu kecil dan diturunkan jauh ke bawah, ke laut yang hitam dan membeku.'),
      p('Banyak orang menolak. Saya ingin melihat apakah penolakan itu meninggalkan jejak di angka, dan ternyata ada: di kursi-kursi yang tidak diambil siapa pun.'),
      h('Sekoci tidak cukup, tapi tetap ada kursi kosong'),
      p('Penyelidikan Inggris menghitung 2.201 orang di kapal: 1.316 penumpang dan 885 awak. Dua puluh sekocinya muat 1.178 orang. Jadi bahkan di malam yang sempurna pun, lebih dari seribu orang tetap tidak kebagian kursi. Tapi hanya 711 yang selamat, artinya 467 kursi tidak pernah terisi.'),
      img('/work/titanic-stayed/seats-vs-people.png', 1600, 840,
        'Batang horizontal: 2.201 orang di kapal, 1.178 kursi di 20 sekoci, dan 711 orang selamat, dengan 467 kursi sisanya ditandai tidak pernah terisi.',
        'Kursinya memang tidak pernah cukup. Meski begitu, sekitar empat dari sepuluh kursi yang ada tidak terpakai.'),
      h('Sekoci pertama pergi setengah kosong'),
      p('Penyelidikan mencatat setiap sekoci dengan perkiraan jam diturunkan dan berapa orang yang dibawa. Hitungannya sendiri kasar, jadi saya sandingkan dengan perkiraan modern per sekoci dari Wormstedt dan Fitch. Keduanya bercerita sama untuk bagian awal malam itu.'),
      img('/work/titanic-stayed/boat-fill-by-launch.png', 1800, 1040,
        'Grafik titik porsi kursi terisi tiap sekoci terhadap jam diturunkan, dengan hitungan 1912 dan perkiraan modern untuk masing-masing. Enam sekoci yang diturunkan sampai 1:10 semuanya jauh dari penuh; sekoci setelah 1:20 kebanyakan mendekati atau melebihi penuh menurut hitungan 1912.',
        'Setiap sekoci, menurut jam berangkatnya. Sekoci awal jauh di bawah garis penuh.'),
      p('Enam sekoci pertama, yang diturunkan sampai sekitar jam satu lewat sepuluh, punya 365 kursi. Mereka membawa 197 orang menurut hitungan 1912, atau 158 menurut perkiraan modern. Artinya terisi 54% atau 43%. Sekoci 1, sekoci darurat untuk 40 orang, pergi dengan 12. Sekoci 7 dan 6, masing-masing untuk 65 orang, pergi dengan 27 dan 28.'),
      img('/work/titanic-stayed/fill-by-window.png', 1600, 920,
        'Batang berkelompok kursi terisi per rentang waktu. Sampai 1:10, enam sekoci: 54% menurut hitungan 1912, 43% menurut perkiraan modern. 1:20 sampai 1:40, sembilan sekoci: 91% dan 79%. 1:45 dan sesudahnya, tiga sekoci: 92% dan 44%.',
        'Kursi terisi, dikelompokkan menurut kapan sekoci berangkat. Dua sumber sepakat soal sekoci awal dan tidak sepakat soal tiga yang terakhir.'),
      p('Lalu suasananya berubah. Antara 1:20 dan 1:40, sembilan sekoci terisi 91% menurut hitungan 1912 dan 79% menurut yang modern. Saat itu kemiringannya sudah jelas, dan bertahan di kapal tidak lagi terlihat sebagai pilihan yang nyaman. Untuk tiga sekoci terakhir kedua sumber sangat berbeda, jadi saya tidak memakainya dalam argumen.'),
      h('Apa kata orang-orang yang ada di sana'),
      p('Laporan penyelidikan itu sendiri mengangkat pertanyaannya dan menjawabnya dengan hati-hati (kutipan dibiarkan dalam bahasa aslinya):'),
      q('Many explanations are forthcoming, one being that the passengers were unwilling to leave the ship.'),
      q('Many people thought that the risk in the ship was less than the risk in the boats.'),
      q('I have no doubt that many people, particularly women, refused to leave the deck for the boats.'),
      h('Apakah ini soal sunk cost?'),
      p('Ini tafsiran yang paling ingin saya uji, dan ia layak didengar dengan adil. Sunk cost adalah sesuatu yang sudah dibayar dan tidak bisa kembali. Kekeliruannya adalah membiarkan hal itu menahanmu di pilihan yang tidak akan kamu ambil kalau mulai dari nol. Di dek itu, kapal adalah hal yang sudah dibayar: tiket, kabin, koper, kehangatan, perasaan berada di tempat yang aman. Naik sekoci berarti melepas semua itu demi beberapa jam yang dingin dan tidak pasti. Berpegang pada apa yang sudah kamu punya, hanya karena kamu sudah memilikinya, persis tarikan yang digambarkan kekeliruan itu.'),
      p('Tapi kursi kosong yang sama juga cocok dengan tafsiran lain, dan analisis yang jujur harus mengakuinya:'),
      b('Normalcy bias: orang cenderung menganggap situasi yang aneh masih situasi normal. Kapal yang tenang dan terang terlihat seperti malam biasa.'),
      b('Kepercayaan pada kapal: Titanic banyak dibicarakan sebagai kapal yang praktis tidak bisa tenggelam, dan di awal hampir tidak ada tanda bahaya yang terlihat.'),
      b('Turunnya sendiri: diturunkan jauh dalam gelap, ke laut lepas, menakutkan dengan sendirinya.'),
      b('Keluarga: di banyak sekoci aturannya perempuan dan anak-anak dulu. Istri yang tidak mau meninggalkan suaminya sama sekali tidak sedang membuat keputusan soal uang.'),
      b('Keputusan awak: siapa yang boleh naik sekoci, dan kapan sekoci diturunkan, diputuskan oleh awak, bukan hanya oleh penumpang.'),
      p('Catatannya menunjukkan bahwa kursi dibiarkan kosong. Catatan itu tidak menunjukkan alasan mana, atau campuran yang mana, yang ada di kepala tiap orang. Jadi tafsiran saya begini: sunk cost masuk akal sebagai sebagian alasan orang bertahan, angka-angka ini tidak membuktikannya, dan kemungkinan besar ia bercampur dengan alasan lain.'),
      h('Siapa yang dapat kursi'),
      img('/work/titanic-stayed/saved-by-class-sex.png', 1600, 920,
        'Batang berkelompok orang dewasa yang selamat per kelas. Perempuan: 97% kelas satu, 86% kelas dua, 46% kelas tiga. Laki-laki: 33% kelas satu, 8% kelas dua, 16% kelas tiga.',
        'Orang dewasa yang selamat, per kelas dan jenis kelamin, dari tabel penyelidikan itu sendiri.'),
      p('Tabel penyelidikan menunjukkan betapa tidak setaranya malam itu. 140 dari 144 perempuan kelas satu selamat, dibanding 76 dari 165 di kelas tiga. Di antara laki-laki, 57 dari 175 di kelas satu, 14 dari 168 di kelas dua dan 75 dari 462 di kelas tiga. Dari awak kapal, 212 dari 885.'),
      h('Dan uang yang sudah terlanjur dikeluarkan'),
      p('Di versi awal studi ini saya mengajukan pertanyaan lain: apakah tarif yang lebih mahal membeli peluang yang lebih baik? Dengan dataset latihan berisi 891 penumpang, tarif sepertinya membantu di awal. Begitu kelas, jenis kelamin dan status anak ikut diperhitungkan, efeknya turun ke sekitar nol.'),
      img('/work/titanic/fare-effect-shrinks.png', 1800, 760,
        'Grafik titik dan interval efek tarif terhadap keselamatan di tiga model. Tarif saja: 0,78. Tarif ditambah kelas: 0,50. Tarif ditambah kelas, jenis kelamin dan anak: 0,01, dengan interval dari −0,23 sampai 0,25.',
        'Efek tarif terhadap keselamatan seiring makin banyak yang diketahui tentang penumpangnya. Garisnya interval 95%.'),
      p('Ini cocok dengan cerita di atas dengan cara yang tidak nyaman. Uang yang sudah dikeluarkan tidak membeli kursi. Yang mungkin dibelinya, untuk sebagian orang, adalah alasan untuk tetap diam di tempat.'),
      h('Yang saya bawa pulang'),
      p('Pelajaran yang saya bawa ke keputusan sehari-hari itu kecil dan praktis. Saat sekoci pertama berangkat, keadaannya selalu terlihat kurang mendesak daripada sebenarnya, dan apa yang sudah kamu punya selalu terlihat lebih berharga daripada apa yang akan kamu dapat kalau bergerak. Pertanyaan yang berguna bukan berapa yang sudah kamu bayar, tapi pilihan mana yang akan kamu ambil kalau berdiri di dek itu tanpa ada yang bisa hilang.'),
      h('Metode, sumber dan batasan'),
      b('Jumlah orang di kapal, yang selamat, dan per kelas: laporan British Wreck Commissioner’s Inquiry (1912), bagian tentang sekoci, jumlah yang selamat, serta awak dan penumpang.'),
      b('Kapasitas sekoci dari laporan yang sama: 14 sekoci untuk 65 orang, 2 sekoci darurat untuk 40, 4 sekoci lipat untuk 47, total 1.178 kursi.'),
      b('Jam dan jumlah orang per sekoci: tabel perkiraan dalam laporan, yang menurut laporan itu sendiri tidak andal dan totalnya melebihi jumlah yang selamat. Perkiraan modern: Wormstedt dan Fitch (2011), kolom jumlah orang saat tiap sekoci diturunkan.'),
      b('Sekoci A dan B mengapung lepas dari kapal, bukan diturunkan, jadi tidak dimasukkan ke grafik waktu.'),
      b('Hasil soal tarif memakai dataset latihan 891 penumpang (salinan seaborn-data), regresi logistik yang dihitung dengan numpy; intervalnya ± 1,96 galat baku.'),
      b('Tidak ada di sini yang mengukur motif. Tafsiran perilakunya adalah interpretasi, dan saya berusaha tetap menandainya begitu.'),
    ],
  },

  // ── Harga menunggu ────────────────────────────────────────────────────
  {
    match: {
      titles: ['What waiting costs: putting life off, in healthy years and rupiah'],
      slugs: ['what-waiting-costs-putting-life-off-in-healthy-years-and-rupiah'],
      shorts: ['What waiting costs'],
    },
    title: 'Harga dari menunggu: menunda hidup, dihitung dalam tahun sehat dan rupiah',
    kicker: 'Data · Des 2026',
    claim:
      'Banyak dari kita menunda hal-hal besar: menabung, rumah, menikah, sampai uangnya terasa siap. Saya menghitung harga penundaan itu dengan data publik. Di usia 25, satu tahun menunggu memakai sekitar 2 sampai 2,6% dari sisa tahun sehat, dan mulai menabung sepuluh tahun lebih lambat berakhir dengan sekitar separuh sampai dua pertiga uangnya. Rumah subsidi harganya sekitar empat tahun gaji rata-rata penuh. Semua ini tidak bilang harus buru-buru. Ini bilang menunggu itu ada harganya, dan harga itu layak diketahui.',
    method: 'Data · angka harapan hidup sehat WHO, statistik upah dan pemuda BPS, harga rumah Bank Indonesia, hitungan skenario dengan Python',
    facts: ['Studi data publik', 'WHO, BPS, Bank Indonesia', 'Skenario, bukan ramalan'],
    made: [
      { label: 'Peran', value: 'Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude' },
      { label: 'Data', value: 'WHO Global Health Observatory (Indonesia, 2023); statistik upah dan pemuda BPS; survei harga properti residensial Bank Indonesia; batas harga rumah subsidi yang diberitakan' },
      { label: 'Alat', value: 'Python, numpy, matplotlib' },
      PUBLIC,
    ],
    blocks: [
      h('Pertanyaannya'),
      p('“Nanti dulu, kalau sudah siap.” Hampir semua dari kita pernah bilang begitu soal sesuatu: mulai menabung, beli tempat tinggal, menikah. Menunggu sering kali pilihan yang masuk akal. Tapi menunggu tidak pernah gratis, dan saya ingin melihat harganya dalam angka polos, bukan sekadar perasaan.'),
      p('Saya melihatnya dalam dua mata uang: tahun sehat, yang tidak bisa dicari lagi, dan rupiah, yang berbunga majemuk selama kamu menunggu.'),
      h('Tahun sehat, bukan sekadar tahun'),
      p('WHO memperkirakan orang yang lahir di Indonesia bisa berharap hidup sekitar 72,7 tahun, dan 63,7 tahun di antaranya dalam keadaan sehat (2023). Angka harapan hidup sehat inilah yang penting untuk hal-hal yang kita tunda, karena perjalanan, pernikahan atau rumah pertama terasa lain di usia 70 dibanding di usia 30.'),
      p('Ada catatannya: 63,7 adalah rata-rata sejak lahir. Orang yang sudah mencapai usia 60 bisa berharap sekitar 14,6 tahun sehat lagi, jadi sekitar 74,6 secara total. Saya memakai keduanya sebagai rentang daripada berpura-pura ada satu jawaban yang benar.'),
      img('/work/cost-of-waiting/healthy-years-share.png', 1600, 920,
        'Grafik garis porsi sisa tahun sehat yang terpakai oleh satu tahun menunggu, dari usia 25 sampai 45. Naik dari 2,0 sampai 2,6% di usia 25, menjadi 2,5 sampai 3,5% di usia 35, dan di atas 5% pada usia 45 dengan asumsi yang lebih pendek.',
        'Satu tahun menunggu, sebagai porsi dari tahun sehat yang masih ada di depan. Pitanya berada di antara dua angka WHO.'),
      p('Di usia 25 kamu punya kira-kira 39 sampai 50 tahun sehat di depan, jadi setiap tahun menunggu memakai sekitar 2,0 sampai 2,6% darinya. Di usia 35 angkanya 2,5 sampai 3,5%. Menunggu sepuluh tahun sejak usia 25 menghabiskan sekitar seperlima sampai seperempat dari semua tahun sehat yang tersisa. Makin tua, makin besar potongan yang diambil setiap tahun.'),
      p('Ada satu hal lagi di data WHO yang mengejutkan saya. Harapan hidup sehat turun dari 63,4 pada 2019 ke 58,9 pada 2021, selama pandemi, sebelum pulih lagi. Tahun sehat tidak dijamin, bahkan untuk rata-ratanya.'),
      h('Menabung di usia 25 atau 35'),
      p('Sekarang rupiahnya. BPS mencatat rata-rata upah buruh/karyawan 3,33 juta rupiah per bulan pada Agustus 2025. Misalkan seseorang menabung 10% darinya, sekitar 333 ribu rupiah per bulan, sampai usia 60. Saya membandingkan mulai di usia 25 dengan mulai di usia 35, pada tiga tingkat imbal hasil tetap setelah inflasi.'),
      img('/work/cost-of-waiting/start-25-vs-35.png', 1600, 920,
        'Batang berkelompok tabungan di usia 60 dalam nilai uang hari ini. Pada 2% per tahun setelah inflasi: 202 juta rupiah kalau mulai di 25, 129 juta kalau mulai di 35. Pada 4%: 300 dan 169 juta. Pada 6%: 457 dan 225 juta.',
        'Tabungan bulanan yang sama, dimulai selisih sepuluh tahun. Ini skenario, bukan ramalan.'),
      tbl([
        'Imbal hasil setelah inflasi | Mulai di 25 | Mulai di 35 | Tabungan bulanan yang dibutuhkan dari 35 untuk mengejar',
        '2% per tahun | 202 juta | 129 juta | sekitar 520 ribu',
        '4% per tahun | 300 juta | 169 juta | sekitar 589 ribu',
        '6% per tahun | 457 juta | 225 juta | sekitar 676 ribu',
      ]),
      p('Menunggu sepuluh tahun meninggalkan sepertiga sampai separuh uangnya di meja. Untuk mengejar, orang yang mulai di usia 35 harus menabung lebih banyak setiap bulan, dan makin bagus imbal hasilnya, makin lebar selisihnya, karena tahun-tahun awal adalah yang berbunga paling lama.'),
      h('Harga rumah dalam tahun kerja'),
      p('Untuk rumah, saya memakai batas harga pemerintah untuk rumah subsidi di Jawa di luar Jabodetabek: 166 juta rupiah pada 2024, seperti diberitakan Bisnis.com (162 juta pada 2023). Dibanding rata-rata upah Agustus 2024, 3,27 juta per bulan, rumah itu seharga sekitar 4,2 tahun gaji penuh.'),
      img('/work/cost-of-waiting/house-years.png', 1600, 760,
        'Batang horizontal jumlah tahun yang dibutuhkan untuk menabung, dengan 10% dari rata-rata upah: 4,2 tahun untuk uang muka 10%, 8,5 tahun untuk 20%, dan 42,3 tahun untuk seluruh rumah.',
        'Tahun menabung 10% dari rata-rata upah untuk rumah subsidi. Belum termasuk bunga maupun kenaikan harga.'),
      p('Dengan menabung 10% dari upah itu, uang muka 10% butuh sekitar 4,2 tahun dan uang muka 20% sekitar 8,5 tahun. Menabung untuk membayar rumahnya tunai butuh 42 tahun, makanya hampir semua orang meminjam. Skema KPR subsidi bisa meminta uang muka lebih kecil dari ini; saya pakai 10% dan 20% sebagai contoh yang bulat dan sederhana.'),
      p('Ada satu hasil yang tidak saya duga. Belakangan ini, harga rumah tidak sedang meninggalkan upah. Indeks harga properti residensial Bank Indonesia naik 0,84% dalam setahun sampai kuartal ketiga 2025, sementara rata-rata upah naik 1,94% antara Agustus 2024 dan Agustus 2025. Kedua ukuran itu mencakup hal yang berbeda, jadi ini hanya perbandingan kasar. Masalahnya bukan harga yang berlari kencang. Masalahnya, harga awalnya sudah beberapa tahun gaji, dari upah yang memang tidak tinggi sejak awal.'),
      h('Menikah, makin lama makin belakangan'),
      img('/work/cost-of-waiting/unmarried-youth.png', 1600, 880,
        'Grafik garis porsi penduduk Indonesia usia 16 sampai 30 yang belum menikah: 55,8% pada 2015, 59,8% pada 2020, 64,6% pada 2022 dan 71,0% pada 2025.',
        'Porsi pemuda usia 16 sampai 30 yang belum menikah. Bagian bertitik menandai tahun yang angkanya tidak ada di sini.'),
      p('Statistik pemuda BPS menunjukkan porsi usia 16 sampai 30 tahun yang belum menikah naik dari 55,8% pada 2015 ke 71,0% pada Maret 2025. Itu perubahan besar dalam sepuluh tahun. Ini tidak sama dengan usia pertama menikah, tapi arahnya sama: anak muda Indonesia menikah makin belakangan.'),
      p('Rasanya gampang menyalahkan harga rumah dan biaya hidup, dan bisa jadi memang itu sebagian alasannya. Data ini tidak bisa menunjukkannya. Lebih lama sekolah, pekerjaan yang berbeda, harapan yang berbeda, dan sekadar pilihan pribadi semuanya menggerakkan garis yang sama. Saya menunjukkan trennya, bukan penyebabnya.'),
      h('Yang saya bawa pulang'),
      p('Semua ini bukan ajakan untuk buru-buru menikah atau mengambil KPR. Menunggu bisa jadi keputusan yang tepat, dan keputusan buruk yang diambil cepat lebih mahal daripada keputusan baik yang diambil belakangan. Yang dikatakan angka-angka ini adalah bahwa menunggu punya dua harga yang gampang terlupa: tahun sehat, yang hanya bergerak satu arah, dan bunga majemuk, yang paling menghargai tahun-tahun awal.'),
      q('Jadi hal-hal kecil layak dimulai sebelum kamu merasa siap: sedikit menabung, sedikit merencanakan. Biayanya paling murah di awal, dan membuat keputusan besar lebih mudah saat kamu sampai di sana.'),
      h('Metode, sumber dan batasan'),
      b('Harapan hidup sehat: WHO Global Health Observatory, Indonesia, kedua jenis kelamin. Saat lahir 63,7 (2023); 63,4 (2019), 62,3 (2020), 58,9 (2021), 62,4 (2022). Di usia 60: 14,6 tahun lagi (2023). Harapan hidup saat lahir 72,7 (2023).'),
      b('Porsi tahun sehat per tahun menunggu: 1 dibagi sisa tahun sehat di tiap usia, antara batas akhir 63,7 dan batas akhir 74,6.'),
      b('Upah: rata-rata upah buruh/karyawan BPS, 3,33 juta rupiah per bulan pada Agustus 2025 dan 3,27 juta pada Agustus 2024 (rilis BPS 5 November 2025).'),
      b('Skenario tabungan: 10% dari upah Agustus 2025 setiap bulan sampai usia 60, dimajemukkan bulanan pada 2%, 4% atau 6% per tahun setelah inflasi. Hanya skenario; imbal hasil nyata bervariasi, dan upah biasanya naik sepanjang karier.'),
      b('Rumah: batas harga rumah subsidi untuk Jawa di luar Jabodetabek seperti diberitakan Bisnis.com, 166 juta rupiah (2024). Saya tidak bisa membuka peraturannya langsung, jadi anggap angka ini sebagaimana diberitakan. Bunga, biaya dan kenaikan harga tidak dimasukkan dalam tahun menabung.'),
      b('Harga rumah: survei harga properti residensial Bank Indonesia, indeks naik 0,84% secara tahunan pada kuartal ketiga 2025. Survei ini mencakup rumah baru di kota besar, bukan seluruh pasar.'),
      b('Pemuda belum menikah: BPS, Statistik Pemuda Indonesia, sebagaimana dihimpun GoodStats. Tidak ada angka untuk 2017 sampai 2019 di himpunan itu.'),
    ],
  },

  // ── Ekonomi third place ───────────────────────────────────────────────
  {
    match: {
      titles: ['The third-place economy: what it takes to keep a coffee shop open'],
      slugs: ['the-third-place-economy-what-it-takes-to-keep-a-coffee-shop-open'],
      shorts: ['The third-place economy'],
    },
    title: 'Ekonomi third place: apa yang dibutuhkan agar kedai kopi tetap buka',
    kicker: 'Data · Des 2026',
    claim:
      'Kebanyakan orang mengira kafe tutup karena jumlahnya terlalu banyak, atau karena kopinya kurang enak. Data publik menunjuk ke arah lain. Kafe adalah taruhan pada waktu: modal bangun dibayar di hari pertama, dan uangnya baru kembali bertahun-tahun kemudian. Kafe yang tutup kebanyakan kehabisan kas sebelum pelanggan tetapnya datang. Bahkan Fore dan Kopi Kenangan, dua jaringan terbesar, butuh bertahun-tahun rugi yang dibiayai investor. Lapangan padel sekarang memasang taruhan yang sama, dengan angka yang lebih besar.',
    method: 'Data · statistik penyediaan makanan dan minuman BPS, prospektus Fore Kopi, data ketahanan usaha Biro Statistik Tenaga Kerja Amerika Serikat, hitungan industri, Python',
    facts: ['Studi data publik', 'BPS, prospektus perusahaan terbuka, data ketahanan usaha AS', 'Angka balik modal adalah model yang diberi label'],
    made: [
      { label: 'Peran', value: 'Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude' },
      { label: 'Data', value: 'BPS Statistik Penyediaan Makanan dan Minuman 2023 dan 2024; PDRB BPS (penyediaan makan minum, 2025) dan penduduk pertengahan 2025; prospektus ringkas PT Fore Kopi Indonesia (Maret 2025); US Bureau of Labor Statistics, Business Employment Dynamics; hitungan industri TOFFIN, GapMaps dan Growell seperti diberitakan media' },
      { label: 'Alat', value: 'Python, numpy, matplotlib; kalkulatornya HTML dan JavaScript biasa' },
      PUBLIC,
    ],
    blocks: [
      h('Kafe jarang mati karena kopi yang buruk. Kafe kehabisan waktu'),
      p('Bayangkan sepasang suami istri di Bekasi. Mereka menghabiskan 500 juta rupiah untuk membangun kafe kecil, dengan mesin espresso, dua puluh kursi dan papan nama yang bagus, lalu menyisihkan 150 juta untuk bulan-bulan pertama. Kopinya enak. Mereka menjual sekitar 80 cangkir per hari. Di bulan kelima, uang 150 juta itu habis, padahal tidak ada yang pernah mengeluhkan kopinya. Pasangan ini rekaan. Angkanya tidak: semuanya berasal dari kalkulator di bagian bawah halaman ini.'),
      p('Pada 1989, sosiolog Ray Oldenburg memberi nama untuk tempat yang sebenarnya sudah kita punya. Rumah adalah tempat pertama. Tempat kerja adalah tempat kedua. Third place, atau tempat ketiga, adalah tempat di antara keduanya: warung di ujung jalan, kafe dengan wifi yang kencang, atau lapangan tempat empat orang yang sama bermain setiap Kamis. [1]'),
      p('Di kota-kota Indonesia, tempat ketiga sedang ramai sekali. Setiap beberapa minggu ada jaringan kopi baru yang buka di dekat rumah saya. Kalau ditanya kenapa banyak kafe juga tutup, biasanya jawabannya satu dari dua: kafenya sudah terlalu banyak, atau pemiliknya tidak paham bisnis.'),
      p('Menurut saya, kedua jawaban itu melewatkan hal yang paling penting. Argumen saya di studi ini: kafe adalah taruhan pada waktu. Uangnya keluar di hari pertama dan kembali pelan-pelan, bertahun-tahun. Kebanyakan kafe yang tutup sebenarnya kehabisan kas sebelum penjualannya menyusul biayanya.'),
      q('Kalau argumen ini benar, angka terpenting bagi pemilik kafe bukan harga secangkir kopi. Angka terpentingnya adalah berapa bulan ia sanggup menunggu.'),
      p('Untuk mengujinya, saya butuh empat hal: berapa banyak kafe, di mana uangnya berada, berapa biaya menjalankan satu kafe, dan berapa lama kafe bertahan.'),
      h('Tidak ada yang sepakat berapa jumlah kafe'),
      p('Pertanyaan pertama saya sederhana: berapa banyak kafe di Indonesia? Ternyata jawabannya bergantung pada siapa yang menghitung dan apa yang mereka sebut kafe.'),
      img('/work/third-places/how-many.png', 1600, 1080,
        'Batang horizontal dengan skala logaritma. Fore Coffee punya 217 gerai pada September 2024; Kopi Kenangan 1.324 gerai di enam negara pada akhir 2025; TOFFIN menghitung sekitar 2.950 gerai kopi jaringan di kota besar pada 2019; GapMaps mencatat sekitar 3.800 lokasi dari 12 jaringan kafe pada 2023; hitungan berbasis peta menemukan 461.991 tempat terkait kopi pada November 2025; BPS mencatat 4,85 juta usaha makanan dan minuman pada 2023 dan 5,28 juta pada 2024.',
        'Tujuh jawaban jujur untuk pertanyaan yang sama. Yang terbesar sekitar 24.000 kali yang terkecil.'),
      p('Satu jaringan, Fore Coffee, punya 217 gerai pada September 2024. Lembaga penghitung TOFFIN dan GapMaps menemukan sekitar 2.950 gerai jaringan di kota besar pada 2019, dan sekitar 3.800 gerai untuk dua belas merek pada 2023. Sebuah hitungan berbasis peta melaporkan 461.991 tempat “terkait kopi” pada November 2025. [3] Badan Pusat Statistik (BPS) menghitung semua usaha yang menjual makanan atau minuman: 4,85 juta pada 2023 dan 5,28 juta pada 2024. [2]'),
      p('Di studi ini saya memakai angka yang paling luas. Tempat ketiga tidak perlu mesin espresso. Warung kopi, gerobak bakso dengan kursi plastik, dan jaringan kopi bermerek menjalankan fungsi yang sama bagi orang yang duduk di sana. Data BPS juga memungkinkan saya membandingkan provinsi, dan hitungan jaringan kopi tidak bisa.'),
      h('Di Jakarta ada satu tempat makan atau minum untuk setiap 30 orang'),
      img('/work/third-places/residents-per-business.png', 1600, 1160,
        'Batang jumlah penduduk per usaha makanan dan minuman. Jakarta 30, Jawa Barat 41, Jawa Timur 53, Jawa Tengah 55, Banten 56, Riau 66, Sumatra Barat 66, Sumatra Utara 67, gabungan 28 provinsi lainnya 88, Sulawesi Selatan 101, Lampung 110. Rata-rata nasional 59.',
        'Penduduk per usaha makanan dan minuman. Makin sedikit penduduk per usaha, makin banyak pilihan tempat.'),
      p('Kalau jumlah penduduk tiap provinsi dibagi jumlah usaha makanan dan minumannya, peta tempat ketiga mulai terlihat. Jakarta punya satu usaha untuk setiap 30 penduduk, kira-kira dua kali lebih padat daripada rata-rata nasional yang 59. Jawa Barat menyusul dengan 41. Di Lampung ada 110 penduduk untuk setiap usaha, dan di luar sepuluh provinsi terbesar rata-ratanya 88. [2] [4]'),
      p('Tapi kepadatan belum tentu uang. Jalan yang ramai bisa saja ramai oleh warung kecil yang pas-pasan. Jadi saya juga melihat nilai tambah usaha-usaha ini bagi ekonomi setiap provinsi, dibagi jumlah penduduknya.'),
      img('/work/third-places/output-per-resident.png', 1600, 1160,
        'Batang nilai tambah penyediaan makan minum per penduduk pada 2025. Jakarta 16,7 juta rupiah, Bali 7,1 juta, Yogyakarta 5,0 juta, Jawa Timur 4,5 juta, Kalimantan Timur 2,3 juta, Banten 1,8 juta, Jawa Barat 1,7 juta, Jawa Tengah 1,7 juta, Sumatra Utara 1,6 juta, Sumatra Selatan 1,5 juta, Kalimantan Barat 0,9 juta, Papua Pegunungan sekitar 41 ribu. Nasional sekitar 2,5 juta.',
        'Uang dari makan di luar terpusat: per penduduk, Jakarta menghasilkan hampir tujuh kali rata-rata nasional.'),
      p('Di sini jaraknya jauh lebih lebar. Usaha makanan dan minuman di Jakarta menghasilkan sekitar 16,7 juta rupiah per penduduk pada 2025. Angka nasionalnya sekitar 2,5 juta. Bali di urutan kedua dengan 7,1 juta, karena wisatawan juga makan di sana. Di Papua Pegunungan angkanya sekitar 41 ribu rupiah. [5]'),
      p('Jadi keramaiannya nyata, tetapi tidak merata. Jawa Barat punya lebih banyak usaha per orang daripada sebagian besar Indonesia, tetapi tiap usahanya menghasilkan jauh lebih kecil daripada usaha di Jakarta. Banyak tempat untuk duduk tidak sama dengan banyak orang yang sanggup membayar.'),
      p('Ini penting untuk penjelasan pertama yang sering kita dengar: persaingan yang terlalu ketat. Kalau kepadatan saja yang membunuh kafe, provinsi yang paling padat seharusnya jadi tempat tersulit untuk mencari uang. Jakarta paling padat, dan di Jakarta pula usaha makanan dan minuman menghasilkan paling banyak per penduduk. Keramaian mengikuti uang. Hanya sedikit provinsi yang ada di kedua daftar, jadi saya tidak bisa mengukur seberapa besar persaingan merugikan. Tetapi “kafenya sudah terlalu banyak” tidak cukup untuk menjelaskan kenapa kafe tutup.'),
      h('Sebagian besar usaha makanan itu kecil, dan gerai jaringan adalah binatang yang lain'),
      p('BPS mencatat penjualan seluruh sektor pada 2023: sekitar 998 triliun rupiah dari 4,85 juta usaha. Artinya sekitar 206 juta rupiah per usaha per tahun, atau kira-kira 560 ribu rupiah per hari. [2]'),
      p('Bandingkan dengan jaringan kopi. Fore Coffee termasuk sedikit jaringan yang wajib membuka angkanya, karena perusahaannya tercatat di Bursa Efek Indonesia sejak April 2025. Dalam sembilan bulan sampai September 2024, rata-rata gerainya berjualan dengan laju sekitar 5 miliar rupiah per tahun. Itu sekitar 13,7 juta rupiah per hari, atau kira-kira 24 kali usaha makanan pada umumnya. [6]'),
      img('/work/third-places/fore-path.png', 1600, 880,
        'Tiga panel untuk Fore Coffee. Gerai: 96 pada 2021, 122 pada 2022, 172 pada 2023, 217 pada September 2024. Penjualan: 107 miliar rupiah pada 2021, 287 miliar pada 2022, 482 miliar pada 2023, 727 miliar dalam sembilan bulan pertama 2024. Laba bersih sebagai porsi penjualan: minus 31,5% pada 2021, minus 20,9% pada 2022, plus 0,2% pada 2023, plus 5,8% dalam sembilan bulan pertama 2024.',
        'Fore Coffee menurut prospektusnya. Gerainya datang lebih dulu. Labanya datang belakangan, setelah penjualan per gerai menyusul.'),
      p('Prospektus itu menunjukkan bentuk pendakiannya. Pada 2021, Fore rugi 31,5 rupiah untuk setiap 100 rupiah penjualan. Pada 2022 ruginya 20,9. Pada 2023 labanya 0,2, praktis impas. Dalam sembilan bulan pertama 2024, Fore menyimpan 5,8. Pada 2025 perusahaannya makin besar: penjualan sekitar 1,04 triliun rupiah dalam sembilan bulan, dengan laba sekitar 60 miliar. [7]'),
      p('Kopi Kenangan menempuh jalan yang mirip. Perusahaan ini berdiri pada 2017 dan mencatat laba setahun penuh pertamanya pada 2025, menurut catatan analis BCA Sekuritas: sekitar 17 juta dolar AS dari penjualan sekitar 184 juta dolar AS, di 1.324 gerai. [8] Delapan tahun tumbuh sebelum tahun pertama yang untung.'),
      p('Ini keberatan terkuat terhadap argumen saya: mungkin kafe kecil tutup karena jaringan seperti ini menang harga dan lokasi. Jaringan memang punya skala. Tetapi lihat harga yang mereka bayar untuk skala itu. Fore rugi bertahun-tahun dan Kenangan selama delapan tahun, dan investor yang membiayai masa tunggunya. Menjadi besar tidak membuat mereka bebas dari masa menunggu. Menjadi besar membuat mereka sanggup membayarnya.'),
      h('Ke mana perginya setiap 100 rupiah dari secangkir kopi'),
      img('/work/third-places/where-100-rupiah-goes.png', 1600, 920,
        'Batang bertumpuk untuk Fore Coffee per 100 rupiah penjualan. 2021: 43 untuk bahan dan 88 untuk menjalankan usaha, kurang 31. 2022: 41 dan 68, kurang 9. 2023: 37 dan 63, impas. Sembilan bulan pertama 2024: 39 dan 55, sisa 7 sebagai laba usaha.',
        'Per 100 rupiah penjualan Fore. Biaya bahan hampir tidak berubah; biaya menjalankan usaha turun dari 88 ke 55.'),
      p('Ini grafik yang menurut saya paling berguna bagi siapa saja yang ingin membuka kafe. Kopi, susu, gula dan gelas memakan sekitar 37 sampai 43 rupiah dari setiap 100 rupiah, setiap tahun. Bagian ini hampir tidak bergerak. Yang berubah adalah semua biaya lainnya: gaji staf, sewa, potongan aplikasi pesan antar, dan kantor pusat. Pada 2021 biaya ini memakan 88 rupiah. Pada 2024 tinggal 55. [6]'),
      p('Penurunan itu bukan karena sewa yang lebih murah. Pembayaran sewa Fore masih sekitar 10 sampai 13% dari penjualan. Penurunannya datang dari setiap gerai yang menjual lebih banyak, sehingga biaya tetap yang sama terbagi ke lebih banyak cangkir. Di sebuah kafe, biaya yang tetap dibayar meski tidak ada pembeli itulah yang menentukan apakah kafe bertahan.'),
      h('Pertanyaan penjualan: berapa cangkir sampai modal kembali'),
      p('Direktur Fore mengatakan kepada Bisnis.com pada Februari 2026 bahwa satu gerai baru butuh sekitar 2 miliar rupiah. [7] Fore tidak membuka laba per gerai, jadi saya tidak bisa memastikan kapan modal itu kembali. Yang bisa saya tunjukkan adalah bagaimana jawabannya berubah karena dua hal yang dikendalikan pemilik: berapa banyak gerai itu menjual, dan berapa bagian dari setiap penjualan yang tersisa setelah biaya gerainya sendiri.'),
      img('/work/third-places/payback.png', 1600, 1060,
        'Model. Tahun untuk mengembalikan modal gerai 2 miliar rupiah terhadap penjualan per hari dari 4 sampai 20 juta rupiah, untuk empat porsi penjualan yang tersisa: 10%, 15%, 20% dan 25%. Pada 13,7 juta rupiah per hari, modal kembali sekitar 4,0 tahun pada 10%, 2,7 tahun pada 15%, 2,0 tahun pada 20% dan 1,6 tahun pada 25%.',
        'Ini model, bukan data. Dengan penjualan rata-rata Fore, gerai balik modal dalam sekitar 2 sampai 4 tahun, tergantung berapa yang tersisa.'),
      p('Dengan rata-rata Fore sekitar 13,7 juta rupiah per hari, gerai yang menyisakan 20% dari penjualannya mengembalikan 2 miliar rupiah dalam sekitar 2 tahun. Kalau yang tersisa hanya 10%, waktunya menjadi sekitar 4 tahun. Kalau penjualan harian turun separuh, masa tunggunya jadi dua kali lipat.'),
      p('Kebanyakan kafe bukan gerai Fore. Jadi saya membuat kalkulator yang bisa kamu coba sendiri. Angka awalnya hanya contoh, bukan kafe sungguhan. Dua di antaranya berasal dari perkiraan pasar TOFFIN tahun 2019 (200 cangkir per hari dengan harga 22.500 rupiah) [3], dan porsi biaya bahan berasal dari Fore. Sewa, gaji staf dan biaya lain adalah tebakan yang sebaiknya kamu ganti dengan angkamu sendiri.'),
      emb('/work/third-places/break-even.html?lang=id',
        'Kalkulator balik modal kafe',
        'Geser angkanya: modal bangun, cangkir per hari, harga, bahan, sewa, staf dan kas cadangan. Kalkulator menunjukkan untung per bulan saat kafe sudah ramai, cangkir per hari yang dibutuhkan agar impas, dan bulan saat modal kembali atau kas habis.'),
      p('Dengan angka contoh, kafe itu butuh sekitar 119 cangkir per hari hanya untuk menutup biayanya. Dengan 200 cangkir, modal bangun 500 juta rupiah kembali dalam sekitar 23 bulan. Kalau turun ke 120 cangkir, kafe itu hanya impas setiap bulan, jadi modalnya tidak pernah kembali. Kalau turun ke 80 cangkir, kas cadangan 150 juta rupiah habis di bulan kelima.'),
      p('Angka terakhir itulah yang paling penting. Kafe jarang tutup karena kopinya tidak enak. Kafe tutup karena kasnya habis sebelum pelanggan tetapnya datang.'),
      h('Bahayanya bukan di tahun pertama, tetapi di tahun-tahun sesudahnya'),
      p('Lalu, berapa lama sebenarnya mereka bertahan? Indonesia tidak menerbitkan data berapa usaha makanan yang tutup setiap tahun. Amerika Serikat menerbitkannya, dan melacak setiap restoran, kafe dan hotel baru berdasarkan tahun bukanya. Saya memakainya di sini untuk melihat bentuk kurvanya, bukan sebagai perkiraan untuk Indonesia. [9]'),
      img('/work/third-places/survival.png', 1600, 1080,
        'Garis porsi restoran, kafe dan hotel di Amerika Serikat yang masih buka menurut tahun sejak dibuka, untuk usaha yang dibuka pada 1994, 2004, 2014 dan 2019. Setelah satu tahun, 80 sampai 87% masih buka. Sekitar separuh masih buka setelah lima sampai tujuh tahun. 49% dari kelompok 2019 masih buka setelah tujuh tahun, 36% dari kelompok 2014 setelah dua belas tahun, 21% dari kelompok 2004 setelah 22 tahun, dan 14% dari kelompok 1994 setelah 32 tahun. Garis putus-putus untuk semua usaha di Amerika Serikat yang dibuka pada 1994 berada sedikit di bawahnya.',
        'Restoran, kafe dan hotel di Amerika Serikat, menurut tahun bukanya. Sekitar separuh tutup dalam lima sampai tujuh tahun.'),
      p('Kejutan pertama ada di tahun pertama. Mungkin kamu pernah dengar bahwa 90% restoran tutup di tahun pertama. Di data ini, 80 sampai 87% masih buka setelah setahun. Mitos itu keliru.'),
      p('Kejutan kedua adalah betapa biasanya usaha makanan. Kurva ketahanannya hampir menempel dengan kurva semua usaha di Amerika Serikat. Sekitar separuh kafe dan restoran yang dibuka pada 2019 masih buka tujuh tahun kemudian. Dari yang dibuka pada 2014, 36% masih buka setelah dua belas tahun.'),
      p('Kalau digabung dengan cerita Fore dan Kenangan, gambarnya konsisten. Bahayanya bukan satu tahun yang buruk. Bahayanya adalah kerugian yang pelan dan terus-menerus selama lima sampai tujuh tahun pertama, sementara pemiliknya menunggu penjualan menyusul biaya. Fore masih rugi pada 2022. Kenangan butuh delapan tahun. Keduanya punya investor yang membiayai masa tunggu itu. Kafe keluarga biasanya hanya punya tabungan.'),
      h('Tempat ketiga terbaru adalah lapangan padel, dan Swedia pernah mengalami ini'),
      p('Cerita yang sama sekarang terulang dengan raket. Padel adalah tempat ketiga yang tumbuh paling cepat yang bisa saya temukan: olahraga yang dimainkan berempat bersama teman, lalu lanjut ngopi. Growell, pelacak industri, menghitung 240 lapangan padel di Indonesia pada 2024 dan 947 pada 2025, hampir empat kali lipat dalam setahun. Satu lapangan butuh sekitar 700 juta sampai 1,4 miliar rupiah untuk dibangun, menurut manajer investasi yang dikutip IDX Channel, dan disewakan 250 sampai 500 ribu rupiah per sesi. [10]'),
      img('/work/third-places/padel-sweden.png', 1600, 920,
        'Dua grafik batang. Indonesia: 240 lapangan padel pada 2024 dan 947 pada 2025, sekitar 3,9 kali lipat. Swedia: sekitar 300 lapangan sebelum ramai dan sekitar 3.500 di puncaknya; pada 2023, 90 operator padel bangkrut.',
        'Ledakan padel Indonesia di samping Swedia. Swedia tumbuh sekitar dua belas kali lipat, lalu datang masa seleksi.'),
      p('Swedia mengalaminya lebih dulu. Menurut Bloomberg, jumlah lapangannya naik dari sekitar 300 menjadi sekitar 3.500 dalam beberapa tahun. Lalu permintaannya mendatar. Creditsafe mencatat 90 operator padel bangkrut pada 2023, dan satu jaringan besar menutup sekitar 50 klub. [11]'),
      p('Itu tidak berarti Indonesia akan mengikuti. Cuaca, kota dan harga kita berbeda, dan saya sudah menulis tentang benteng yang dibutuhkan klub padel di studi saya sebelumnya di situs ini, “Padel, and the moat nobody has dug”. Tetapi ekonominya sama dengan kafe: modal bangun yang besar di depan, biaya tetap setiap bulan, dan taruhan bahwa pengunjungnya bertahan cukup lama untuk mengembalikan modal.'),
      h('Pendapat saya, dan apa yang akan saya lakukan'),
      p('Jawaban saya untuk pertanyaan di awal: kebanyakan kafe tidak tutup karena kopinya atau karena persaingan. Kafe tutup karena uangnya habis sebelum penjualan menyusul biaya tetap. Bagian yang bisa saya ukur mendukung hal ini. Biaya bahan Fore hampir tidak bergerak, sementara biaya lainnya menentukan apakah Fore untung. Kedua jaringan besar butuh lima sampai delapan tahun untuk mulai untung. Dan di data Amerika Serikat, risikonya tersebar di lima sampai tujuh tahun pertama, bukan menumpuk di tahun pertama.'),
      p('Yang tidak bisa saya tunjukkan adalah tingkat kegagalan di Indonesia. BPS menghitung berapa banyak usaha makanan yang ada, tetapi tidak berapa yang tutup atau berapa lama mereka bertahan. Selama data itu belum ada, setiap klaim tentang berapa banyak kafe di Indonesia yang gagal, termasuk klaim saya, bersandar pada data negara lain. Menerbitkan data ketahanan usaha adalah salah satu langkah termurah yang bisa dilakukan BPS untuk membantu pemilik usaha kecil.'),
      p('Padel mengikuti logika yang sama dengan angka yang lebih besar. Satu lapangan kira-kira semahal satu kafe kecil. Swedia menunjukkan apa yang terjadi kalau semua orang membangun bersamaan dan jumlah pemainnya tidak tumbuh secepat jumlah lapangannya.'),
      q('Kalau kamu berpikir untuk membuka kafe, jangan mulai dari menu. Hitung dulu berapa cangkir per hari yang kamu butuhkan agar impas, lalu siapkan kas yang cukup untuk menunggu setidaknya setahun.'),
      h('Metode dan batasan'),
      b('Penduduk per usaha: sepuluh provinsi terbesar berasal dari edisi BPS 2023 lewat Databoks; 28 provinsi lainnya adalah total nasional dikurangi sepuluh provinsi itu. Jumlah usaha dari 2023 dan penduduk dari pertengahan 2025, jadi anggap setiap angkanya mendekati, bukan pasti.'),
      b('Nilai tambah per penduduk: nilai tambah penyediaan makan minum 2025 dibagi penduduk pertengahan 2025, hanya untuk provinsi yang ada di Databoks. Angka nasional adalah rata-rata nilai provinsi dikali 38, dibagi 284,4 juta penduduk. Angka ini mengukur apa yang dihasilkan usaha di sebuah provinsi, termasuk belanja wisatawan, bukan belanja penduduknya.'),
      b('Penjualan per gerai Fore memakai rata-rata jumlah gerai awal dan akhir periode; laju 2024 adalah angka sembilan bulan yang disetahunkan. Angka “per 100 rupiah” membulatkan angka prospektus ke rupiah utuh.'),
      b('Grafik balik modal dan kalkulator: model, bukan data. Tahun balik modal = modal bangun ÷ (penjualan harian × 365 × porsi yang tersisa). Kalkulator mengasumsikan 30 hari buka per bulan, penjualan naik lurus dari porsi bulan pertama sampai penuh di bulan ke-12, dan tidak ada pajak, cicilan, kenaikan harga atau gerai kedua. Sewa, gaji staf, biaya lain, modal bangun dan kas cadangannya adalah nilai contoh.'),
      b('Angka ketahanan usaha berasal dari Amerika Serikat. Indonesia tidak menerbitkan data serupa, jadi angka ini menunjukkan bentuk risikonya, bukan tingkat di Indonesia.'),
      b('Tidak ada di sini yang menunjukkan bahwa tempat ketiga menyebabkan sesuatu. Grafiknya menggambarkan di mana tempat-tempat itu berada, berapa biayanya, dan berapa lama mereka bertahan.'),
      h('Catatan kaki'),
      fn('Ray Oldenburg, The Great Good Place (1989). Definisinya di sini adalah parafrase saya sendiri.'),
      fn('BPS, Statistik Penyediaan Makanan dan Minuman 2023: 4,85 juta usaha (4,01 juta pada 2016), penjualan 998,37 triliun rupiah, pengeluaran 601,21 triliun, 9,80 juta pekerja; jumlah usaha sepuluh provinsi terbesar seperti diterbitkan Databoks. Statistik Penyediaan Makanan dan Minuman 2024: 5,28 juta usaha.'),
      fn('TOFFIN, seperti diberitakan VOI pada Agustus 2019: lebih dari 2.950 gerai kopi jaringan, dan asumsi pasar 200 cangkir per hari dengan harga 22.500 rupiah. GapMaps, Juli 2023: sekitar 3.800 lokasi dari 12 jaringan kafe. Angka 461.991 tempat terkait kopi pada November 2025 diberitakan SEAsia; metodenya tidak terbuka.'),
      fn('BPS, perkiraan penduduk pertengahan 2025 per provinsi (total 284,4 juta).'),
      fn('PDRB atas dasar harga berlaku BPS, penyediaan makan minum, 2025, seperti diterbitkan Databoks.'),
      fn('PT Fore Kopi Indonesia Tbk, prospektus ringkas, Maret 2025: gerai, penjualan, beban pokok penjualan, laba usaha dan laba bersih, serta pembayaran sewa untuk 2021, 2022, 2023 dan sembilan bulan sampai September 2024.'),
      fn('Bisnis.com, 25 Februari 2026, mengutip direktur Fore Fahmi Rachmattulah: sekitar 2 miliar rupiah per gerai baru; penjualan sembilan bulan 2025 sebesar 1,04 triliun rupiah dan laba bersih 60,10 miliar.'),
      fn('Catatan riset BCA Sekuritas tentang Kopi Kenangan, seperti diberitakan pada 27 Januari 2026: berdiri 2017; laba 2025 sekitar 17 juta dolar AS (belum diaudit) dari penjualan sekitar 184 juta dolar AS; 1.324 gerai di enam negara.'),
      fn('US Bureau of Labor Statistics, Business Employment Dynamics, Tabel 7: usaha menurut tahun buka, akomodasi dan penyediaan makan minum (NAICS 72) serta seluruh sektor swasta, sampai Maret 2026.'),
      fn('Lapangan padel di Indonesia: Growell, lewat GoodStats (240 pada 2024, 947 pada 2025; hitungan industri, bukan angka resmi). Biaya bangun dan sewa per sesi: IDX Channel, mengutip Avrist Asset Management.'),
      fn('Swedia: jumlah lapangan seperti dikutip Bloomberg; kebangkrutan dari Creditsafe, lewat Bloomberg dan The Straits Times, seperti diberitakan Katadata.'),
    ],
  },

  // ── Titanic dan biaya hangus (versi pertama yang sudah terbit) ─────────
  {
    match: {
      titles: ['The Titanic and the sunk cost: what a ticket could and could not buy'],
      slugs: ['the-titanic-and-the-sunk-cost-what-a-ticket-could-and-could-not'],
      shorts: ['Titanic and sunk cost'],
    },
    title: 'Titanic dan biaya hangus: apa yang bisa dan tidak bisa dibeli selembar tiket',
    kicker: 'Data · Des 2026',
    claim:
      'Begitu tiket dibayar, harganya jadi biaya hangus, dan seharusnya tidak mengubah apa yang terjadi sesudahnya. Di Titanic, membayar lebih mahal di dalam kelas yang sama kelihatannya menolong. Tapi efek itu hilang begitu kita tahu siapa penumpangnya.',
    method: 'Data · data latihan Titanic berisi 891 penumpang, regresi logistik, Python',
    facts: ['Studi data publik', 'Data penumpang Titanic', 'Regresi logistik'],
    made: [
      { label: 'Peran', value: 'Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude' },
      { label: 'Data', value: 'Data penumpang Titanic, 891 penumpang, salinan seaborn-data dari data latihan yang banyak dipakai, diunduh 12 Desember 2026' },
      { label: 'Alat', value: 'Python, pandas, numpy (regresi logistik ditulis sendiri), matplotlib' },
      PUBLIC,
    ],
    blocks: [
      h('Biaya hangus, dengan bahasa sederhana'),
      p('Biaya hangus adalah uang yang sudah keluar dan tidak bisa kembali. Jebakan biaya hangus terjadi ketika uang itu ikut menentukan keputusan yang seharusnya tidak dipengaruhinya. Contohnya, kamu tetap menonton film yang jelek sampai habis karena sudah telanjur bayar tiket. Di akuntansi, kami diajari sejak awal untuk mengeluarkan biaya hangus dari pertimbangan.'),
      p('Titanic adalah ujian yang aneh dan menyedihkan untuk gagasan ini. Tarif setiap penumpang sudah dibayar sebelum kapal berangkat. Pada malam 14 April 1912, uang itu sudah habis, apa pun yang terjadi. Jadi, apakah uang itu masih berpengaruh?'),
      h('Pertama, data apa yang saya pakai'),
      p('Saya memakai tabel 891 penumpang yang terkenal, tabel yang jadi bahan pertama di banyak kursus data. Isinya kelas, jenis kelamin, umur, tarif, jumlah keluarga yang ikut, dan apakah penumpang itu selamat. Awak kapal tidak termasuk, dan tabel ini hanya sebagian dari seluruh orang di kapal. Ada 177 umur yang kosong dan 15 tarif yang tercatat nol.'),
      p('Secara keseluruhan, 38,4% penumpang dalam data ini selamat. Kelas sangat berpengaruh: 63% di kelas satu, 47,3% di kelas dua, dan 24,2% di kelas tiga. Jenis kelamin lebih berpengaruh lagi. Di kelas satu, 97% perempuan selamat dan hanya 37% laki-laki. Di kelas tiga, angkanya 50% dan 14%.'),
      img('/work/titanic/survival-class-sex.png', 1600, 960,
        'Grafik batang tingkat keselamatan menurut kelas dan jenis kelamin. Perempuan: 97% kelas satu, 92% kelas dua, 50% kelas tiga. Laki-laki: 37% kelas satu, 16% kelas dua, 14% kelas tiga.',
        'Keselamatan menurut kelas dan jenis kelamin. Jarak antara perempuan dan laki-laki lebih lebar daripada jarak antarkelas.'),
      h('Membayar lebih mahal di kelas yang sama kelihatannya menolong'),
      p('Di sini tarif mulai berperan. Saya membagi setiap kelas menjadi tiga kelompok menurut tarif. Di kelas satu, tingkat keselamatan naik dari 44% di kelompok termurah ke 78% di kelompok termahal. Di kelas dua, dari 34% ke 57%. Kalau dibaca mentah-mentah, uang tambahan itu membeli peluang selamat yang lebih besar.'),
      img('/work/titanic/survival-by-fare-band.png', 1600, 960,
        'Grafik batang berkelompok tingkat keselamatan menurut kelompok tarif di setiap kelas. Kelas satu: 44%, 67%, 78%. Kelas dua: 34%, 51%, 57%. Kelas tiga: 24%, 17%, 32%.',
        'Keselamatan menurut kelompok tarif, di dalam setiap kelas.'),
      h('Tapi satu tarif bukan tiket untuk satu orang'),
      p('Tarif di tabel ini dihitung per tiket, dan satu tiket sering mencakup satu keluarga. Di kelas tiga, tarif dan besar keluarga bergerak hampir bersamaan, dengan korelasi 0,81. Jadi tiket kelas tiga yang mahal biasanya berarti keluarga yang besar, bukan kabin yang lebih baik.'),
      img('/work/titanic/fare-is-family-size.png', 1800, 880,
        'Tiga diagram pencar tarif terhadap jumlah anggota keluarga di kapal, satu untuk setiap kelas, dengan garis median. Korelasinya 0,41 di kelas satu, 0,56 di kelas dua, dan 0,81 di kelas tiga, tempat tarif naik terus seiring besar keluarga.',
        'Tarif terhadap besar keluarga, menurut kelas. Di kelas tiga, keduanya bergerak hampir bersamaan.'),
      h('Kalau penumpangnya disamakan, pengaruh tarif menghilang'),
      p('Untuk memisahkan tarif dari semua hal yang ikut bersamanya, saya memakai regresi logistik, model standar untuk hasil ya atau tidak. Kalau berdiri sendiri, logaritma tarif punya pengaruh positif yang jelas: 0,78, dengan selang kepercayaan 95% dari 0,61 sampai 0,94. Setelah kelas dimasukkan, angkanya mengecil jadi 0,50. Setelah jenis kelamin dan status anak ikut dimasukkan, angkanya turun ke 0,01, dengan selang dari −0,23 sampai 0,25. Angka itu tidak bisa dibedakan dari nol.'),
      img('/work/titanic/fare-effect-shrinks.png', 1800, 760,
        'Grafik titik dan selang pengaruh tarif terhadap keselamatan di tiga model. Tarif saja: 0,78 (0,61 sampai 0,94). Tarif dan kelas: 0,50 (0,28 sampai 0,72). Tarif, kelas, jenis kelamin dan status anak: 0,01 (−0,23 sampai 0,25).',
        'Pengaruh tarif terhadap keselamatan, makin kecil seiring makin banyak yang kita tahu tentang penumpangnya. Garisnya adalah selang 95%.'),
      q('Tarif itu sudah hangus, dan di data ini tarif memang berperilaku seperti biaya hangus. Yang menentukan adalah siapa kamu dan di bagian kapal mana kamu berada, bukan uang tambahan yang kamu bayar.'),
      h('Yang tidak bisa dijawab data ini'),
      p('Ada godaan untuk melangkah lebih jauh dan bertanya berapa banyak orang yang merasa sudah membayar terlalu mahal untuk meninggalkan kabin atau barangnya, lalu memilih bertahan. Itu baru jebakan biaya hangus yang sesungguhnya. Data ini tidak bisa menjawabnya, dan saya lebih memilih mengatakan itu daripada mengarang angka.'),
      b('Data ini mencatat hasil, bukan pilihan. Penumpang yang tidak selamat mungkin memilih bertahan, mungkin ditahan, atau mungkin tidak pernah sampai ke sekoci.'),
      b('Data ini tidak mencatat perasaan, barang bawaan, atau berapa nilai tiket di mata pemiliknya.'),
      b('Awak kapal dan banyak penumpang tidak ada di dalamnya, jadi hasilnya pun hanya sebagian.'),
      p('Jadi kesimpulan yang jujur lebih sempit: harga yang dibayar, dengan sendirinya, tidak mengubah peluang selamat. Apakah ada orang yang bertindak karena biaya hangus itu pada malam kejadian adalah pertanyaan untuk buku harian dan kesaksian, bukan untuk tabel ini.'),
      h('Metode, sumber dan batasan'),
      b('Data: data latihan Titanic berisi 891 penumpang, salinan di repositori seaborn-data di GitHub, diunduh 12 Desember 2026.'),
      b('Kelompok tarif dibuat terpisah di dalam setiap kelas. Besar keluarga adalah jumlah saudara, pasangan, orang tua dan anak yang ikut di kapal, ditambah penumpangnya sendiri.'),
      b('Model: regresi logistik keselamatan terhadap log(1 + tarif), lalu ditambah kelas, lalu ditambah perempuan dan anak (di bawah 16 tahun, sesuai pengelompokan bawaan data). Dihitung dengan numpy; selangnya adalah koefisien ± 1,96 galat baku.'),
      b('Umur yang kosong dibiarkan seperti tercatat. Penanda anak diambil dari pengelompokan bawaan data, bukan dari tebakan saya untuk umur yang kosong.'),
    ],
  },

  // ── Studi kasus buatan sendiri (versi tulisan ulang) ──────────────────
  // Keenam studi di bawah mengikuti versi Inggris yang ditulis ulang di
  // projectRewrites.ts (cabang content/case-study-rework), jadi muat versi
  // Indonesia ini sesudah tulisan ulang Inggrisnya ikut masuk.
  ...REWORK_TRANSLATIONS,
  // The twelve argument rewrites have not been loaded on the site yet, so
  // their English versions are simply the deeper ones.
  ...[...EN_PART_A, ...EN_PART_B, ...EN_PART_C, ...EN_PART_D].map((t) => deepenedEn(t)),
  // Studies live in Indonesian already: the English of what is published
  // now, then the English of the deeper version, which shows once Fauzy
  // loads it (preparedVersionFor picks whichever fits).
  ...EN_FIFTY_1, ...EN_FIFTY_2, ...EN_CATALOG,
  ...[...EN_FIFTY_1, ...EN_FIFTY_2, ...EN_CATALOG].flatMap((t) => (deepeningForEn(t) ? [deepenedEn(t)] : [])),
];

const norm = (s: string) => s.trim().toLowerCase().replace(/[’']/g, "'");

/**
 * The prepared translation for a study, matched by its English title first
 * (the translation follows that exact English), then its address, then its
 * short name.
 */
export function preparedTranslationFor(
  row: { title: string; slug: string; short: string },
  lang: Lang = "id"
): PreparedTranslation | undefined {
  const title = norm(row.title);
  const short = norm(row.short);
  const all = PREPARED_TRANSLATIONS.filter((t) => (t.lang ?? "id") === lang);
  return (
    all.find((t) => t.match.titles.some((x) => norm(x) === title)) ??
    all.find((t) => row.slug && t.match.slugs.includes(row.slug)) ??
    all.find((t) => short && (t.match.shorts ?? []).some((x) => norm(x) === short))
  );
}

/**
 * The hand-written version of a published study in `lang`, if there is one
 * and it still fits what is published: the same number of sections, and only
 * pictures the study itself shows. A study rewritten in the studio since the
 * version was written gets none, rather than a version of something else.
 */
export function preparedVersionFor(
  row: { title: string; slug: string; short: string; blocks: Block[] },
  lang: Lang
): PreparedTranslation | undefined {
  const heads = (bs: Block[]) => bs.filter((x) => x.kind === "heading").length;
  const pics = new Set(row.blocks.filter((x) => x.kind === "image" && x.url).map((x) => x.url));
  const fits = (t: PreparedTranslation) =>
    heads(t.blocks) === heads(row.blocks) &&
    t.blocks.every((x) => x.kind !== "image" || !x.url || pics.has(x.url));
  // A study can have more than one prepared version: the one that matches
  // its current text, and a deeper one written for a rewrite Fauzy has not
  // loaded yet. Whichever fits what is published is the one shown.
  const title = norm(row.title);
  const short = norm(row.short);
  const all = PREPARED_TRANSLATIONS.filter((t) => (t.lang ?? "id") === lang);
  const candidates = [
    ...all.filter((t) => t.match.titles.some((x) => norm(x) === title)),
    ...all.filter((t) => row.slug && t.match.slugs.includes(row.slug)),
    ...all.filter((t) => short && (t.match.shorts ?? []).some((x) => norm(x) === short)),
  ];
  return candidates.find(fits);
}
