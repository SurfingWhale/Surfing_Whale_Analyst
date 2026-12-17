// app/components/ProjectBody.tsx
// A studio-written case study's body, laid out the way the hand-written ones
// are: anything before the first heading runs as an opening, and every
// heading starts a numbered section with its number and title in the rail.
//
// The blocks arrive already scrubbed (publicBlocks in app/lib/projects.ts).
// This file only decides how they look.
import type { Block } from "@/app/lib/writing";
import type { Lang } from "@/app/lib/ui-text";
import { EmbedFrame } from "@/app/components/EmbedFrame";
import { ReadBlock, ReadSection } from "@/app/components/Read";
import { InkText } from "@/app/components/InkText";
import { ProjectGallery } from "@/app/components/ProjectGallery";
import { ChartFigure } from "@/app/components/ChartFigure";
import type { ReadingExtras, Viz } from "@/app/lib/reading/types";
import { BigStat, PullQuote } from "@/app/components/reading/Callouts";
import { Rise } from "@/app/components/reading/Rise";
import { GuessBlock } from "@/app/components/reading/Guess";
import { drawGuess } from "@/app/lib/reading/drawBlock";
import { LineChart } from "@/app/components/reading/LineChart";
import { Scrolly } from "@/app/components/reading/Scrolly";
import { Story } from "@/app/components/reading/Story";
import { HowSure } from "@/app/components/reading/HowSure";
import dynamic from "next/dynamic";
import { chartSpec, guessOf, sureOf } from "@/app/lib/reading/blocks";
import { ownedExtras } from "@/app/lib/reading/toBlocks";
import { READING_WORDS } from "@/app/lib/reading/summary";
import { ParallaxCard } from "@/app/components/reading/ParallaxCard";
import type { QuoteBand } from "@/app/lib/writing";

// Heavier interactive views are their own chunks, loaded only by the
// studies that use them.
const PlantsViz = dynamic(() => import("@/app/components/reading/PlantsViz").then((m) => m.PlantsViz));
const BomberViz = dynamic(() => import("@/app/components/reading/SurvivorViz").then((m) => m.BomberViz));
const FadeViz = dynamic(() => import("@/app/components/reading/SurvivorViz").then((m) => m.FadeViz));
const Scene = dynamic(() => import("@/app/components/reading/Scene").then((m) => m.Scene));
const StoryMap = dynamic(() => import("@/app/components/reading/StoryMap").then((m) => m.StoryMap));

type Run = Block | { list: "bullet" | "number"; items: Block[] };

/** Runs of bullets or numbers become one list, so a screen reader hears one. */
function group(blocks: Block[]): Run[] {
  const out: Run[] = [];
  for (const block of blocks) {
    if (block.kind === "bullet" || block.kind === "number") {
      const last = out[out.length - 1];
      if (last && "list" in last && last.list === block.kind) {
        last.items.push(block);
        continue;
      }
      out.push({ list: block.kind, items: [block] });
      continue;
    }
    out.push(block);
  }
  return out;
}

/** "| a | b |" or "a | b" → ["a", "b"]. A divider row (|---|---|) is skipped. */
function parseTable(text: string): { head: string[]; rows: string[][] } | null {
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean)
    .filter((l) => !/^\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?$/.test(l));
  if (lines.length === 0) return null;
  const cells = (l: string) => l.replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
  const [head, ...rows] = lines.map(cells);
  const width = head.length;
  return { head, rows: rows.map((r) => Array.from({ length: width }, (_, i) => r[i] ?? "")) };
}

/** A column of figures is right-aligned, so the digits line up. */
const NUMBER = /^[−\-+]?[\d.,]+\s?(%|k|m|bn|jt|rb)?$|^(Rp|\$|€)\s?[\d.,]+/i;

function Table({ text, caption }: { text: string; caption?: string }) {
  const t = parseTable(text);
  if (!t) return null;
  const right = t.head.map((_, i) => t.rows.length > 0 && t.rows.every((r) => !r[i] || NUMBER.test(r[i])));
  return (
    <figure className="my-6">
      <div className="case-table" tabIndex={0} role="region" aria-label={caption || t.head.join(", ")}>
        <table>
          <thead>
            <tr>
              {t.head.map((h, i) => (
                <th key={i} scope="col" className={right[i] ? "text-right" : "text-left"}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.rows.map((r, k) => (
              <tr key={k}>
                {r.map((c, i) => (
                  <td key={i} className={right[i] ? "text-right tabular-nums" : "text-left"}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption className="text-[13px] leading-[1.6] text-fg-muted mt-2">{caption}</figcaption>}
    </figure>
  );
}

/**
 * A picture, with whatever the study's reading extras hang on it: a guess
 * before it, an interactive chart or a scrolling story in its place, a big
 * number or a pull quote after it (app/lib/reading/extras.ts).
 */
function Picture({ block, lang, extras }: { block: Block; lang?: Lang; extras?: ReadingExtras & { lang: Lang } }) {
  const url = block.url ?? "";
  // The words the extras are written in, even on a page in one language.
  const l: Lang = extras?.lang ?? lang ?? "en";
  const scrolly = extras?.scrolly?.[url];
  const chart = extras?.chart?.[url];
  // A guess written in the studio wins over one in code: it is the newer
  // word, and it is in the language of the copy it was written in.
  const drawn = drawGuess(block.draw);
  const guess = drawn ? undefined : extras?.guess?.[url];
  const stat = extras?.stat?.[url];
  const pull = extras?.pull?.[url];
  const story = extras?.story?.[url];
  const viz = extras?.viz?.[url];
  const scene = extras?.scene?.[url];
  let figure: React.ReactNode = scrolly ? (
    <Scrolly spec={scrolly} lang={l} />
  ) : chart ? (
    <LineChart spec={chart} lang={l} />
  ) : viz?.kind === "bomber" ? (
    // A hand-drawn view that takes the picture's place; the picture stays
    // as the study's own record and as the fallback in Studio.
    <BomberViz spec={viz} lang={l} />
  ) : viz?.kind === "fade" ? (
    <FadeViz spec={viz} lang={l} />
  ) : (
    <ChartFigure
      src={block.url}
      alt={block.text}
      caption={block.caption}
      width={block.width}
      height={block.height}
      lang={lang}
      title={extras?.title?.[url]}
    />
  );
  if (drawn) figure = <GuessBlock guess={drawn} lang={lang ?? l}>{figure}</GuessBlock>;
  else if (guess) figure = <GuessBlock guess={guess} lang={l}>{figure}</GuessBlock>;
  return (
    <>
      {scene && <Rise><Scene spec={scene} lang={l} /></Rise>}
      <Rise>{figure}</Rise>
      {stat && <BigStat stat={stat} />}
      {pull && <Rise><PullQuote text={pull} /></Rise>}
      {story && <Story spec={story} lang={l} />}
      {viz?.kind === "plants" && <PlantsViz spec={viz} lang={l} />}
      {viz?.kind === "map" && <StoryMap spec={viz} lang={l} />}
    </>
  );
}

function Piece({ run, lang, extras, notes }: { run: Run; lang?: Lang; extras?: ReadingExtras & { lang: Lang }; notes?: string }) {
  if ("list" in run) {
    const Tag = run.list === "bullet" ? "ul" : "ol";
    return (
      <Tag className={`${run.list === "bullet" ? "list-disc" : "list-decimal"} pl-5 space-y-1.5 my-4 marker:text-fg-muted`}>
        {run.items.map((b, i) => <li key={i}><InkText as="span" text={b.text} notes={notes} /></li>)}
      </Tag>
    );
  }
  const block = run;
  switch (block.kind) {
    case "subheading":
      return <h3 className="font-medium text-fg mt-8 mb-2">{block.text}</h3>;
    case "quote":
      return (
        <blockquote className="border-l-2 border-border-strong pl-5 my-6 not-italic">
          <InkText as="span" text={block.text} />
        </blockquote>
      );
    case "code":
      return (
        <pre className="my-6 p-4 rounded-lg bg-bg-subtle border border-border overflow-x-auto">
          <code className="font-mono text-[13px] leading-[1.7] text-fg whitespace-pre">{block.text}</code>
        </pre>
      );
    case "divider":
      return <hr className="border-0 border-t border-border my-10" />;
    case "table":
      return <Table text={block.text} caption={block.caption} />;
    case "embed":
      return (
        <EmbedFrame
          src={block.url}
          lang={lang}
          title={block.text || block.caption || (lang === "id" ? "Tampilan live" : "Live embed")}
          caption={block.caption || block.text || (lang === "id" ? "Live — geser dan perbesar di dalam bingkai." : "Live — drag and zoom inside the frame.")}
        />
      );
    case "image":
      return (
        <>
          <Picture block={block} lang={lang} extras={extras} />
          {block.code && <CodeLink href={block.code} lang={lang} />}
        </>
      );
    case "chart": {
      const spec = chartSpec(block);
      if (!spec) return null;
      const l: Lang = lang ?? extras?.lang ?? "en";
      return (
        <>
          <Rise><LineChart spec={spec} lang={l} /></Rise>
          {block.code && <CodeLink href={block.code} lang={lang} />}
        </>
      );
    }
    case "stat":
      return block.text.trim() ? <BigStat stat={{ value: block.text.trim(), label: block.caption ?? "" }} /> : null;
    case "pull":
      return <Rise><PullQuote text={block.text} /></Rise>;
    case "footnote":
      // Listed together at the end of the study (Notes, below).
      return null;
    case "sure": {
      const sure = sureOf(block.text);
      return sure ? <HowSure sure={sure} lang={lang ?? extras?.lang ?? "en"} /> : null;
    }
    case "guess": {
      const guess = guessOf(block);
      return guess ? <GuessBlock guess={guess} lang={lang ?? extras?.lang ?? "en"}>{null}</GuessBlock> : null;
    }
    case "dataset":
      return <Dataset block={block} lang={lang ?? "en"} />;
    case "decisions":
      return <Decisions text={block.text} lang={lang ?? "en"} />;
    case "parallax":
      // split() lifts every card out to the full width; never reached.
      return null;
    case "heading":
      // Only reached for a heading inside the opening, which cannot happen —
      // split() makes every heading a section. Kept so the switch is total.
      return <h2 className="read-title mt-10 mb-3">{block.text}</h2>;
    default: {
      const after = afterFor(block.text, extras);
      if (!after) return <InkText text={block.text} notes={notes} />;
      const l: Lang = extras?.lang ?? lang ?? "en";
      return (
        <>
          <InkText text={block.text} notes={notes} />
          <ViewOf viz={after} lang={l} />
        </>
      );
    }
  }
}

/** "View data and code" under a chart (PRD D2). */
function CodeLink({ href, lang }: { href: string; lang?: Lang }) {
  return (
    <p className="-mt-4 mb-8 text-[13px] leading-[1.6]">
      <a href={href} target="_blank" rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center font-mono text-[12px] text-fg-muted underline underline-offset-2 hover:text-fg">
        {READING_WORDS[lang ?? "en"].code} ↗
      </a>
    </p>
  );
}

/** The data a study stands on, as a card (PRD D3). */
function Dataset({ block, lang }: { block: Block; lang: Lang }) {
  return (
    <aside className="my-8 rounded-xl border border-border bg-bg-subtle px-5 py-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">{READING_WORDS[lang].dataset}</p>
      <p className="mt-1.5 font-medium text-fg">
        {block.url ? (
          <a href={block.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 decoration-border-strong hover:decoration-fg">
            {block.text}
          </a>
        ) : block.text}
      </p>
      {block.caption && <p className="mt-1 text-[14px] leading-[1.55] text-fg-body">{block.caption}</p>}
    </aside>
  );
}

/** The choices the author made, in their own words (PRD A5). */
function Decisions({ text, lang }: { text: string; lang: Lang }) {
  const lines = text.split(/\r?\n/).map((l) => l.replace(/^[-*•]\s*/, "").trim()).filter(Boolean);
  if (!lines.length) return null;
  return (
    <aside className="my-8 rounded-xl border border-border px-5 py-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">{READING_WORDS[lang].decisions}</p>
      <ul className="mt-2 list-disc pl-5 space-y-1.5 marker:text-fg-muted">
        {lines.map((l, i) => <li key={i}><InkText as="span" text={l} /></li>)}
      </ul>
    </aside>
  );
}

/** The study's footnotes, numbered in the order they were written (PRD E5). */
function Notes({ notes, prefix, lang }: { notes: Block[]; prefix: string; lang: Lang }) {
  const w = READING_WORDS[lang];
  return (
    <ReadBlock text className="mt-12">
      <section aria-label={w.notes} className="border-t border-border pt-6">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted">{w.notes}</h2>
        <ol className="mt-3 list-decimal pl-5 space-y-2 text-[14px] leading-[1.6] text-fg-body marker:text-fg-muted">
          {notes.map((b, i) => (
            <li key={i} id={`${prefix}-${i + 1}`}>
              <InkText as="span" text={b.text} />{" "}
              <a href={`#${prefix}-ref-${i + 1}`} aria-label={w.back} className="text-fg-muted no-underline hover:text-fg">↩</a>
            </li>
          ))}
        </ol>
      </section>
    </ReadBlock>
  );
}

/**
 * The view hung after a paragraph, if any: matched on the paragraph's
 * opening words, so it shows on a copy of the study imported before the view
 * existed (app/lib/reading/types.ts, ReadingExtras.after).
 */
function afterFor(text: string | undefined, extras?: ReadingExtras) {
  if (!text || !extras?.after) return undefined;
  const t = text.trimStart();
  for (const [opening, viz] of Object.entries(extras.after)) if (t.startsWith(opening)) return viz;
  return undefined;
}

function ViewOf({ viz, lang }: { viz: Viz; lang: Lang }) {
  if (viz.kind === "bomber") return <BomberViz spec={viz} lang={lang} />;
  if (viz.kind === "fade") return <FadeViz spec={viz} lang={lang} />;
  if (viz.kind === "map") return <StoryMap spec={viz} lang={lang} />;
  return <PlantsViz spec={viz} lang={lang} />;
}

/**
 * A piece of the page. A section is the numbered reading column. A statement
 * and a gallery break out of it, edge to edge — the two moments the ark
 * reference (byblessing.com) spends the whole width on: one line said large,
 * and the work itself laid out to be looked through.
 */
export type Part =
  | { kind: "section"; title?: string; blocks: Block[] }
  | { kind: "statement"; text: string; band?: QuoteBand; caption?: string }
  | { kind: "gallery"; images: Block[] }
  | { kind: "card"; block: Block };

/**
 * The opening (no title), then one section per heading. A `> ` quote becomes
 * a statement band, and two or more images in a row become a gallery; the
 * writing after either carries on in the same section's column.
 */
export function split(blocks: Block[]): Part[] {
  const parts: Part[] = [{ kind: "section", blocks: [] }];
  const current = () => {
    const last = parts[parts.length - 1];
    if (last.kind === "section") return last;
    const next: Part = { kind: "section", blocks: [] };
    parts.push(next);
    return next;
  };
  for (let i = 0; i < blocks.length; i++) {
    const b = blocks[i];
    if (b.kind === "heading") { parts.push({ kind: "section", title: b.text, blocks: [] }); continue; }
    if (b.kind === "quote") { parts.push({ kind: "statement", text: b.text, band: b.band, caption: b.caption }); continue; }
    if (b.kind === "parallax") { if (b.url && b.card?.credit) parts.push({ kind: "card", block: b }); continue; }
    if (b.kind === "image") {
      let j = i;
      while (j < blocks.length && blocks[j].kind === "image") j++;
      if (j - i >= 2) {
        parts.push({ kind: "gallery", images: blocks.slice(i, j) });
        i = j - 1;
        continue;
      }
    }
    current().blocks.push(b);
  }
  return parts.filter((p) => p.kind !== "section" || p.title || p.blocks.length > 0);
}

/**
 * One line said large, edge to edge (a quote section in the studio). Two
 * sentences split across two lines, the second in the band's accent —
 * "Made by hand. / Made to keep." One sentence stays one colour. The band's
 * tone, the split and the size are set in the studio (QuoteBand).
 */
const TONES: Record<NonNullable<QuoteBand["tone"]>, { band: string; accent: string; by: string }> = {
  night: { band: "bg-[#101418] text-white", accent: "text-[var(--stage-accent)]", by: "text-white/60" },
  paper: { band: "bg-bg text-fg border-y border-border", accent: "text-fg-muted", by: "text-fg-muted" },
  lime: { band: "bg-[#c8f169] text-[#101418]", accent: "text-[#101418]/55", by: "text-[#101418]/60" },
  sky: { band: "bg-[#10283a] text-white", accent: "text-[#8fd0f0]", by: "text-white/60" },
};

function Statement({ text, band, caption }: { text: string; band?: QuoteBand; caption?: string }) {
  const tone = TONES[band?.tone ?? "night"];
  const m = band?.split === "none" ? null : text.match(/^([\s\S]+?[.!?])\s+([\s\S]+)$/);
  const size = band?.size === "m"
    ? "max-w-[24ch] text-[28px] sm:text-[42px] min-[66rem]:text-[56px] leading-[1.08]"
    : "max-w-[18ch] text-[34px] sm:text-[56px] min-[66rem]:text-[80px] leading-[1.02]";
  return (
    <section className={`statement-band my-16 ${tone.band}`}>
      <div className="frame py-24 sm:py-32 text-center">
        <p className={`mx-auto ${size} font-medium tracking-[-0.045em] text-balance`}>
          {m ? (
            <>
              <span className="block">{m[1]}</span>
              <span className={`block ${tone.accent}`}>{m[2]}</span>
            </>
          ) : (
            text
          )}
        </p>
        {caption && <p className={`mt-8 font-mono text-[12px] tracking-[0.04em] ${tone.by}`}>{caption}</p>}
      </div>
    </section>
  );
}

/** The numbered sections' anchors and titles, in the order ProjectBody numbers them. */
export function sectionLinks(parts: Part[], prefix: string): { id: string; number: string; title: string }[] {
  let n = 0;
  return parts.flatMap((p) => {
    if (p.kind !== "section" || !p.title) return [];
    n += 1;
    return [{ id: `${prefix}-${n}`, number: String(n).padStart(2, "0"), title: p.title }];
  });
}

/**
 * `lang`: which copy of a page in two languages this body is (Lang.tsx).
 * `anchor`: the prefix for section anchors, unique per copy, since both
 * copies are in the page at once. `extras`: the study's reading extras.
 */
export function ProjectBody({
  parts,
  lang,
  anchor,
  extras,
}: {
  parts: Part[];
  lang?: Lang;
  anchor?: string;
  extras?: ReadingExtras & { lang: Lang };
}) {
  let n = 0;
  const all = parts.flatMap((p) => (p.kind === "section" ? p.blocks : []));
  // Pieces moved from code into blocks (PRD M1) are not drawn twice.
  extras = extras && trimmed(extras, all);
  const footnotes = all.filter((b) => b.kind === "footnote" && b.text.trim());
  const notes = `${anchor ?? "s"}-fn`;
  // A "How sure I am" written in the studio replaces the one in code.
  const ownSure = all.some((b) => b.kind === "sure");
  const sure = extras?.sure && !ownSure ? <HowSure key="sure" sure={extras.sure} lang={extras.lang} /> : null;
  const at = sure ? sureAt(parts) : -1;
  return (
    <>
      {parts.map((part, i) => {
        const piece = renderPart(part, i);
        return i === at ? [sure, piece] : piece;
      })}
      {at === parts.length && sure}
      {footnotes.length > 0 && <Notes notes={footnotes} prefix={notes} lang={lang ?? extras?.lang ?? "en"} />}
    </>
  );

  function renderPart(part: Part, i: number) {
    if (part.kind === "statement") return <Statement key={i} text={part.text} band={part.band} caption={part.caption} />;
    if (part.kind === "card") return <ParallaxCard key={i} block={part.block} lang={lang ?? extras?.lang ?? "en"} />;
    if (part.kind === "gallery") return <ProjectGallery key={i} images={part.images} />;
    const body = group(part.blocks).map((run, k) => <Piece key={k} run={run} lang={lang} extras={extras} notes={notes} />);
    if (!part.title) {
      return (
        <ReadBlock key={i} text className="mb-6 [&_p]:mb-5">
          {body}
        </ReadBlock>
      );
    }
    n += 1;
    return (
      <ReadSection key={i} id={anchor ? `${anchor}-${n}` : undefined} number={String(n).padStart(2, "0")} title={part.title}>
        {body}
      </ReadSection>
    );
  }
}

/** The study's code extras without the pieces it now holds as blocks. */
function trimmed(extras: ReadingExtras & { lang: Lang }, blocks: Block[]): ReadingExtras & { lang: Lang } {
  const own = ownedExtras(blocks);
  if (!own.guess.size && !own.stat.size && !own.pull.size) return extras;
  const drop = <T,>(rec: Record<string, T> | undefined, keys: Set<string>) =>
    rec && Object.fromEntries(Object.entries(rec).filter(([k]) => !keys.has(k)));
  return { ...extras, guess: drop(extras.guess, own.guess), stat: drop(extras.stat, own.stat), pull: drop(extras.pull, own.pull) };
}

const LIMITS = /^(apa yang |yang )?tidak bisa dijawab|^what this data can|^metode(,| dan)|^method(,| and)/i;
const STANCE = /sebaiknya kita percayai|what we should believe/i;

/** Where "How sure I am" goes: before the limits, else after the stance, else at the end. */
function sureAt(parts: Part[]): number {
  const title = (p: Part) => (p.kind === "section" ? p.title ?? "" : "");
  const limits = parts.findIndex((p) => LIMITS.test(title(p)));
  if (limits > 0) return limits;
  const stance = parts.findIndex((p) => STANCE.test(title(p)));
  return stance >= 0 ? stance + 1 : parts.length;
}
