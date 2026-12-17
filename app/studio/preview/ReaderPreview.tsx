// app/studio/preview/ReaderPreview.tsx
// Reads the draft the studio left in this browser (PREVIEW_KEY) and draws it
// with the public page's own pieces. Redraws when the studio writes again.
"use client";

import { useEffect, useState } from "react";
import type { Block } from "@/app/lib/writing";
import { ProjectBody, split } from "@/app/components/ProjectBody";
import { ReadBlock, ReadPage } from "@/app/components/Read";
import { InkText } from "@/app/components/InkText";
import type { Lang } from "@/app/lib/ui-text";

import { PREVIEW_KEY } from "./key";

interface Draft {
  title: string;
  kicker: string;
  claim: string;
  blocks: Block[];
  lang: Lang;
}

export function ReaderPreview() {
  const [draft, setDraft] = useState<Draft | null>(null);
  useEffect(() => {
    const read = () => {
      try {
        const raw = window.localStorage.getItem(PREVIEW_KEY);
        setDraft(raw ? (JSON.parse(raw) as Draft) : null);
      } catch {
        setDraft(null);
      }
    };
    read();
    window.addEventListener("storage", read);
    return () => window.removeEventListener("storage", read);
  }, []);

  if (!draft) {
    return (
      <ReadPage>
        <ReadBlock className="py-16">
          <p className="text-fg-muted">Open a study in the studio and press See as reader.</p>
        </ReadBlock>
      </ReadPage>
    );
  }
  return (
    <ReadPage>
      <ReadBlock className="pt-10 pb-8">
        {draft.kicker && <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">{draft.kicker}</p>}
        <h1 className="mt-3 text-[30px] sm:text-[44px] leading-[1.08] font-medium tracking-[-0.035em] text-balance">{draft.title || "Untitled"}</h1>
        {draft.claim && <InkText text={draft.claim} className="mt-5 text-[18px] leading-[1.55] text-fg-body" />}
      </ReadBlock>
      <ProjectBody parts={split(draft.blocks)} lang={draft.lang} anchor="preview" />
      <div className="h-24" />
    </ReadPage>
  );
}
