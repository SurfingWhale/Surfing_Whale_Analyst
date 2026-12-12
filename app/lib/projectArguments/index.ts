// app/lib/projectArguments/index.ts
// Argumentative rewrites of the public-data studies (13 Dec 2026). Fauzy
// read the studies as flat: each one now opens on a claim someone could
// disagree with, answers the strongest objection with its own data, and ends
// with a stand. Written in Indonesian first; the site machine-translates
// them to English (app/work/p/[slug] guesses the written language).
//
// Every number is the English draft's own (projectDrafts.ts), in Indonesian
// notation, and every picture is the same file. Nothing here writes to the
// database: in /studio → Projects, "Load the rewrite" fills the editor and
// only Fauzy's Save or Update puts it on the site.
import { PART_A } from "./partA";
import { PART_B } from "./partB";
import { PART_C } from "./partC";
import { PART_D } from "./partD";
import type { ArgumentRewrite } from "./types";

export type { ArgumentRewrite } from "./types";
export const ARGUMENT_REWRITES: ArgumentRewrite[] = [...PART_A, ...PART_B, ...PART_C, ...PART_D];
