// app/studio/AuthoringPanel.tsx
// The parts of the projects room that keep the author holding the pen (PRD,
// 17 Dec 2026, phase 1):
//  - TensionFrame (W2): three questions answered before anything else.
//  - ClaudeMaterial (W4): Claude's prepared version as suggestions, one
//    block at a time, instead of one button that replaces the whole study.
//  - BeforeLive (A1, A2, A3, W1): who wrote what, the blocks still to read,
//    the writing-guide checks, and the box that closes the article.
"use client";

import { useMemo, useState } from "react";
import type { Block } from "@/app/lib/writing";
import {
  FRAME,
  gateOpen,
  lint,
  madeNote,
  needsCheck,
  percents,
  publishGate,
  shares,
  type Authoring,
} from "@/app/lib/authoring";
import type { ProjectRewrite } from "@/app/lib/projectRewrites";
import { Button, Field, hintClass, labelClass, textareaClass } from "@/app/studio/ui";

const panel = "rounded-lg border border-border p-4 space-y-4";
const preview = (b: Block) =>
  b.kind === "image" ? `Picture: ${b.caption || b.text || b.url}`
  : b.kind === "embed" ? `Live embed: ${b.caption || b.text}`
  : b.kind === "divider" ? "Divider"
  : b.text;

export function TensionFrame({
  authoring,
  set,
  required,
}: {
  authoring: Authoring;
  set: (k: keyof Authoring, v: string) => void;
  /** False once the study is live: the questions stay, the lock does not. */
  required: boolean;
}) {
  return (
    <fieldset id="tension-frame" className={panel}>
      <legend className={`${labelClass} px-1`}>Start here: the tension</legend>
      <p className={hintClass}>
        Three answers in your own words, a sentence or two each.
        {required ? " The study can go live once all three are written." : ""} They stay in the studio; readers never see them.
      </p>
      {FRAME.map((f) => (
        <Field key={f.key} label={f.label} hint={f.hint}>
          <textarea value={authoring[f.key]} onChange={(e) => set(f.key, e.target.value)} rows={2} className={textareaClass} />
        </Field>
      ))}
    </fieldset>
  );
}

export function ClaudeMaterial({
  rewrite,
  onInsert,
  onUseHead,
  onUseAll,
}: {
  rewrite: ProjectRewrite;
  onInsert: (blocks: Block[]) => void;
  onUseHead: (field: "kicker" | "title" | "claim", value: string) => void;
  onUseAll: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [used, setUsed] = useState<Set<number>>(new Set());
  const take = (i: number) => {
    onInsert([{ ...rewrite.blocks[i], by: "claude" }]);
    setUsed((u) => new Set(u).add(i));
  };
  return (
    <div className={`${panel} bg-bg-subtle`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] leading-[1.6] text-fg-secondary max-w-prose">
          Claude prepared another version of this study{rewrite.lang === "id" ? ", in Indonesian" : ""}. Take what you want,
          one paragraph at a time. Each one goes in after the block your cursor was last in, marked as Claude&apos;s draft.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            {open ? "Hide Claude's version" : "Show Claude's version"}
          </Button>
          <Button onClick={onUseAll}>Start from the whole version</Button>
        </div>
      </div>
      {open && (
        <div className="space-y-3">
          {(["kicker", "title", "claim"] as const).map((k) =>
            rewrite[k] ? (
              <div key={k} className="flex items-start gap-3 border-t border-border pt-3">
                <div className="min-w-0 flex-1">
                  <p className={labelClass}>{k === "kicker" ? "Kicker" : k === "title" ? "Title" : "Claim"}</p>
                  <p className="text-[14px] sm:text-[13px] leading-[1.6] text-fg">{rewrite[k]}</p>
                </div>
                <Button onClick={() => onUseHead(k, rewrite[k])}>Use</Button>
              </div>
            ) : null
          )}
          <ol className="space-y-2">
            {rewrite.blocks.map((b, i) => (
              <li key={i} className="flex items-start gap-3 border-t border-border pt-3">
                <div className="min-w-0 flex-1">
                  <p className={labelClass}>{b.kind}</p>
                  <p className={`text-[14px] sm:text-[13px] leading-[1.6] ${used.has(i) ? "text-fg-muted" : "text-fg"} line-clamp-4`}>
                    {preview(b)}
                  </p>
                </div>
                <Button onClick={() => take(i)}>{used.has(i) ? "Again" : "Insert"}</Button>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

export function BeforeLive({
  blocks,
  authoring,
  set,
  live,
  onGo,
  onCheckAll,
}: {
  blocks: Block[];
  authoring: Authoring;
  set: (k: keyof Authoring, v: string) => void;
  live: boolean;
  onGo: (block: number) => void;
  onCheckAll: () => void;
}) {
  const s = shares(blocks);
  const p = percents(s);
  const gate = publishGate(blocks, authoring);
  const findings = useMemo(() => lint(blocks), [blocks]);
  const [showAll, setShowAll] = useState(false);
  const note = madeNote(blocks, authoring, "en");
  const unchecked = blocks.filter(needsCheck).length;

  return (
    <section aria-labelledby="before-live" className={`${panel} mt-6`}>
      <h3 id="before-live" className="text-[14px] font-medium text-fg">
        {live ? "Checks for this study" : "Before it goes live"}
      </h3>

      <div>
        <p className={labelClass}>Who wrote the words</p>
        {s.total ? (
          <>
            <div className="mt-2 flex h-2 w-full overflow-hidden rounded-full bg-bg-muted" aria-hidden="true">
              <span style={{ width: `${p.me}%` }} className="bg-fg" />
              <span style={{ width: `${p.edited}%` }} className="bg-fg-body" />
              <span style={{ width: `${p.claude}%` }} className="bg-fg-muted" />
            </div>
            <p className="mt-2 text-[13px] leading-[1.6] text-fg-body">
              You {p.me}% · Claude&apos;s draft you edited {p.edited}% · Claude&apos;s draft {p.claude}%
              {p.unknown ? ` · not recorded ${p.unknown}%` : ""}
            </p>
          </>
        ) : (
          <p className={hintClass}>Nothing written yet.</p>
        )}
      </div>

      <div className="space-y-2">
        <p className={labelClass}>Still to read</p>
        {unchecked ? (
          <>
            <p className="text-[13px] leading-[1.6] text-fg">
              {unchecked} block{unchecked === 1 ? "" : "s"} from Claude&apos;s draft {unchecked === 1 ? "is" : "are"} not edited or marked as read yet.
              {live ? " The study is live already, so this is a reminder, not a lock." : " Publishing waits on these."}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => onGo(gate.unchecked[0])}>Go to the first one</Button>
              <Button
                onClick={() => {
                  if (window.confirm(`Mark all ${unchecked} as read and checked? Do this only if you have read every one of them.`)) onCheckAll();
                }}
              >
                I&apos;ve read all {unchecked}
              </Button>
            </div>
          </>
        ) : (
          <p className="text-[13px] leading-[1.6] text-fg-body">Every block is yours, edited, or read and checked.</p>
        )}
        {gate.frame.length > 0 && (
          <p className="text-[13px] leading-[1.6] text-fg">
            {live ? "The tension questions are not answered yet: " : "Answer the tension questions at the top first: "}
            <a href="#tension-frame" className="underline underline-offset-2">{gate.frame.join(", ")}</a>.
          </p>
        )}
        {!live && gateOpen(gate) && <p className="text-[13px] leading-[1.6] text-fg-body">Ready to publish.</p>}
      </div>

      <div className="space-y-2">
        <p className={labelClass}>Writing checks</p>
        <p className={hintClass}>From the writing guide. Hints only; none of them stops a publish.</p>
        {findings.length ? (
          <ul className="space-y-2">
            {(showAll ? findings : findings.slice(0, 8)).map((f, k) => (
              <li key={k}>
                <button
                  type="button"
                  onClick={() => onGo(f.block)}
                  className="w-full text-left rounded-md border border-border px-3 py-2 hover:border-border-strong transition-colors duration-200"
                >
                  <span className="block text-[12px] leading-[1.5] text-fg font-medium">
                    {f.rule} · block {f.block + 1}
                  </span>
                  <span className="block text-[13px] leading-[1.6] text-fg-body">{f.note}</span>
                  <span className="block text-[12px] leading-[1.6] text-fg-muted italic">“{f.excerpt}”</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[13px] leading-[1.6] text-fg-body">Nothing found.</p>
        )}
        {findings.length > 8 && (
          <Button onClick={() => setShowAll((v) => !v)}>{showAll ? "Show fewer" : `Show all ${findings.length}`}</Button>
        )}
      </div>

      <div className="space-y-3">
        <p className={labelClass}>How this article was made</p>
        <p className={hintClass}>The box at the end of the article. The first line is counted for you; the two fields are yours.</p>
        <Field label="What I did" hint="In your words: the question, the checks, the choices you made">
          <textarea value={authoring.did} onChange={(e) => set("did", e.target.value)} rows={2} className={textareaClass} />
        </Field>
        <Field label="What Claude helped with" hint="The calculations, the charts, a first draft, a translation">
          <textarea value={authoring.claude} onChange={(e) => set("claude", e.target.value)} rows={2} className={textareaClass} />
        </Field>
        <div className="rounded-md bg-bg-subtle p-3">
          <p className="text-[12px] font-medium text-fg">{note.heading}</p>
          <p className="mt-1 text-[13px] leading-[1.6] text-fg-body">{note.lead}</p>
        </div>
      </div>
    </section>
  );
}
