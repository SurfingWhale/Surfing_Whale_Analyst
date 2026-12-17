// app/lib/reading/cards.ts
//
// The two full-width pieces written as studio blocks (17 Dec 2026): the
// quote section (a `quote` block's `band`) and the parallax card (a
// `parallax` block's `card`). This file is shared by the studio, the save
// route and the page, so the three agree on what a band or a card may hold.
// Nothing here trusts what it is given: an unknown value becomes the default.
import type { Block, CardCredit, ParallaxSpec, QuoteBand } from "@/app/lib/writing";
import { PALETTES, type PaletteName } from "@/app/lib/openers/types";

export const BAND_TONES = ["night", "paper", "lime", "sky"] as const;
export const CARD_SHAPES = ["sun", "circle", "arch", "bars", "stripe", "none"] as const;
export const CARD_CLIPS = ["arch", "circle", "square"] as const;
export const CARD_SIDES = ["left", "right", "center"] as const;
export const PALETTE_NAMES = Object.keys(PALETTES) as PaletteName[];

const pick = <T extends string>(all: readonly T[], v: unknown): T | undefined =>
  all.includes(v as T) ? (v as T) : undefined;

/** The defaults a new card starts with, so a picked photo is a card at once. */
export const CARD_DEFAULTS: Required<Pick<ParallaxSpec, "clip" | "shape" | "palette" | "side">> = {
  clip: "arch",
  shape: "sun",
  palette: "sky",
  side: "left",
};

/** A band with only the values that differ from the default kept. */
export function cleanBand(raw: unknown): QuoteBand | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const o = raw as Record<string, unknown>;
  const tone = pick(BAND_TONES, o.tone);
  const split = o.split === "none" ? "none" : undefined;
  const size = o.size === "m" ? "m" : undefined;
  const band: QuoteBand = {
    ...(tone && tone !== "night" ? { tone } : {}),
    ...(split ? { split } : {}),
    ...(size ? { size } : {}),
  };
  return Object.keys(band).length ? band : undefined;
}

/**
 * The licences a card may carry: public domain or a Creative Commons
 * licence that allows reuse with credit. Returns the licence written the
 * one way the page shows it, or "" for anything else (NC, ND, "all rights
 * reserved", unknown).
 */
export function openLicense(raw: unknown): string {
  const s = String(raw ?? "").trim();
  if (!s) return "";
  const l = s.toLowerCase().replace(/[_\s]+/g, " ");
  if (/^(public domain|pd|pdm|public domain mark|no known copyright restrictions|pd-[a-z0-9-]+)( .*)?$/.test(l)) return "Public domain";
  if (/^cc ?0( .*)?$/.test(l) || l === "cc zero") return "CC0";
  if (/\b(nc|nd)\b/.test(l.replace(/-/g, " "))) return "";
  const m = l.match(/^cc[ -]by(?:[ -](sa))?(?:[ -]?(\d(?:\.\d)?))?/);
  if (!m) return "";
  return `CC BY${m[1] ? "-SA" : ""}${m[2] ? ` ${m[2]}` : ""}`;
}

const https = (raw: unknown): string => {
  const s = String(raw ?? "").trim();
  try {
    const u = new URL(s);
    return u.protocol === "https:" ? u.toString() : "";
  } catch {
    return "";
  }
};

const words = (raw: unknown, max: number) =>
  String(raw ?? "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, max);

export function cleanCredit(raw: unknown): CardCredit | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const o = raw as Record<string, unknown>;
  const license = openLicense(o.license);
  const source = https(o.source);
  const author = words(o.author, 120);
  if (!license || !source) return undefined;
  const year = words(o.year, 20);
  const via = words(o.via, 60);
  return { author: author || "Unknown", license, source, ...(year ? { year } : {}), ...(via ? { via } : {}) };
}

/**
 * A card with its own image checked by `image` (the route passes siteImage
 * with the bucket check). The credit is required: a card without an openly
 * licensed, credited photo is not kept.
 */
export function cleanCard(raw: unknown, image: (u: unknown) => string): ParallaxSpec | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const o = raw as Record<string, unknown>;
  const credit = cleanCredit(o.credit);
  if (!credit) return undefined;
  const c = (o.cut ?? null) as Record<string, unknown> | null;
  const cutUrl = c ? image(c.url) : "";
  const cw = Number(c?.width);
  const ch = Number(c?.height);
  const cut = cutUrl && cw > 0 && ch > 0 ? { url: cutUrl, width: Math.round(cw), height: Math.round(ch) } : undefined;
  const tag = String(o.tag ?? "").replace(/[^0-9\-–/. ]/g, "").trim().slice(0, 12);
  const pos = String(o.pos ?? "").trim();
  return {
    credit,
    clip: pick(CARD_CLIPS, o.clip) ?? CARD_DEFAULTS.clip,
    shape: pick(CARD_SHAPES, o.shape) ?? CARD_DEFAULTS.shape,
    palette: pick(PALETTE_NAMES, o.palette) ?? CARD_DEFAULTS.palette,
    side: pick(CARD_SIDES, o.side) ?? CARD_DEFAULTS.side,
    ...(cut ? { cut } : {}),
    ...(tag ? { tag } : {}),
    ...(/^\d{1,3}% \d{1,3}%$/.test(pos) ? { pos } : {}),
  };
}

/** The card's palette, falling back to the default. */
export const paletteOf = (card?: ParallaxSpec) =>
  PALETTES[(pick(PALETTE_NAMES, card?.palette) ?? CARD_DEFAULTS.palette) as PaletteName];

/** The credit as one line of text, the way the opener credits its photos. */
export function creditText(c: CardCredit, lang: "en" | "id"): { lead: string; who: string; licence: string; via: string } {
  const pd = /^public domain$/i.test(c.license);
  return {
    lead: lang === "id" ? "Foto" : "Photo",
    who: `${/^unknown$/i.test(c.author) ? (lang === "id" ? "fotografer tak dikenal" : "unknown photographer") : c.author}${c.year ? `, ${c.year}` : ""}`,
    licence: pd ? (lang === "id" ? "domain publik" : "public domain") : c.license,
    via: c.via ? `${lang === "id" ? "lewat" : "via"} ${c.via}` : "",
  };
}

/** Whether a parallax block is ready to show: a photo and a credited licence. */
export const cardReady = (b: Block) => b.kind === "parallax" && Boolean(b.url) && Boolean(b.card?.credit);

/** A new set of looks for the generator's Shuffle, keeping the photo and credit. */
export function shuffled(card: ParallaxSpec, rand: () => number = Math.random): ParallaxSpec {
  const one = <T,>(all: readonly T[], not?: T): T => {
    const pool = all.filter((x) => x !== not);
    return pool[Math.floor(rand() * pool.length)] ?? all[0];
  };
  return {
    ...card,
    palette: one(PALETTE_NAMES, card.palette as PaletteName),
    shape: one(CARD_SHAPES.filter((s) => s !== "none"), card.shape),
    side: one(["left", "right"] as const, card.side === "center" ? undefined : card.side),
    ...(card.cut ? {} : { clip: one(CARD_CLIPS, card.clip) }),
  };
}
