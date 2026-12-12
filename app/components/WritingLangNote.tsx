"use client";
// app/components/WritingLangNote.tsx
//
// The language toggle switches the interface, never the writing (ui-text.ts
// says why). On a story written in one language, pressing the other one used
// to change two words in the nav and nothing a reader would notice, which
// reads as a broken button. This says plainly what happened, and only when
// the interface and the writing disagree. A study written in both languages
// passes both, and the note never shows on it.
import type { Lang } from "@/app/lib/ui-text";
import { useLang, useUI } from "./useLang";

// The language's name as the interface language says it.
const NAME_IN: Record<Lang, Record<Lang, string>> = {
  en: { en: "English", id: "Indonesian" },
  id: { en: "Inggris", id: "Indonesia" },
};

export function WritingLangNote({ written }: { written: Lang | Lang[] }) {
  const lang = useLang();
  const ui = useUI();
  const has = Array.isArray(written) ? written : [written];
  if (has.includes(lang)) return null;
  // Named in the one language it is written in.
  const only = has[0] ?? "en";
  return (
    <div className="frame pt-4" role="note" lang={lang}>
      <p className="text-[13px] leading-[1.8] text-fg-body max-w-[560px]">
        {ui.writtenIn(NAME_IN[lang][only])} <span className="text-fg-muted">{ui.writtenInWhy}</span>
      </p>
    </div>
  );
}
