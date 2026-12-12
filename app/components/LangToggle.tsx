"use client";
// app/components/LangToggle.tsx
//
// Switches the site between English and Indonesian. Two languages, so it is a
// toggle rather than a menu: a select for two options is a menu you have to
// open to find out it had nothing in it.
//
// It shows both, EN · ID, with the one you are reading in marked. It used to
// show only the language it would switch TO, and that read the wrong way
// round: a reader on the English text saw "ID" and took it to mean the page
// was already Indonesian (Fauzy did, 12 Dec 2026). The aria-label still says
// what pressing it does.
//
// Which one is marked comes from html[data-ui-lang] in CSS (globals.css,
// "Language toggle"), not from React state, so it is right from the first
// paint: the server renders English and only learns the reader's choice
// after hydration.
//
// 44px tall, per WCAG 2.5.8 and verify-tap-targets, which runs on every page
// this appears on.
import { LANG_NAME, LANG_SHORT, UI } from "@/app/lib/ui-text";
import { setLang, useLang } from "./useLang";

export function LangToggle() {
  const lang = useLang();
  const next = lang === "en" ? "id" : "en";

  return (
    <button
      type="button"
      data-lang-toggle
      onClick={() => setLang(next)}
      aria-label={UI[lang].switchTo(LANG_NAME[next])}
      title={UI[lang].switchTo(LANG_NAME[next])}
      className="inline-flex items-center gap-1 h-11 min-w-11 px-2 rounded-full
                 text-[11px] font-mono tracking-[0.1em]
                 transition-colors duration-200
                 focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      <span className="lang-mark" data-mark="en">{LANG_SHORT.en}</span>
      <span aria-hidden="true" className="text-fg-muted">·</span>
      <span className="lang-mark" data-mark="id">{LANG_SHORT.id}</span>
    </button>
  );
}
