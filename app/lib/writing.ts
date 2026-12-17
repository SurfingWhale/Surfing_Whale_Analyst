// app/lib/writing.ts
// Posts. Blocks are deliberately the handful a piece of writing actually
// needs — the same set Notion gives you before you go looking for a plugin.
// One row per post in surfingwhale_posts (supabase/surfing-whale.sql), the
// blocks as jsonb.
import { dbConfigured, isUuid, table, today, unwrap } from "./db";
import type { BlockDraw } from "./reading/drawBlock";

export { toSlug } from "./db";

export const configured = dbConfigured;

export type BlockKind =
  | "paragraph"
  | "heading"
  | "subheading"
  | "quote"
  | "bullet"
  | "number"
  | "code"
  | "divider"
  | "image"
  // Projects only (app/lib/projects.ts). Posts never accept these — the post
  // route's whitelist drops them — but the type is shared so the one editor
  // in app/studio/BlockEditor.tsx can write both.
  | "table"
  | "embed"
  // PRD Phase 3 (17 Dec 2026): the reading pieces that used to live only in
  // code (app/lib/reading/extras.ts), now written as blocks in the studio.
  // Each keeps its content in `text` (and `caption`) so it translates the
  // same way a paragraph does.
  /** A line chart from a small table typed in the studio (E2). */
  | "chart"
  /** One big number and what it counts (text = the number, caption = the label). */
  | "stat"
  /** One line said large. */
  | "pull"
  /** A source note; [^1] in a paragraph points to the first one (E5). */
  | "footnote"
  /** "How sure I am": lines starting solid:, careful:, hunch:, test:. */
  | "sure"
  /** Guess a number before the answer (text = the question, caption = what
   *  is said after, guess = the slider). */
  | "guess"
  /** The data behind the study (D3): text = its name, url = where it lives,
   *  caption = what it covers and its licence. */
  | "dataset"
  /** The choices the author made, one per line, in their own words (A5). */
  | "decisions"
  /** A layered archive picture that moves as the page scrolls: the photo
   *  printed in two inks at the back, a shape, the subject in front as a
   *  paper clipping, and the photo's credit under it (17 Dec 2026). The
   *  background photo is url/width/height, text is its alt text, and the
   *  rest is in `card`. */
  | "parallax";

/** How a quote section's band looks. Missing means the dark band. */
export interface QuoteBand {
  /** night: dark band, lime second line (the default). paper: the page's
   *  own paper with a hairline. lime: lime band, dark ink. sky: deep blue. */
  tone?: "night" | "paper" | "lime" | "sky";
  /** sentence: the second sentence on its own line in the accent (the
   *  default). none: one colour throughout. */
  split?: "sentence" | "none";
  /** l: as large as it goes (the default). m: a size down, for longer lines. */
  size?: "l" | "m";
}

/** Where a card's archive photo came from, shown under the card. */
export interface CardCredit {
  /** The photographer or maker, as the archive names them. */
  author: string;
  /** Year or date, as the archive gives it. */
  year?: string;
  /** "Public domain", "CC0", "CC BY 4.0", "CC BY-SA 4.0". Nothing else. */
  license: string;
  /** The file's page at the archive. https only. */
  source: string;
  /** Where it was found: "Wikimedia Commons", "Openverse (Smithsonian)" … */
  via?: string;
}

/** The parts of a parallax card besides its background photo. */
export interface ParallaxSpec {
  /** A cut-out of the subject with a see-through background (a PNG or
   *  WebP). Without it, the subject is a paper clipping of the photo. */
  cut?: { url: string; width: number; height: number };
  /** The clipping's outline when there is no cut-out. */
  clip?: "arch" | "circle" | "square";
  /** The coloured shape behind the subject. */
  shape?: "sun" | "circle" | "arch" | "bars" | "stripe" | "none";
  /** A palette name from app/lib/openers/types.ts. */
  palette?: string;
  side?: "left" | "right" | "center";
  /** A date or number on a strip of tape. Digits only, so it needs no translation. */
  tag?: string;
  /** Which part of the photo the clipping shows, as CSS object-position. */
  pos?: string;
  credit?: CardCredit;
}

export interface Block {
  kind: BlockKind;
  /** The words. For an image, its alt text; for a table, its rows as
   *  pipe-separated lines (the first line is the header); for an embed, the
   *  frame's title. */
  text: string;
  /** image: the photo. embed: the live page. */
  url?: string;
  width?: number;
  height?: number;
  /** image, embed: the line under it on the published page. Projects only —
   *  a post's image has alt text and nothing beneath it. */
  caption?: string;
  /** Projects only (PRD 17 Dec 2026, A1): who wrote this block. "me" was
   *  typed in the studio, "claude" came in as Claude's draft, "edited" is a
   *  Claude draft that has since been changed by hand. Missing on blocks
   *  saved before this was recorded. Shown in the studio, never on the page;
   *  the page only shows the totals, in "How this article was made". */
  by?: "me" | "claude" | "edited";
  /** A Claude draft the author marked "I have read and checked this". */
  checked?: boolean;
  /** image, projects only: "draw the line first" before the chart, written
   *  in the studio (app/lib/reading/drawBlock.ts). */
  draw?: BlockDraw;
  /** A short id that stays with the block when it moves or is translated
   *  (PRD M2). Given in the studio; blocks saved before it have none. */
  id?: string;
  /** chart: how the figures read (a Unit in app/lib/reading/types.ts).
   *  guess: the slider's unit. */
  unit?: string;
  /** chart: the one series the chart is about; the rest go grey. */
  focus?: string;
  /** guess: the slider. */
  guess?: { min: number; max: number; step: number; answer: number };
  /** image, chart: where its data and code live, shown as "View data and
   *  code" under it (PRD D2). https only. */
  code?: string;
  /** quote, projects only: how the band looks. */
  band?: QuoteBand;
  /** parallax: the card's layers and the photo's credit. */
  card?: ParallaxSpec;
}

/** A fresh block id (PRD M2). */
export const blockId = () => Math.random().toString(36).slice(2, 10).padEnd(8, "0");

/** Every block with an id, the ones it has kept as they are (PRD M2). */
export const withIds = (blocks: Block[]): Block[] => {
  const seen = new Set<string>();
  return blocks.map((b) => {
    if (b.id && !seen.has(b.id)) { seen.add(b.id); return b; }
    let id = blockId();
    while (seen.has(id)) id = blockId();
    seen.add(id);
    return { ...b, id };
  });
};

export interface PostMeta {
  id: string;
  slug: string;
  title: string;
  standfirst: string;
  date: string;
  published: boolean;
  cover: string;
  words: number;
}

export interface Post extends PostMeta {
  blocks: Block[];
}

const META = "id, slug, title, standfirst, date, published, cover, words";

type Row = PostMeta & { blocks?: unknown };

function toMeta(row: Row): PostMeta {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title || "Untitled",
    standfirst: row.standfirst ?? "",
    date: row.date ?? "",
    published: Boolean(row.published),
    cover: row.cover ?? "",
    words: row.words ?? 0,
  };
}

export function countWords(blocks: Block[]): number {
  return blocks.reduce(
    (n, b) => n + (b.kind === "image" || b.kind === "divider" || b.kind === "embed" || b.kind === "table" || b.kind === "parallax" ? 0 : b.text.trim().split(/\s+/).filter(Boolean).length),
    0
  );
}

/** Roughly 200 words a minute, rounded up, never zero. */
export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 200));
}

/** Published posts, newest first — or all of them, drafts too, for the studio. */
export async function listPosts(
  { includeDrafts = false }: { includeDrafts?: boolean; revalidate?: number } = {}
): Promise<PostMeta[]> {
  if (!configured()) return [];
  try {
    let query = table("surfingwhale_posts")
      .select(META)
      .order("date", { ascending: false })
      .limit(100);
    if (!includeDrafts) query = query.eq("published", true);
    return (unwrap(await query, "List posts") as Row[]).map(toMeta);
  } catch (err) {
    console.error("Writing list failed:", err instanceof Error ? err.message : err);
    return [];
  }
}

// `fresh` is kept for callers written against Notion's cache; every read here
// goes straight to the database, and the pages' own revalidate does the caching.
export async function getPost(slug: string, _opts: { fresh?: boolean } = {}): Promise<Post | null> {
  if (!configured() || !slug) return null;
  try {
    const row = unwrap(
      await table("surfingwhale_posts").select(`${META}, blocks`).eq("slug", slug).maybeSingle(),
      "Read post"
    ) as Row | null;
    if (!row) return null;
    // A row edited by hand in the dashboard should not take the page down.
    return { ...toMeta(row), blocks: Array.isArray(row.blocks) ? (row.blocks as Block[]) : [] };
  } catch (err) {
    console.error("Writing read failed:", err instanceof Error ? err.message : err);
    return null;
  }
}

/** Inserts on first save, updates by id after that. */
export async function savePost(post: Omit<Post, "id"> & { id?: string }): Promise<{ id: string }> {
  const firstImage = post.blocks.find((b) => b.kind === "image")?.url;
  const row = {
    slug: post.slug,
    title: post.title.slice(0, 200),
    standfirst: post.standfirst.slice(0, 1900),
    date: post.date || today(),
    published: post.published,
    cover: post.cover || firstImage || "",
    words: countWords(post.blocks),
    blocks: post.blocks,
  };

  if (post.id) {
    if (!isUuid(post.id)) throw new Error("That post does not exist.");
    const saved = unwrap(
      await table("surfingwhale_posts").update(row).eq("id", post.id).select("id").maybeSingle(),
      "Update post"
    ) as { id: string } | null;
    if (!saved) throw new Error("That post does not exist any more.");
    return saved;
  }
  return unwrap(
    await table("surfingwhale_posts").insert(row).select("id").single(),
    "Create post"
  ) as { id: string };
}

/** Titles of the posts a library photograph sits in, drafts included. */
/** Same jsonb-containment trap as essaysUsing in darkroom.ts — see there. */
export async function postsUsing(url: string): Promise<string[]> {
  if (!configured()) return [];
  const rows = unwrap(
    await table("surfingwhale_posts")
      .select("title")
      .contains("blocks", JSON.stringify([{ kind: "image", url }])),
    "Find posts using a photo"
  ) as { title: string }[];
  return rows.map((r) => r.title || "Untitled");
}

export async function deletePost(id: string): Promise<void> {
  if (!isUuid(id)) throw new Error("That post does not exist.");
  unwrap(await table("surfingwhale_posts").delete().eq("id", id), "Delete post");
}
