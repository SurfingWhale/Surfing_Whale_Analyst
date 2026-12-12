"use client";
// app/components/WritingLangNote.tsx
//
// The language toggle switches the interface, never the writing (ui-text.ts
// says why). On a story written in one language, pressing the other one used
// to change two words in the nav and nothing a reader would notice, which
// reads as a broken button. This says plainly what happened, and only when
// the interface and the writing disagree.
import type { Lang } from "@/app/lib/ui-text";
import { useLang, useUI } from "./useLang";

// The language's name as the interface language says it.
const NAME_IN: Record<Lang, Record<Lang, string>> = {
  en: { en: "English", id: "Indonesian" },
  id: { en: "Inggris", id: "Indonesia" },
};

export function WritingLangNote({ written }: { written: Lang }) {
  const lang = useLang();
  const ui = useUI();
  if (lang === written) return null;
  return (
    <div className="frame pt-4" role="note" lang={lang}>
      <p className="text-[13px] leading-[1.8] text-fg-body max-w-[560px]">
        {ui.writtenIn(NAME_IN[lang][written])} <span className="text-fg-muted">{ui.writtenInWhy}</span>
      </p>
    </div>
  );
}
