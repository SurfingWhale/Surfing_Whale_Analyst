// app/components/reading/HowSure.tsx
//
// "How sure I am": a study's findings sorted by how far they hold, after the
// padel study's "what is safe to act on". One reader takes a finding to a
// meeting, another wonders whether to bother; each should know which lines
// hold weight and which are still a guess, and how the study could be wrong.
import type { Lang } from "@/app/lib/ui-text";
import type { Sure } from "@/app/lib/reading/types";
import { READING_WORDS } from "@/app/lib/reading/summary";
import { ReadBlock } from "@/app/components/Read";

const TIERS = [
  { key: "solid", dot: "bg-[#3f8a63]" },
  { key: "careful", dot: "bg-[#c2683a]" },
  { key: "hunch", dot: "bg-[#b9b5ad]" },
] as const;

export function HowSure({ sure, lang }: { sure: Sure; lang: Lang }) {
  const w = READING_WORDS[lang];
  return (
    <ReadBlock className="my-10">
      <aside aria-label={w.sure} className="rounded-xl border border-border bg-bg-subtle px-5 py-5 sm:px-7 sm:py-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">{w.sure}</p>
        <dl className="mt-4 space-y-4">
          {TIERS.map(({ key, dot }) =>
            sure[key].length ? (
              <div key={key}>
                <dt className="flex items-center gap-2 text-[13px] font-medium text-fg">
                  <span aria-hidden="true" className={`inline-block h-2 w-2 rounded-full ${dot}`} />
                  {w[key]}
                </dt>
                {sure[key].map((line, i) => (
                  <dd key={i} className="mt-1.5 pl-4 text-[14px] sm:text-[15px] leading-[1.55] text-fg-secondary">
                    {line}
                  </dd>
                ))}
              </div>
            ) : null,
          )}
        </dl>
        <div className="mt-5 border-t border-border pt-4">
          <p className="text-[13px] font-medium text-fg">{w.test}</p>
          <p className="mt-1.5 text-[14px] sm:text-[15px] leading-[1.55] text-fg-secondary">{sure.test}</p>
        </div>
      </aside>
    </ReadBlock>
  );
}
