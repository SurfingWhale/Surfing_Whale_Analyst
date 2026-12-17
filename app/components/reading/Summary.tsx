// app/components/reading/Summary.tsx
//
// The box under a study's header: how long it takes to read, the claim in
// one sentence, three points, and the sections to jump to. Someone on a
// phone between two things learns the answer here and decides whether to
// read on; someone who reads on knows what to look for.
import type { Lang } from "@/app/lib/ui-text";
import { READING_WORDS } from "@/app/lib/reading/summary";
import { ReadBlock } from "@/app/components/Read";

export interface SectionLink {
  id: string;
  number: string;
  title: string;
}

export function Summary({
  lang,
  minutes,
  claim,
  points,
  sections,
  dataset,
}: {
  lang: Lang;
  minutes: number;
  /** PRD L5: which data the study stands on, from its Data row. */
  dataset?: string;
  claim?: string;
  points: string[];
  sections: SectionLink[];
}) {
  const w = READING_WORDS[lang];
  if (!claim && points.length < 2 && sections.length < 3) return null;
  return (
    <ReadBlock className="mb-10">
      <aside
        aria-label={w.summary}
        className="rounded-xl border border-border bg-bg-subtle px-5 py-5 sm:px-7 sm:py-6"
      >
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">{w.summary}</p>
          <p className="font-mono text-[11px] text-fg-muted">{w.minutes(minutes)}</p>
        </div>
        {claim && (
          <p className="mt-3 text-[18px] sm:text-[21px] leading-[1.35] font-medium tracking-[-0.02em] text-fg text-balance">
            {claim}
          </p>
        )}
        {dataset && (
          <p className="mt-3 text-[13px] leading-[1.55] text-fg-secondary">
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted mr-2">{w.data}</span>
            {dataset}
          </p>
        )}
        {points.length >= 2 && (
          <ol className="mt-4 space-y-2.5">
            {points.map((p, i) => (
              <li key={i} className="grid grid-cols-[1.5rem_1fr] text-[14px] sm:text-[15px] leading-[1.55] text-fg-secondary">
                <span aria-hidden="true" className="font-mono text-[11px] leading-[1.9] text-[var(--brand-ink)]">{i + 1}</span>
                <span>{p}</span>
              </li>
            ))}
          </ol>
        )}
        {sections.length >= 3 && (
          <details className="mt-5 border-t border-border pt-4 group">
            <summary className="cursor-pointer list-none text-[13px] font-medium text-fg flex items-center justify-between min-h-11">
              {w.jump}
              <span aria-hidden="true" className="text-fg-muted transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <ol className="mt-2 space-y-1">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="grid grid-cols-[2rem_1fr] py-1.5 text-[13px] leading-[1.5] text-fg-secondary hover:text-fg no-underline"
                  >
                    <span className="font-mono text-[11px] leading-[1.9] text-fg-muted">{s.number}</span>
                    <span>{s.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </details>
        )}
      </aside>
    </ReadBlock>
  );
}
