// app/lib/reading/blocks.ts
// The reading pieces written as studio blocks (PRD Phase 3, 17 Dec 2026),
// read back into the specs the reading components already take. Each block
// keeps its content as plain lines of text so it translates the way a
// paragraph does; this file is where those lines become a chart, a guess or
// "How sure I am". Nothing here is trusted beyond what it parses: a line that
// does not read is skipped, and a block that leaves nothing behind is null.
import type { Block } from "@/app/lib/writing";
import type { LineChartSpec, SliderGuess, Sure, Unit } from "./types";
import { DRAW_UNITS, readNumber } from "./drawBlock";
import { INK } from "./format";

const UNITS = new Set<string>(DRAW_UNITS.map((u) => u.unit));
export const unitOf = (raw: unknown): Unit => (UNITS.has(String(raw)) ? (raw as Unit) : "num0");

/** "a | b | c" → ["a", "b", "c"]. */
const cells = (line: string) =>
  line.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());

const COLOURS = [INK.point, INK.second, INK.green, INK.greyDark];

/**
 * A chart block's table: the first line names the columns (the first is the
 * x, usually the year), every line after is one x and its values.
 *
 *   Year | Indonesia | Malaysia
 *   2010 | 2.5 | 2.1
 */
export function chartSpec(block: Block): LineChartSpec | null {
  const lines = block.text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  if (lines.length < 3) return null;
  const [head, ...rows] = lines.map(cells);
  const names = head.slice(1).filter(Boolean);
  if (!names.length) return null;
  const series = names.map((label, k) => {
    const points: [number, number][] = [];
    for (const r of rows) {
      const x = readNumber(r[0] ?? "");
      const y = readNumber(r[k + 1] ?? "");
      if (x !== null && y !== null) points.push([x, y]);
    }
    points.sort((a, b) => a[0] - b[0]);
    return { key: `s${k}`, label, color: COLOURS[k % COLOURS.length], points };
  }).filter((s) => s.points.length >= 2);
  if (!series.length) return null;
  const focus = block.focus ? series.find((s) => s.label === block.focus)?.key : undefined;
  const title = block.caption?.trim() || names.join(", ");
  const xs = series.flatMap((s) => s.points.map((p) => p[0]));
  return {
    title,
    alt: `${title}. ${series
      .map((s) => `${s.label}: ${s.points[0][1]} in ${s.points[0][0]}, ${s.points[s.points.length - 1][1]} in ${s.points[s.points.length - 1][0]}`)
      .join("; ")}.`,
    series,
    unit: unitOf(block.unit),
    marks: [Math.min(...xs), Math.max(...xs)],
    ...(focus ? { focus } : {}),
  };
}

/** A guess block as the slider the reading component draws. */
export function guessOf(block: Block): SliderGuess | null {
  const g = block.guess;
  const question = block.text.trim();
  if (!g || !question) return null;
  const { min, max, answer } = g;
  if (![min, max, answer].every(Number.isFinite) || max <= min || answer < min || answer > max) return null;
  const step = g.step > 0 ? g.step : Math.max((max - min) / 100, 0.1);
  return {
    kind: "slider",
    question,
    min,
    max,
    step,
    start: Number(((min + max) / 2).toFixed(6)),
    answer,
    unit: unitOf(block.unit),
    near: (max - min) / 10,
    explain: block.caption?.trim() ?? "",
  };
}

const SURE_KEYS: [keyof Omit<Sure, "test">, RegExp][] = [
  ["solid", /^(solid|yakin|pasti)\s*:/i],
  ["careful", /^(careful|hati-hati|hati hati)\s*:/i],
  ["hunch", /^(hunch|dugaan|firasat)\s*:/i],
];
const SURE_TEST = /^(test|uji)\s*:/i;

/** "How sure I am" from lines that start solid:, careful:, hunch: or test:. */
export function sureOf(text: string): Sure | null {
  const sure: Sure = { solid: [], careful: [], hunch: [], test: "" };
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (SURE_TEST.test(line)) { sure.test = line.replace(SURE_TEST, "").trim(); continue; }
    const hit = SURE_KEYS.find(([, re]) => re.test(line));
    if (hit) sure[hit[0]].push(line.replace(hit[1], "").trim());
  }
  return sure.solid.length || sure.careful.length || sure.hunch.length ? sure : null;
}

/** An https link, or nothing. */
export function httpsOnly(raw: unknown): string {
  const s = String(raw ?? "").trim();
  try {
    const u = new URL(s);
    return u.protocol === "https:" ? u.toString() : "";
  } catch {
    return "";
  }
}

// ── Inline marks (E5) ───────────────────────────────────────────────────────
// **bold**, *italic*, [words](https://…) and [^1] for the first footnote.
// Kept to the marks Markdown already uses, so a paragraph pasted from a
// draft keeps them and a translator leaves them alone.

export type Mark = { text: string; bold?: boolean; italic?: boolean; href?: string; note?: number };

const TOKEN = /\*\*([^*]+)\*\*|\*([^*\s][^*]*)\*|\[([^\]]+)\]\((https:\/\/[^)\s]+)\)|\[\^(\d{1,2})\]/g;

/** Whether a line carries any marks at all; most do not. */
export const hasMarks = (text: string) =>
  /[*[]/.test(text) && marks(text).some((m) => m.bold || m.italic || m.href || m.note);

export function marks(text: string): Mark[] {
  const out: Mark[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push({ text: text.slice(last, at) });
    if (m[1] !== undefined) out.push({ text: m[1], bold: true });
    else if (m[2] !== undefined) out.push({ text: m[2], italic: true });
    else if (m[3] !== undefined) out.push({ text: m[3], href: m[4] });
    else if (m[5] !== undefined) out.push({ text: "", note: Number(m[5]) });
    last = at + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last) });
  return out;
}

/** The marks taken out, for a word count, a summary or a check. */
export const plain = (text: string) =>
  marks(text).map((m) => m.text).join("");
