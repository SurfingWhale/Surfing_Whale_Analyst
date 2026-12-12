// app/components/reading/Callouts.tsx
// A number said large, and a sentence pulled out of the text. Both sit in
// the reading column, between paragraphs, so they stop a skimming thumb on
// the one thing worth remembering from the section.
import type { BigNumber } from "@/app/lib/reading/types";
import { CountUp } from "./CountUp";

export function BigStat({ stat }: { stat: BigNumber }) {
  return (
    <div className="my-10 border-y border-border py-6">
      <CountUp
        value={stat.value}
        className="text-[56px] sm:text-[72px] leading-[0.95] font-medium tracking-[-0.05em] text-[var(--brand-ink)] tabular-nums"
      />
      <p className="mt-3 max-w-[34ch] text-[16px] sm:text-[18px] leading-[1.4] text-fg text-balance">{stat.label}</p>
      {stat.note && <p className="mt-2 font-mono text-[11px] text-fg-muted">{stat.note}</p>}
    </div>
  );
}

export function PullQuote({ text }: { text: string }) {
  return (
    <figure className="my-10 sm:-mx-6">
      <blockquote className="border-l-[3px] border-[var(--brand-ink)] pl-5 sm:pl-6">
        <p className="text-[22px] sm:text-[28px] leading-[1.25] font-medium tracking-[-0.025em] text-fg text-balance">
          {text}
        </p>
      </blockquote>
    </figure>
  );
}
