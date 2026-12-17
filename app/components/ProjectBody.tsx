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

function Piece({ run, lang, extras }: { run: Run; lang?: Lang; extras?: ReadingExtras & { lang: Lang } }) {
  if ("list" in run) {
    const Tag = run.list === "bullet" ? "ul" : "ol";
    return (
      <Tag className={`${run.list === "bullet" ? "list-disc" : "list-decimal"} pl-5 space-y-1.5 my-4 marker:text-fg-muted`}>
        {run.items.map((b, i) => <li key={i}>{b.text}</li>)}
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
      return <Picture block={block} lang={lang} extras={extras} />;
    case "heading":
      // Only reached for a heading inside the opening, which cannot happen —
      // split() makes every heading a section. Kept so the switch is total.
      return <h2 className="read-title mt-10 mb-3">{block.text}</h2>;
    default: {
      const after = afterFor(block.text, extras);
      if (!after) return <InkText text={block.text} />;
      const l: Lang = extras?.lang ?? lang ?? "en";
      return (
        <>
          <InkText text={block.text} />
          <ViewOf viz={after} lang={l} />
        </>
      );
    }
  }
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
  | { kind: "statement"; text: string }
  | { kind: "gallery"; images: Block[] };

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
    if (b.kind === "quote") { parts.push({ kind: "statement", text: b.text }); continue; }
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
 * One line said large, on the dark of the index stage. Two sentences split
 * across two lines, the second in the stage's accent — "Made by hand. / Made
 * to keep." One sentence stays one colour.
 */
function Statement({ text }: { text: string }) {
  const m = text.match(/^(.+?[.!?])\s+(.+)$/);
  return (
    <section className="statement-band my-16 bg-[#101418] text-white">
      <div className="frame py-24 sm:py-32 text-center">
        <p className="mx-auto max-w-[18ch] text-[34px] sm:text-[56px] min-[66rem]:text-[80px] font-medium tracking-[-0.045em] leading-[1.02] text-balance">
          {m ? (
            <>
              <span className="block">{m[1]}</span>
              <span className="block text-[var(--stage-accent)]">{m[2]}</span>
            </>
          ) : (
            text
          )}
        </p>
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
  const sure = extras?.sure ? <HowSure key="sure" sure={extras.sure} lang={extras.lang} /> : null;
  const at = sure ? sureAt(parts) : -1;
  return (
    <>
      {parts.map((part, i) => {
        const piece = renderPart(part, i);
        return i === at ? [sure, piece] : piece;
      })}
      {at === parts.length && sure}
    </>
  );

  function renderPart(part: Part, i: number) {
    if (part.kind === "statement") return <Statement key={i} text={part.text} />;
    if (part.kind === "gallery") return <ProjectGallery key={i} images={part.images} />;
    const body = group(part.blocks).map((run, k) => <Piece key={k} run={run} lang={lang} extras={extras} />);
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
