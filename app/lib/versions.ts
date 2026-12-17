// app/lib/versions.ts
// Earlier versions of a study (PRD M3, 17 Dec 2026). Each save that changes
// the body keeps the one before it, so a bad edit, an import over the top or
// a wrong "Use all" can be undone from the studio. Kept in the translations
// column under "history", like the author's notes, so no new column is
// needed. Only the studio reads it; the public page never does.
import type { Block } from "./writing";

export interface Version {
  /** When this version was replaced, ISO. */
  at: string;
  title: string;
  claim: string;
  words: number;
  blocks: Block[];
}

/** How many earlier versions are kept. A row holds them all, so few. */
export const KEEP = 8;

const isBlock = (b: unknown): b is Block =>
  Boolean(b) && typeof b === "object" && typeof (b as Block).kind === "string" && typeof (b as Block).text === "string";

export function historyOf(raw: unknown): Version[] {
  if (!raw || typeof raw !== "object") return [];
  const list = (raw as Record<string, unknown>).history;
  if (!Array.isArray(list)) return [];
  return list
    .filter((v) => v && typeof v === "object" && Array.isArray((v as Version).blocks))
    .map((v) => {
      const o = v as Version;
      return {
        at: String(o.at ?? ""),
        title: String(o.title ?? ""),
        claim: String(o.claim ?? ""),
        words: Number(o.words) || 0,
        blocks: o.blocks.filter(isBlock),
      };
    })
    .slice(0, KEEP);
}

const sameBody = (a: Block[], b: Block[]) =>
  a.length === b.length &&
  a.every((x, i) => x.kind === b[i].kind && x.text === b[i].text && (x.caption ?? "") === (b[i].caption ?? "") && (x.url ?? "") === (b[i].url ?? ""));

/**
 * The history after a save: the version being replaced goes on top when the
 * body, title or claim changed. An empty body is not worth keeping.
 */
export function nextHistory(
  before: { title: string; claim: string; blocks: Block[]; words: number } | null,
  after: { title: string; claim: string; blocks: Block[] },
  history: Version[],
  now = new Date().toISOString()
): Version[] {
  if (!before || !before.blocks.some((b) => b.text.trim() || b.url)) return history;
  if (before.title === after.title && before.claim === after.claim && sameBody(before.blocks, after.blocks)) return history;
  return [{ at: now, title: before.title, claim: before.claim, words: before.words, blocks: before.blocks }, ...history].slice(0, KEEP);
}

const key = (b: Block) => `${b.kind}\u0000${b.text.trim()}\u0000${b.caption ?? ""}\u0000${b.url ?? ""}`;

/**
 * What changed between an old version and the body now, block by block:
 * matched by id where both have one, else by content.
 */
export function diff(old: Block[], now: Block[]): { removed: Block[]; added: Block[]; changed: { from: Block; to: Block }[] } {
  const byId = new Map(now.filter((b) => b.id).map((b) => [b.id as string, b]));
  const nowKeys = new Map<string, number>();
  for (const b of now) nowKeys.set(key(b), (nowKeys.get(key(b)) ?? 0) + 1);
  const removed: Block[] = [];
  const changed: { from: Block; to: Block }[] = [];
  const used = new Set<Block>();
  for (const b of old) {
    const k = key(b);
    if ((nowKeys.get(k) ?? 0) > 0) {
      nowKeys.set(k, (nowKeys.get(k) ?? 0) - 1);
      const twin = now.find((x) => !used.has(x) && key(x) === k);
      if (twin) used.add(twin);
      continue;
    }
    const same = b.id ? byId.get(b.id) : undefined;
    if (same && !used.has(same)) {
      changed.push({ from: b, to: same });
      used.add(same);
    } else removed.push(b);
  }
  const added = now.filter((b) => !used.has(b) && (b.text.trim() || b.url));
  return { removed: removed.filter((b) => b.text.trim() || b.url), added, changed };
}
