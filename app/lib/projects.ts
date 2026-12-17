// app/lib/projects.ts
// Case studies, read and written the same way as posts (app/lib/writing.ts):
// one row per project in supabase/surfing-whale.sql, blocks in a jsonb column,
// the service-role client on the server only.
//
// A project carries more than a post because its page opens with a case-study
// header (CaseHeader): a kicker, the facts line, the claim, and the "made"
// rows. Those are columns rather than blocks so the home page directory can
// read the method and the group without opening every project's body.
import { dbConfigured, isUuid, table, today, unwrap } from "./db";
import { countWords, type Block } from "./writing";
import { carriesSecret } from "./scrub";
import { authoringOf, emptyAuthoring, hasAuthoring, type Authoring } from "./authoring";
import { historyOf, nextHistory, type Version } from "./versions";
import { PROJECT_DRAFTS, type ProjectDraft } from "./projectDrafts";
import type { Lang } from "./ui-text";

export { toSlug } from "./db";
export const configured = dbConfigured;

/**
 * The shelves of the home page, in the order it shows them. A data study and
 * an app are different claims — "I can find the answer" and "I can build the
 * thing" — and a reader usually came for one of them.
 */
export const TRACKS = ["data", "apps", "early"] as const;
export type Track = (typeof TRACKS)[number];
export const TRACK_LABEL: Record<Track, string> = {
  data: "Data analysis",
  apps: "Apps",
  early: "Early work",
};

/** A picture in the folder: a mockup, a screen, a map. */
export interface Sheet {
  src: string;
  alt: string;
}

/**
 * A picture the site may show from a project row: one uploaded to the
 * library, or one committed under public/ (/work/…, /photos/…). Nothing from
 * another origin — a card is a public page, and a hot-linked image is a
 * request to someone else's server from every visitor.
 */
export function siteImage(url: unknown, own: (u: string) => boolean): string {
  const s = String(url ?? "").trim();
  if (/^\/(work|photos|maps)\/[\w\-./%]+\.(webp|png|jpe?g|svg|avif|gif)$/i.test(s)) return s;
  return own(s) ? s : "";
}

export interface MadeRow {
  label: string;
  value: string;
}

export interface ProjectMeta {
  id: string;
  slug: string;
  title: string;
  short: string;
  kicker: string;
  claim: string;
  method: string;
  track: Track;
  featured: boolean;
  sort: number;
  /** A hand-written page the card opens instead of /work/p/<slug>. */
  href: string;
  sheets: Sheet[];
  mark: string;
  backdrop: string;
  facts: string[];
  made: MadeRow[];
  link: string;
  cover: string;
  date: string;
  published: boolean;
  words: number;
  /** When the row was last saved, for the studio's "last edited" order. */
  updated?: string;
}

/**
 * A study built only on public data has nothing to hold back, so the access
 * gate leaves it open. He marks one in the studio with a "Source" row in the
 * made-from columns that starts "Public data" — the row every public-data
 * study already carries, and one he can change himself. Anything else,
 * client work included, keeps the gate.
 */
export function isPublicData(made: MadeRow[]): boolean {
  return made.some((m) => /^source$/i.test(m.label.trim()) && /^public data\b/i.test(m.value.trim()));
}

/**
 * A study's words in another language. Everything a reader reads is here;
 * everything else (pictures, links, the shelf, the order) is the study's
 * own and the same in both. Kept in the `translations` column as
 * { "id": { … } }.
 */
export interface ProjectTranslation {
  title: string;
  kicker: string;
  claim: string;
  method: string;
  facts: string[];
  made: MadeRow[];
  blocks: Block[];
}

/** Only Indonesian for now; the column is keyed by language so it can grow. */
export type Translations = { id?: ProjectTranslation };

export interface Project extends ProjectMeta {
  blocks: Block[];
  translations: Translations;
  /** The author's notes (app/lib/authoring.ts): the tension frame and what
   *  "How this article was made" says. Kept in the translations column. */
  authoring: Authoring;
}

const translationOf = (v: unknown): ProjectTranslation | undefined => {
  if (!v || typeof v !== "object") return undefined;
  const o = v as Record<string, unknown>;
  const t: ProjectTranslation = {
    title: typeof o.title === "string" ? o.title : "",
    kicker: typeof o.kicker === "string" ? o.kicker : "",
    claim: typeof o.claim === "string" ? o.claim : "",
    method: typeof o.method === "string" ? o.method : "",
    facts: strings(o.facts),
    made: rows(o.made),
    blocks: Array.isArray(o.blocks) ? (o.blocks as Block[]) : [],
  };
  // A translation with no title and no body is no translation.
  return t.title.trim() || t.blocks.length ? t : undefined;
};

export function translationsOf(v: unknown): Translations {
  const id = v && typeof v === "object" ? translationOf((v as Record<string, unknown>).id) : undefined;
  return id ? { id } : {};
}

/** True when a translation has something in it worth storing. */
export const hasTranslation = (t: Translations) => Boolean(t.id);

/**
 * The translations of one project, read on their own. The column was added
 * after the table (supabase/surfing-whale.sql); on a database that has not
 * run that line yet the read fails, and the study is simply English only.
 */
/** A study's earlier versions, for the studio only (PRD M3). */
export async function readHistory(slug: string): Promise<Version[]> {
  if (!configured() || !slug) return [];
  try {
    const res = await table("surfingwhale_projects").select("translations").eq("slug", slug).maybeSingle();
    return res.error || !res.data ? [] : historyOf((res.data as { translations?: unknown }).translations);
  } catch {
    return [];
  }
}

export async function readTranslations(slug: string): Promise<{ translations: Translations; authoring: Authoring }> {
  try {
    const res = await table("surfingwhale_projects").select("translations").eq("slug", slug).maybeSingle();
    if (res.error || !res.data) return { translations: {}, authoring: emptyAuthoring() };
    const raw = (res.data as { translations?: unknown }).translations;
    return {
      translations: translationsOf(raw),
      authoring: authoringOf(raw && typeof raw === "object" ? (raw as Record<string, unknown>).authoring : null),
    };
  } catch {
    return { translations: {}, authoring: emptyAuthoring() };
  }
}

const META =
  "id, slug, title, short, kicker, claim, method, track, featured, sort, href, sheets, mark, backdrop, facts, made, link, cover, date, published, words";
/** The list also reads when a row was last saved; an older table without the
 *  column is read without it rather than showing no projects at all. */
const LIST = `${META}, updated_at`;

type Row = Partial<ProjectMeta> & {
  id: string;
  updated_at?: string;
  slug: string;
  blocks?: unknown;
  facts?: unknown;
  made?: unknown;
  sheets?: unknown;
};

const sheetsOf = (v: unknown): Sheet[] =>
  Array.isArray(v)
    ? v
        .filter((x): x is Sheet => !!x && typeof x.src === "string" && x.src !== "")
        .map(({ src, alt }) => ({ src, alt: typeof alt === "string" ? alt : "" }))
        .slice(0, 3)
    : [];

const strings = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];

const rows = (v: unknown): MadeRow[] =>
  Array.isArray(v)
    ? v
        .filter((x): x is MadeRow => !!x && typeof x.label === "string" && typeof x.value === "string")
        .map(({ label, value }) => ({ label, value }))
    : [];

function toMeta(row: Row): ProjectMeta {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title || "Untitled",
    short: row.short ?? "",
    kicker: row.kicker ?? "",
    claim: row.claim ?? "",
    method: row.method ?? "",
    track: (TRACKS as readonly string[]).includes(row.track ?? "") ? (row.track as Track) : "data",
    featured: Boolean(row.featured),
    sort: Number.isFinite(Number(row.sort)) ? Number(row.sort) : 0,
    href: row.href ?? "",
    sheets: sheetsOf(row.sheets),
    mark: row.mark ?? "",
    backdrop: row.backdrop ?? "",
    facts: strings(row.facts),
    made: rows(row.made),
    link: row.link ?? "",
    cover: row.cover ?? "",
    date: row.date ?? "",
    published: Boolean(row.published),
    words: row.words ?? 0,
    ...(row.updated_at ? { updated: row.updated_at } : {}),
  };
}

/**
 * Old addresses. Projects that were Notion rows before they got a written
 * page of their own had /work/p/<slug> URLs, which may have been shared; they
 * redirect to the page that replaced them. A project written in the studio
 * can never take one of these slugs (the API refuses it), so a redirect never
 * hides a real page.
 */
export const SUPERSEDED: Record<string, string> = {
  salespal: "/work/salespal",
  "personal-dashboard-projects": "/work/finance-dashboard",
  "padel-bintaro-isochrone-gap-analysis": "/work/padel",
  "tracker-document-tsm": "/work/tracker-doc",
  "unveiling-crime-trends-in-los-angeles": "/work/crime-la",
  "kopi-komuter-dan-komunitas-peta-dinamika-konsumsi-di-sekitar-perumahan-bintaro": "/work/coffee-access",
};

/**
 * Blocks safe to put on a public page. A block that looks like it carries a
 * credential is dropped, not redacted: half a key is still a key. The API
 * refuses to publish such a block in the first place; this is for anything
 * stored before that check existed, or written straight into the table.
 */
export function publicBlocks(blocks: Block[]): Block[] {
  return blocks.filter(
    (b) => !carriesSecret(b.text, b.caption, b.url) && (b.kind !== "embed" || embedSrc(b.url) !== null)
  );
}

/**
 * A live embed is an iframe on a public page, so its address is checked on
 * the server, not trusted from the browser: https anywhere, or a path on this
 * site (the maps in public/). Never javascript:, data: or plain http.
 */
export function embedSrc(raw: unknown): string | null {
  const s = String(raw ?? "").trim();
  if (/^\/(?!\/)[\w\-./%?=&#]*$/.test(s)) return s;
  try {
    const u = new URL(s);
    return u.protocol === "https:" ? u.toString() : null;
  } catch {
    return null;
  }
}

/** Where a card leads: the hand-written page while there is one, else its own. */
export const cardHref = (p: Pick<ProjectMeta, "href" | "slug">) => p.href || `/work/p/${p.slug}`;

/** Featured first, then the order set in the studio, then newest. */
export function byShelf(a: ProjectMeta, b: ProjectMeta): number {
  if (a.featured !== b.featured) return a.featured ? -1 : 1;
  if (a.sort !== b.sort) return a.sort - b.sort;
  return (b.date || "").localeCompare(a.date || "");
}

// ── A study saved over another ──────────────────────────────────────────────
// On 13 Dec 2026 the published row for the probability-words study
// ("kata-mungkin-…") held the chess study's whole text, so the shelf showed
// "Catur perempuan" twice and the probability study was gone. The public
// pages read such a row as its own prepared study: a row whose slug belongs
// to one prepared draft but whose title is another prepared draft's title is
// a copy, not an edit. The table is left as it is, and the Studio still shows
// the row as stored, so it can be put right there; once the row carries its
// own title again, this no longer applies.

const DRAFT_BY_SLUG = new Map(PROJECT_DRAFTS.map((d) => [d.slug, d]));
const DRAFT_BY_TITLE = new Map(PROJECT_DRAFTS.map((d) => [d.title, d]));

/** The prepared draft a row should be read as, when it holds another draft's study. */
function savedOver(row: Row): ProjectDraft | undefined {
  const own = DRAFT_BY_SLUG.get(row.slug);
  const other = row.title ? DRAFT_BY_TITLE.get(row.title) : undefined;
  return own && other && other.slug !== own.slug ? own : undefined;
}

/** A row as the public pages show it: its own study, if another was saved over it. */
function asPublished(row: Row): Row {
  const own = savedOver(row);
  if (!own) return row;
  return {
    ...row,
    title: own.title,
    short: own.short,
    kicker: own.kicker,
    claim: own.claim,
    method: own.method,
    facts: own.facts,
    made: own.made,
    link: own.link,
    sheets: [],
    backdrop: "",
    cover: "",
    words: countWords(own.blocks),
    blocks: own.blocks,
  };
}

/** Published projects, newest first — or all, drafts too, for the studio. */
export async function listProjects({ includeDrafts = false }: { includeDrafts?: boolean } = {}): Promise<ProjectMeta[]> {
  if (!configured()) return [];
  try {
    const ask = (cols: string) => {
      let query = table("surfingwhale_projects").select(cols).order("date", { ascending: false }).limit(200);
      if (!includeDrafts) query = query.eq("published", true);
      return query;
    };
    let res = await ask(LIST);
    if (res.error && /updated_at/.test(res.error.message)) res = await ask(META);
    const found = unwrap(res, "List projects") as unknown as Row[];
    return (includeDrafts ? found : found.map(asPublished)).map(toMeta).sort(byShelf);
  } catch (err) {
    // Fail closed: a database that is down or paused shows no projects, and
    // the hand-written case studies carry the page alone.
    console.error("Projects list failed:", err instanceof Error ? err.message : err);
    return [];
  }
}

/** One project. `published` reads it as the public pages show it (asPublished). */
export async function getProject(slug: string, { published = false }: { published?: boolean } = {}): Promise<Project | null> {
  if (!configured() || !slug) return null;
  try {
    const stored = unwrap(
      await table("surfingwhale_projects").select(`${META}, blocks`).eq("slug", slug).maybeSingle(),
      "Read project"
    ) as Row | null;
    if (!stored) return null;
    const row = published ? asPublished(stored) : stored;
    // A row read as another study keeps none of the copied study's translations.
    const extra = row !== stored ? { translations: {}, authoring: emptyAuthoring() } : await readTranslations(slug);
    return {
      ...toMeta(row),
      blocks: Array.isArray(row.blocks) ? (row.blocks as Block[]) : [],
      ...extra,
    };
  } catch (err) {
    console.error("Project read failed:", err instanceof Error ? err.message : err);
    return null;
  }
}

/** Inserts on first save, updates by id after that. */
export async function saveProject(p: Omit<Project, "id" | "words" | "authoring"> & { id?: string; authoring?: Authoring }): Promise<{ id: string }> {

  const firstImage = p.blocks.find((b) => b.kind === "image")?.url;
  // PRD M3: the version this save replaces is kept, under "history".
  let history: Version[] = [];
  if (p.id && isUuid(p.id)) {
    const was = await table("surfingwhale_projects").select("title, claim, words, blocks, translations").eq("id", p.id).maybeSingle();
    if (!was.error && was.data) {
      const d = was.data as { title?: string; claim?: string; words?: number; blocks?: unknown; translations?: unknown };
      history = nextHistory(
        { title: d.title ?? "", claim: d.claim ?? "", words: Number(d.words) || 0, blocks: Array.isArray(d.blocks) ? (d.blocks as Block[]) : [] },
        { title: p.title, claim: p.claim, blocks: p.blocks },
        historyOf(d.translations)
      );
    }
  }
  const row = {
    slug: p.slug,
    title: p.title.slice(0, 200),
    short: p.short.slice(0, 40),
    kicker: p.kicker.slice(0, 120),
    claim: p.claim.slice(0, 1200),
    method: p.method.slice(0, 200),
    track: p.track,
    featured: p.featured,
    sort: Math.max(-999, Math.min(999, Math.round(p.sort))),
    href: p.href.slice(0, 200),
    sheets: p.sheets.slice(0, 3).map((x) => ({ src: x.src.slice(0, 500), alt: x.alt.slice(0, 200) })),
    mark: p.mark.slice(0, 500),
    backdrop: p.backdrop.slice(0, 500),
    facts: p.facts.slice(0, 8).map((f) => f.slice(0, 80)),
    made: p.made.slice(0, 10).map((m) => ({ label: m.label.slice(0, 40), value: m.value.slice(0, 300) })),
    link: p.link.slice(0, 500),
    date: p.date || today(),
    published: p.published,
    cover: p.cover || p.sheets[0]?.src || firstImage || "",
    words: countWords(p.blocks),
    blocks: p.blocks,
    // The author's notes ride along under their own key (app/lib/authoring.ts).
    translations: {
      ...p.translations,
      ...(p.authoring && hasAuthoring(p.authoring) ? { authoring: p.authoring } : {}),
      ...(history.length ? { history } : {}),
    },
  };

  // A database that has not added the translations column yet
  // (readTranslations) refuses the whole row. A study with no translation
  // goes again without it; one with a translation is refused with the line
  // to run, rather than saved with its Indonesian quietly dropped.
  const write = async (r: Partial<typeof row>) =>
    p.id
      ? table("surfingwhale_projects").update(r).eq("id", p.id).select("id").maybeSingle()
      : table("surfingwhale_projects").insert(r).select("id").single();
  if (p.id && !isUuid(p.id)) throw new Error("That project does not exist.");
  let res = await write(row);
  if (res.error && noTranslationsColumn(res.error)) {
    if (hasTranslation(p.translations)) {
      throw new Error(
        "The Indonesian version needs one new column first. Run supabase/surfing-whale.sql again in Supabase → SQL Editor."
      );
    }
    const { translations: _drop, ...rest } = row;
    void _drop;
    res = await write(rest);
  }
  const saved = unwrap(res, p.id ? "Update project" : "Create project") as { id: string } | null;
  if (!saved) throw new Error("That project does not exist any more.");
  return saved;
}

/** PostgREST's answer for a column it does not know (42703 from Postgres). */
const noTranslationsColumn = (e: { code?: string; message: string }) =>
  (e.code === "PGRST204" || e.code === "42703") && /translations/.test(e.message);

/** Titles of the projects a library photograph sits in, drafts included. */
export async function projectsUsing(url: string): Promise<string[]> {
  if (!configured()) return [];
  // Same jsonb-containment shape as postsUsing in writing.ts.
  const found = unwrap(
    await table("surfingwhale_projects")
      .select("title")
      .contains("blocks", JSON.stringify([{ kind: "image", url }])),
    "Find projects using a photo"
  ) as { title: string }[];
  return found.map((r) => r.title || "Untitled");
}

export async function deleteProject(id: string): Promise<void> {
  if (!isUuid(id)) throw new Error("That project does not exist.");
  unwrap(await table("surfingwhale_projects").delete().eq("id", id), "Delete project");
}

// ── Prepared drafts ─────────────────────────────────────────────────────────
// The case studies in projectDrafts.ts, brought into the table from the
// studio instead of pasted into the SQL Editor. Only ever as drafts, and only
// where nothing has been written yet:
//   new   — no row with that slug: inserted, unpublished;
//   empty — an unpublished row with no words (a shelf slot): filled;
//   kept  — anything else: left exactly as it is.

export type DraftState = "new" | "empty" | "kept";
export interface DraftStatus {
  slug: string;
  title: string;
  state: DraftState;
}

type DraftRow = { slug: string; published: boolean; words: number | null; blocks: unknown };

const isEmptyDraft = (r: DraftRow) =>
  !r.published && !r.words && (!Array.isArray(r.blocks) || r.blocks.length === 0);

const draftCarriesSecret = (d: ProjectDraft) =>
  carriesSecret(d.title, d.short, d.kicker, d.claim, d.method, d.link, ...d.facts,
    ...d.made.flatMap((m) => [m.label, m.value])) ||
  d.blocks.some((b) => carriesSecret(b.text, b.caption, b.url));

/** Where each prepared draft stands against the table. Reads only. */
export async function draftStatus(): Promise<DraftStatus[]> {
  const rows = unwrap(
    await table("surfingwhale_projects")
      .select("slug, published, words, blocks")
      .in("slug", PROJECT_DRAFTS.map((d) => d.slug)),
    "Read prepared drafts"
  ) as DraftRow[];
  // A draft saved in the studio can take a new slug from its title. A row
  // that already carries the draft's title counts as that draft, so a
  // second import never adds it again under its old slug.
  const titled = unwrap(
    await table("surfingwhale_projects")
      .select("title")
      .in("title", PROJECT_DRAFTS.map((d) => d.title)),
    "Read prepared draft titles"
  ) as { title: string }[];
  const taken = new Set(titled.map((r) => r.title));
  const bySlug = new Map(rows.map((r) => [r.slug, r]));
  return PROJECT_DRAFTS.map((d) => {
    const row = bySlug.get(d.slug);
    const state: DraftState = row
      ? isEmptyDraft(row) ? "empty" : "kept"
      : taken.has(d.title) ? "kept" : "new";
    return { slug: d.slug, title: d.title, state };
  });
}

/** The header and body a prepared draft writes, never `published`. */
function draftFields(d: ProjectDraft) {
  return {
    title: d.title.slice(0, 200),
    kicker: d.kicker.slice(0, 120),
    claim: d.claim.slice(0, 1200),
    method: d.method.slice(0, 200),
    facts: d.facts.slice(0, 8).map((f) => f.slice(0, 80)),
    made: d.made.slice(0, 10).map((m) => ({ label: m.label.slice(0, 40), value: m.value.slice(0, 300) })),
    link: /^https:\/\//.test(d.link) ? d.link.slice(0, 500) : "",
    words: countWords(d.blocks),
    // Every prepared draft is Claude's draft until it is read (PRD A1, A2).
    blocks: d.blocks.map((b) => ({ ...b, by: b.by ?? ("claude" as const) })),
  };
}

export interface DraftImport {
  added: string[];
  filled: string[];
  kept: string[];
  refused: string[];
}

/**
 * Brings every prepared draft in that has a place to go, as a draft. Safe to
 * press twice: the second press finds nothing new and nothing empty.
 */
export async function importDrafts(): Promise<DraftImport> {
  const out: DraftImport = { added: [], filled: [], kept: [], refused: [] };
  const status = new Map((await draftStatus()).map((s) => [s.slug, s.state]));

  for (const d of PROJECT_DRAFTS) {
    const state = status.get(d.slug) ?? "kept";
    if (state === "kept") {
      out.kept.push(d.slug);
      continue;
    }
    // The same refusal publishing has, applied earlier: a prepared draft
    // that looks like it holds a key does not go in at all.
    if (draftCarriesSecret(d)) {
      out.refused.push(d.slug);
      continue;
    }
    if (state === "new") {
      const res = await table("surfingwhale_projects").insert({
        slug: d.slug,
        short: d.short.slice(0, 40),
        track: d.track,
        featured: false,
        sort: Math.max(-999, Math.min(999, Math.round(d.sort))),
        href: "",
        sheets: [],
        mark: "",
        backdrop: "",
        cover: "",
        date: d.date || today(),
        published: false,
        ...draftFields(d),
      });
      // 23505: someone made that slug between the read and the write.
      if (res.error?.code === "23505") out.kept.push(d.slug);
      else {
        unwrap(res, `Add ${d.slug}`);
        out.added.push(d.slug);
      }
      continue;
    }
    // An empty shelf slot. The filter repeats the "still empty" test, so a
    // save made since the read wins over the fill.
    const filled = unwrap(
      await table("surfingwhale_projects")
        .update(draftFields(d))
        .eq("slug", d.slug)
        .eq("published", false)
        .eq("words", 0)
        .select("slug"),
      `Fill ${d.slug}`
    ) as { slug: string }[] | null;
    (filled && filled.length ? out.filled : out.kept).push(d.slug);
  }
  return out;
}

/**
 * Which language a study's own words are in, guessed from its common small
 * words. The Studio has no language field (adding one is a schema change),
 * and Fauzy now writes new studies in Indonesian first (12 Dec 2026), so the
 * page has to know which way the translator runs.
 */
const ID_WORDS = new Set("yang dan di ini itu dengan untuk tidak saya dari ke pada juga ada akan karena atau lebih sudah bisa kamu mereka kita adalah tapi jadi".split(" "));
const EN_WORDS = new Set("the and of to is that with for this it was are on as from by be not you we they but or have has which".split(" "));
export function guessWrittenLang(texts: string[]): Lang {
  let id = 0, en = 0;
  for (const w of texts.join(" ").toLowerCase().match(/[a-z]+/g) ?? []) {
    if (ID_WORDS.has(w)) id++;
    else if (EN_WORDS.has(w)) en++;
  }
  return id > en ? "id" : "en";
}
