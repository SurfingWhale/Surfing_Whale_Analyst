// app/lib/openers/index.ts
//
// Which opening picture each study gets, by slug. See types.ts for what a
// scene is. A study not listed here opens with no picture.
//
// PRD V3 (17 Dec 2026): the opener is one still photograph, and only where
// the photograph shows the study's own subject. Most archive photos were
// reused across five or six studies they only loosely fit (a 1908 marathon
// runner on an Everest study), which read as decoration. Those studies now
// open on their header. To give a study its picture back, find a photo of
// its own subject and add its slug here.
import type { OpenerScene } from "./types";
import { SCENES } from "./scenes";

const SPECIFIC = new Set([
  "staying-aboard-the-titanic-the-lifeboat-seats-nobody-took",
  "the-titanic-and-the-sunk-cost-what-a-ticket-could-and-could-not",
  "marathons-got-slower-because-more-of-us-started-running",
  "ledakan-maraton-lebih-ramai-di-formulir-daripada-di-garis-start",
  "penonton-sepak-bola-perempuan-inggris-bukan-sekadar-euforia",
  "anak-perempuan-berhenti-main-catur-lalu-kita-sebut-itu-bakat",
  "the-third-place-economy-what-it-takes-to-keep-a-coffee-shop-open",
]);

export const openerFor = (slug: string): OpenerScene | undefined => (SPECIFIC.has(slug) ? SCENES[slug] : undefined);
