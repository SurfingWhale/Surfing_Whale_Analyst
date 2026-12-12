"use client";
// app/components/WritingLangNote.tsx
//
// A story written in one language, read in the other.
//
// Studies that have a hand-written copy in both languages never render this
// (their copies are switched by CSS, Lang.tsx). Everything else used to say
// "this story is written in English" and leave the reader there, which read
// as a broken button. Now the page is machine translated into the language
// the reader picked, with a one-line note saying so, and put back when they
// switch back (Fauzy asked for exactly this on 12 Dec 2026: write one
// version well, let a translator do the other).
//
// The translator is Google's website widget, loaded only on a page that needs
// it and only once the reader has picked the other language, so a reader who
// never presses the button never loads it. Site chrome (nav, footer, the
// button) is marked translate="no": it is already in both languages.
import { useEffect } from "react";
import type { Lang } from "@/app/lib/ui-text";
import { useLang, useUI } from "./useLang";

// The language's name as the interface language says it.
const NAME_IN: Record<Lang, Record<Lang, string>> = {
  en: { en: "English", id: "Indonesian" },
  id: { en: "Inggris", id: "Indonesia" },
};

const COOKIE = "googtrans";

function setCookie(value: string | null) {
  const host = window.location.hostname;
  const expire = value === null ? "; expires=Thu, 01 Jan 1970 00:00:00 GMT" : "";
  const v = value ?? "";
  // Google reads it from the bare path and, on some hosts, from the domain too.
  document.cookie = `${COOKIE}=${v}; path=/${expire}`;
  document.cookie = `${COOKIE}=${v}; path=/; domain=${host}${expire}`;
  document.cookie = `${COOKIE}=${v}; path=/; domain=.${host}${expire}`;
}

type GoogleTranslate = { translate?: { TranslateElement?: new (o: object, id: string) => unknown } };
declare global {
  interface Window { google?: GoogleTranslate; __swTranslateReady?: () => void; __swTranslated?: boolean }
}

/** Translate the page from `source` into `target`. */
function translate(source: Lang, target: Lang) {
  setCookie(`/${source}/${target}`);
  window.__swTranslated = true;

  // Already loaded: drive the widget's own (hidden) language list.
  const combo = document.querySelector<HTMLSelectElement>("select.goog-te-combo");
  if (combo) {
    combo.value = target;
    combo.dispatchEvent(new Event("change"));
    return;
  }
  if (document.getElementById("sw-gt-script")) return;

  let box = document.getElementById("sw-gt");
  if (!box) {
    box = document.createElement("div");
    box.id = "sw-gt";
    box.hidden = true;
    document.body.appendChild(box);
  }
  window.__swTranslateReady = () => {
    const El = window.google?.translate?.TranslateElement;
    if (El) new El({ pageLanguage: source, includedLanguages: "en,id", autoDisplay: false }, "sw-gt");
  };
  const s = document.createElement("script");
  s.id = "sw-gt-script";
  s.src = "https://translate.google.com/translate_a/element.js?cb=__swTranslateReady";
  s.async = true;
  document.body.appendChild(s);
}

/** Put the original words back. The widget has no clean undo, so reload. */
function restore() {
  setCookie(null);
  if (window.__swTranslated) {
    window.__swTranslated = false;
    window.location.reload();
  }
}

export function WritingLangNote({ written }: { written: Lang | Lang[] }) {
  const lang = useLang();
  const ui = useUI();
  const has = Array.isArray(written) ? written : [written];
  const needs = !has.includes(lang);
  const only = has[0] ?? "en";

  // The language is read from <html> here, not from `lang`: during hydration
  // `lang` is still the server's "en" for a moment, and acting on that would
  // load the translator on a page that needs none and then reload it.
  const key = has.join(",");
  useEffect(() => {
    const cur: Lang = document.documentElement.getAttribute("data-ui-lang") === "id" ? "id" : "en";
    if (key.split(",").includes(cur)) {
      // Switched back, or a googtrans cookie left by another page.
      if (window.__swTranslated || document.cookie.includes(`${COOKIE}=/`)) restore();
      return;
    }
    translate(only, cur);
  }, [lang, key, only]);

  // Leaving a translated page puts the original words back.
  useEffect(() => () => { if (window.__swTranslated) restore(); }, []);

  if (!needs) return null;
  return (
    <div className="frame pt-4 notranslate" role="note" lang={lang} translate="no">
      <p className="text-[13px] leading-[1.8] text-fg-body max-w-[560px]">
        {ui.writtenIn(NAME_IN[lang][only])} <span className="text-fg-muted">{ui.writtenInWhy}</span>
      </p>
    </div>
  );
}
