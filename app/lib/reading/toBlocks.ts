// app/lib/reading/toBlocks.ts
// PRD M1: the pieces of a study that still live in code (extras.ts) turned
// into studio blocks, so the whole article can be edited in one place. Only
// the pieces a block can hold without losing anything are moved: a slider
// guess, a big number, a pull quote, "How sure I am", and a plain line chart
// (one with no notes or reference line written on it). Scrolling stories,
// scenes and hand-drawn views stay in code and are listed as such.
//
// The page knows a piece has moved by where its block sits (ownedExtras), so
// moving one never shows it twice, and nothing in code has to change.
import type { Block } from "@/app/lib/writing";
import type { LineChartSpec, ReadingExtras } from "./types";

const LIMITS = /^(apa yang |yang )?tidak bisa dijawab|^what this data can|^metode(,| dan)|^method(,| and)/i;

const n = (v: number) => String(Number(v.toFixed(6)));

/** A chart spec as the table a chart block holds; null when it would lose something. */
function chartTable(spec: LineChartSpec): { text: string; focus?: string } | null {
  if (spec.notes?.length || spec.ref || spec.yMin !== undefined || spec.yMax !== undefined || spec.dots) return null;
  const xs = [...new Set(spec.series.flatMap((s) => s.points.map((p) => p[0])))].sort((a, b) => a - b);
  const head = ["Year", ...spec.series.map((s) => s.label.replace(/\|/g, "/"))].join(" | ");
  const rows = xs.map((x) => [n(x), ...spec.series.map((s) => {
    const p = s.points.find((q) => q[0] === x);
    return p ? n(p[1]) : "";
  })].join(" | "));
  const focus = spec.focus ? spec.series.find((s) => s.key === spec.focus)?.label : undefined;
  return { text: [head, ...rows].join("\n"), ...(focus ? { focus } : {}) };
}

export interface Moved {
  blocks: Block[];
  /** What was moved, in a few words each. */
  moved: string[];
  /** What stays in code, in a few words each. */
  left: string[];
}

export function extrasToBlocks(blocks: Block[], extras: ReadingExtras | undefined): Moved {
  const moved: string[] = [];
  const left: string[] = [];
  if (!extras) return { blocks, moved, left };
  // Written in code by Claude, so marked as Claude's, unread (PRD A1).
  const mine = { by: "claude" as const };
  const out: Block[] = [];
  const owned = ownedExtras(blocks);
  for (const b of blocks) {
    const url = b.kind === "image" ? b.url ?? "" : "";
    if (!url) { out.push(b); continue; }
    const guess = extras.guess?.[url];
    if (guess?.kind === "slider" && !owned.guess.has(url) && !b.draw) {
      out.push({
        ...mine, kind: "guess", text: guess.question, caption: guess.explain, unit: guess.unit,
        guess: { min: guess.min, max: guess.max, step: guess.step, answer: guess.answer },
      });
      moved.push(`Guess: ${guess.question.slice(0, 60)}`);
    } else if (guess) left.push(`Draw-the-line guess before ${short(url)}`);

    const chart = extras.chart?.[url];
    const table = chart ? chartTable(chart) : null;
    if (chart && table) {
      out.push({ ...mine, kind: "chart", text: table.text, caption: chart.title, unit: chart.unit, ...(table.focus ? { focus: table.focus } : {}) });
      moved.push(`Chart: ${chart.title.slice(0, 60)}`);
    } else {
      out.push(b);
      if (chart) left.push(`Chart with notes on it: ${chart.title.slice(0, 50)}`);
    }

    const stat = extras.stat?.[url];
    if (stat && !owned.stat.has(url)) {
      out.push({ ...mine, kind: "stat", text: stat.value, caption: stat.note ? `${stat.label} (${stat.note})` : stat.label });
      moved.push(`Big number: ${stat.value}`);
    }
    const pull = extras.pull?.[url];
    if (pull && !owned.pull.has(url)) {
      out.push({ ...mine, kind: "pull", text: pull });
      moved.push(`Pull quote: ${pull.slice(0, 60)}`);
    }
    if (extras.scrolly?.[url]) left.push(`Scrolling chart at ${short(url)}`);
    if (extras.story?.[url]) left.push(`Scrolling story after ${short(url)}`);
    if (extras.viz?.[url]) left.push(`Interactive view after ${short(url)}`);
    if (extras.scene?.[url]) left.push(`Scene before ${short(url)}`);
  }
  if (extras.sure && !out.some((b) => b.kind === "sure")) {
    const s = extras.sure;
    const text = [
      ...s.solid.map((l) => `solid: ${l}`),
      ...s.careful.map((l) => `careful: ${l}`),
      ...s.hunch.map((l) => `hunch: ${l}`),
      ...(s.test ? [`test: ${s.test}`] : []),
    ].join("\n");
    const at = out.findIndex((b) => b.kind === "heading" && LIMITS.test(b.text));
    out.splice(at >= 0 ? at : out.length, 0, { ...mine, kind: "sure", text });
    moved.push("How sure I am");
  }
  if (extras.after && Object.keys(extras.after).length) left.push("Interactive views after paragraphs");
  if (extras.summary) left.push("The summary box at the top");
  return { blocks: out, moved, left };
}

const short = (url: string) => url.split("/").pop()?.slice(0, 40) ?? url;

/**
 * Which pictures' code pieces the study now holds as blocks of its own: a
 * guess block right before the picture, a big number or pull quote within
 * the two blocks after it. The page skips those pieces in code.
 */
export function ownedExtras(blocks: Block[]) {
  const guess = new Set<string>();
  const stat = new Set<string>();
  const pull = new Set<string>();
  blocks.forEach((b, i) => {
    if (b.kind !== "image" || !b.url) return;
    if (blocks[i - 1]?.kind === "guess") guess.add(b.url);
    const next = blocks.slice(i + 1, i + 3);
    if (next.some((x) => x.kind === "stat")) stat.add(b.url);
    if (next.some((x) => x.kind === "pull")) pull.add(b.url);
  });
  return { guess, stat, pull };
}
