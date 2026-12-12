"use client";
// app/components/LangToggle.tsx
//
// One button that switches the site between Indonesian and English.
//
// It names the language you get by pressing it, spelled out next to a globe:
// "English" while you read Indonesian, "Indonesia" while you read English.
// Two earlier versions confused Fauzy: a bare "ID" read as "this page is
// already Indonesian", and "EN · ID" read as two buttons (12 Dec 2026). A
// whole word beside a globe reads as an offer, which is what it is.
//
// Which word shows comes from html[data-ui-lang] in CSS (globals.css,
// "Language toggle"), not from React state, so it is right from the first
// paint: the server renders English and only learns the reader's choice
// after hydration.
//
// 44px tall, per WCAG 2.5.8 and verify-tap-targets, which runs on every page
// this appears on.
import { LANG_NAME, UI } from "@/app/lib/ui-text";
import { setLang, useLang } from "./useLang";

export function LangToggle() {
  const lang = useLang();
  const next = lang === "en" ? "id" : "en";

  return (
    <button
      type="button"
      data-lang-toggle
      translate="no"
      onClick={() => setLang(next)}
      aria-label={UI[lang].switchTo(LANG_NAME[next])}
      title={UI[lang].switchTo(LANG_NAME[next])}
      className="notranslate inline-flex items-center gap-1.5 h-11 min-w-11 px-2 rounded-full
                 text-[12px] transition-colors duration-200
                 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none"
           stroke="currentColor" strokeWidth="1.3" className="shrink-0">
        <circle cx="8" cy="8" r="6.5" />
        <path d="M1.5 8h13M8 1.5c1.8 1.8 2.7 4 2.7 6.5S9.8 12.7 8 14.5M8 1.5C6.2 3.3 5.3 5.5 5.3 8s.9 4.7 2.7 6.5" />
      </svg>
      {/* The language you get by pressing: shown by CSS from the first paint. */}
      <span className="lang-offer" data-offer="id">{LANG_NAME.id}</span>
      <span className="lang-offer" data-offer="en">{LANG_NAME.en}</span>
    </button>
  );
}
