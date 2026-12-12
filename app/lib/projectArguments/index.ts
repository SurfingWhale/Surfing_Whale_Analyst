// app/lib/projectArguments/index.ts
// Argumentative rewrites of the public-data studies (13 Dec 2026). Fauzy
// read the studies as flat: each one now opens on a claim someone could
// disagree with, answers the strongest objection with its own data, and ends
// with a stand. Written in Indonesian first, with a hand-written English
// version beside each one (./en).
//
// Since the evening of 12 Dec 2026 most of them are also deepened (./deep,
// ../deepen.ts): longer, with a scrolling story and footnotes. The studies
// written in Indonesian from the start (projectDrafts.ts) get a rewrite here
// only once they are deepened.
//
// Nothing here writes to the database. In /studio → Projects, "Load the
// rewrite" fills the editor and only Fauzy's Save or Update puts it on the site.
import { PART_A } from "./partA";
import { PART_B } from "./partB";
import { PART_C } from "./partC";
import { PART_D } from "./partD";
import { PROJECT_DRAFTS } from "../projectDrafts";
import { DEEPENINGS, deepeningFor } from "./deep";
import { asRewrite, deepenId } from "./deepen";
import type { ArgumentRewrite } from "./types";

export type { ArgumentRewrite } from "./types";

const norm = (s: string) => s.trim().toLowerCase().replace(/[‘’]/g, "'");
const WRITTEN = [...PART_A, ...PART_B, ...PART_C, ...PART_D];

const deepened = WRITTEN.map((r) => {
  const d = deepeningFor(r.short);
  return d ? deepenId(r, d) : r;
});

// Studies first written in Indonesian: their deeper version is built on the
// draft text itself.
const fromDrafts: ArgumentRewrite[] = DEEPENINGS
  .filter((d) => !WRITTEN.some((r) => norm(r.short) === norm(d.short)))
  .flatMap((d) => {
    const draft = PROJECT_DRAFTS.find((x) => norm(x.short) === norm(d.short));
    if (!draft) throw new Error(`deepening for an unknown study: ${d.short}`);
    return [deepenId(asRewrite(draft), d)];
  });

export const ARGUMENT_REWRITES: ArgumentRewrite[] = [...deepened, ...fromDrafts];
