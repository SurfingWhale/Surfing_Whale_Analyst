// app/lib/reading/drawBlock.ts
//
// "Draw the line first", written in the studio (research, 17 Dec 2026: NYT
// Upshot's "You Draw It", Nathan Yau). An image block in a study can carry a
// guess: the reader sees the start of a line, draws the rest, and only then
// sees the real line and the chart under it. Until now a guess like this
// lived in code (extras.ts); this keeps it with the picture, in Studio, so
// it travels with the study and needs no deploy.
//
// The numbers are typed by hand as "x value" lines. They must be the same
// numbers the chart under it is drawn from; the guess reveals them as fact.
import type { DrawGuess, Unit } from "./types";

export interface BlockDraw {
  /** Asked before the line: what to draw, and from when. */
  question: string;
  /** One point per line: "1990 226". The x is usually a year. */
  data: string;
  /** The line is shown up to and including this x; the reader draws the rest. */
  until: number;
  unit: Unit;
  /** What the line is, in a few words ("Average finishing time"). */
  label: string;
  /** Said after the reveal: what the real line did, with its numbers. */
  explain: string;
  /** The axis, when the automatic one would give the answer away. */
  yMin?: number;
  yMax?: number;
}

/** The units the studio offers, with how each one reads. */
export const DRAW_UNITS: { unit: Unit; label: string }[] = [
  { unit: "num0", label: "Whole number (12,507)" },
  { unit: "dec1", label: "One decimal (3.5)" },
  { unit: "pct", label: "Percent, one decimal (12.5%)" },
  { unit: "pct0", label: "Percent, whole (12%)" },
  { unit: "rupiah", label: "Rupiah (Rp 25,000)" },
  { unit: "usd", label: "US dollars" },
  { unit: "minutes", label: "Minutes, shown as hours (3h 46m)" },
  { unit: "hours", label: "Hours" },
  { unit: "years", label: "Years (4.5 years)" },
  { unit: "times", label: "Times (4.0×)" },
];

const UNITS = new Set<string>(DRAW_UNITS.map((u) => u.unit));

/** A number as typed: "226", "3.5", "3,5" (a comma alone as the decimal), "12,507" or "12.507" as thousands. */
export function readNumber(raw: string): number | null {
  let t = raw.trim().replace(/\s/g, "");
  if (!t) return null;
  if (/^-?\d{1,3}([.,]\d{3})+$/.test(t)) t = t.replace(/[.,]/g, "");
  else if (/^-?\d+,\d+$/.test(t)) t = t.replace(",", ".");
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** The points in the typed data, sorted by x; lines that do not read are skipped. */
export function drawPoints(data: string): [number, number][] {
  const out: [number, number][] = [];
  for (const line of data.split(/\r?\n/)) {
    const parts = line.trim().split(/\s*[\t;|]\s*|\s+|,\s+/).filter(Boolean);
    if (parts.length < 2) continue;
    const x = readNumber(parts[0]);
    const v = readNumber(parts[parts.length - 1]);
    if (x === null || v === null) continue;
    out.push([x, v]);
  }
  const seen = new Set<number>();
  return out.sort((a, b) => a[0] - b[0]).filter(([x]) => (seen.has(x) ? false : (seen.add(x), true)));
}

/** What is still missing before the guess can be shown, in the studio's words. Empty when ready. */
export function drawProblems(d: BlockDraw): string[] {
  const pts = drawPoints(d.data);
  const out: string[] = [];
  if (!d.question.trim()) out.push("Write the question the reader answers by drawing.");
  if (pts.length < 4) out.push("Type at least four points, one per line: year, then value.");
  const before = pts.filter((p) => p[0] <= d.until).length;
  const after = pts.filter((p) => p[0] > d.until).length;
  if (pts.length >= 4 && before < 1) out.push("Show at least one point before the reader starts drawing.");
  if (pts.length >= 4 && after < 2) out.push("Leave at least two points after the given part for the reader to draw.");
  if (!d.explain.trim()) out.push("Say what the real line did, with its numbers.");
  if (d.yMin !== undefined && d.yMax !== undefined && d.yMin >= d.yMax) out.push("The axis bottom has to be below its top.");
  return out;
}

/**
 * The axis: the data's range with room above and below, so the answer is not
 * pinned to an edge, and from zero when the data is all above zero and close
 * enough to it that a cut axis would exaggerate the change.
 */
function axis(pts: [number, number][]): [number, number] {
  const ys = pts.map((p) => p[1]);
  const lo = Math.min(...ys), hi = Math.max(...ys);
  const pad = (hi - lo || Math.abs(hi) || 1) * 0.35;
  let a = lo - pad, b = hi + pad;
  if (lo >= 0 && (a < 0 || lo < hi * 0.5)) a = 0;
  return [a, b];
}

/** The guess the page draws, or null when the block's guess is not ready. */
export function drawGuess(d: BlockDraw | undefined): DrawGuess | null {
  if (!d || drawProblems(d).length) return null;
  const points = drawPoints(d.data);
  const [a, b] = axis(points);
  return {
    kind: "draw",
    question: d.question.trim(),
    points,
    knownUntil: d.until,
    yMin: d.yMin ?? a,
    yMax: d.yMax ?? b,
    unit: d.unit,
    label: d.label.trim(),
    explain: d.explain.trim(),
  };
}

/** The guess as the server keeps it: known fields only, each cut to size. */
export function cleanDraw(raw: unknown): BlockDraw | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const o = raw as Record<string, unknown>;
  const s = (v: unknown, max: number) => String(v ?? "").slice(0, max);
  const n = (v: unknown) => (v === "" || v === null || v === undefined ? undefined : Number.isFinite(Number(v)) ? Number(v) : undefined);
  const until = n(o.until);
  const d: BlockDraw = {
    question: s(o.question, 400),
    data: s(o.data, 4000),
    until: until ?? 0,
    unit: (UNITS.has(String(o.unit)) ? o.unit : "num0") as Unit,
    label: s(o.label, 80),
    explain: s(o.explain, 600),
    ...(n(o.yMin) !== undefined ? { yMin: n(o.yMin) } : {}),
    ...(n(o.yMax) !== undefined ? { yMax: n(o.yMax) } : {}),
  };
  // A guess left completely empty is no guess.
  return d.question.trim() || d.data.trim() || d.explain.trim() ? d : undefined;
}
