// app/studio/test/testMode.ts
// The studio's test mode: the whole studio, opened without a sign-in, on
// made-up content kept in this browser tab's memory. For checking screens
// (a phone-width pass, a new panel) without touching the real database.
//
// How it stays off the live site:
//   1. Build time. next.config.ts sets STUDIO_TEST to "local" only when the
//      build was started with STUDIO_TEST=1 off any host, and to "preview"
//      only on a Vercel preview build. A production build gets "", the
//      import in Studio.tsx is dead code and this file is not in the bundle.
//   2. Run time. "local" also wants the page on localhost. "preview" wants a
//      *.vercel.app preview address that is not the site's own, and ?test
//      in the address (kept for the tab). So a preview someone promotes to
//      production still opens the real sign-in on the site's address.
//   3. It never reaches the server. Every /api/studio, /api/darkroom and
//      /api/library call is answered here in the browser; the real routes,
//      and their sign-in check, are untouched. Nothing is written anywhere,
//      and a reload starts again from the samples.
//
// Start it:  STUDIO_TEST=1 npm run dev   then open http://localhost:3000/studio
// Or a production build: STUDIO_TEST=1 npm run build && npm start
// On a Vercel preview: <preview address>/studio?test
// At phone width on a computer: /studio/test-phone (same rules) shows the
// studio in a 390px frame.
import { publishGate, gateOpen, gateMessage, authoringOf } from "@/app/lib/authoring";
import type { Block } from "@/app/lib/writing";
import { nextHistory, type Version } from "@/app/lib/versions";
import { ACCESS, COPY_FIELDS, DRAFTS, ESSAYS, NOTES, PHOTOS, POSTS, PROJECTS } from "./sampleData";
import { testModeOn } from "./gate";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

// Copies, so an edit in one room never changes the samples behind it.
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
/** Earlier versions per test project id (PRD M3), as the real save keeps them. */
const histories = new Map<string, Version[]>();

const store = {
  projects: clone(PROJECTS),
  posts: clone(POSTS),
  essays: clone(ESSAYS),
  notes: clone(NOTES),
  access: clone(ACCESS),
  photos: clone(PHOTOS),
  // Each field starts at its original, as the real room does; the tagline
  // starts changed, so "Back to the original" has something to show.
  copy: Object.fromEntries(
    COPY_FIELDS.map((f) => [f.key, f.key.endsWith("tagline") ? "I build things that explain a number, not just report it." : f.default])
  ) as Record<string, string>,
};

const toSlug = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 80);
const metaOf = <T extends { blocks?: unknown }>(row: T) => {
  const { blocks: _b, ...rest } = row as T & { translations?: unknown; authoring?: unknown };
  delete (rest as Record<string, unknown>).translations;
  delete (rest as Record<string, unknown>).authoring;
  return rest;
};

async function bodyOf(init?: RequestInit): Promise<Record<string, unknown>> {
  try {
    return typeof init?.body === "string" ? JSON.parse(init.body) : {};
  } catch {
    return {};
  }
}

const wait = () => new Promise((r) => setTimeout(r, 250));

async function answer(url: URL, init?: RequestInit): Promise<Response | null> {
  const method = (init?.method ?? "GET").toUpperCase();
  const path = url.pathname;
  const slug = url.searchParams.get("slug");
  const id = url.searchParams.get("id");

  if (path === "/api/darkroom/session") {
    return json({ unlocked: true, configured: true, notion: true, storage: true });
  }
  if (path === "/api/studio/google-ready") return json({ ready: false });

  if (path === "/api/studio/project/extras" && method === "POST") {
    const b = await bodyOf(init);
    const [{ readingFor }, { extrasToBlocks }] = await Promise.all([
      import("@/app/lib/reading/extras"),
      import("@/app/lib/reading/toBlocks"),
    ]);
    return json(extrasToBlocks((b.blocks as Block[]) ?? [], readingFor(String(b.slug ?? ""), b.lang === "id" ? "id" : "en")));
  }
  if (path === "/api/studio/project/import") {
    if (method === "POST") return json({ added: [], filled: [], kept: [], refused: [] });
    return json({ drafts: DRAFTS });
  }
  if (path === "/api/studio/project") {
    if (method === "GET") {
      if (slug) {
        const p = store.projects.find((x) => x.slug === slug);
        return p ? json({ project: clone(p), history: clone(histories.get(p.id) ?? []) }) : json({ error: "Not found." }, 404);
      }
      return json({ projects: store.projects.map(metaOf) });
    }
    if (method === "DELETE") {
      store.projects = store.projects.filter((p) => p.id !== id);
      return json({ ok: true });
    }
    if (method === "POST") {
      await wait();
      const b = await bodyOf(init);
      const title = String(b.title ?? "").trim();
      if (!title) return json({ error: "Give it a title first." }, 400);
      const old = store.projects.find((p) => p.id === b.id);
      const blocks = (b.blocks as Block[]) ?? [];
      const authoring = authoringOf(b.authoring);
      // The same first-publish gate the real route keeps.
      if (b.published && !old?.published) {
        const gate = publishGate(blocks, authoring);
        if (!gateOpen(gate)) return json({ error: gateMessage(gate), block: gate.unchecked[0] }, 422);
      }
      const row = {
        ...(old ?? {}),
        ...(b as object),
        id: old?.id ?? `test-${Date.now()}`,
        slug: old?.slug ?? toSlug(title),
        blocks,
        authoring,
        published: Boolean(b.published),
        words: blocks.reduce((n, x) => n + (x.text?.split(/\s+/).filter(Boolean).length ?? 0), 0),
      } as (typeof store.projects)[number];
      if (old) {
        histories.set(old.id, nextHistory(
          { title: old.title, claim: old.claim ?? "", words: old.words ?? 0, blocks: old.blocks ?? [] },
          { title: row.title, claim: row.claim ?? "", blocks },
          histories.get(old.id) ?? []
        ));
      }
      store.projects = old ? store.projects.map((p) => (p.id === old.id ? row : p)) : [row, ...store.projects];
      return json({ id: row.id, slug: row.slug });
    }
  }

  if (path === "/api/studio/post") {
    if (method === "GET") {
      if (slug) {
        const p = store.posts.find((x) => x.slug === slug);
        return p ? json({ post: clone(p) }) : json({ error: "Not found." }, 404);
      }
      return json({ posts: store.posts.map(metaOf) });
    }
    if (method === "DELETE") {
      store.posts = store.posts.filter((p) => p.id !== id);
      return json({ ok: true });
    }
    await wait();
    const b = await bodyOf(init);
    const title = String(b.title ?? "").trim();
    if (!title) return json({ error: "Give it a title first." }, 400);
    const old = store.posts.find((p) => p.id === b.id);
    const row = { ...(old ?? {}), ...(b as object), id: old?.id ?? `test-${Date.now()}`, slug: old?.slug ?? toSlug(title) } as (typeof store.posts)[number];
    store.posts = old ? store.posts.map((p) => (p.id === old.id ? row : p)) : [row, ...store.posts];
    return json({ id: row.id, slug: row.slug });
  }

  if (path === "/api/darkroom/essay") {
    if (method === "GET") {
      if (slug) {
        const e = store.essays.find((x) => x.slug === slug);
        return e ? json({ essay: clone(e) }) : json({ error: "Not found." }, 404);
      }
      return json({ essays: store.essays.map(metaOf) });
    }
    if (method === "DELETE") return json({ ok: true });
    const b = await bodyOf(init);
    return json({ id: (b.id as string) ?? `test-${Date.now()}`, slug: toSlug(String(b.title ?? "essay")) });
  }

  if (path === "/api/studio/notes") {
    if (method === "GET") return json({ notes: store.notes });
    if (method === "DELETE") {
      store.notes = store.notes.filter((n) => n.id !== id);
      return json({ ok: true });
    }
    const b = await bodyOf(init);
    store.notes = store.notes.map((n) => (n.id === (b.id ?? id) ? { ...n, approved: Boolean(b.approved) } : n));
    return json({ ok: true });
  }

  if (path === "/api/studio/access") {
    if (method === "GET") return json({ requests: store.access, mailConfigured: true, whatsappConfigured: true });
    const b = await bodyOf(init);
    store.access = store.access.map((r) => (r.id === b.id ? { ...r, approved: Boolean(b.approved) } : r));
    return json({ ok: true, link: "http://localhost:3000/cv?token=test", mail: { sent: false, reason: "test mode, no email goes out" } });
  }

  if (path === "/api/studio/copy") {
    if (method === "GET") return json({ fields: COPY_FIELDS, values: store.copy, connected: true });
    const b = await bodyOf(init);
    Object.assign(store.copy, (b.values as Record<string, string>) ?? b);
    return json({ ok: true });
  }

  if (path === "/api/studio/card-image" && method === "POST") {
    // Kept in this tab as an object address; nothing is uploaded.
    const form = init?.body instanceof FormData ? init.body : null;
    const file = form?.get("file");
    if (!(file instanceof File)) return json({ error: "No file." }, 400);
    await wait();
    return json({ url: URL.createObjectURL(file), width: Number(form!.get("width")), height: Number(form!.get("height")) });
  }
  if (path === "/api/library/list") return json({ details: { ok: true }, photos: store.photos });
  if (path.startsWith("/api/library/")) {
    // Uploads, publishing and deletes: answered, never sent.
    await wait();
    return json({ ok: true, photos: store.photos });
  }

  // Anything else under the studio's APIs is refused rather than sent on.
  if (path.startsWith("/api/studio") || path.startsWith("/api/darkroom")) {
    return json({ error: "Not available in test mode." }, 501);
  }
  return null;
}

let installed = false;

/** Answers the studio's own API calls in the browser, from the samples. */
export function installTestMode(): boolean {
  if (installed) return true;
  if (!testModeOn()) return false;
  const real = window.fetch.bind(window);
  window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    const raw = typeof input === "string" ? input : input instanceof URL ? input.href : input.url;
    const url = new URL(raw, window.location.origin);
    if (url.origin === window.location.origin && url.pathname.startsWith("/api/")) {
      const res = await answer(url, init ?? (input instanceof Request ? { method: input.method } : undefined));
      if (res) return res;
    }
    return real(input, init);
  };
  installed = true;
  return true;
}
