// app/components/InkText.tsx
//
// Prose that inks in as it is read. Every word starts as a faint, slightly
// soft ghost of itself and darkens as it rises up the screen, line by line —
// tied to the scroll, not fired once: it follows the thumb, stops when the
// thumb stops, and fades back if the reader scrolls up.
//
// WHY. "Tulisannya flat sekali." Every paragraph on the site arrived the same
// way, a 10px fade-up the moment it entered, already over before the eye got
// there. Text is the one thing a reader looks at for longer than a second,
// and it was the only thing that did nothing while they did.
//
// The words are real text in the page, a space between each, so copying,
// search, translation and screen readers get the sentence as written. The
// spans only exist to be inked. No script: a CSS scroll timeline per word
// (globals.css, "Ink"). Where scroll timelines do not exist the paragraph
// falls back to a one-shot ink-in through the Reveal observer, and under
// reduced motion it is simply text.
import { createElement, type ReactNode } from "react";
import { hasMarks, marks } from "@/app/lib/reading/blocks";

export function InkText({
  text,
  as = "p",
  className = "",
  notes,
}: {
  text: string;
  as?: "p" | "div" | "span";
  className?: string;
  /** The anchor prefix for this copy's footnotes (PRD E5). */
  notes?: string;
}) {
  if (hasMarks(text)) return createElement(as, { className: `ink ${className}`, "data-reveal": "ink" }, marked(text, notes));
  const words = text.split(/\s+/).filter(Boolean);
  return createElement(
    as,
    { className: `ink ${className}`, "data-reveal": "ink" },
    words.map((w, k) => (
      <span key={k}>
        <span className="ink-word" style={{ ["--k" as string]: k }}>
          {w}
        </span>
        {k < words.length - 1 ? " " : null}
      </span>
    ))
  );
}

/**
 * A line with **bold**, *italic*, [links](https://…) and [^1] footnote marks
 * (app/lib/reading/blocks.ts). Every word still inks on its own; the marks
 * wrap the words they hold.
 */
function marked(text: string, notes = "fn"): ReactNode[] {
  let k = 0;
  const out: ReactNode[] = [];
  marks(text).forEach((m, i) => {
    if (m.note) {
      out.push(
        <sup key={`n${i}`} className="text-[0.7em] ml-px">
          <a id={`${notes}-ref-${m.note}`} href={`#${notes}-${m.note}`} className="text-[var(--brand-ink)] no-underline hover:underline">
            {m.note}
          </a>
        </sup>
      );
      return;
    }
    const parts = m.text.split(/(\s+)/);
    const words = parts.map((w, j) =>
      /^\s+$/.test(w) || !w ? (w ? " " : null) : (
        <span key={j} className="ink-word" style={{ ["--k" as string]: k++ }}>{w}</span>
      )
    );
    if (m.href) out.push(<a key={i} href={m.href} rel="noopener noreferrer" target="_blank" className="underline underline-offset-2 decoration-border-strong hover:decoration-fg">{words}</a>);
    else if (m.bold) out.push(<strong key={i} className="font-medium text-fg">{words}</strong>);
    else if (m.italic) out.push(<em key={i}>{words}</em>);
    else out.push(<span key={i}>{words}</span>);
  });
  return out;
}
