"use client";
// app/components/SectionRail.tsx
//
// The page drawn as its own skeleton down the right edge: one short line per
// section, the one being read longer and darker. Press a line to go there.
// The projects run to ten screens, and without this everything under them was
// a long scroll away. Each shelf of projects has a line of its own, so Apps is
// one press from the top as well.
//
// From 768px up. On a phone the edge belongs to the thumb that scrolls, and
// the menu already lists the sections.
import { useEffect, useRef, useState } from "react";
import { useLang } from "./useLang";

const STOPS = [
  { at: "#hero", en: "Top", id: "Atas" },
  { at: "#directory", en: "Work index", id: "Indeks karya" },
  { at: '[data-track="data"]', en: "Data analysis", id: "Analisis data" },
  { at: '[data-track="apps"]', en: "Apps", id: "Aplikasi" },
  { at: '[data-track="early"]', en: "Early work", id: "Karya awal" },
  { at: "#photography", en: "Photography", id: "Fotografi" },
  { at: "#activity", en: "Activity", id: "Aktivitas" },
  { at: "#CV", en: "About", id: "Tentang" },
  { at: "#testament", en: "Testament", id: "Testament" },
  { at: "#guest-notes", en: "Notes", id: "Catatan" },
  { at: "#contact", en: "Contact", id: "Kontak" },
];

/** The stop's element, if it is on the page now. The analyst/photographer
 *  switch swaps whole sections, and a shelf exists twice, once per layout. */
const find = (at: string) =>
  [...document.querySelectorAll<HTMLElement>(at)].find((el) => el.offsetHeight > 0);

/** The nav bar, and a little air under it. */
const NAV = 72;

export function SectionRail() {
  const lang = useLang();
  const [here, setHere] = useState<string[]>([]);
  const [active, setActive] = useState("");
  const [shown, setShown] = useState(false);
  // The work index is black in both themes, so the lines turn white over it.
  const [onBlack, setOnBlack] = useState(false);
  const going = useRef("");

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      const present: string[] = [];
      let now = "";
      for (const { at } of STOPS) {
        const el = find(at);
        if (!el) continue;
        present.push(at);
        if (!now || el.getBoundingClientRect().top <= line) now = at;
      }
      setHere((was) => (was.join() === present.join() ? was : present));
      // While a press is on its way, the line pressed stays lit rather than
      // every one it passes.
      if (!going.current) setActive(now);
      const index = find("#directory")?.getBoundingClientRect();
      const middle = window.innerHeight / 2;
      setOnBlack(Boolean(index) && index!.top < middle && index!.bottom > middle);
      // Out of the way over the greeting above the first stop and the footer.
      const first = present[0] && find(present[0]);
      const sheet = document.querySelector(".page-sheet");
      setShown(
        Boolean(first) &&
          first!.getBoundingClientRect().top < window.innerHeight * 0.5 &&
          (!sheet || sheet.getBoundingClientRect().bottom > window.innerHeight * 0.8)
      );
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    const arrived = () => {
      going.current = "";
      schedule();
    };
    measure();
    const mo = new MutationObserver(schedule);
    const content = document.getElementById("content");
    if (content) mo.observe(content, { childList: true, subtree: true });
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("scrollend", arrived);
    // Taking over the scroll by hand ends the press as well.
    window.addEventListener("wheel", arrived, { passive: true });
    window.addEventListener("touchmove", arrived, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      mo.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("scrollend", arrived);
      window.removeEventListener("wheel", arrived);
      window.removeEventListener("touchmove", arrived);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const go = (at: string, byKeyboard: boolean) => {
    const el = find(at);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - NAV;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!still && "onscrollend" in window && Math.abs(top - window.scrollY) > 2) going.current = at;
    setActive(at);
    window.scrollTo({ top, behavior: still ? "auto" : "smooth" });
    if (byKeyboard) {
      // So the next Tab carries on from the section, not from the rail.
      el.tabIndex = -1;
      el.focus({ preventScroll: true });
    }
  };

  return (
    <nav
      data-section-rail
      aria-label={lang === "id" ? "Bagian halaman ini" : "Sections of this page"}
      className={`fixed right-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col md:[@media(min-height:520px)]:flex
        transition-[opacity,visibility] duration-300 motion-reduce:transition-none
        ${shown ? "visible opacity-100" : "invisible opacity-0"}`}
    >
      {STOPS.filter((s) => here.includes(s.at)).map((s) => {
        const on = s.at === active;
        return (
          <button
            key={s.at}
            type="button"
            aria-label={s[lang]}
            aria-current={on ? "location" : undefined}
            onClick={(e) => go(s.at, e.detail === 0)}
            className="group relative flex h-7 w-9 cursor-pointer items-center justify-end pr-2 [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:w-11"
          >
            <span
              aria-hidden="true"
              className={`block h-[3px] rounded-full transition-[width,background-color] duration-300 motion-reduce:transition-none ${
                on ? "w-5" : "w-3 group-hover:w-5 group-focus-visible:w-5"
              } ${
                onBlack
                  ? on ? "bg-white" : "bg-white/50 group-hover:bg-white"
                  : on ? "bg-fg" : "bg-fg-muted/60 group-hover:bg-fg"
              }`}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-full top-1/2 mr-1 -translate-y-1/2 whitespace-nowrap rounded-full border border-border bg-bg px-3 py-1 text-[12px] leading-[1.5] text-fg opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
            >
              {s[lang]}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
