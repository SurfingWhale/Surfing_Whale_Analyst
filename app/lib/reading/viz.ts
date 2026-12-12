// app/lib/reading/viz.ts
//
// Interactive views hung after a study's picture, by slug, language and
// picture URL. Kept apart from extras.ts so the views and the stories can
// grow without touching each other; readingFor() merges the two.
import type { ReadingConfig } from "./types";

const PLANTS_REGION = "/work/power-plants/capacity-by-region.png";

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
};
