// app/lib/openers/types.ts
//
// The moving opening picture of a study, the way an explainer on Vox opens:
// an archive photograph tinted in two colours at the back, the subject cut
// out of it like a paper clipping in front, and a coloured shape between
// them. Each layer moves at its own speed as the page scrolls.
//
// Every photograph is openly licensed (public domain or a Creative Commons
// licence) and credited under the picture, per guides/aturan-menulis-studi.md.
// The files live in public/work/openers/<key>/ and are made from the archive
// photo by a script, not by hand: bg.webp is the photo in grey, cut.webp the
// subject with its paper edge.

/** Two inks and a paper: the photo prints in `ink` on `paper`, the shape is `accent`. */
export interface OpenerPalette {
  paper: string;
  ink: string;
  accent: string;
}

export const PALETTES = {
  tomato: { paper: "#f3e6d3", ink: "#1c2838", accent: "#e5533c" },
  mustard: { paper: "#f2e4c0", ink: "#2b221b", accent: "#e2a524" },
  teal: { paper: "#dfece7", ink: "#0f2d2b", accent: "#2c8c80" },
  blue: { paper: "#e3e9f3", ink: "#121f3e", accent: "#3a6cd6" },
  pink: { paper: "#f5e2df", ink: "#2b1924", accent: "#e0718a" },
  green: { paper: "#e6eed8", ink: "#1c2a14", accent: "#6f9f35" },
  purple: { paper: "#ebe4f2", ink: "#1f1731", accent: "#7a58c6" },
  orange: { paper: "#f6e5d2", ink: "#281b10", accent: "#ee7b26" },
  sky: { paper: "#e2eef4", ink: "#10283a", accent: "#2f9bd0" },
} satisfies Record<string, OpenerPalette>;

export type PaletteName = keyof typeof PALETTES;

/** Where a photo came from, for the credit line under the picture. */
export interface OpenerCredit {
  /** The photographer or maker, as the archive names them. */
  author: string;
  /** Year or date, as the archive gives it. */
  year?: string;
  /** "Public domain", "CC BY-SA 4.0" … */
  license: string;
  /** The file's page on Wikimedia Commons (or the archive). */
  source: string;
}

export interface OpenerCut {
  /** Folder under public/work/openers. */
  key: string;
  /** Pixel size of cut.webp, so the box is reserved before it loads. */
  w: number;
  h: number;
}

export interface OpenerScene {
  /** The background photo: public/work/openers/<bg>/bg.webp. Leave out for a plain paper stage. */
  bg?: string;
  /** Where the background is anchored when it is cropped (CSS object-position). */
  bgPos?: string;
  /** The clipping in front. */
  cut: OpenerCut;
  /** A second, smaller clipping on the other side. */
  cut2?: OpenerCut;
  palette: PaletteName;
  /** Which side the main clipping stands on. */
  side: "left" | "right" | "center";
  /** The coloured shape behind the clipping. */
  shape: "circle" | "sun" | "bars" | "stripe" | "arch";
  /** A date or number on a strip of tape. Kept to digits so it needs no translation. */
  tag?: string;
  /** Describes the clipping for a screen reader, in each language. */
  alt: { en: string; id: string };
  credits: OpenerCredit[];
}

/** Author name for archive photos whose photographer is not recorded. */
export const UNKNOWN = "Unknown photographer";
