// app/lib/projectArguments/blocks.ts
// Block helpers for the argumentative rewrites, with the same shapes as
// projectDrafts.ts so a block can move between the two unchanged.
import type { Block } from "../writing";

export const p = (text: string): Block => ({ kind: "paragraph", text });
export const h = (text: string): Block => ({ kind: "heading", text });
export const b = (text: string): Block => ({ kind: "bullet", text });
export const q = (text: string): Block => ({ kind: "quote", text });
/** A numbered footnote; the body cites it as [1], [2] … */
export const fn = (text: string): Block => ({ kind: "number", text });
export const img = (url: string, width: number, height: number, text: string, caption: string): Block =>
  ({ kind: "image", url, width, height, text, caption });
export const tbl = (rows: string[]): Block => ({ kind: "table", text: rows.join("\n") });
export const emb = (url: string, text: string, caption: string): Block => ({ kind: "embed", url, text, caption });
