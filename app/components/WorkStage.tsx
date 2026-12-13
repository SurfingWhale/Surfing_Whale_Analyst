// app/components/WorkStage.tsx
//
// The index set the way the reference sets it: white type standing on the
// work itself, at display size, with the row you are on underlined in an
// accent and everything else stepping back.
//
// One thing had to be solved rather than copied. The reference stands its
// type on photographs — a room, a person, mid-tone and busy in the right
// places. These rows carry pale maps on near-white paper, and white type over
// an isochrone is invisible. So the media sits under a scrim heavy enough to
// carry text and light enough to still read as the picture it is, and the
// picture is blurred past reading, because a legend and street labels behind a
// headline is noise either way. The stage runs edge to edge, so object-cover
// scales the screenshot with the viewport and its figures grow with it; the
// blur grows too (2vw on a wide screen) so they never come back legible.
//
// Everything else is the reference: the path heading, the counter, the year
// as a superior, the accent rule under the live row, the arrow chip.
//
// ON A PHONE, ONE TRACK AT A TIME. At display size every name is its own
// line, and nineteen of them in one column read as a list that never ends —
// the counter said 04 / 07 while the list ran on into the next track and the
// one after. On a narrow screen the tracks are tabs above the list, and the
// list holds only the one picked: nine rows at most, with the counter, the
// path heading and the backdrop all about that track. From 640px up every
// row is shown, as before.
//
// FIVE AT A TIME, WITH A RAIL. Even one track ran to twenty-odd display-size
// names, and a list that only goes on reads as a feed. A "load more" button
// was tried and was worse: a tap every five rows is still work. So a phone
// shows five rows, and as the reader reaches the end, pulsing skeleton rows
// stand in for a moment and the next five arrive by themselves. Beside the
// list runs a slim rail of ranges (01, 06, 11 ...): it shows where in the
// track you are and how far the track goes, and a tap or a drag on it jumps
// straight to a range, loading it first if it is not loaded yet. The rows
// beyond the batch are hidden by a max-sm class, not removed, so the server's
// HTML, search engines and a wide screen still hold the whole index.
"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { WorkRow } from "./WorkIndex";
import { thumb } from "@/app/lib/thumb";
import { useLang } from "./useLang";
import { TOPICS, inTopic } from "@/app/lib/topics";

/** Lower case, accents off, so "Peta" finds "peta" and "Café" finds "cafe". */
const fold = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

const BATCH = 5;
// Long enough to read as "loading the next five", short enough not to be a wait.
const SKELETON_MS = 380;

export function WorkStage({ rows, label }: { rows: WorkRow[]; label: string }) {
  const [active, setActive] = useState(0);
  // The row that was live before this one, kept mounted so it can fade out.
  const [prev, setPrev] = useState(-1);
  const last = useRef(0);
  useEffect(() => {
    if (last.current !== active) { setPrev(last.current); last.current = active; }
  }, [active]);
  // The track a phone is showing. Wider screens show every track and ignore
  // it; the rows outside it are hidden by a max-sm class, not removed, so the
  // server's HTML and a wide screen hold the whole index.
  const [tab, setTab] = useState(rows[0]?.group ?? "");
  // How many rows of the picked track a phone shows, and whether the next
  // batch is on its way (skeleton rows standing in for it).
  const [limit, setLimit] = useState(BATCH);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const id = useLang() === "id";
  // Touch mode. False on the server and on the first client paint, so the two
  // agree; the effect below turns it on only where there is no pointer.
  const [touch, setTouch] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  // On a phone the list is a pane half a screen tall that scrolls inside
  // itself, so the page does not grow with every study added and the next
  // section shows straight away. On a wider screen this div is just a div.
  const paneRef = useRef<HTMLDivElement>(null);
  const inPane = () => {
    const el = paneRef.current;
    return !!el && el.scrollHeight > el.clientHeight + 1 && getComputedStyle(el).overflowY !== "visible";
  };
  const shown = rows[active] ?? rows[0];

  // SEARCH. With fifty-odd studies, five at a time and a rail still leave a
  // reader hunting for the one they remember. The box sits above the list
  // (always in view: on a phone only the list scrolls, on a wide screen it is
  // sticky), filters as you type across every track, and matches the full
  // title, the short name, the method line and the topic names in both
  // languages, every word required. The topic chips stand in for the track
  // tabs while it is open, so it costs the half-screen block no height.
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const hay = useMemo(
    () =>
      rows.map((r) => {
        const text = `${r.title} ${r.short ?? ""} ${r.method}`;
        const names = TOPICS.filter((t) => inTopic(t, text, !!r.app)).map((t) => `${t.en} ${t.id}`);
        return fold(`${text} ${r.group} ${names.join(" ")}`);
      }),
    [rows]
  );
  const words = fold(q).split(/\s+/).filter(Boolean);
  const searching = words.length > 0 || topic !== null;
  const hits = useMemo(() => {
    const out = new Set<number>();
    if (!searching) return out;
    const t = TOPICS.find((x) => x.key === topic);
    const starts = words.map((w) => new RegExp("(^|[^a-z0-9])" + w.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&")));
    rows.forEach((r, i) => {
      if (t && !inTopic(t, `${r.title} ${r.short ?? ""} ${r.method}`, !!r.app)) return;
      // A word must start a word in the text, so "lari" finds "sepatu lari"
      // and not "popularitas".
      if (starts.every((re) => re.test(hay[i]))) out.add(i);
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, topic, hay, rows]);
  const firstHit = searching ? Array.from(hits)[0] : undefined;
  useEffect(() => {
    if (firstHit !== undefined) setActive(firstHit);
    paneRef.current?.scrollTo({ top: 0 });
  }, [q, topic, firstHit]);
  const clear = () => {
    setQ("");
    setTopic(null);
    // Back to the top of the track the reader had picked.
    const first = groups.find((g) => g.name === tab)?.items[0]?.i;
    if (first !== undefined) setActive(first);
  };
  // Only the topics some study actually sits under.
  const topics = useMemo(
    () => TOPICS.filter((t) => rows.some((r) => inTopic(t, `${r.title} ${r.short ?? ""} ${r.method}`, !!r.app))),
    [rows]
  );

  // WHAT HOVER DOES ON A PHONE: nothing. `active` moves on mouseenter and on
  // focus, and a tap on a <Link> navigates rather than focusing it, so on a
  // touch screen this component sat on row 0 for ever — the counter read
  // 01 / 04 beside a list of seven, the backdrop never changed, and the line
  // at the foot described the first row while the reader looked at the fifth.
  //
  // The honest analogue of "the row the pointer is on" is "the row you have
  // scrolled to". The observer is only a cheap trigger; on each callback every
  // row is measured and the one nearest the middle of the screen wins, which
  // behaves correctly when two rows straddle the line and when the stage is
  // scrolled past entirely.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    setTouch(true);

    const all = Array.from(
      listRef.current?.querySelectorAll<HTMLElement>("[data-stage-row]") ?? []
    );
    if (!all.length) return;

    // Only the rows that are actually laid out. On a phone the other tracks'
    // rows are display:none, measure as a 0x0 box at the top of the screen,
    // and would otherwise win whenever the list was scrolled past.
    const shown = all.map((el, i) => ({ el, i })).filter(({ el }) => el.getClientRects().length > 0);
    const items = shown.map((s) => s.el);
    if (!items.length) return;

    let frame = 0;
    const pick = () => {
      frame = 0;
      // Inside the phone pane the live row is the one nearest the pane's
      // middle; elsewhere, nearest the middle of the screen.
      const pr = inPane() ? paneRef.current!.getBoundingClientRect() : null;
      const mid = pr ? pr.top + pr.height / 2 : window.innerHeight / 2;
      let best = shown[0].i;
      let bestDist = Infinity;
      shown.forEach(({ el, i }) => {
        const r = el.getBoundingClientRect();
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      setActive((a) => (a === best ? a : best));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(pick); };

    const io = new IntersectionObserver(schedule, {
      // A band across the middle of the screen. Entering or leaving it is what
      // wakes the measurement; the measurement itself ignores the band.
      rootMargin: "-45% 0px -45% 0px",
    });
    items.forEach((el) => io.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const pane = paneRef.current;
    pane?.addEventListener("scroll", schedule, { passive: true });
    pick();

    return () => {
      io.disconnect();
      pane?.removeEventListener("scroll", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
    // Again on a new tab, a new batch or a new search: the rows laid out are
    // different ones.
  }, [tab, limit, q, topic]);

  const groups = useMemo(() => {
    const out: { name: string; items: { row: WorkRow; i: number }[] }[] = [];
    rows.forEach((row, i) => {
      const found = out.find((g) => g.name === row.group);
      if (found) found.items.push({ row, i });
      else out.push({ name: row.group, items: [{ row, i }] });
    });
    return out;
  }, [rows]);

  const pick = (name: string) => {
    setTab(name);
    setLimit(BATCH);
    paneRef.current?.scrollTo({ top: 0 });
    if (timer.current) { clearTimeout(timer.current); timer.current = null; }
    const first = groups.find((g) => g.name === name)?.items[0]?.i;
    if (first !== undefined) setActive(first);
  };

  // Which group the live row belongs to, so the path heading names where you
  // actually are rather than staying on whichever group happens to be first.
  const here = groups.find((g) => g.items.some((it) => it.i === active)) ?? groups[0];
  const posInGroup = (here?.items.findIndex((it) => it.i === active) ?? 0) + 1;

  // The track a phone is showing, and where in it each row stands.
  const current = groups.find((g) => g.name === tab) ?? groups[0];
  const total = current?.items.length ?? 0;
  const showing = Math.min(limit, total);
  const left = total - showing;
  const nextCount = Math.min(BATCH, left);
  const rank = useMemo(() => {
    const m = new Map<number, number>();
    groups.forEach((g) => g.items.forEach((it, k) => m.set(it.i, k)));
    return m;
  }, [groups]);

  // The skeleton rows double as the trigger: when they come into view, the
  // next batch is on its way. A new observer per batch fires at once if the
  // skeleton is still on screen, so a reader parked at the end keeps loading.
  const skelRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = skelRef.current;
    if (!el || left <= 0) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || timer.current) return;
        timer.current = setTimeout(() => {
          timer.current = null;
          setLimit((l) => l + BATCH);
        }, SKELETON_MS);
      },
      { root: inPane() ? paneRef.current : null, rootMargin: "0px 0px 80px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [limit, tab, left]);

  // The rail: one stop per batch of five.
  const stops = Math.ceil(total / BATCH);
  const here5 = Math.floor((rank.get(active) ?? 0) / BATCH);
  const [jump, setJump] = useState<number | null>(null);
  const goTo = (stop: number, smooth = true) => {
    const it = current?.items[stop * BATCH];
    if (!it) return;
    if (stop * BATCH >= limit) {
      if (timer.current) { clearTimeout(timer.current); timer.current = null; }
      setLimit((stop + 1) * BATCH);
    }
    setActive(it.i);
    setJump(it.i);
    jumpSmooth.current = smooth;
  };
  const jumpSmooth = useRef(true);
  useEffect(() => {
    if (jump === null) return;
    const el = listRef.current?.querySelectorAll<HTMLElement>("[data-stage-row]")[jump];
    const pane = paneRef.current;
    const behavior: ScrollBehavior = jumpSmooth.current ? "smooth" : "auto";
    if (el && pane && inPane()) {
      // Scroll the pane only; scrollIntoView would drag the page along too.
      const top = pane.scrollTop + el.getBoundingClientRect().top - pane.getBoundingClientRect().top;
      pane.scrollTo({ top: Math.max(0, top - (pane.clientHeight - el.offsetHeight) / 2), behavior });
    } else el?.scrollIntoView({ block: "center", behavior });
    setJump(null);
  }, [jump, limit]);
  const railRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const fromY = (y: number) => {
    const r = railRef.current?.getBoundingClientRect();
    if (!r || stops < 1) return 0;
    return Math.max(0, Math.min(stops - 1, Math.floor(((y - r.top) / r.height) * stops)));
  };
  const lastStop = useRef(-1);

  return (
    // Full-bleed at every size, and a full screen tall on a wide one — the
    // reference gives its index the whole viewport, and so does this.
    <div
      data-stage-live={touch ? "" : undefined}
      className="relative overflow-hidden supports-[overflow:clip]:overflow-clip bg-[#101418] min-[66rem]:min-h-[calc(100svh-3.5rem)] min-[66rem]:flex min-[66rem]:flex-col
                 max-sm:h-[50svh] max-sm:min-h-[22rem] max-sm:max-h-[32rem] max-sm:flex max-sm:flex-col"
    >
      {/* overflow: clip, not hidden. Hidden makes this box a scroll container,
          and a sticky child (the phone rail) then sticks to a box that never
          scrolls, so it scrolled away with the list. Clip trims the same way
          without that; browsers without clip fall back to hidden. */}
      {/* Every backdrop is mounted at once and cross-faded by opacity. Swapping
          one img's src remounts it: the browser drops the old pixels, fetches
          the new ones and paints white in between, which reads as a flash
          rather than a transition. Stacked, the outgoing frame is still there
          to fade out of, and nothing is ever fetched mid-gesture. They are
          cheap enough to do this with — 56KB for all three — because the
          stage blurs and scrims them anyway.

          The scale is what makes it read as movement rather than a dissolve:
          the incoming frame settles from slightly larger, the way the
          reference's media does. */}
      {rows.map((row, i) => {
        const src = row.backdrop ?? row.image;
        if (!src) return null;
        // Only the live row, its neighbours and the one being faded out are
        // mounted. With three rows every backdrop could be up at once; with
        // thirty-odd studies that was thirty full-screen blurred layers, and
        // Safari on an iPhone ran out of memory and killed the page.
        if (Math.abs(i - active) > 1 && i !== prev) return null;
        return (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={i}
            src={thumb(src, 640)}
            alt=""
            aria-hidden="true"
            className="stage-bg absolute inset-0 w-full h-full object-cover blur-[12px] max-sm:brightness-[.4] min-[66rem]:blur-[2vw]"
            style={
              {
                opacity: i === active ? 0.6 : 0,
                transform: `scale(${i === active ? 1.05 : 1.11})`,
              } as React.CSSProperties
            }
          />
        );
      })}
      {/* Two layers, not one. A single 105° wash reads correctly on a wide
          screen and fails on a tall narrow one: the clear end lands at the
          bottom of the list rather than to the right of it, and the last rows
          sit on a bright screenshot. The flat base guarantees contrast at any
          shape; the directional pass on top is what keeps it looking like a
          photograph rather than a grey box. */}
      <div aria-hidden="true" className="absolute inset-0 bg-[rgba(10,13,16,.40)]" />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(105deg, rgba(10,13,16,.78) 0%, rgba(10,13,16,.48) 45%, rgba(10,13,16,.04) 100%)",
        }}
      />

      {/* THE STUDY'S OWN PICTURE. Back to front: the blurred backdrop and its
          scrims, this picture, the rail, the list. Only the live row's picture
          (and the one fading out) is mounted, so a phone fetches one image
          per row you stop on. It is the study's real chart or screen, never a
          stand-in; a row with none shows nothing. It fills the stage behind
          the list, dimmed and faded toward the text side, so it sits behind
          the titles instead of a bright card on top of them. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {rows.map((row, i) => {
          if (!row.visual || (i !== active && i !== prev)) return null;
          const on = i === active;
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`v${i}`}
              data-stage-visual={on ? "" : undefined}
              src={thumb(row.visual, 640)}
              alt=""
              decoding="async"
              className="absolute right-0 top-[12%] h-[76%] w-[86%] sm:w-[52%] object-contain object-right
                         transition-opacity duration-500 ease-out
                         [mask-image:linear-gradient(to_right,transparent_0%,#000_45%)]"
              // Most charts are drawn on white paper. Inverted (with the hue
              // turned back) and screened onto the dark stage, the paper
              // drops out and the lines and bars stay, in their own colours,
              // instead of a grey card sitting under the titles.
              style={{
                opacity: on ? 0.42 : 0,
                filter: "invert(1) hue-rotate(180deg) saturate(1.1)",
                mixBlendMode: "screen",
              }}
            />
          );
        })}
      </div>

      <div className="relative px-6 py-8 sm:py-12 max-sm:py-4 max-sm:flex-1 max-sm:min-h-0 max-sm:flex max-sm:flex-col min-[66rem]:flex-1 min-[66rem]:flex min-[66rem]:flex-col min-[66rem]:py-8">
        <div className="flex items-baseline justify-between gap-6 mb-7 max-sm:hidden">
          <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/70">
            {label} <span className="text-white/40">›</span>{" "}
            <span className="text-white">{here?.name}</span>
          </p>
          <p data-stage-count className="text-[11px] font-mono tabular-nums text-white/70 shrink-0">
            {String(posInGroup).padStart(2, "0")} /{" "}
            {String(here?.items.length ?? 0).padStart(2, "0")}
          </p>
        </div>

        {/* The search box: above the list on every screen, sticky on a wide
            one. 16px type, because iOS zooms into any field smaller than
            that the moment it is tapped. */}
        <div
          role="search"
          className="relative z-[3] mb-2.5 shrink-0 sm:sticky sm:top-16 sm:mb-4 min-[66rem]:max-w-[56rem]"
        >
          <label className="flex items-center gap-2 h-10 px-3.5 rounded-full bg-white/10 border border-white/15
                            backdrop-blur-md focus-within:border-[var(--stage-accent)] focus-within:bg-white/[.14]
                            transition-colors duration-200">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="w-4 h-4 shrink-0 text-white/60" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="8.5" cy="8.5" r="5.5" />
              <path d="M13 13l4 4" strokeLinecap="round" />
            </svg>
            <input
              ref={inputRef}
              data-stage-search
              type="search"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onFocus={() => setOpen(true)}
              onBlur={() => setOpen(false)}
              onKeyDown={(e) => {
                if (e.key === "Escape") { clear(); inputRef.current?.blur(); }
                if (e.key === "Enter") inputRef.current?.blur();
              }}
              aria-label={id ? "Cari studi" : "Search studies"}
              placeholder={id ? `Cari ${rows.length} studi: judul, topik…` : `Search ${rows.length} studies: title, topic…`}
              className="min-w-0 flex-1 appearance-none border-0 bg-transparent text-[16px] sm:text-[15px] text-white
                         placeholder:text-white/45 !outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {searching && (
              <span className="shrink-0 font-mono tabular-nums text-[11px] text-white/55" aria-live="polite">
                {hits.size}
              </span>
            )}
            {searching && (
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={clear}
                aria-label={id ? "Hapus pencarian" : "Clear search"}
                className="shrink-0 -mr-1.5 grid place-items-center w-7 h-7 rounded-full text-white/70 active:bg-white/15 hover:bg-white/10"
              >
                ×
              </button>
            )}
          </label>
        </div>

        {/* The topic chips, while the search is open or a topic is picked.
            They take the tabs' place on a phone, so the block keeps its
            height. */}
        {(open || searching) && (
          <div
            data-stage-topics
            className="-mx-6 px-6 mb-3 shrink-0 flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
                       sm:mb-5 sm:flex-wrap sm:mx-0 sm:px-0"
          >
            {topics.map((t) => {
              const on = t.key === topic;
              return (
                <button
                  key={t.key}
                  type="button"
                  aria-pressed={on}
                  // Keep the field focused through a tap on a chip.
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => setTopic(on ? null : t.key)}
                  className={`shrink-0 h-9 px-3.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-colors duration-200
                              ${on
                                ? "bg-[var(--stage-accent)] text-[#101418]"
                                : "border border-white/20 text-white/75 active:bg-white/10 hover:bg-white/10"}`}
                >
                  {id ? t.id : t.en}
                </button>
              );
            })}
          </div>
        )}

        {/* The tracks, phone only. Each says how many it holds, so the
            reader knows the shape of the work before picking one. */}
        {groups.length > 1 && !(open || searching) && (
          <div
            role="tablist"
            aria-label={label}
            className="stage-tabs sm:hidden -mx-6 px-6 mb-3 shrink-0 flex gap-2 overflow-x-auto
                       [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {groups.map((g) => {
              const on = g.name === tab;
              return (
                <button
                  key={g.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  data-stage-tab
                  onClick={() => pick(g.name)}
                  className={`shrink-0 h-9 px-3.5 rounded-full text-[12px] font-medium whitespace-nowrap
                              flex items-center gap-1.5 transition-colors duration-200
                              ${on
                                ? "bg-[var(--stage-accent)] text-[#101418]"
                                : "border border-white/20 text-white/75 active:bg-white/10"}`}
                >
                  {g.name}
                  <span className={`font-mono tabular-nums text-[11px] ${on ? "text-[#101418]/60" : "text-white/45"}`}>
                    {g.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex gap-2.5 sm:block max-sm:flex-1 max-sm:min-h-0">
        {/* The rail, phone only: a stop per five rows. Sticky, so it stays
            beside whichever part of the list is on screen. */}
        {stops > 1 && !searching && (
          <div className="relative z-[1] sm:hidden w-6 shrink-0">
            <div
              ref={railRef}
              data-stage-rail
              role="navigation"
              aria-label={id ? "Lompat ke bagian daftar" : "Jump through the list"}
              className="relative h-full flex flex-col items-center py-1 select-none [touch-action:none]"
              onPointerDown={(e) => {
                dragging.current = true;
                (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
                const s0 = fromY(e.clientY);
                lastStop.current = s0;
                goTo(s0);
              }}
              onPointerMove={(e) => {
                if (!dragging.current) return;
                const s1 = fromY(e.clientY);
                if (s1 !== lastStop.current) { lastStop.current = s1; goTo(s1, false); }
              }}
              onPointerUp={() => { dragging.current = false; }}
              onPointerCancel={() => { dragging.current = false; }}
            >
              {/* The spine the stops sit on, filled up to where you are. */}
              <span aria-hidden="true" className="absolute left-1/2 top-3 bottom-3 w-px -translate-x-1/2 bg-white/15" />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-3 w-px -translate-x-1/2 bg-[#c8f169] transition-[height] duration-300"
                style={{ height: `calc((100% - 1.5rem) * ${stops > 1 ? here5 / (stops - 1) : 0})` }}
              />
              {Array.from({ length: stops }).map((_, k) => {
                const on = k === here5;
                const loaded = k * BATCH < limit;
                return (
                  <button
                    key={k}
                    type="button"
                    data-stage-stop
                    aria-current={on ? "true" : undefined}
                    aria-label={`${k * BATCH + 1}–${Math.min(total, (k + 1) * BATCH)}`}
                    className="relative flex-1 min-h-0 w-6 grid place-items-center"
                    // Keyboard only (detail 0): a pointer is handled by the rail.
                    onClick={(e) => { if (e.detail === 0) goTo(k); }}
                  >
                    <span
                      className={`font-mono tabular-nums text-[10px] leading-none rounded px-0.5 py-0.5 transition-colors duration-200
                                  ${on
                                    ? "bg-[#c8f169] text-[#101418] font-semibold"
                                    : loaded ? "bg-[#101418] text-white/75" : "bg-[#101418] text-white/35"}`}
                    >
                      {String(k * BATCH + 1).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        <div
          ref={paneRef}
          data-stage-pane
          className="relative z-[2] min-w-0 flex-1
                     max-sm:h-full max-sm:overflow-y-auto max-sm:overscroll-y-auto
                     max-sm:[mask-image:linear-gradient(to_bottom,transparent_0,#000_14px,#000_calc(100%-36px),transparent_100%)]
                     max-sm:[scrollbar-width:none] max-sm:[&::-webkit-scrollbar]:hidden"
        >
        <ul ref={listRef} className="min-[66rem]:max-w-[56rem]">
          {rows.map((row, i) => {
            const live = i === active;
            return (
              <li
                key={row.href}
                className={
                  searching
                    ? hits.has(i) ? undefined : "hidden"
                    : row.group !== tab || (rank.get(i) ?? 0) >= limit ? "max-sm:hidden" : undefined
                }
              >
                <Link
                  href={row.href}
                  data-stage-row
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="stage-row group block py-2 sm:py-2"
                  style={
                    { "--row-dim": live ? 1 : Math.max(0.52, 0.78 - Math.abs(i - active) * 0.09) } as React.CSSProperties
                  }
                >
                  {/* The live row steps forward. On a phone this is the
                      visible half of "the row you have scrolled to": the
                      accent rule alone was too quiet to read as following. */}
                  <span
                    className="inline-flex items-baseline gap-2 sm:gap-3 max-w-full max-sm:max-w-[calc(100%-8px)] transition-transform duration-300 ease-[var(--ease-out)] motion-reduce:transition-none"
                    style={{ transform: `translateX(${live ? "8px" : "0px"})` }}
                  >
                    <span
                      // Oswald 700: condensed like Bebas but with a real bold
                      // and a real lowercase, so the names read as names
                      // rather than as shouting. Wider than Bebas by about a
                      // third at the same size, so the size comes down to keep
                      // every row on one line — which is the whole point of
                      // the short labels.
                      // 26px on a phone, not 32: Oswald is about a third wider
                      // than Bebas at the same size, and the longest label went
                      // to two lines at 390px — which is the one thing the short
                      // labels exist to prevent.
                      className={`font-display text-[22px] sm:text-[52px] max-sm:min-w-0 max-sm:truncate min-[66rem]:text-[clamp(52px,5vw,84px)] font-bold
                                  tracking-[0.004em] leading-[1.08]
                                  ${live ? "text-white" : "text-white/90"}`}
                    >
                      {row.short ?? row.title}
                    </span>
                    <span className="text-[11px] sm:text-[13px] font-mono tabular-nums text-white/55 shrink-0">
                      &apos;{row.year}
                    </span>
                    {searching && groups.length > 1 && (
                      <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-white/45 shrink-0">
                        {row.group}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className={`shrink-0 grid place-items-center w-5 h-5 sm:w-6 sm:h-6 rounded
                                  bg-[var(--stage-accent)] text-[#101418] text-[12px] leading-none
                                  transition-opacity duration-200 ${live ? "opacity-100" : "opacity-0"}`}
                    >
                      ↗
                    </span>
                  </span>
                  {/* The accent rule, drawn under the live row only, growing
                      from the left the way the reference draws it. */}
                  <span
                    aria-hidden="true"
                    className="block h-[2px] mt-1 origin-left bg-[var(--stage-accent)]
                               transition-transform duration-300 ease-[var(--ease-out)]"
                    style={{ transform: `scaleX(${live ? 1 : 0})` }}
                  />
                  {!live && <span aria-hidden="true" className="block h-px mt-1 bg-white/12" />}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Phone only: skeleton rows while the next five arrive, then a
            plain line once the track has run out. */}
        {searching && hits.size === 0 && (
          <div className="py-4 text-[13px] text-white/70">
            <p>{id ? "Belum ada studi yang cocok." : "No study matches that yet."}</p>
            <button type="button" onClick={clear} className="mt-2 underline underline-offset-2 text-white">
              {id ? "Hapus pencarian" : "Clear the search"}
            </button>
          </div>
        )}
        {left > 0 && !searching && (
          <div ref={skelRef} data-stage-more aria-hidden="true" className="sm:hidden">
            {Array.from({ length: nextCount }).map((_, k) => (
              <div key={k} className="py-2">
                <div className="flex items-baseline gap-2 h-[28px]">
                  <span
                    className="block h-[20px] rounded bg-white/14 animate-pulse"
                    style={{ width: `${[62, 48, 70, 54, 40][k % 5]}%`, animationDelay: `${k * 90}ms` }}
                  />
                  <span className="block h-[10px] w-7 rounded bg-white/10 animate-pulse" />
                </div>
                <span className="block h-px mt-1 bg-white/12" />
              </div>
            ))}
            <p className="mt-3 text-[11px] font-mono tabular-nums text-white/50">
              {id ? `Memuat ${nextCount} berikutnya · ${left} lagi` : `Loading the next ${nextCount} · ${left} to go`}
            </p>
          </div>
        )}
        {left <= 0 && total > BATCH && !searching && (
          <div className="sm:hidden mt-5 text-[12px] text-white/55">
            <p className="font-mono text-[11px] tabular-nums text-white/60">
              {id ? `Semua ${total} sudah tampil` : `All ${total} shown`}
            </p>
            {groups.length > 1 && (
              <p className="mt-2">
                {id ? "Lanjut ke " : "Next up: "}
                {groups
                  .filter((g) => g.name !== tab)
                  .map((g, k, arr) => (
                    <span key={g.name}>
                      <button
                        type="button"
                        onClick={() => { pick(g.name); listRef.current?.scrollIntoView({ block: "start", behavior: "smooth" }); }}
                        className="underline underline-offset-2 text-white/80"
                      >
                        {g.name}
                      </button>
                      {k < arr.length - 1 ? ", " : ""}
                    </span>
                  ))}
              </p>
            )}
          </div>
        )}
        </div>
        </div>

        <p
          data-stage-method
          className="mt-7 max-sm:hidden min-[66rem]:mt-auto min-[66rem]:pt-7 text-[11px] leading-[1.7] text-white/60 max-w-[46ch]"
        >
          {shown?.method}
        </p>
      </div>
    </div>
  );
}
