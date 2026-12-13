// app/lib/openers/scenes.ts
//
// One opening picture per study, by slug. The photos and their credits are
// checked on their Wikimedia Commons pages; every one is public domain or
// under a Creative Commons licence that allows reuse with credit.
import { UNKNOWN } from "./types";
import type { OpenerCredit, OpenerCut, OpenerScene, PaletteName } from "./types";

const cut = (key: string, w: number, h: number): OpenerCut => ({ key, w, h });
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const pd = (author: string, year: string, file: string): OpenerCredit => ({ author, year, license: "Public domain", source: commons(file) });

/** One archive photo, cut out once and reused by every study it fits. */
interface Photo {
  bg?: string;
  cut: OpenerCut;
  tag?: string;
  alt: { en: string; id: string };
  credits: OpenerCredit[];
}

const PHOTOS = {
  titanic: {
    bg: "titanic-collapsible",
    cut: cut("titanic-collapsible", 1154, 671),
    tag: "15.04.1912",
    alt: { en: "The last lifeboat launched from the Titanic, collapsible D, rowing toward the Carpathia, cut out of a 1912 photograph.", id: "Sekoci terakhir yang diturunkan dari Titanic, sekoci lipat D, mendayung ke arah kapal Carpathia, dipotong dari foto tahun 1912." },
    credits: [pd("Louis M. Ogden", "1912", "Titanic_lifeboat.jpg")],
  },
  dorando: {
    bg: "dorando",
    cut: cut("dorando", 448, 1078),
    tag: "London 1908",
    alt: { en: "Dorando Pietri running the 1908 Olympic marathon in London, cut out of an old photograph.", id: "Dorando Pietri berlari di maraton Olimpiade London 1908, dipotong dari foto lama." },
    credits: [pd(UNKNOWN, "1908", "Dorando_Pietri_1908.jpg")],
  },
  reims: {
    bg: "haarlem-1947",
    cut: cut("haarlem-1947", 1074, 1154),
    tag: "Haarlem 1947",
    alt: { en: "A goalkeeper leaps to punch the ball clear as a forward jumps beside him, Haarlem against Ajax in 1947.", id: "Kiper melompat meninju bola menjauh saat seorang penyerang ikut melompat di sampingnya, Haarlem melawan Ajax tahun 1947." },
    credits: [{ author: "Daan Noske / Anefo, Nationaal Archief", year: "1947", license: "CC0", source: commons("Haarlem_tegen_Ajax_1-1._Roozen_springt_op_Polharst_kopt,_Bestanddeelnr_902-5260.jpg") }],
  },
  dickkerr: {
    bg: "dickkerr",
    cut: cut("dickkerr", 316, 776),
    tag: "1925",
    alt: { en: "The captain of the Dick, Kerr Ladies football team holding the ball, cut out of a 1925 photograph.", id: "Kapten tim sepak bola perempuan Dick, Kerr Ladies memegang bola, dipotong dari foto tahun 1925." },
    credits: [pd(UNKNOWN, "1925", "Dick,_Kerr_Ladies.jpg")],
  },
  menchik: {
    bg: "menchik",
    cut: cut("menchik", 1154, 928),
    tag: "Praha 1931",
    alt: { en: "Vera Menchik at the chessboard during the 1931 Chess Olympiad in Prague.", id: "Vera Menchik di depan papan catur saat Olimpiade Catur 1931 di Praha." },
    credits: [pd(UNKNOWN, "1931", "Vera_Menchik_1931_chess_olympiad_Prague.png")],
  },
  pram: {
    bg: "pram",
    cut: cut("pram", 1154, 649),
    tag: "1925",
    alt: { en: "A donkey pulling a long wooden cart full of small children at a London hospital in 1925.", id: "Seekor keledai menarik gerobak kayu panjang yang penuh anak kecil di sebuah rumah sakit London tahun 1925." },
    credits: [{ author: "Wellcome Collection", year: "1925", license: "CC BY 4.0", source: commons("The_18-seater_pram,_Park_Royal_Hospital,_London,_1925_Wellcome_L0002193.jpg") }],
  },
  coffee: {
    bg: "coffee",
    cut: cut("coffee", 1154, 848),
    tag: "1926",
    alt: { en: "Three guests drinking coffee at a garden fair in Washington in 1926.", id: "Tiga tamu minum kopi di sebuah bazar taman di Washington tahun 1926." },
    credits: [pd("Harris & Ewing", "1926", "Neighborhood_house_garden_fete._The_Egyptian_Minister_and_Mme_Smay_Pasha,_(right)_refreshing_themselves_with_coffee_at_the_Egyptian_booth_served_by_Mrs._R.W._Imbrie._Mrs._Imbre_is_the_widow_LCCN2016888015.jpg")],
  },
  nurses: {
    bg: "nurses",
    cut: cut("nurses", 1154, 851),
    tag: "1918",
    alt: { en: "Seven nurses standing behind a cart of babies, cut out of a photograph from around 1918.", id: "Tujuh perawat berdiri di belakang kereta berisi bayi, dipotong dari foto sekitar tahun 1918." },
    credits: [pd("Harris & Ewing", "1916–1919", "NURSES_WITH_BABIES_LOC_hec.11928.jpg")],
  },
  boxers: {
    bg: "boxers",
    cut: cut("boxers", 727, 1142),
    tag: "1924",
    alt: { en: "Members of the 1924 American Olympic boxing team posing in their kit.", id: "Anggota tim tinju Olimpiade Amerika tahun 1924 berpose dengan perlengkapan mereka." },
    credits: [pd("Bain News Service", "1924", "Olympic_boxers_LCCN2014717337.jpg")],
  },
  swimmer: {
    cut: cut("swimmer", 243, 1154),
    tag: "1910",
    alt: { en: "Swimmer Claire Farry standing with her arms raised, ready to dive, in 1910.", id: "Perenang Claire Farry berdiri dengan tangan terangkat, siap melompat, tahun 1910." },
    credits: [pd("Bain News Service", "1910", "Claire_Farry_diving_LCCN2014693958.jpg")],
  },
  stutz: {
    bg: "stutz",
    cut: cut("stutz", 1154, 558),
    tag: "1915",
    alt: { en: "Driver George Hill in a Stutz racing car with the number 2, in 1915.", id: "Pembalap George Hill di mobil balap Stutz bernomor 2, tahun 1915." },
    credits: [pd("Marvin D. Boland", "1915", "George_Hill_in_a_Stutz_racing_car_1915_Boland_G511111.jpg")],
  },
  caruso: {
    bg: "caruso",
    cut: cut("caruso", 755, 1154),
    tag: "1918",
    alt: { en: "The singer Enrico Caruso standing at his record player in 1918.", id: "Penyanyi Enrico Caruso berdiri di samping pemutar piringan hitamnya tahun 1918." },
    credits: [pd("Bain News Service", "1918", "Caruso_with_phonograph_LCCN2014709995.jpg")],
  },
  sidecar: {
    bg: "sidecar",
    cut: cut("sidecar", 1154, 914),
    tag: "Seattle 1918",
    alt: { en: "A couple riding a motorcycle with a sidecar down a brick street in Seattle, 1918.", id: "Sepasang orang naik sepeda motor bergandeng di jalan berbata di Seattle, 1918." },
    credits: [pd("Webster & Stevens", "1918", "Harley_Davidson_motorcycle_and_sidecar,_Seattle,_1918_(MOHAI_1744).jpg")],
  },
  typist: {
    bg: "typist",
    cut: cut("typist", 1154, 875),
    tag: "1923",
    alt: { en: "A man typing on a Japanese-character typewriter in 1923.", id: "Seorang pria mengetik dengan mesin tik huruf Jepang tahun 1923." },
    credits: [pd("Harris & Ewing", "1923", "Man_operating_a_typewriter_for_Japanese_characters_LCCN2016892934.jpg")],
  },
  melon: {
    bg: "melon",
    cut: cut("melon", 715, 808),
    tag: "1942",
    alt: { en: "A market seller holding up a large watermelon at a farmers' market in 1942.", id: "Pedagang pasar mengangkat semangka besar di pasar petani tahun 1942." },
    credits: [pd("Marjory Collins", "1942", "Watermelon_vendor_at_the_farmers'_market_8c35067v.jpg")],
  },
  hine: {
    bg: "hine",
    cut: cut("hine", 959, 1039),
    tag: "1921",
    alt: { en: "A mechanic tightening a bolt on a steam pump in a power station, around 1921.", id: "Seorang mekanik mengencangkan baut pompa uap di pembangkit listrik, sekitar tahun 1921." },
    credits: [pd("Lewis Hine", "1921", "Mechanic_at_Steam_Pump_in_Electric_Power_House,_circa_1921.jpg")],
  },
} satisfies Record<string, Photo>;

type PhotoName = keyof typeof PHOTOS;

function scene(
  photo: PhotoName,
  palette: PaletteName,
  side: "left" | "right",
  shape: OpenerScene["shape"],
  extra: { bgPos?: string; tag?: string } = {},
): OpenerScene {
  const p: Photo = PHOTOS[photo];
  return { bg: p.bg, cut: p.cut, palette, side, shape, tag: extra.tag ?? p.tag, bgPos: extra.bgPos, alt: p.alt, credits: p.credits };
}

export const SCENES: Record<string, OpenerScene> = {
  // Titanic
  "staying-aboard-the-titanic-the-lifeboat-seats-nobody-took": scene("titanic", "blue", "right", "circle"),
  "the-titanic-and-the-sunk-cost-what-a-ticket-could-and-could-not": scene("titanic", "mustard", "left", "sun", { bgPos: "30% 50%", tag: "1912" }),

  // Running
  "marathons-got-slower-because-more-of-us-started-running": scene("dorando", "tomato", "right", "bars", { bgPos: "50% 30%" }),
  "ledakan-maraton-lebih-ramai-di-formulir-daripada-di-garis-start": scene("dorando", "sky", "left", "circle", { bgPos: "50% 30%" }),
  "perang-sepatu-lari-kenapa-hoka-dan-on-ada-di-kaki-semua-pelari": scene("dorando", "orange", "right", "stripe", { bgPos: "50% 30%" }),
  "perempuan-belum-menyalip-laki-laki-di-lari-100-mil": scene("dorando", "purple", "left", "arch", { bgPos: "50% 30%" }),
  "everest-makin-ramai-tapi-justru-makin-aman": scene("dorando", "teal", "right", "sun", { bgPos: "50% 30%", tag: "1908" }),

  // Football
  "naturalisasi-membeli-satu-anak-tangga-bukan-tiket-ke-piala-dunia": scene("reims", "green", "left", "circle", { bgPos: "50% 40%" }),
  "belanja-besar-di-liga-inggris-membeli-gengsi-bukan-lompatan": scene("reims", "purple", "right", "bars", { bgPos: "50% 40%" }),
  "stadion-kosong-membuktikan-penonton-adalah-pemain-ke-12": scene("reims", "mustard", "left", "arch", { bgPos: "50% 40%" }),
  "untung-menendang-pertama-di-adu-penalti-sudah-hilang": scene("reims", "tomato", "right", "sun", { bgPos: "50% 40%", tag: "1947" }),
  "penonton-sepak-bola-perempuan-inggris-bukan-sekadar-euforia": scene("dickkerr", "pink", "right", "circle"),

  // Other sport
  "anak-perempuan-berhenti-main-catur-lalu-kita-sebut-itu-bakat": scene("menchik", "teal", "left", "arch"),
  "kejutan-besar-di-ufc-lebih-jarang-daripada-harga-taruhannya": scene("boxers", "tomato", "right", "bars"),
  "tuan-rumah-olimpiade-menang-lewat-jumlah-atlet-bukan-lebih-hebat": scene("boxers", "mustard", "left", "circle"),
  "medali-olimpiade-indonesia-terjebak-di-kolam-yang-terlalu-kecil": scene("swimmer", "sky", "right", "stripe"),
  "you-can-so-you-must-the-achievement-society-in-public-data": scene("swimmer", "purple", "left", "sun"),
  "f1-makin-mudah-ditebak-dan-penontonnya-justru-makin-banyak": scene("stutz", "tomato", "left", "stripe"),
  "bulan-lahir-ikut-memilih-siapa-yang-jadi-atlet-hoki": scene("pram", "sky", "right", "circle"),

  // Babies and family
  "cuti-ayah-di-eropa-lahir-dari-aturan-bukan-dari-kebiasaan": scene("pram", "green", "left", "arch"),
  "korea-s-missing-babies-shorter-hours-later-weddings": scene("pram", "pink", "right", "sun"),
  "serial-tv-tidak-menciptakan-nama-bayi-ia-cuma-menumpang": scene("pram", "mustard", "left", "bars"),

  // Health
  "bpjs-menyelamatkan-dompet-masalahnya-kini-di-tempat-lain": scene("nurses", "teal", "right", "circle"),
  "rumah-sakit-dekat-rumah-belum-tentu-berarti-gampang-berobat": scene("nurses", "blue", "left", "arch"),
  "kolesterol-baik-juga-punya-batas": scene("nurses", "tomato", "right", "bars"),
  "campak-kembali-karena-anak-yang-terlewat-saat-pandemi": scene("nurses", "orange", "left", "sun"),
  "indonesia-sudah-cukup-makan-tapi-anaknya-belum-cukup-tumbuh": scene("nurses", "green", "right", "stripe"),

  // Coffee and food
  "kopi-fruity-bukan-kopi-terbaik-hanya-favorit-para-ahli": scene("coffee", "orange", "right", "circle"),
  "cappuccino-indonesia-murah-bagi-turis-mahal-bagi-baristanya": scene("coffee", "mustard", "left", "sun"),
  "the-third-place-economy-what-it-takes-to-keep-a-coffee-shop-open": scene("coffee", "teal", "right", "arch"),
  "berhenti-menghitung-kopi-catat-keuanganmu-seperti-perusahaan": scene("coffee", "green", "left", "bars"),
  "cokelat-makin-pekat-tidak-makin-enak": scene("melon", "pink", "right", "sun"),
  "zona-biru-lebih-banyak-dijual-daripada-dibuktikan": scene("melon", "blue", "left", "circle"),

  // Money and shops
  "what-a-million-rupiah-from-2000-buys-today": scene("melon", "green", "right", "bars"),
  "indomaret-alfamart-and-the-konbini-how-far-is-the-nearest-shop": scene("melon", "tomato", "left", "arch"),
  "sofa-ikea-murah-cuma-di-negara-kaya": scene("melon", "mustard", "right", "stripe"),

  // Streets and getting around
  "how-many-years-of-your-life-go-to-the-commute": scene("sidecar", "sky", "right", "stripe"),
  "more-motorbikes-more-deaths-indonesia-viet-nam-and-thailand": scene("sidecar", "tomato", "left", "circle"),
  "kota-indonesia-tidak-gersang-dari-sananya-hijaunya-hilang-cepat": scene("sidecar", "green", "right", "arch"),
  "orang-new-york-tidak-takut-panas-mereka-takut-basah": scene("sidecar", "blue", "left", "bars"),
  "what-waiting-costs-putting-life-off-in-healthy-years-and-rupiah": scene("sidecar", "pink", "right", "sun"),

  // Power and emissions
  "mapping-indonesia-s-power-plants-and-where-the-map-goes-wrong": scene("hine", "mustard", "right", "circle"),
  "where-indonesia-s-new-electricity-came-from": scene("hine", "sky", "left", "sun"),
  "indonesia-s-economy-and-its-emissions-grew-in-step": scene("hine", "orange", "right", "stripe"),
  "barang-rusak-lebih-sering-bisa-hidup-lagi-dari-yang-kita-kira": scene("hine", "teal", "left", "bars"),

  // Music and screens
  "katalog-netflix-tidak-membuat-selera-kita-makin-beragam": scene("caruso", "tomato", "right", "circle"),
  "kutukan-film-game-dipatahkan-penonton-bukan-kritikus": scene("caruso", "purple", "left", "stripe"),
  "lagu-hit-tidak-dipendekkan-tiktok-pembukanya-yang-hilang-duluan": scene("caruso", "pink", "right", "sun"),
  "lagu-jadul-terasa-lebih-bagus-karena-yang-biasa-sudah-dilupakan": scene("caruso", "mustard", "left", "arch"),

  // Words and paperwork
  "kata-mungkin-tidak-punya-angka-yang-disepakati": scene("typist", "blue", "right", "bars"),
  "bintang-5-0-biasanya-berarti-belum-banyak-yang-mencoba": scene("typist", "mustard", "left", "sun"),
  "kita-paham-bahasa-inggris-lebih-baik-daripada-yang-kita-ucapkan": scene("typist", "teal", "right", "circle"),
  "paspor-indonesia-lemah-bukan-hanya-karena-kita-belum-kaya": scene("typist", "green", "left", "stripe"),
};
