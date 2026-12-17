// app/api/studio/project/route.ts
// The post route (../post/route.ts) with a case-study header, tables and live
// embeds — and one more refusal: a project that looks like it carries a
// credential cannot be published. Same sign-in, checked before the body.
import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isUnlocked } from "@/app/lib/darkroomSession";
import { isOwnImage } from "@/app/lib/storage";
import { SetupError, publishedSlug } from "@/app/lib/db";
import type { Block, BlockKind } from "@/app/lib/writing";
import { carriesSecret } from "@/app/lib/scrub";
import { authoringOf, gateMessage, gateOpen, publishGate } from "@/app/lib/authoring";
import {
  TRACKS,
  siteImage,
  type MadeRow,
  type Sheet,
  type Translations,
  type Track,
  configured,
  deleteProject,
  embedSrc,
  getProject,
  listProjects,
  readHistory,
  saveProject,
  toSlug,
} from "@/app/lib/projects";
import { cleanDraw } from "@/app/lib/reading/drawBlock";
import { httpsOnly, unitOf } from "@/app/lib/reading/blocks";
import { cleanBand, cleanCard } from "@/app/lib/reading/cards";

const KINDS: BlockKind[] = [
  "paragraph", "heading", "subheading", "quote", "bullet", "number",
  "code", "divider", "image", "table", "embed",
  "chart", "stat", "pull", "footnote", "sure", "guess", "dataset", "decisions",
  "parallax",
];

const str = (v: unknown, max: number) => String(v ?? "").slice(0, max);

function cleanBlocks(raw: unknown): Block[] {
  if (!Array.isArray(raw)) return [];
  const out: Block[] = [];
  for (const b of raw.slice(0, 400)) {
    if (!b || typeof b !== "object") continue;
    const o = b as Record<string, unknown>;
    const kind = o.kind;
    if (typeof kind !== "string" || !KINDS.includes(kind as BlockKind)) continue;
    const text = str(o.text, 6000);
    const caption = str(o.caption, 400).trim();
    // Who wrote it (PRD A1), kept as sent: the studio is the only writer.
    const tag = {
      ...(o.by === "me" || o.by === "claude" || o.by === "edited" ? { by: o.by } : {}),
      ...(o.checked === true ? { checked: true } : {}),
      // PRD M2: kept as sent when it looks like one; the studio gives them.
      ...(typeof o.id === "string" && /^[a-z0-9]{6,16}$/.test(o.id) ? { id: o.id } : {}),
    } as Pick<Block, "by" | "checked" | "id">;
    const code = httpsOnly(o.code);

    if (kind === "image") {
      // Uploaded to the library, or committed under public/ — the ported
      // case studies keep pointing at their own /work/… pictures.
      const url = siteImage(o.url, isOwnImage);
      if (!url) continue;
      const width = Number(o.width);
      const height = Number(o.height);
      if (!Number.isFinite(width) || !Number.isFinite(height)) continue;
      const draw = cleanDraw(o.draw);
      out.push({
        ...tag, kind: "image", url, text: text.slice(0, 300),
        width: Math.round(width), height: Math.round(height),
        ...(caption ? { caption } : {}),
        ...(draw ? { draw } : {}),
        ...(code ? { code } : {}),
      });
      continue;
    }
    if (kind === "parallax") {
      // Its photo and cut-out are checked like an image's; its credit must
      // name an open licence and an https source, or the card is dropped.
      const url = siteImage(o.url, isOwnImage);
      const width = Number(o.width);
      const height = Number(o.height);
      const card = cleanCard(o.card, (u) => siteImage(u, isOwnImage));
      if (!url || !card || !(width > 0) || !(height > 0)) continue;
      out.push({
        ...tag, kind, url, text: text.slice(0, 300),
        width: Math.round(width), height: Math.round(height), card,
        ...(caption ? { caption } : {}),
      });
      continue;
    }
    if (kind === "quote") {
      if (!text.trim()) continue;
      const band = cleanBand(o.band);
      out.push({ ...tag, kind, text, ...(band ? { band } : {}), ...(caption ? { caption: caption.slice(0, 160) } : {}) });
      continue;
    }
    if (kind === "chart") {
      if (!text.trim()) continue;
      const focus = str(o.focus, 80).trim();
      out.push({
        ...tag, kind, text, unit: unitOf(o.unit),
        ...(caption ? { caption } : {}), ...(focus ? { focus } : {}), ...(code ? { code } : {}),
      });
      continue;
    }
    if (kind === "guess") {
      const g = (o.guess ?? {}) as Record<string, unknown>;
      const guess = { min: Number(g.min), max: Number(g.max), step: Number(g.step), answer: Number(g.answer) };
      if (!text.trim() || !Object.values(guess).every(Number.isFinite)) continue;
      out.push({ ...tag, kind, text: text.slice(0, 300), guess, unit: unitOf(o.unit), ...(caption ? { caption } : {}) });
      continue;
    }
    if (kind === "dataset") {
      if (!text.trim()) continue;
      const url = httpsOnly(o.url);
      out.push({ ...tag, kind, text: text.slice(0, 200), ...(url ? { url } : {}), ...(caption ? { caption } : {}) });
      continue;
    }
    if (kind === "stat") {
      if (!text.trim()) continue;
      out.push({ ...tag, kind, text: text.slice(0, 40), ...(caption ? { caption } : {}) });
      continue;
    }
    if (kind === "embed") {
      const url = embedSrc(o.url);
      if (!url) continue;
      out.push({ ...tag, kind: "embed", url, text: text.slice(0, 200), ...(caption ? { caption } : {}) });
      continue;
    }
    if (kind === "divider") {
      out.push({ kind: "divider", text: "" });
      continue;
    }
    if (text.trim()) out.push({ ...tag, kind: kind as BlockKind, text });
  }
  return out;
}

const cleanSheets = (raw: unknown): Sheet[] =>
  (Array.isArray(raw) ? raw : [])
    .map((x) => ({ src: siteImage(x?.src, isOwnImage), alt: str(x?.alt, 200).trim() }))
    .filter((x) => x.src)
    .slice(0, 3);

/** A hand-written page on this site: /work/padel, never another origin. */
const cleanHref = (raw: unknown): string => {
  const s = String(raw ?? "").trim();
  return /^\/work\/[a-z0-9\-/]+$/.test(s) ? s : "";
};

const cleanFacts = (raw: unknown): string[] =>
  (Array.isArray(raw) ? raw : []).map((f) => str(f, 80).trim()).filter(Boolean).slice(0, 8);

const cleanMade = (raw: unknown): MadeRow[] =>
  (Array.isArray(raw) ? raw : [])
    .map((m) => ({ label: str(m?.label, 40).trim(), value: str(m?.value, 300).trim() }))
    .filter((m) => m.label && m.value)
    .slice(0, 10);

/** The Indonesian version, cleaned the same way as the English fields. */
function cleanTranslations(raw: unknown): Translations {
  const t = raw && typeof raw === "object" ? (raw as Record<string, unknown>).id : null;
  if (!t || typeof t !== "object") return {};
  const o = t as Record<string, unknown>;
  const id = {
    title: str(o.title, 200).trim(),
    kicker: str(o.kicker, 120).trim(),
    claim: str(o.claim, 1200).trim(),
    method: str(o.method, 200).trim(),
    facts: cleanFacts(o.facts),
    made: cleanMade(o.made),
    blocks: cleanBlocks(o.blocks),
  };
  return id.title || id.blocks.length ? { id } : {};
}

function refresh(slug?: string) {
  revalidatePath("/");
  revalidatePath("/work/p/[slug]", "page");
  if (slug) revalidatePath(`/work/p/${slug}`);
}

function guard(): NextResponse | null {
  if (!configured()) {
    return NextResponse.json({ error: "Supabase is not connected on this deployment." }, { status: 503 });
  }
  return null;
}

export async function GET(req: NextRequest): Promise<NextResponse> {
  if (!(await isUnlocked())) return NextResponse.json({ error: "Locked." }, { status: 401 });
  const bad = guard();
  if (bad) return bad;

  const slug = req.nextUrl.searchParams.get("slug");
  if (slug) {
    const project = await getProject(slug);
    return project
      ? NextResponse.json({ project, history: await readHistory(slug) })
      : NextResponse.json({ error: "Not found." }, { status: 404 });
  }
  return NextResponse.json({ projects: await listProjects({ includeDrafts: true }) });
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!(await isUnlocked())) return NextResponse.json({ error: "Locked." }, { status: 401 });
  const bad = guard();
  if (bad) return bad;

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return NextResponse.json({ error: "Bad body." }, { status: 400 });

  const title = str(body.title, 200).trim();
  if (!title) return NextResponse.json({ error: "Give it a title first." }, { status: 400 });

  const id = typeof body.id === "string" && body.id ? body.id : undefined;
  const kept = body.slug ? null : await publishedSlug("surfingwhale_projects", id).catch(() => null);
  const slug = kept ?? toSlug(String(body.slug ?? "") || title);
  if (!slug) return NextResponse.json({ error: "That title makes no usable address." }, { status: 400 });

  const existing = await getProject(slug);
  if (existing && existing.id !== id) {
    return NextResponse.json({ error: `The address "${slug}" is already taken.` }, { status: 409 });
  }

  const track = (TRACKS as readonly string[]).includes(body.track) ? (body.track as Track) : "data";
  const link = String(body.link ?? "").trim();
  const project = {
    id,
    slug,
    title,
    short: str(body.short, 40).trim(),
    kicker: str(body.kicker, 120).trim(),
    claim: str(body.claim, 1200).trim(),
    method: str(body.method, 200).trim(),
    track,
    featured: Boolean(body.featured),
    sort: Number.isFinite(Number(body.sort)) ? Number(body.sort) : 0,
    href: cleanHref(body.href),
    sheets: cleanSheets(body.sheets),
    mark: siteImage(body.mark, isOwnImage),
    backdrop: siteImage(body.backdrop, isOwnImage),
    facts: cleanFacts(body.facts),
    made: cleanMade(body.made),
    link: link && /^https:\/\//.test(link) ? link.slice(0, 500) : "",
    cover: siteImage(body.cover, isOwnImage),
    date: str(body.date, 10),
    published: Boolean(body.published),
    blocks: cleanBlocks(body.blocks),
    translations: cleanTranslations(body.translations),
    authoring: authoringOf(body.authoring),
  };

  // PRD A2 and W2: a study goes live for the first time only once every
  // block from Claude's draft has been changed or read, and the three
  // tension questions are answered. A study that is already live can still
  // be saved and fixed; the studio shows the same list as a reminder.
  if (project.published && !existing?.published) {
    const gate = publishGate(project.blocks, project.authoring);
    if (!gateOpen(gate)) {
      return NextResponse.json(
        { error: gateMessage(gate), ...(gate.unchecked.length ? { block: gate.unchecked[0] } : {}) },
        { status: 422 }
      );
    }
  }

  // The rule that used to be a Notion property: nothing that looks like a key
  // goes public. A draft may hold one while it is being written; publishing
  // it is refused, and the message says where, so it can be taken out.
  if (project.published) {
    const header = [project.title, project.kicker, project.claim, project.method, project.link,
      ...project.facts, ...project.made.flatMap((m) => [m.label, m.value])];
    if (carriesSecret(...header)) {
      return NextResponse.json(
        { error: "The header looks like it holds a key, a password or a private repo. Take it out to publish." },
        { status: 422 }
      );
    }
    const at = project.blocks.findIndex((b) => carriesSecret(b.text, b.caption, b.url));
    if (at >= 0) {
      return NextResponse.json(
        { error: `Block ${at + 1} looks like it holds a key, a password or a private repo. Take it out to publish.`, block: at },
        { status: 422 }
      );
    }
    // The same two checks on the Indonesian version, which is as public.
    const tr = project.translations.id;
    if (tr) {
      if (carriesSecret(tr.title, tr.kicker, tr.claim, tr.method, ...tr.facts, ...tr.made.flatMap((m) => [m.label, m.value]))) {
        return NextResponse.json(
          { error: "The Indonesian header looks like it holds a key, a password or a private repo. Take it out to publish." },
          { status: 422 }
        );
      }
      const k = tr.blocks.findIndex((b) => carriesSecret(b.text, b.caption, b.url));
      if (k >= 0) {
        return NextResponse.json(
          { error: `Indonesian block ${k + 1} looks like it holds a key, a password or a private repo. Take it out to publish.` },
          { status: 422 }
        );
      }
    }
  }

  try {
    const saved = await saveProject(project);
    refresh(slug);
    if (existing && existing.slug !== slug) refresh(existing.slug);
    return NextResponse.json({ id: saved.id, slug });
  } catch (err) {
    console.error("Project save failed:", err instanceof Error ? err.message : err);
    if (err instanceof SetupError) return NextResponse.json({ error: err.message }, { status: 503 });
    if (err instanceof Error && /Indonesian version needs/.test(err.message)) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    return NextResponse.json({ error: "Unable to save it. Try again in a moment." }, { status: 502 });
  }
}

export async function DELETE(req: NextRequest): Promise<NextResponse> {
  if (!(await isUnlocked())) return NextResponse.json({ error: "Locked." }, { status: 401 });
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return NextResponse.json({ error: "No id." }, { status: 400 });
  try {
    await deleteProject(id);
    refresh();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to delete it." }, { status: 502 });
  }
}
