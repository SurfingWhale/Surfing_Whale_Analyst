// app/studio/RewriteRoom.tsx
// The writing darkroom: the whole screen, one paragraph at a time. The draft
// sits on one side and an empty page on the other, so rewriting is writing
// rather than picking at someone else's sentence inside a long column.
//
// Nothing here saves. What is written goes straight into the editor behind
// it, so closing keeps it and Save or Update puts it away as usual. An empty
// page leaves the paragraph as it was. A rewritten draft is recorded as
// edited, never as the author's alone (app/lib/authoring.ts).
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { Block, BlockKind } from "@/app/lib/writing";
import { lint, needsCheck, touched } from "@/app/lib/authoring";

const KINDS: Partial<Record<BlockKind, string>> = {
  paragraph: "Paragraph", heading: "Section heading", subheading: "Subheading",
  bullet: "Bullet", number: "Note", quote: "Quote",
};

/** Blocks made of prose; a chart or a table is not rewritten here. */
export const rewritable = (b: Block) => Boolean(KINDS[b.kind]) && Boolean(b.text.trim());

interface Item {
  was: Block;
  /** What was written in its place. Empty: the paragraph stays as it was. */
  text: string;
  cut: boolean;
  kept: boolean;
}

/** The study as it stands with what has been written so far. */
function build(items: Item[]): Block[] {
  return items.flatMap(({ was, text, cut, kept }): Block[] => {
    if (cut) return [];
    const t = text.trim();
    if (!t || t === was.text.trim()) return [kept ? { ...was, checked: true } : was];
    const by = touched(was.by);
    if (was.kind !== "paragraph") return [{ ...was, text: t.replace(/\s*\n\s*/g, " "), by }];
    // An empty line starts a new paragraph, as it does on paper.
    return t.split(/\n\s*\n/).map((p, i) => (i === 0 ? { ...was, text: p.trim(), by } : { kind: "paragraph", text: p.trim(), by }));
  });
}

const quiet =
  "min-h-11 px-3.5 rounded-full text-[13px] whitespace-nowrap text-white/75 hover:text-white hover:bg-white/10 transition-colors duration-200 disabled:opacity-40";

export function RewriteRoom({
  blocks,
  setBlocks,
  onClose,
}: {
  blocks: Block[];
  setBlocks: (blocks: Block[]) => void;
  onClose: () => void;
}) {
  const [items, setItems] = useState<Item[]>(() => blocks.map((was) => ({ was, text: "", cut: false, kept: false })));
  const stops = useMemo(() => items.flatMap((it, i) => (rewritable(it.was) ? [i] : [])), [items]);
  const [at, setAt] = useState(() => {
    const first = blocks.filter(rewritable).findIndex(needsCheck);
    return Math.max(0, first);
  });
  const [hidden, setHidden] = useState(false);
  const page = useRef<HTMLTextAreaElement>(null);

  const i = stops[at];
  const it = items[i];
  const done = (x: Item) => x.cut || x.kept || Boolean(x.text.trim()) || !needsCheck(x.was);
  const left = stops.filter((k) => !done(items[k])).length;
  const before = items.slice(0, i).reverse().find((x) => !x.cut && rewritable(x.was));

  const change = (p: Partial<Item>) => {
    const next = items.map((x, k) => (k === i ? { ...x, ...p } : x));
    setItems(next);
    setBlocks(build(next));
  };
  const go = (to: number) => {
    setHidden(false);
    if (to >= stops.length) onClose();
    else setAt(Math.max(0, to));
  };

  useEffect(() => { page.current?.focus({ preventScroll: true }); }, [at]);

  // The page behind stays still, and focus returns to the button that opened this.
  useEffect(() => {
    const back = document.activeElement as HTMLElement | null;
    const html = document.documentElement;
    const was = html.style.overflow;
    html.style.overflow = "hidden";
    return () => { html.style.overflow = was; back?.focus?.({ preventScroll: true }); };
  }, []);

  // A phone keyboard covers the bottom of a fixed page without resizing it,
  // so the room takes the height that is really visible.
  const [view, setView] = useState<{ height: number; top: number } | null>(null);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const f = () => setView({ height: Math.round(vv.height), top: Math.round(vv.offsetTop) });
    f();
    vv.addEventListener("resize", f);
    vv.addEventListener("scroll", f);
    return () => { vv.removeEventListener("resize", f); vv.removeEventListener("scroll", f); };
  }, []);

  const room = useRef<HTMLDivElement>(null);
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); return onClose(); }
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); return go(at + 1); }
    if (e.key !== "Tab") return;
    // Tab stays in the room.
    const all = Array.from(room.current?.querySelectorAll<HTMLElement>("button:not([disabled]), textarea") ?? []);
    const first = all[0], last = all[all.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last?.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first?.focus(); }
  };

  if (!it) return null;
  const notes = it.text.trim() ? lint([{ kind: it.was.kind, text: it.text }]).filter((f) => f.rule !== "Life-lesson ending") : [];

  return (
    <div
      ref={room}
      role="dialog"
      aria-modal="true"
      aria-label="Darkroom: rewrite one paragraph at a time"
      onKeyDown={onKeyDown}
      style={view ? { height: view.height, top: view.top } : undefined}
      className="fixed inset-x-0 top-0 z-[80] h-dvh flex flex-col bg-[#101214] text-white tracking-normal"
    >
      <header className="shrink-0 flex items-center justify-between gap-3 px-4 sm:px-8 pt-[max(env(safe-area-inset-top),8px)] pb-2">
        <p className="text-[13px] text-white/70 tabular-nums" aria-live="polite">
          {at + 1} of {stops.length}<span className="text-white/50"> · {left ? `${left} still to go` : "all done"}</span>
        </p>
        <button type="button" onClick={onClose} className={quiet}>Close</button>
      </header>

      <div className="flex-1 min-h-0 w-full max-w-[76rem] mx-auto px-4 sm:px-8 grid gap-4 lg:gap-12 grid-rows-[minmax(0,2fr)_minmax(0,3fr)] lg:grid-rows-1 lg:grid-cols-2 lg:py-8">
        <section aria-label="The draft" className="min-h-0 overflow-y-auto overscroll-contain">
          {before && (
            <p className="hidden lg:block mb-6 text-[14px] leading-[1.7] text-white/55">
              {(items.find((x) => x === before)?.text.trim() || before.was.text)}
            </p>
          )}
          <p className="mb-2 text-[12px] text-white/60">{KINDS[it.was.kind]} · the draft</p>
          {hidden ? (
            <p className="text-[15px] leading-[1.7] text-white/60">Hidden. Say it the way you would tell a friend.</p>
          ) : (
            <p className={`text-[16px] lg:text-[18px] leading-[1.7] whitespace-pre-wrap ${it.cut ? "line-through text-white/50" : "text-white/85"}`}>{it.was.text}</p>
          )}
        </section>

        <section aria-label="Your version" className="min-h-0 flex flex-col border-t border-white/15 pt-3 lg:border-t-0 lg:pt-0 lg:border-l lg:pl-12">
          <label htmlFor="darkroom-page" className="shrink-0 mb-2 text-[12px] text-white/60">Your version</label>
          <textarea
            id="darkroom-page"
            ref={page}
            value={it.text}
            onChange={(e) => change({ text: e.target.value, cut: false, kept: false })}
            placeholder={it.cut ? "Cut. Write here to bring it back." : it.kept ? "Kept as it is. Write here to change it." : "Write it again in your own words."}
            className="flex-1 min-h-0 w-full resize-none bg-transparent border-0 p-0 text-[18px] lg:text-[20px] leading-[1.7] text-white caret-[#c8f169] placeholder:text-white/50 !outline-none overscroll-contain"
          />
          {notes.length > 0 && (
            <ul className="shrink-0 max-h-20 overflow-y-auto pt-2 space-y-1 text-[12px] leading-[1.5] text-white/65">
              {notes.map((n, k) => <li key={k}>{n.rule}: {n.note}</li>)}
            </ul>
          )}
        </section>
      </div>

      <footer className="shrink-0 border-t border-white/15 px-2 sm:px-6 pt-2 pb-[max(env(safe-area-inset-bottom),8px)] flex items-center gap-1">
        <div className="flex-1 min-w-0 flex items-center gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <button type="button" className={quiet} onClick={() => setHidden((h) => !h)}>{hidden ? "Show draft" : "Hide draft"}</button>
          {it.text || it.cut || it.kept ? (
            <button type="button" className={quiet} onClick={() => { change({ text: "", cut: false, kept: false }); page.current?.focus(); }}>Undo</button>
          ) : (
            <>
              <button type="button" className={quiet} onClick={() => { change({ text: it.was.text }); page.current?.focus(); }}>Edit the draft</button>
              <button type="button" className={quiet} onClick={() => { change({ kept: true }); go(at + 1); }}>Keep it</button>
              <button type="button" className={quiet} onClick={() => { change({ cut: true }); go(at + 1); }}>Cut it</button>
            </>
          )}
        </div>
        <button type="button" className={quiet} disabled={at === 0} onClick={() => go(at - 1)}>Back</button>
        <button type="button" onClick={() => go(at + 1)} title="⌘ or Ctrl + Enter"
          className="min-h-11 px-5 rounded-full bg-white text-[14px] font-medium text-[#101214] hover:bg-white/90">
          {at + 1 === stops.length ? "Done" : "Next"}
        </button>
      </footer>
    </div>
  );
}
