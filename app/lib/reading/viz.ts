// app/lib/reading/viz.ts
//
// Interactive views hung after a study's picture, by slug, language and
// picture URL. Kept apart from extras.ts so the views and the stories can
// grow without touching each other; readingFor() merges the two.
import type { ReadingConfig } from "./types";

const PLANTS_REGION = "/work/power-plants/capacity-by-region.png";

// Story maps (app/components/reading/StoryMap.tsx), each hung after a
// picture the imported copy already has, so they show with no Studio step.
const RS_CITIES = "/work/rumah-sakit/kota-indonesia.png";
const GREEN_15 = "/work/kota-hijau/lima-belas-kota.png";
const BZ_OLDEST = "/work/zona-biru/daftar-tertua.png";
const CAPPU_TWO = "/work/cappuccino-barista/dua-cara.png";
const MEASLES_SEA = "/work/campak/tetangga.png";

const ART_ID = "Ilustrasi kecil di samping judul digambar sendiri untuk situs ini. Peta dasar 3D: © OpenStreetMap, OpenFreeMap. Garis daratan: Natural Earth.";
const ART_EN = "The small illustration beside the title was drawn for this site. 3D basemap: © OpenStreetMap, OpenFreeMap. Land outline: Natural Earth.";

export const VIZ: Record<string, ReadingConfig> = {
  "mapping-indonesia-s-power-plants-and-where-the-map-goes-wrong": {
    en: {
      viz: {
        [PLANTS_REGION]: {
          kind: "plants",
          title: "Stand the plants up by size and Java turns into a skyline: Paiton and Suralaya alone tower over whole islands.",
          caption:
            "Each column is one plant from the WRI Global Power Plant Database (2021), its height set by listed capacity and its colour by fuel. The 13 plants whose coordinates I could not trust (451 MW) are left out. The 3D map uses MapLibre with OpenFreeMap tiles.",
          alt: "A 2.5D drawing of Indonesia's listed power plants as columns standing on the islands, height by capacity. Java holds most of the tall columns, led by Paiton at 5,355 MW and Suralaya at 3,400 MW; Sumatra has a few mid-sized ones, and the eastern islands have only short columns.",
        },
      },
    },
    id: {
      viz: {
        [PLANTS_REGION]: {
          kind: "plants",
          title: "Kalau pembangkitnya didirikan menurut ukuran, Jawa jadi seperti deretan gedung tinggi: Paiton dan Suralaya saja menjulang di atas pulau-pulau lain.",
          caption:
            "Setiap kolom adalah satu pembangkit dari WRI Global Power Plant Database (2021). Tingginya menurut kapasitas tercatat, warnanya menurut bahan bakar. 13 pembangkit yang koordinatnya tidak bisa saya percaya (451 MW) tidak digambar. Peta 3D memakai MapLibre dengan peta dasar OpenFreeMap.",
          alt: "Gambar 2,5D pembangkit listrik Indonesia yang tercatat, berupa kolom yang berdiri di atas pulau, tingginya menurut kapasitas. Sebagian besar kolom tinggi ada di Jawa, dipimpin Paiton 5.355 MW dan Suralaya 3.400 MW; Sumatra punya beberapa kolom sedang, dan pulau-pulau di timur hanya punya kolom pendek.",
        },
      },
    },
  },

  "rumah-sakit-dekat-rumah-belum-tentu-berarti-gampang-berobat": {
    id: {
      viz: {
        [RS_CITIES]: {
          kind: "map",
          map: "hospital",
          title: "Petakan kota yang sama dua kali: sekali menurut jarak ke rumah sakit, sekali menurut berapa warga yang berbagi satu rumah sakit.",
          caption: `Setiap titik adalah satu pusat kota dari GHSL Urban Centre Database 2025 (Komisi Eropa, lewat TidyTuesday), ukurannya menurut jumlah penduduk. Saya memetakan 38 kota berpenduduk 500 ribu ke atas yang punya minimal 2 rumah sakit tercatat. Kota yang lebih kecil tidak digambar karena, seperti dibahas di studi, data rumah sakitnya sering bolong. Tetangga per rumah sakit adalah warga dalam radius 1 km dibagi jumlah rumah sakit. Titik kota dari Natural Earth dan GeoNames (CC BY 4.0). ${ART_ID}`,
          alt: "Peta titik kota-kota Indonesia. Dengan pilihan pertama, titik diwarnai menurut porsi warga yang tinggal dalam 1 km dari rumah sakit: Makassar 60%, Palembang 50%, Jakarta 41%, Bandung dan Yogyakarta 40%, Tasikmalaya 11%. Dengan pilihan kedua, titik diwarnai menurut jumlah tetangga per rumah sakit: Palembang sekitar 29.000, Tasikmalaya 27.600, Bandung 26.900, Jakarta 17.600, Makassar 10.800, Yogyakarta 7.800. Median semua kota Indonesia di data sekitar 12.700.",
        },
      },
    },
    en: {
      viz: {
        [RS_CITIES]: {
          kind: "map",
          map: "hospital",
          title: "Map the same cities twice: once by distance to a hospital, once by how many people share one.",
          caption: `Each dot is one urban centre from the GHSL Urban Centre Database 2025 (European Commission, via TidyTuesday), sized by population. I map the 38 cities of 500,000 people or more with at least two hospitals on record. Smaller cities are left out because, as the study explains, their hospital data is often missing. Neighbours per hospital means people within 1 km divided by the number of hospitals. City points from Natural Earth and GeoNames (CC BY 4.0). ${ART_EN}`,
          alt: "A dot map of Indonesian cities. In the first view, dots are coloured by the share of people living within 1 km of a hospital: Makassar 60%, Palembang 50%, Jakarta 41%, Bandung and Yogyakarta 40%, Tasikmalaya 11%. In the second, by neighbours per hospital: Palembang about 29,000, Tasikmalaya 27,600, Bandung 26,900, Jakarta 17,600, Makassar 10,800, Yogyakarta 7,800. The median for all Indonesian cities in the data is about 12,700.",
        },
      },
    },
  },
  "kota-indonesia-tidak-gersang-dari-sananya-hijaunya-hilang-cepat": {
    id: {
      viz: {
        [GREEN_15]: {
          kind: "map",
          map: "green",
          title: "Putar tahunnya dan lihat lingkaran hijau 15 kota menyusut, paling cepat di pantai utara Jawa.",
          caption: `Setiap lingkaran adalah satu kota, luasnya menurut porsi kawasan hijau di wilayah perkotaannya, 1990 sampai 2020. Data dari UN-Habitat Urban Indicators lewat TidyTuesday. Titik kota dari GeoNames (CC BY 4.0). ${ART_ID}`,
          alt: "Peta 15 kota Indonesia dengan lingkaran hijau yang menyusut dari 1990 ke 2020. Median porsi hijau turun dari sekitar 35% ke 19%. Cirebon turun dari 51% ke 15%, Pekalongan dari 53% ke 19%, Semarang dari 46% ke 19%, Medan dari 38% ke 19%, Kendari dari 47% ke 33%. Pemalang hampir tidak berubah, 19% ke 18%.",
        },
      },
    },
    en: {
      viz: {
        [GREEN_15]: {
          kind: "map",
          map: "green",
          title: "Play the years and watch the green circles of 15 cities shrink, fastest on Java's north coast.",
          caption: `Each circle is one city, its area set by the green share of its urban area, 1990 to 2020. Data from UN-Habitat Urban Indicators via TidyTuesday. City points from GeoNames (CC BY 4.0). ${ART_EN}`,
          alt: "A map of 15 Indonesian cities whose green circles shrink from 1990 to 2020. The median green share falls from about 35% to 19%. Cirebon falls from 51% to 15%, Pekalongan from 53% to 19%, Semarang from 46% to 19%, Medan from 38% to 19%, Kendari from 47% to 33%. Pemalang barely changes, 19% to 18%.",
        },
      },
    },
  },
  "zona-biru-lebih-banyak-dijual-daripada-dibuktikan": {
    id: {
      viz: {
        [BZ_OLDEST]: {
          kind: "map",
          map: "bluezone",
          title: "Kelima zona biru di satu peta, dengan dua angka negaranya: umur di atas perkiraan pendapatan, dan orang di daftar manusia tertua.",
          caption: `Tanda gelombang adalah lima zona biru. Lingkaran adalah negara, dengan angka dari studi ini: selisih harapan hidup 2019 dari perkiraan pendapatan (Our World in Data dan Bank Dunia), dan jumlah orang di daftar 200 manusia tertua yang terverifikasi (Wikipedia lewat TidyTuesday). Negara tanpa angka di salah satu pilihan digambar abu-abu. ${ART_ID}`,
          alt: "Peta dunia dengan lima zona biru: Okinawa, Sardinia, Ikaria, Nicoya dan Loma Linda. Pilihan pertama: harapan hidup di atas perkiraan pendapatan, Chili +3,5 tahun, Spanyol +3,3, Kosta Rika +3,1, Yunani +3,1, Korea Selatan +2,9, Italia +2,8, Jepang +2,7, Indonesia -0,4, Amerika Serikat -4,7. Pilihan kedua: orang di daftar 200 tertua, Amerika Serikat 66, Jepang 46, Prancis 12, Spanyol, Italia dan Inggris masing-masing 9, Brasil 6, Tiongkok 2, Indonesia, Kosta Rika dan Yunani 0.",
        },
      },
    },
    en: {
      viz: {
        [BZ_OLDEST]: {
          kind: "map",
          map: "bluezone",
          title: "All five blue zones on one map, with two numbers for their countries: years above what income predicts, and people on the list of the oldest.",
          caption: `The wave marks are the five blue zones. The circles are countries, with this study's numbers: life expectancy in 2019 against what income predicts (Our World in Data and World Bank), and people on the verified list of the 200 oldest (Wikipedia via TidyTuesday). A country with no number in one view is drawn grey. ${ART_EN}`,
          alt: "A world map with the five blue zones: Okinawa, Sardinia, Ikaria, Nicoya and Loma Linda. First view, years above what income predicts: Chile +3.5, Spain +3.3, Costa Rica +3.1, Greece +3.1, South Korea +2.9, Italy +2.8, Japan +2.7, Indonesia -0.4, United States -4.7. Second view, people on the list of the 200 oldest: United States 66, Japan 46, France 12, Spain, Italy and the UK 9 each, Brazil 6, China 2, Indonesia, Costa Rica and Greece 0.",
        },
      },
    },
  },
  "cappuccino-indonesia-murah-bagi-turis-mahal-bagi-baristanya": {
    id: {
      viz: {
        [CAPPU_TWO]: {
          kind: "map",
          map: "cappuccino",
          title: "Satu peta, dua cara menghitung: dalam pound cappuccino Indonesia paling murah, dalam menit kerja barista termasuk paling mahal.",
          caption: `46 negara dengan minimal 5 kafe di Cappuccino Index (survei penonton James Hoffmann 2025, lewat TidyTuesday). Harga adalah median per negara dalam pound. Menit kerja dihitung seperti Hoffmann: jumlah harga dibagi jumlah upah per jam, dikali 60. Indonesia hanya punya 8 kafe, jadi angkanya bisa di antara 46 dan 130 menit. ${ART_ID}`,
          alt: "Peta dunia 46 negara. Pilihan pertama, harga cappuccino dalam pound: Indonesia termurah sekitar 1,2 pound, Swiss sekitar 5,2. Pilihan kedua, menit kerja barista untuk satu gelas: Australia 10, Italia 12, Swiss 14, Inggris 17, Amerika Serikat 18, Jepang 30, Malaysia 67, Indonesia 78, Filipina 111, Vietnam 162, India 172.",
        },
      },
    },
    en: {
      viz: {
        [CAPPU_TWO]: {
          kind: "map",
          map: "cappuccino",
          title: "One map, two ways to count: in pounds Indonesia's cappuccino is the cheapest, in a barista's minutes of work it is among the dearest.",
          caption: `46 countries with at least five cafés in the Cappuccino Index (James Hoffmann's viewer survey 2025, via TidyTuesday). Price is each country's median in pounds. Minutes of work follow Hoffmann: total price divided by total hourly wage, times 60. Indonesia has only 8 cafés, so its figure could lie anywhere from 46 to 130 minutes. ${ART_EN}`,
          alt: "A world map of 46 countries. First view, cappuccino price in pounds: Indonesia cheapest at about £1.20, Switzerland about £5.20. Second view, a barista's minutes of work for one cup: Australia 10, Italy 12, Switzerland 14, UK 17, US 18, Japan 30, Malaysia 67, Indonesia 78, Philippines 111, Vietnam 162, India 172.",
        },
      },
    },
  },
  "campak-kembali-karena-anak-yang-terlewat-saat-pandemi": {
    id: {
      viz: {
        [MEASLES_SEA]: {
          kind: "map",
          map: "measles",
          title: "Putar tahunnya: campak hampir hilang dari seluruh kawasan pada 2021, lalu kembali, ke Indonesia lebih dulu.",
          caption: `Warna negara dan ukuran lingkaran menurut kasus campak per 1 juta penduduk, 2015 sampai 2024, dari data provisional WHO lewat TidyTuesday. Angka 2024 masih bisa berubah. Skala warnanya sama untuk semua tahun, jadi tahun-tahun bisa dibandingkan. ${ART_ID}`,
          alt: "Peta Asia Tenggara dengan Indonesia, Filipina, Vietnam, Malaysia dan Thailand yang berubah warna dari 2015 ke 2024. Filipina sangat gelap pada 2019, 437 kasus per 1 juta penduduk. Pada 2021 semua negara hampir kosong, Indonesia 1 per 1 juta. Indonesia naik ke 19 pada 2022 dan 71 pada 2023. Pada 2024 Malaysia 107 dan Thailand 114 per 1 juta.",
        },
      },
    },
    en: {
      viz: {
        [MEASLES_SEA]: {
          kind: "map",
          map: "measles",
          title: "Play the years: measles almost vanished from the whole region in 2021, then came back, to Indonesia first.",
          caption: `Country colour and circle size follow measles cases per million people, 2015 to 2024, from WHO provisional data via TidyTuesday. The 2024 figures can still change. The colour scale is the same for every year, so years can be compared. ${ART_EN}`,
          alt: "A map of Southeast Asia in which Indonesia, the Philippines, Vietnam, Malaysia and Thailand change colour from 2015 to 2024. The Philippines is darkest in 2019, at 437 cases per million. In 2021 every country is nearly empty, Indonesia at 1 per million. Indonesia rises to 19 in 2022 and 71 in 2023. In 2024 Malaysia reaches 107 and Thailand 114 per million.",
        },
      },
    },
  },
};
