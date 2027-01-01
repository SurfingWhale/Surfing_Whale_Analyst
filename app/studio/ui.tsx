// app/studio/ui.tsx
// The studio's shared pieces. The rooms were built one at a time and each
// grew its own idea of a button, until the action that publishes looked
// exactly like the one that opens a file picker. Everything a room is made of
// comes from here now, so the rooms read as one product and a filled button
// means the same thing wherever it appears: the thing this screen is for.
"use client";

import { useEffect, useId, useMemo, useRef, useState, type ButtonHTMLAttributes, type ReactNode } from "react";

// ── rooms ──────────────────────────────────────────────────────────────────
export type Room = "write" | "projects" | "copy" | "darkroom" | "photos" | "notes" | "access";

export const ROOM_ORDER: Room[] = ["write", "projects", "copy", "darkroom", "photos", "notes", "access"];

// The nav names a room; the line under its title says what it is for and
// where its work ends up, which is the question a name alone cannot answer.
export const ROOMS: Record<Room, { label: string; lede: string }> = {
  write: {
    label: "Write",
    lede: "Posts for /writing. Drafts stay private until you publish.",
  },
  projects: {
    label: "Projects",
    lede: "Case studies for /work and the home page directory. Drafts stay private until you publish.",
  },
  copy: {
    label: "Copy",
    lede: "The home page's words — the first screen, the section headlines, About. Your wording replaces the original; clear a field to bring it back.",
  },
  darkroom: {
    label: "Darkroom",
    lede: "Photo essays for /photo. Writing and frames, in the order they publish.",
  },
  photos: {
    label: "Photos",
    lede: "Your photo library. Upload once, use in any essay or post — nothing here is public by itself.",
  },
  notes: {
    label: "Notes",
    lede: "Guest notes waiting for you. Publish, hide or delete.",
  },
  access: {
    label: "Access",
    lede: "People asking to read the case studies.",
  },
};

export function RoomHeader({ room, action }: { room: Room; action?: ReactNode }) {
  const { label, lede } = ROOMS[room];
  return (
    <header className="flex flex-wrap items-center justify-start lg:justify-between gap-x-6 gap-y-3 mb-4 lg:mb-6">
      {/* The room's name is in the bar on a phone; the line under it is for
          a computer, where there is room for it (17 Dec 2026). */}
      <div className="min-w-0 hidden lg:block">
        <h2 className="text-[15px] leading-[1.5] font-medium tracking-[-0.02em] text-fg">{label}</h2>
        <p className="text-[13px] leading-[1.7] text-fg-muted mt-0.5">{lede}</p>
      </div>
      <h2 className="sr-only lg:hidden">{label}</h2>
      {action}
    </header>
  );
}

// ── fields ─────────────────────────────────────────────────────────────────
export const labelClass = "block text-[11px] leading-[1.6] text-fg-label";
export const hintClass = "text-[11px] leading-[1.7] text-fg-muted";
// 16px on a phone: iOS zooms the page into any field set smaller.
export const inputClass =
  "w-full h-11 rounded-lg border border-border bg-bg px-3 text-[16px] sm:text-[13px] text-fg placeholder:text-fg-muted focus:border-fg transition-colors duration-200";
export const textareaClass =
  "block w-full rounded-lg border border-border bg-bg px-3 py-3 text-[16px] sm:text-[13px] leading-[1.8] text-fg placeholder:text-fg-muted focus:border-fg transition-colors duration-200";

/** A text box that grows with what is written (min three lines), so a phone never hides half an answer. */
export const growTextareaClass = `${textareaClass} min-h-28 [field-sizing:content]`;

/**
 * A label that stays above its field. A placeholder standing in for one
 * disappears on the first keystroke, and with it the only clue to what the
 * field was for. The hint sits on the label's line, so it is part of the
 * field's name for a screen reader too.
 */
export function Field({
  label,
  hint,
  children,
  className = "",
}: {
  label: ReactNode;
  hint?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="flex flex-wrap items-baseline justify-between gap-x-3 mb-2">
        <span className={labelClass}>{label}</span>
        {hint && <span className={hintClass}>{hint}</span>}
      </span>
      {children}
    </label>
  );
}

// ── buttons ────────────────────────────────────────────────────────────────
type Variant = "primary" | "secondary" | "quiet" | "chip" | "confirm";

const BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[opacity,border-color,color,background-color] duration-200 disabled:cursor-not-allowed";

// A chip's hit area, kept apart so the confirming chip below shares it.
const CHIP_BOX =
  "relative min-w-7 px-2 py-1 rounded-md border bg-bg text-[11px] leading-[1.6] disabled:opacity-30 after:absolute after:inset-x-0 after:-inset-y-2 sm:after:-inset-y-1.5 after:content-['']";

const VARIANT: Record<Variant, string> = {
  // The one action a screen is for. There is at most one of these in view.
  primary:
    "h-11 px-4 rounded-lg bg-fg text-bg text-[13px] font-medium hover:opacity-90 disabled:opacity-50",
  secondary:
    "h-11 px-4 rounded-lg border border-border bg-bg text-fg text-[13px] font-medium hover:border-border-strong disabled:opacity-50",
  quiet:
    "h-11 px-3 rounded-lg text-fg-body text-[13px] font-medium hover:text-fg hover:bg-bg-muted disabled:opacity-50",
  // Small controls on a row. The box is 28px, the same as the hold-to-approve
  // chip it sits beside; the pseudo-element takes the part a thumb lands on
  // to 44px on a phone without making the row any taller.
  chip: `${CHIP_BOX} border-border text-fg-body hover:text-fg hover:border-border-strong`,
  // The second press of something that cannot be undone: same size as the
  // chip it replaces, drawn in ink so it is plainly not the first press.
  confirm: `${CHIP_BOX} border-fg text-fg font-medium`,
};

export function buttonClass(variant: Variant = "secondary", extra = "") {
  return `${BASE} ${VARIANT[variant]} ${extra}`;
}

export function Button({
  variant = "secondary",
  className = "",
  type = "button",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button type={type} className={buttonClass(variant, className)} {...rest} />;
}

export function Plus() {
  return (
    <svg viewBox="0 0 14 14" className="w-3.5 h-3.5 stroke-current stroke-[1.5] [stroke-linecap:round]" fill="none" aria-hidden="true">
      <path d="M7 2.5v9M2.5 7h9" />
    </svg>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 14 14"
      className={`w-3.5 h-3.5 shrink-0 stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M3.5 5.5L7 9l3.5-3.5" />
    </svg>
  );
}

// ── state ──────────────────────────────────────────────────────────────────
/**
 * Draft or published, spelled out. The accent is the site's one colour and
 * it is spent here, on "this is live"; the selection pair it borrows keeps
 * dark ink on it in both themes, where --fg would turn pale on a pale fill.
 */
export function Badge({ live, children }: { live: boolean; children: ReactNode }) {
  return (
    <span
      className={`inline-flex items-center shrink-0 px-2 py-0.5 rounded-md text-[11px] leading-[1.6] ${
        live
          ? "bg-[var(--accent-soft)] text-[var(--sel-fg)]"
          : "border border-border-strong text-fg-body"
      }`}
    >
      {children}
    </span>
  );
}

export function StatusChip({ published, note }: { published: boolean; note?: string }) {
  return (
    <span className="inline-flex items-center gap-2 min-w-0">
      <Badge live={published}>{published ? "Published" : "Draft"}</Badge>
      {note && <span className="text-[11px] leading-[1.6] text-fg-muted truncate">· {note}</span>}
    </span>
  );
}

export type Busy = null | "draft" | "publish" | "update" | "unpublish";
export interface Message {
  tone: "error" | "done";
  text: string;
}

const BUSY_LABEL: Record<Exclude<Busy, null>, string> = {
  draft: "Saving…",
  publish: "Publishing…",
  update: "Updating…",
  unpublish: "Unpublishing…",
};

/**
 * Where an editor's work leaves it. Pinned to the bottom of the screen, so
 * the answer to "how do I publish this" is in view however long the piece
 * is, and the two outcomes are two buttons with their outcome in the label —
 * not one Save that does whichever a checkbox halfway up the page says.
 *
 * Once a piece is live, "Save draft" would quietly take it down, so it gives
 * way to Update and a separate, quieter Unpublish.
 */
export function ActionBar({
  published,
  dirty,
  saved,
  busy,
  live,
  message,
  onDraft,
  onPublish,
  onUnpublish,
  onPreview,
  compact = false,
}: {
  published: boolean;
  dirty: boolean;
  /** Saved in this sitting, and nothing changed since. */
  saved: boolean;
  busy: Busy;
  /** The public address, once there is one to visit. */
  live?: string;
  message: Message | null;
  onDraft: () => void;
  onPublish: () => void;
  onUnpublish: () => void;
  /** Open the piece as a reader sees it, unsaved edits included, over the
   *  editor; closing it leaves you where you were (17 Dec 2026). */
  onPreview?: () => void;
  /** One row on a phone (17 Dec 2026): the less-used actions (View live,
   *  Unpublish) go into a "More" menu, so the bar is one line under the text. */
  compact?: boolean;
}) {
  const note = busy ? undefined : dirty ? "unsaved changes" : saved ? "saved" : undefined;
  // A success line goes stale the moment the piece changes again; an error
  // stays until the next attempt replaces it.
  const shown = message && (message.tone === "error" || !dirty) ? message : null;

  if (compact) return (
    <div className="sticky bottom-0 z-10 mt-8 -mx-6 px-6 lg:mx-0 lg:px-0 bg-bg border-t border-border pb-[max(env(safe-area-inset-bottom),8px)]">
      {/* The writing toolbar of the block editor lands here (BlockEditor). */}
      <div data-studio-toolbar="" />
      <div aria-live="polite" aria-atomic="true">
        {shown && (
          <p className={`pt-2 text-[13px] leading-[1.6] ${shown.tone === "error" ? "text-fg font-medium" : "text-fg-body"}`}>
            {shown.text}
          </p>
        )}
      </div>
      <div className="flex items-center gap-x-3 pt-2">
        <span className="inline-flex items-center gap-1.5 min-w-0 text-[12px] leading-[1.5] text-fg-body">
          <span aria-hidden="true" className={`h-2 w-2 shrink-0 rounded-full ${published ? "bg-[var(--accent-soft)] ring-1 ring-[var(--sel-fg)]/30" : "border border-fg-muted"}`} />
          <span className="truncate">
            {note === "unsaved changes"
              ? <>Not saved<span className="sr-only">, {published ? "live" : "draft"}</span></>
              : `${published ? "Live" : "Draft"}${note ? ` · ${note}` : ""}`}
          </span>
        </span>
        {onPreview && (
          <button type="button" onClick={onPreview}
            className="min-h-10 shrink-0 text-[13px] font-medium text-fg underline decoration-border-strong underline-offset-[3px]">
            Preview
          </button>
        )}
        <span className="ml-auto flex items-center gap-1.5 shrink-0">
          <details className="relative">
            <summary aria-label="More actions"
              className="grid place-items-center w-10 h-10 cursor-pointer list-none rounded-md text-fg-muted hover:text-fg hover:bg-bg-muted [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="text-[18px] leading-none">⋯</span>
            </summary>
            <div className="absolute bottom-12 right-0 z-20 w-48 rounded-lg border border-border bg-bg p-1 shadow-lg">
              {published && live && (
                <a href={live} target="_blank" rel="noopener"
                  className="flex min-h-11 items-center rounded-md px-3 text-[14px] sm:text-[13px] text-fg hover:bg-bg-muted">
                  View live <span aria-hidden="true">&nbsp;↗</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
              {published ? (
                <button type="button" onClick={onUnpublish} disabled={busy !== null}
                  className="flex w-full min-h-11 items-center rounded-md px-3 text-left text-[14px] sm:text-[13px] text-fg hover:bg-bg-muted disabled:opacity-40">
                  {busy === "unpublish" ? BUSY_LABEL.unpublish : "Unpublish"}
                </button>
              ) : (
                <button type="button" onClick={onDraft} disabled={busy !== null}
                  className="flex w-full min-h-11 items-center rounded-md px-3 text-left text-[14px] sm:text-[13px] text-fg hover:bg-bg-muted disabled:opacity-40">
                  {busy === "draft" ? BUSY_LABEL.draft : "Save as draft"}
                </button>
              )}
            </div>
          </details>
          {!published && (
            <span className="hidden sm:inline">
              <Button variant="secondary" onClick={onDraft} disabled={busy !== null}>
                {busy === "draft" ? BUSY_LABEL.draft : "Save draft"}
              </Button>
            </span>
          )}
          <Button variant="primary" onClick={onPublish} disabled={busy !== null}>
            {busy === "publish" || busy === "update" ? BUSY_LABEL[busy] : published ? "Update" : "Publish"}
          </Button>
        </span>
      </div>
    </div>
  );

  return (
    <div className="sticky bottom-0 z-10 mt-8 -mx-6 px-6 lg:mx-0 lg:px-0 bg-bg border-t border-border pt-3 pb-[max(env(safe-area-inset-bottom),12px)]">
      <div data-studio-toolbar="" />
      <div aria-live="polite" aria-atomic="true">
        {shown && (
          <p
            className={`text-[13px] leading-[1.7] mb-3 ${
              shown.tone === "error" ? "text-fg font-medium" : "text-fg-body"
            }`}
          >
            {shown.text}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
        <div className="flex items-center gap-x-4 gap-y-1 flex-wrap min-w-0">
          <StatusChip published={published} note={note} />
          {onPreview && (
            <button
              type="button"
              onClick={onPreview}
              className="min-h-10 text-[13px] leading-[1.7] font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200"
            >
              Preview
            </button>
          )}
          {published && live && (
            <a
              href={live}
              target="_blank"
              rel="noopener"
              className="text-[13px] leading-[1.7] font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200"
            >
              View live <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>
        {/* One row on a phone whenever it fits — every pixel of this bar is
            a pixel less of the piece above it. */}
        <div className="flex items-center gap-2 ml-auto">
          {published ? (
            <Button variant="quiet" onClick={onUnpublish} disabled={busy !== null}>
              {busy === "unpublish" ? BUSY_LABEL.unpublish : "Unpublish"}
            </Button>
          ) : (
            <Button variant="secondary" onClick={onDraft} disabled={busy !== null}>
              {busy === "draft" ? BUSY_LABEL.draft : "Save draft"}
            </Button>
          )}
          <Button variant="primary" onClick={onPublish} disabled={busy !== null}>
            {busy === "publish" || busy === "update"
              ? BUSY_LABEL[busy]
              : published
                ? "Update"
                : "Publish"}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ── lists ──────────────────────────────────────────────────────────────────
export interface Item {
  id: string;
  slug: string;
  title: string;
  date: string;
  published: boolean;
  /** When it was last saved (ISO). Lists sort by it when it is there. */
  updated?: string;
  /** Projects: the shelf, for the filter. */
  track?: string;
  /** Extra words the search box looks in: the claim, the kicker. */
  find?: string;
}

type Sort = "edited" | "date" | "title";
const PAGE = 20;
const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** "2026-10-01" or an ISO timestamp → "1 Oct 2026". */
export function when(iso: string) {
  if (!iso) return "";
  // A bare date is a calendar day, not midnight in London; read in local time
  // it slips to the day before anywhere west of Greenwich.
  const dayOnly = /^\d{4}-\d{2}-\d{2}$/.test(iso);
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(dayOnly ? { timeZone: "UTC" } : {}),
  });
}

/**
 * The pieces that already exist, beside the one being edited. A column of
 * its own on a wide screen; on a phone it folds behind one button so the
 * editor is what the screen opens on, with New always beside it.
 */
export function ItemList({
  noun,
  items,
  error,
  openId,
  openingId,
  draftTitle,
  onOpen,
  onNew,
  tracks,
}: {
  noun: string;
  items: Item[] | null;
  error: string | null;
  openId?: string;
  /** The item being fetched: its row says "Opening…" until it is in the editor. */
  openingId?: string;
  /** The title of a piece that has not been saved yet, shown as its row. */
  draftTitle: string;
  onOpen: (item: Item) => void;
  onNew: () => void;
  /** Shelves to filter by (projects), value → label. */
  tracks?: { value: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  // PRD N1, N2 (17 Dec 2026): 66 projects in one long column was the thing
  // he scrolled through on his phone to find one study. Search, filter and
  // sort sit above the list, and it shows 20 at a time.
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"all" | "draft" | "live">("all");
  const [track, setTrack] = useState("all");
  const [sort, setSort] = useState<Sort>("edited");
  const [shown, setShown] = useState(PAGE);
  const [filters, setFilters] = useState(false);

  const found = useMemo(() => {
    if (!items) return null;
    const words = fold(query).split(/\s+/).filter(Boolean);
    const out = items.filter((it) => {
      if (status === "draft" && it.published) return false;
      if (status === "live" && !it.published) return false;
      if (track !== "all" && it.track !== track) return false;
      if (!words.length) return true;
      const hay = fold(`${it.title} ${it.slug} ${it.find ?? ""}`);
      return words.every((w) => hay.includes(w));
    });
    const key = (it: Item) => (sort === "edited" ? it.updated || it.date : it.date) || "";
    return sort === "title"
      ? [...out].sort((a, b) => a.title.localeCompare(b.title))
      : [...out].sort((a, b) => key(b).localeCompare(key(a)));
  }, [items, query, status, track, sort]);

  const count = items && !error ? ` · ${items.length}` : "";
  const filtering = query.trim() !== "" || status !== "all" || track !== "all";
  /** Filters set behind the Filter button, shown as a count on it. */
  const picked = (status !== "all" ? 1 : 0) + (track !== "all" ? 1 : 0) + (sort !== "edited" ? 1 : 0);

  const row = (active: boolean) =>
    `block w-full text-left rounded-lg px-3 py-3 transition-colors duration-200 ${
      active ? "bg-bg-muted" : "hover:bg-bg-subtle"
    }`;
  const chip = (on: boolean) =>
    `h-9 px-3 rounded-full border text-[13px] transition-colors duration-200 ${
      on ? "border-fg bg-fg text-bg" : "border-border text-fg-body hover:border-border-strong"
    }`;

  return (
    <div>
      <div className="flex gap-2 lg:block">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden flex-1 min-w-0 h-11 px-3 rounded-lg border border-border bg-bg hover:border-border-strong flex items-center justify-between gap-2 text-[13px] font-medium text-fg transition-colors duration-200"
        >
          <span className="truncate">
            {openingId ? "Opening…" : <>Your {noun}s{count}</>}
          </span>
          <Chevron open={open} />
        </button>
        <Button variant="secondary" onClick={onNew} className="lg:w-full">
          <Plus />
          New {noun}
        </Button>
      </div>

      <div id={listId} className={`${open ? "block" : "hidden"} lg:block mt-3 lg:mt-6`}>
        <p className={`${labelClass} hidden lg:block mb-2`}>
          Your {noun}s{count}
        </p>

        {items && items.length > 6 && (
          <div className="space-y-2 mb-3">
            {/* 17 Dec 2026: the chips and the sort took half a phone screen
                before the first result. One line now: the search box and a
                Filter button; the chips and the sort open behind it. */}
            <div className="flex gap-2">
              <label className="sr-only" htmlFor={`${listId}-q`}>Search your {noun}s</label>
              <input
                id={`${listId}-q`}
                type="search"
                value={query}
                onChange={(e) => { setQuery(e.target.value); setShown(PAGE); }}
                placeholder={`Search ${items.length} ${noun}s`}
                className={`${inputClass} flex-1 min-w-0`}
              />
              <button
                type="button"
                aria-expanded={filters}
                aria-controls={`${listId}-f`}
                onClick={() => setFilters((f) => !f)}
                className={`shrink-0 h-11 px-3 rounded-lg border text-[13px] flex items-center gap-1.5 transition-colors duration-200 ${
                  filters || picked ? "border-fg text-fg" : "border-border text-fg-body hover:border-border-strong"
                }`}
              >
                Filter
                {picked > 0 && (
                  <span className="grid place-items-center min-w-5 h-5 px-1 rounded-full bg-fg text-bg text-[11px] tabular-nums">{picked}</span>
                )}
              </button>
            </div>
            {filters && (
              <div id={`${listId}-f`} className="space-y-2 rounded-lg border border-border p-3">
                <div className="flex flex-wrap gap-1.5" role="group" aria-label="Status">
                  {([["all", "All"], ["draft", "Drafts"], ["live", "Published"]] as const).map(([v, l]) => (
                    <button key={v} type="button" aria-pressed={status === v} onClick={() => { setStatus(v); setShown(PAGE); }} className={chip(status === v)}>{l}</button>
                  ))}
                </div>
                {tracks && (
                  <div className="flex flex-wrap gap-1.5" role="group" aria-label="Shelf">
                    {[{ value: "all", label: "Every shelf" }, ...tracks].map((t) => (
                      <button key={t.value} type="button" aria-pressed={track === t.value} onClick={() => { setTrack(t.value); setShown(PAGE); }} className={chip(track === t.value)}>{t.label}</button>
                    ))}
                  </div>
                )}
                <label className="flex items-center gap-2 text-[13px] text-fg-body">
                  <span className="shrink-0">Sort</span>
                  <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}
                    className="h-9 bg-bg text-[16px] sm:text-[13px] text-fg border border-border rounded-md px-2">
                    <option value="edited">Last edited</option>
                    <option value="date">Date on the study</option>
                    <option value="title">Title A to Z</option>
                  </select>
                </label>
              </div>
            )}
            {filtering && found && (
              <p className={hintClass} role="status">
                {found.length} of {items.length} shown.{" "}
                <button type="button" className="underline" onClick={() => { setQuery(""); setStatus("all"); setTrack("all"); }}>Clear</button>
              </p>
            )}
          </div>
        )}

        <ul className="-mx-3 space-y-0.5">
          {openId === undefined && (
            <li>
              <div aria-current="true" className={row(true)}>
                <span className="block text-[13px] leading-[1.5] font-medium text-fg truncate">
                  {draftTitle.trim() || "Untitled"}
                </span>
                <span className="block text-[11px] leading-[1.6] text-fg-muted mt-1">
                  New {noun}, not saved yet
                </span>
              </div>
            </li>
          )}
          {error ? (
            <li className="px-3 py-2 text-[13px] leading-[1.7] text-fg-body">{error}</li>
          ) : found === null ? (
            <li className="px-3 py-2 text-[13px] text-fg-muted">Loading…</li>
          ) : found.length === 0 && (
            <li className="px-3 py-2 text-[13px] leading-[1.7] text-fg-muted">
              {items && items.length ? `No ${noun} matches that.` : `Nothing saved yet. Each ${noun} you save is listed here.`}
            </li>
          )}
          {!error && found?.slice(0, shown).map((item) => (
            <li key={item.id}>
              <button
                type="button"
                aria-current={item.id === openId ? "true" : undefined}
                aria-busy={item.id === openingId || undefined}
                onClick={() => {
                  setOpen(false);
                  onOpen(item);
                }}
                className={row(item.id === openId)}
              >
                <span className="block text-[13px] leading-[1.5] font-medium text-fg truncate">
                  {item.title}
                </span>
                <span className="flex items-center gap-2 mt-1">
                  <Badge live={item.published}>{item.published ? "Published" : "Draft"}</Badge>
                  {item.id === openingId ? (
                    <span role="status" className="text-[11px] leading-[1.6] text-fg-muted">Opening…</span>
                  ) : (item.updated || item.date) && (
                    <span className="text-[11px] leading-[1.6] text-fg-muted tabular-nums">
                      {sort === "edited" && item.updated ? `edited ${when(item.updated)}` : when(item.date)}
                    </span>
                  )}
                </span>
              </button>
            </li>
          ))}
        </ul>
        {found && found.length > shown && (
          <Button onClick={() => setShown((n) => n + PAGE)} className="mt-3 w-full">
            Show {Math.min(PAGE, found.length - shown)} more
          </Button>
        )}
      </div>
    </div>
  );
}

/** List beside editor from 1024px; stacked, list first, below that. */
export function TwoPane({ label, list, children }: { label: string; list: ReactNode; children: ReactNode }) {
  return (
    <div className="lg:grid lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12 lg:items-start">
      {/* The list stays in view beside a long study on a computer. */}
      <nav aria-label={label} className="mb-5 lg:mb-0 lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto lg:pr-1 [scrollbar-width:thin]">
        {list}
      </nav>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

// ── sheets ─────────────────────────────────────────────────────────────────
/**
 * A panel over the page: from the bottom on a phone, from the right on a
 * wider screen (17 Dec 2026). The writing page keeps only the text; the
 * study's details and its checks open here, one tap away, and closing puts
 * you back where you were. Escape and the backdrop close it.
 */
export function Sheet({
  open,
  onClose,
  title,
  children,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const heading = useId();
  useEffect(() => {
    if (!open) return;
    const back = document.activeElement as HTMLElement | null;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", key);
    const html = document.documentElement;
    const was = html.style.overflow;
    html.style.overflow = "hidden";
    requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
    return () => {
      window.removeEventListener("keydown", key);
      html.style.overflow = was;
      back?.focus?.({ preventScroll: true });
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-stretch sm:justify-end">
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 bg-black/40" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={heading}
        tabIndex={-1}
        className={`relative w-full max-h-[88dvh] sm:max-h-none sm:h-full overflow-y-auto overscroll-contain rounded-t-2xl sm:rounded-none bg-bg shadow-xl focus:outline-none ${
          wide ? "sm:max-w-[34rem]" : "sm:max-w-[28rem]"
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-bg px-5 py-2">
          <h2 id={heading} className="text-[15px] font-medium text-fg">{title}</h2>
          <button type="button" onClick={onClose}
            className="min-h-11 px-3 -mr-3 rounded-md text-[14px] sm:text-[13px] text-fg hover:bg-bg-muted">
            Done
          </button>
        </div>
        <div className="px-5 pt-4 pb-[max(env(safe-area-inset-bottom),24px)]">{children}</div>
      </div>
    </div>
  );
}

// ── photographs in ─────────────────────────────────────────────────────────
export interface Pending {
  name: string;
  state: "compressing" | "uploading" | "failed";
  error?: string;
  /** "6.2 MB → 410 KB", once compressing is done. */
  saved?: string;
}

/**
 * Where photographs come in. On a phone there is nothing to drag, so the
 * button is the way in and is set as one; the drop target is the same box,
 * for the laptop.
 */
export function DropZone({
  onFiles,
  hint,
  extra,
}: {
  onFiles: (files: FileList) => void;
  hint: ReactNode;
  /** A second way to add to the same place, set beside Choose photos. */
  extra?: ReactNode;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [drag, setDrag] = useState(false);

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setDrag(true);
      }}
      // Leaving for a child is not leaving; without this the outline flickers
      // every time the pointer crosses the button inside.
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDrag(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        setDrag(false);
        onFiles(e.dataTransfer.files);
      }}
      className={`rounded-xl border border-dashed px-4 py-6 sm:px-6 sm:py-8 text-center transition-colors duration-200 ${
        drag ? "border-fg bg-bg-muted" : "border-border-strong"
      }`}
    >
      <p className="text-[13px] leading-[1.7] text-fg-body">
        <span className="hidden [@media(hover:hover)]:inline">Drop photographs here, as many at once as you like.</span>
        <span className="[@media(hover:hover)]:hidden">Add as many photographs at once as you like.</span>
      </p>
      <div className="mt-4 flex flex-col sm:flex-row sm:justify-center gap-2">
        <Button variant="secondary" onClick={() => input.current?.click()} className="w-full sm:w-auto">
          <Plus />
          Choose photos
        </Button>
        {extra}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          if (e.target.files) onFiles(e.target.files);
          e.target.value = "";
        }}
      />
      <p className={`${hintClass} mt-4 max-w-[56ch] mx-auto`}>{hint}</p>
    </div>
  );
}

export function PendingList({ pending }: { pending: Pending[] }) {
  if (!pending.length) return null;
  return (
    <ul className="space-y-2">
      {pending.map((p, i) => (
        <li key={`${p.name}-${i}`} className="flex flex-wrap gap-x-3 text-[11px] leading-[1.7] text-fg-body">
          <span className="truncate max-w-[240px]">{p.name}</span>
          <span className={p.state === "failed" ? "text-fg font-medium" : "text-fg-muted"}>
            {p.state === "failed" ? `failed: ${p.error}` : `${p.state}…`}
          </span>
          {p.saved && <span className="font-mono text-fg-muted">{p.saved}</span>}
        </li>
      ))}
    </ul>
  );
}
