"use client";
// app/components/ShelfBox.tsx
//
// One shelf of folders in a box of a fixed height: two rows, however many
// projects there are. 55 studies used to run to ten screens of page.
//
// It moves by the panel on its right: a button up, a button down, and between
// them one line per pageful, pressed to go straight there. The mouse wheel is
// left to the page on purpose. A box that took the wheel would hold a reader
// for all 28 rows on the way to the next section, which is the same endless
// scroll in a smaller window.
import { useCallback, useEffect, useRef, useState } from "react";
import { useLang } from "./useLang";

/** Room over the first row for the cards that rise out of a folder, and under
 *  the last for its shadow. Both under the 32px between rows, so a
 *  neighbouring row never shows. */
const ABOVE = 28;
const BELOW = 24;
const MAX_ROWS = 2;
/** The box cuts off what is outside it, and the folders' wide soft shadows end
 *  there in a straight line. Fading the last few pixels hides the cut. */
const FADE =
  "linear-gradient(to right, transparent, #000 22px, #000 calc(100% - 22px), transparent), " +
  "linear-gradient(to bottom, transparent, #000 12px, #000 calc(100% - 18px), transparent)";
/** Shortest a line's press area gets before lines start to stand for more
 *  than one pageful each, and what the buttons and the count take. */
const LINE = 24;
const PANEL_REST = 130;
/** The nav bar, and air above and below the box. */
const CHROME = 110;

interface Layout {
  height: number;
  /** Each pageful: where the box scrolls to, and the first folder it shows. */
  stops: { top: number; first: number }[];
  perPage: number;
}

export function ShelfBox({ label, count, children }: { label: string; count: number; children: React.ReactNode }) {
  const lang = useLang();
  const box = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<Layout | null>(null);
  const [page, setPage] = useState(0);
  const pageRef = useRef(0);

  const cards = () => [...(box.current?.querySelectorAll<HTMLElement>(".folder-rail > *") ?? [])];

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      const top0 = el.getBoundingClientRect().top - el.scrollTop;
      const tops: number[] = [];
      let rowHeight = 0;
      let perRow = 0;
      for (const c of cards()) {
        const r = c.getBoundingClientRect();
        if (!r.height) return;
        const top = Math.round(r.top - top0);
        if (!tops.length || top - tops[tops.length - 1] > 4) tops.push(top);
        if (tops.length === 1) perRow++;
        rowHeight = Math.max(rowHeight, r.height);
      }
      if (!tops.length) return;
      const pitch = tops.length > 1 ? tops[1] - tops[0] : rowHeight;
      const fit = Math.floor((window.innerHeight - CHROME - ABOVE - BELOW + pitch - rowHeight) / pitch);
      const rows = Math.max(1, Math.min(MAX_ROWS, fit, tops.length));
      // The last pageful starts early enough to be a full one.
      const stops = Array.from({ length: Math.ceil(tops.length / rows) }, (_, i) => {
        const row = Math.min(i * rows, tops.length - rows);
        return { top: tops[row] - ABOVE, first: row * perRow };
      });
      setLayout({ height: Math.ceil(ABOVE + (rows - 1) * pitch + rowHeight + BELOW), stops, perPage: rows * perRow });
      // A new width moves every row; stay on the pageful being looked at.
      const at = Math.min(pageRef.current, stops.length - 1);
      pageRef.current = at;
      setPage(at);
      requestAnimationFrame(() => el.scrollTo({ top: stops[at].top, behavior: "instant" }));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el.firstElementChild ?? el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [count]);

  const go = useCallback(
    (to: number) => {
      if (!layout) return;
      const at = Math.max(0, Math.min(layout.stops.length - 1, to));
      pageRef.current = at;
      setPage(at);
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      box.current?.scrollTo({ top: layout.stops[at].top, behavior: still ? "instant" : "smooth" });
    },
    [layout]
  );

  // Tabbing into a folder on another pageful turns to that pageful.
  const onFocus = (e: React.FocusEvent) => {
    if (!layout) return;
    const i = cards().findIndex((c) => c.contains(e.target));
    const now = layout.stops[pageRef.current].first;
    if (i >= 0 && (i < now || i >= now + layout.perPage)) go(Math.floor(i / layout.perPage));
  };

  const pages = layout?.stops.length ?? 1;
  const lines = Math.max(2, Math.min(pages, Math.floor(((layout?.height ?? 0) - PANEL_REST) / LINE)));
  const pageOf = (line: number) => Math.round((line * (pages - 1)) / (lines - 1));
  const lit = Math.round((page * (lines - 1)) / Math.max(1, pages - 1));
  const first = layout?.stops[page]?.first ?? 0;
  const last = layout ? Math.min(count, first + layout.perPage) : count;
  const say = (en: string, id: string) => (lang === "id" ? id : en);

  const arrow = (dir: -1 | 1) => (
    <button
      type="button"
      onClick={() => go(page + dir)}
      disabled={dir < 0 ? page === 0 : page >= pages - 1}
      aria-label={dir < 0 ? say("Previous projects", "Project sebelumnya") : say("Next projects", "Project berikutnya")}
      className="grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-full border border-border bg-bg text-fg
        transition-colors duration-200 hover:border-fg disabled:cursor-default disabled:opacity-30 disabled:hover:border-border"
    >
      <svg viewBox="0 0 12 12" aria-hidden="true" fill="none"
        className="h-3.5 w-3.5 stroke-current stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round]">
        <path d={dir < 0 ? "M2 7.5l4-4 4 4" : "M2 4.5l4 4 4-4"} />
      </svg>
    </button>
  );

  return (
    <div data-shelf-box className="relative flex min-w-0 gap-4">
      {/* The side padding is taken back by the margin: an open folder leans a
          little past its column and must not be cut there. */}
      <div
        ref={box}
        onFocus={onFocus}
        style={{ height: layout?.height ?? 660, paddingTop: ABOVE, paddingBottom: BELOW, marginTop: -ABOVE, maskImage: FADE, maskComposite: "intersect" }}
        className="relative -mx-10 min-w-0 flex-1 overflow-hidden px-10"
      >
        {children}
      </div>
      {pages > 1 && (
        <div
          role="group"
          aria-label={say(`${label}: move through the projects`, `${label}: geser daftar project`)}
          // Beside the column where the page has the room, inside it otherwise.
          data-shelf-panel=""
          className="relative z-10 flex w-11 flex-none flex-col items-center gap-2 lg:absolute lg:inset-y-0 lg:left-full lg:ml-8"
        >
          {arrow(-1)}
          <div className="flex min-h-0 w-full flex-1 flex-col">
            {Array.from({ length: lines }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(pageOf(i))}
                aria-label={say(`Page ${pageOf(i) + 1} of ${pages}`, `Halaman ${pageOf(i) + 1} dari ${pages}`)}
                aria-current={i === lit ? "true" : undefined}
                className="group flex min-h-0 w-full flex-1 cursor-pointer items-center justify-center"
              >
                <span
                  aria-hidden="true"
                  className={`block h-[3px] rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                    i === lit ? "w-8 bg-fg" : "w-4 bg-fg-muted/50 group-hover:w-8 group-hover:bg-fg"
                  }`}
                />
              </button>
            ))}
          </div>
          {arrow(1)}
          <p aria-live="polite" className="whitespace-nowrap font-mono text-[11px] tabular-nums leading-[1.5] text-fg-muted">
            {first + 1}–{last}/{count}
          </p>
        </div>
      )}
    </div>
  );
}
