// app/lib/projectArguments/deepen.ts
//
// The deeper versions of the published studies (Fauzy, 12 Dec 2026: the
// published articles felt short, with no visual story). A deepening adds
// whole sections to a study that already exists, in Indonesian and English
// side by side, so the two versions always have the same sections in the
// same order and the English one keeps showing next to the Indonesian.
//
// A section is placed before the study's n-th heading (counted from 0, the
// same in both languages). Footnotes are added under the study's own
// footnote heading, after its existing numbered notes, or under a new
// heading at the end. `edits` put footnote
// markers or a corrected sentence into the existing text, by exact match:
// a sentence that is not found throws at build time, so a quiet miss cannot
// reach the site.
//
// Nothing here writes to the database. "Load the rewrite" in /studio fills
// the editor with the deeper Indonesian version; Fauzy's Update publishes it.
import type { Block } from "../writing";
import type { MadeRow } from "../projects";
import type { ArgumentRewrite } from "./types";

type Pair<T> = { id: T; en: T };

export interface Insert {
  /** Placed before this heading (0 = the first). Past the last heading = at the end, before the footnotes. */
  before: number;
  id: Block[];
  en: Block[];
}

export interface Deepening {
  /** The study's short name, as the studio row has it. */
  short: string;
  title?: Pair<string>;
  claim?: Pair<string>;
  inserts: Insert[];
  /** Exact replacements in the existing text, [from, to]. */
  edits?: Pair<[string, string][]>;
  /** New numbered footnotes, in order, continuing the study's own numbering. */
  notes?: Pair<string[]>;
  /** Extra rows for the "made" table (e.g. a new dataset). */
  made?: Pair<MadeRow[]>;
}

interface Doc {
  title: string;
  claim: string;
  blocks: Block[];
  made: MadeRow[];
}

const NOTE_HEAD: Record<"id" | "en", RegExp> = {
  id: /^catatan kaki/i,
  en: /^(footnotes|notes and sources)/i,
};
const NEW_NOTE_HEAD = { id: "Catatan kaki dan sumber", en: "Footnotes and sources" };

function apply<T extends Doc>(base: T, d: Deepening, lang: "id" | "en"): T {
  let blocks = base.blocks.map((b) => ({ ...b }));

  for (const [from, to] of d.edits?.[lang] ?? []) {
    let hit = 0;
    blocks = blocks.map((b) => {
      for (const key of ["text", "caption"] as const) {
        const v = b[key];
        if (typeof v === "string" && v.includes(from)) {
          hit++;
          return { ...b, [key]: v.replace(from, to) };
        }
      }
      return b;
    });
    if (hit !== 1) throw new Error(`deepen ${d.short} (${lang}): edit matched ${hit} blocks: ${from.slice(0, 60)}`);
  }

  // Footnotes first, so heading numbers in `inserts` refer to the original.
  const notes = d.notes?.[lang] ?? [];
  const noteAt = blocks.findIndex((b) => b.kind === "heading" && NOTE_HEAD[lang].test(b.text ?? ""));

  // Insert sections from the last to the first, so earlier positions hold.
  const headAt = blocks.map((b, i) => (b.kind === "heading" ? i : -1)).filter((i) => i >= 0);
  const end = noteAt >= 0 ? noteAt : blocks.length;
  const sorted = [...d.inserts].sort((a, b) => b.before - a.before);
  for (const ins of sorted) {
    const at = ins.before < headAt.length ? headAt[ins.before] : end;
    blocks.splice(Math.min(at, end), 0, ...ins[lang]);
  }

  if (notes.length) {
    let nAt = blocks.findIndex((b) => b.kind === "heading" && NOTE_HEAD[lang].test(b.text ?? ""));
    // No footnote heading, but numbered notes under another one (often
    // "Metode, sumber dan batasan"): continue that list, so the numbers in
    // the text keep matching.
    if (nAt < 0) {
      for (let i = blocks.length - 1; i >= 0; i--) {
        if (blocks[i].kind !== "number") continue;
        for (let j = i; j >= 0; j--) if (blocks[j].kind === "heading") { nAt = j; break; }
        break;
      }
    }
    const fn = notes.map((text): Block => ({ kind: "number", text }));
    if (nAt >= 0) {
      let last = nAt;
      for (let i = nAt + 1; i < blocks.length && blocks[i].kind !== "heading"; i++) if (blocks[i].kind === "number") last = i;
      blocks.splice(last + 1, 0, ...fn);
    } else {
      blocks.push({ kind: "heading", text: NEW_NOTE_HEAD[lang] }, ...fn);
    }
  }

  return {
    ...base,
    title: d.title?.[lang] ?? base.title,
    claim: d.claim?.[lang] ?? base.claim,
    made: [...base.made, ...(d.made?.[lang] ?? [])],
    blocks,
  };
}

export const deepenId = <T extends Doc>(base: T, d: Deepening): T => apply(base, d, "id");
export const deepenEn = <T extends Doc>(base: T, d: Deepening): T => apply(base, d, "en");

/** An Indonesian study from projectDrafts.ts, as a rewrite to load. */
export const asRewrite = (draft: ArgumentRewrite): ArgumentRewrite => ({
  short: draft.short, title: draft.title, kicker: draft.kicker, claim: draft.claim,
  method: draft.method, facts: draft.facts, made: draft.made, blocks: draft.blocks,
});
