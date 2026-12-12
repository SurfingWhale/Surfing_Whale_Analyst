"use client";
// app/components/reading/ReadingProgress.tsx
//
// A thin bar along the top that fills as the study is read, and a small
// button in the corner that says which section you are in and opens the
// list of sections. One scroll listener, throttled to the frame, and the bar
// moves by transform, so it costs a phone nothing it would notice.
//
// A study in two languages renders this twice, once per copy, and the copy
// that is not shown is display: none. Its listener sees that and does nothing.
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import { READING_WORDS } from "@/app/lib/reading/summary";
import type { SectionLink } from "./Summary";

export function ReadingProgress({ lang, sections }: { lang: Lang; sections: SectionLink[] }) {
  const w = READING_WORDS[lang];
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(-1);
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = root.current;
      if (!el || el.getClientRects().length === 0) return; // the hidden copy
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
      setShow(window.scrollY > window.innerHeight * 0.6);
      // The section whose top has passed a third of the way down the screen.
      const line = window.innerHeight / 3;
      let at = -1;
      for (let i = 0; i < sections.length; i++) {
        const s = document.getElementById(sections[i].id);
        if (s && s.getBoundingClientRect().top <= line) at = i;
      }
      setCurrent(at);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const here = current >= 0 ? sections[current] : undefined;

  return (
    <div ref={root}>
      <div
        role="progressbar"
        aria-label={w.progress}
        className="fixed inset-x-0 top-0 z-[60] h-[3px] pointer-events-none"
      >
        <div ref={bar} className="h-full w-full origin-left bg-[var(--brand-ink)]" style={{ transform: "scaleX(0)" }} />
      </div>

      {sections.length >= 3 && (
        <div
          className={`fixed z-[55] right-4 bottom-[calc(1rem+env(safe-area-inset-bottom))] transition-[opacity,transform] duration-300 ${
            show || open ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
          }`}
        >
          {open && (
            <div
              role="dialog"
              aria-label={w.sections}
              className="absolute right-0 bottom-14 w-[min(22rem,calc(100vw-2rem))] max-h-[60vh] overflow-auto rounded-xl border border-border bg-bg shadow-[0_12px_40px_-12px_rgba(0,0,0,0.35)] p-2"
            >
              <ol>
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={i === current ? "location" : undefined}
                      className={`grid grid-cols-[2rem_1fr] rounded-lg px-2 py-2.5 text-[13px] leading-[1.45] no-underline ${
                        i === current ? "bg-bg-muted text-fg" : "text-fg-secondary hover:text-fg"
                      }`}
                    >
                      <span className="font-mono text-[11px] leading-[1.9] text-fg-muted">{s.number}</span>
                      <span>{s.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          )}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="flex min-h-11 max-w-[min(18rem,calc(100vw-2rem))] items-center gap-2 rounded-full border border-border bg-bg/90 backdrop-blur-md px-4 text-[12px] text-fg shadow-[0_6px_20px_-8px_rgba(0,0,0,0.35)]"
          >
            <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-fg-muted">
              {here ? here.number : "00"}/{String(sections.length).padStart(2, "0")}
            </span>
            <span className="truncate">{open ? w.close : here ? here.title : w.sections}</span>
          </button>
        </div>
      )}
    </div>
  );
}
