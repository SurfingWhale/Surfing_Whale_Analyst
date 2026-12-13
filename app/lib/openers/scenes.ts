// app/lib/openers/scenes.ts
//
// One opening picture per study, by slug. The photos and their credits are
// checked on their Wikimedia Commons pages; every one is public domain or
// under a Creative Commons licence that allows reuse with credit.
import { UNKNOWN } from "./types";
import type { OpenerCredit, OpenerCut, OpenerScene } from "./types";

const cut = (key: string, w: number, h: number): OpenerCut => ({ key, w, h });
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${file}`;
const pd = (author: string, year: string, file: string): OpenerCredit => ({ author, year, license: "Public domain", source: commons(file) });

export const SCENES: Record<string, OpenerScene> = {
  "staying-aboard-the-titanic-the-lifeboat-seats-nobody-took": {
    bg: "titanic-boat",
    cut: cut("titanic-boat", 557, 880),
    palette: "blue",
    side: "right",
    shape: "circle",
    tag: "15.04.1912",
    alt: { en: "A Titanic lifeboat, half full, rowing toward the Carpathia, cut out of a 1912 photograph.", id: "Sekoci Titanic yang setengah penuh mendayung ke arah kapal Carpathia, dipotong dari foto tahun 1912." },
    credits: [pd("Louis M. Ogden", "1912", "Titanic_lifeboat_number_6.jpeg")],
  },
  "the-titanic-and-the-sunk-cost-what-a-ticket-could-and-could-not": {
    bg: "titanic-boat",
    bgPos: "30% 50%",
    cut: cut("titanic-boat", 557, 880),
    palette: "mustard",
    side: "left",
    shape: "sun",
    tag: "1912",
    alt: { en: "A Titanic lifeboat full of survivors, cut out of a 1912 photograph.", id: "Sekoci Titanic berisi penumpang yang selamat, dipotong dari foto tahun 1912." },
    credits: [pd("Louis M. Ogden", "1912", "Titanic_lifeboat_number_6.jpeg")],
  },
  "marathons-got-slower-because-more-of-us-started-running": {
    bg: "dorando",
    bgPos: "50% 30%",
    cut: cut("dorando", 415, 1048),
    palette: "tomato",
    side: "right",
    shape: "bars",
    tag: "London 1908",
    alt: { en: "Dorando Pietri running the 1908 Olympic marathon in London, cut out of an old photograph.", id: "Dorando Pietri berlari di maraton Olimpiade London 1908, dipotong dari foto lama." },
    credits: [pd(UNKNOWN, "1908", "Dorando_Pietri_1908.jpg")],
  },
  "naturalisasi-membeli-satu-anak-tangga-bukan-tiket-ke-piala-dunia": {
    bg: "reims-kick",
    bgPos: "50% 40%",
    cut: cut("reims-kick", 580, 550),
    palette: "green",
    side: "left",
    shape: "circle",
    tag: "Reims 1938",
    alt: { en: "A Dutch East Indies player kicks the ball against Hungary at the 1938 World Cup in Reims.", id: "Pemain Hindia Belanda menendang bola melawan Hongaria di Piala Dunia 1938 di Reims." },
    credits: [pd(UNKNOWN, "1938", "La_Hongrie_face_aux_Indes_néerlandaises_à_Reims,_1938.jpg")],
  },
};
