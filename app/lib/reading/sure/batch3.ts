// app/lib/reading/sure/batch3.ts
//
// The three studies merged after batch 1 (sorts 228–230): a guess that
// carries the argument where the study had none, and a "How sure I am" box.
// Same rules as batch1.ts. The survivorship bias study (230) already has a
// guess and a scrolling story, so it gets the box only. These studies exist
// in Indonesian only, so the box is Indonesian only; the guesses carry
// English too, ready for an English copy.
import type { ReadingConfig, Sure } from "../types";
import { type Ask, slider } from "../guesses";

const ASKS: Record<string, Ask> = {
  "kolesterol-baik-juga-punya-batas": {
    url: "/work/kolesterol-baik/irisan.png",
    unit: "times", min: 0.5, max: 2.5, step: 0.1, start: 1, answer: 1.6, near: 0.2,
    en: [
      "People with HDL of 100 or more died at 1.38 times the rate of the comparison group. If that is only because some were already ill when tested, dropping the first three years should shrink it. What is it after dropping them?",
      "1.57 times, rounded to 1.6: slightly worse, not better. So the pattern at the top is not just people who were already ill.",
    ],
    id: [
      "Orang dengan HDL 100 ke atas punya laju kematian 1,38 kali kelompok pembanding. Kalau itu hanya karena sebagian sudah sakit saat diperiksa, membuang tiga tahun pertama seharusnya mengecilkan angkanya. Berapa angkanya setelah dibuang?",
      "1,57 kali, dibulatkan 1,6: malah sedikit lebih buruk, bukan lebih baik. Jadi pola di ujung atas bukan sekadar orang yang sudah sakit.",
    ],
  },
  "kutukan-film-game-dipatahkan-penonton-bukan-kritikus": {
    url: "/work/film-game/nilai-penonton.png",
    unit: "times", min: 0, max: 8, step: 0.1, start: 2, answer: 4.5, near: 0.5,
    en: [
      "Game films that opening-night audiences graded D+ or lower made back only about half their budget on average. What did films graded A- or higher make, as a multiple of their budget?",
      "4.5 times. The higher the audience grade, the bigger the return, step by step.",
    ],
    id: [
      "Film game yang diberi nilai D+ ke bawah oleh penonton malam pembukaan rata-rata hanya balik setengah anggarannya. Berapa kali anggaran yang dihasilkan film dengan nilai A- ke atas?",
      "4,5 kali. Makin tinggi nilai penonton, makin tebal hasilnya, seperti tangga.",
    ],
  },
};

const SURE: Record<string, Sure> = {
  "kolesterol-baik-juga-punya-batas": {
    solid: [
      "Di 49.041 orang dewasa Amerika, HDL di bawah 40 berhubungan dengan laju kematian 1,31 kali dan HDL 100 ke atas 1,45 kali, setelah umur dan jenis kelamin disamakan.",
      "Kelebihan kematian di ujung atas bukan dari jantung: untuk HDL 100 ke atas, kematian jantung dan stroke hanya 1,03 kali.",
    ],
    careful: [
      "Hanya 591 orang yang HDL-nya 100 ke atas, jadi perkiraan di ujung itu lebih goyang. Untuk perempuan saja, hasilnya belum meyakinkan.",
      "Ini data pengamatan tanpa catatan obat, alkohol, rokok, atau penyakit yang sudah ada, dan kolesterol hanya diukur sekali.",
    ],
    hunch: [
      "Bahwa HDL sangat tinggi menandai alkohol berat atau kelainan genetik datang dari penelitian lain, bukan dari data ini.",
      "Pola pada orang Indonesia bisa berbeda, walau studi Korea dan Denmark menunjukkan arah yang mirip.",
    ],
    test: "Kalau sebuah uji klinis menemukan cara menaikkan HDL yang juga menurunkan kematian, HDL bukan sekadar tanda dan bacaan saya salah.",
  },
  "kutukan-film-game-dipatahkan-penonton-bukan-kritikus": {
    solid: [
      "Dari 59 film, skor kritikus hanya menjelaskan sekitar 14% perbedaan untung, sedangkan nilai penonton malam pembukaan menjelaskan 44%.",
      "Setelah 13 film keluarga dibuang, nilai penonton masih menjelaskan sekitar 50%.",
    ],
    careful: [
      "Untung di sini kasar: box office dibagi anggaran, tanpa biaya promosi, dan anggaran sering hanya laporan media.",
      "Hanya 49 film yang punya CinemaScore, jadi perkiraannya kasar.",
    ],
    hunch: ["Nilai penonton diambil setelah tiket dibeli, jadi film yang sudah dinanti penggemar bisa dapat nilai tinggi dan pendapatan tinggi sekaligus. Bahwa membuat penggemar senang yang menyebabkan untung masih tafsiran."],
    test: "Kalau film game berikutnya yang dapat nilai A dari penonton rutin rugi, sementara yang disukai kritikus laris, saya salah.",
  },
  "lagu-jadul-terasa-lebih-bagus-karena-yang-biasa-sudah-dilupakan": {
    solid: [
      "Dari 706 lagu hit 1965, hanya 29 yang masih sering diputar di Spotify.",
      "Sepuluh lagu teratas tiap dekade punya skor rata-rata 81 sampai 84. Yang berubah adalah lagu di tengah: median 20 untuk 1960-an dan 53 untuk 2000-an.",
    ],
    careful: [
      "Skor Spotify mengukur seberapa sering lagu diputar sekarang, bukan mutunya, dan ikut dipengaruhi pemasaran, film, dan TikTok.",
      "Batas skor 60 adalah pilihan saya, walau dengan batas 50 atau 70 polanya tidak berubah.",
    ],
    hunch: [
      "Kesimpulan untuk lagu 90-an Indonesia masih dugaan, karena belum ada data chart Indonesia yang lengkap dan terbuka.",
      "Bahwa dua puluh tahun lagi orang akan merindukan lagu 2010-an.",
    ],
    test: "Kalau puluhan tahun lagi lagu terbaik 2010-an punya skor jauh di bawah lagu terbaik 1960-an sekarang, musik dulu memang lebih abadi dan argumen saya salah.",
  },
};

export const SURE_3: Record<string, ReadingConfig> = Object.fromEntries(
  Object.keys(SURE).map((slug) => {
    const a = ASKS[slug];
    return [slug, {
      ...(a ? { en: { guess: { [a.url]: slider(a, a.en) } } } : {}),
      id: { ...(a ? { guess: { [a.url]: slider(a, a.id) } } : {}), sure: SURE[slug] },
    }];
  }),
);
