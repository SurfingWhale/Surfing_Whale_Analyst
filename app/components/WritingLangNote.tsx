"use client";
// app/components/WritingLangNote.tsx
//
// A story written in one language, read in the other.
//
// Studies with a version in both languages never render this (their copies
// are switched by CSS, Lang.tsx). For the rest, this used to machine
// translate the page with Google's website widget. Fauzy found the result
// unreadable (12 Dec 2026): the widget translated each inked word on its own
// ("A tenggelam biaya adalah uang sudah terpakai") and only what had scrolled
// into view. So there is no machine translation any more. A story without a
// hand-written version in the reader's language stays in its own words, with
// one line saying so; the version comes when it is written.
//
// It also clears the widget's googtrans cookie, which a reader who saw the
// old translator may still carry, so no page is half translated by it.
import { useEffect } from "react";
import type { Lang } from "@/app/lib/ui-text";
import { useLang } from "./useLang";

const NOTE: Record<Lang, (written: Lang) => string> = {
  en: (w) => (w === "id" ? "This story is written in Indonesian. The English version is being written." : ""),
  id: (w) => (w === "en" ? "Tulisan ini masih dalam bahasa Inggris. Versi bahasa Indonesianya sedang ditulis." : ""),
};

function clearOldTranslator() {
  if (!document.cookie.includes("googtrans=")) return;
  const host = window.location.hostname;
  const gone = "googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
  document.cookie = gone;
  document.cookie = `${gone}; domain=${host}`;
  document.cookie = `${gone}; domain=.${host}`;
}

export function WritingLangNote({ written }: { written: Lang | Lang[] }) {
  const lang = useLang();
  const has = Array.isArray(written) ? written : [written];

  useEffect(() => { clearOldTranslator(); }, []);

  if (has.includes(lang)) return null;
  const line = NOTE[lang](has[0] ?? "en");
  if (!line) return null;
  return (
    <div className="frame pt-4" role="note" lang={lang === "id" ? "id" : "en-GB"} translate="no">
      <p className="text-[13px] leading-[1.8] text-fg-muted max-w-[560px]">{line}</p>
    </div>
  );
}
