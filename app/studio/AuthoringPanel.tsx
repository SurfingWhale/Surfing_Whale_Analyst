// app/studio/AuthoringPanel.tsx
// The parts of the projects room that keep the author holding the pen (PRD,
// 17 Dec 2026, phase 1):
//  - TensionFrame (W2): three questions answered before anything else.
//  - ClaudeMaterial (W4): Claude's prepared version as suggestions, one
//    block at a time, instead of one button that replaces the whole study.
//  - BeforeLive (A1, A2, A3, W1): who wrote what, the blocks still to read,
//    the writing-guide checks, and the box that closes the article.
//  - Roles and GuessFirst (W5, 17 Dec 2026): who does which part of a
//    study, and the author's own guess, locked before Claude's draft opens.
"use client";

import { useEffect, useMemo, useState } from "react";
import type { Block } from "@/app/lib/writing";
import {
  FRAME,
  GUESS_MIN_WORDS,
  ROLES,
  cleanCodePath,
  codeUrl,
  gateOpen,
  guessLocked,
  hasClaudeBlocks,
  wordCount,
  lint,
  madeNote,
  needsCheck,
  percents,
  publishGate,
  shares,
  type Authoring,
} from "@/app/lib/authoring";
import type { ProjectRewrite } from "@/app/lib/projectRewrites";
import { Button, Field, hintClass, inputClass, labelClass, growTextareaClass } from "@/app/studio/ui";

const panel = "min-w-0 rounded-lg border border-border p-4 space-y-4";
const preview = (b: Block) =>
  b.kind === "image" ? `Picture: ${b.caption || b.text || b.url}`
  : b.kind === "embed" ? `Live embed: ${b.caption || b.text}`
  : b.kind === "divider" ? "Divider"
  : b.text;

/** Who does which part of a study. Folded: one line under the steps, opened
 *  only to read it (17 Dec 2026, it stood open above everything on a phone). */
export function Roles() {
  return (
    <details className={`${panel} [&_summary]:cursor-pointer [&:not([open])]:py-0 [&_summary]:min-h-11 [&_summary]:flex [&_summary]:items-center`}>
      <summary className={`${labelClass} select-none`}>Who does what in a study</summary>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="text-[13px] font-medium text-fg">Your part</p>
          <p className={hintClass}>The parts that build your judgement, and that you answer for.</p>
          <ol className="mt-2 space-y-1 list-decimal pl-5 text-[14px] sm:text-[13px] leading-[1.6] text-fg-body">
            {ROLES.me.map((r) => <li key={r}>{r}</li>)}
          </ol>
        </div>
        <div>
          <p className="text-[13px] font-medium text-fg">Claude&apos;s part</p>
          <p className={hintClass}>The labour. Everything it makes comes in marked as its draft, for you to read.</p>
          <ul className="mt-2 space-y-1 list-disc pl-5 text-[14px] sm:text-[13px] leading-[1.6] text-fg-body">
            {ROLES.claude.map((r) => <li key={r}>{r}</li>)}
          </ul>
        </div>
      </div>
    </details>
  );
}

const lockedAt = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
};

/** W5: the author's own guess, written and locked before Claude's draft is
 *  read. Locking records the time, and whether any of Claude's draft was in
 *  the study yet; the box at the end of the article says which. */
export function GuessFirst({
  authoring,
  setAuthoring,
  blocks,
  hasDraft,
}: {
  authoring: Authoring;
  setAuthoring: (f: (a: Authoring) => Authoring) => void;
  blocks: Block[];
  /** True when Claude has a prepared version waiting behind the lock. */
  hasDraft: boolean;
}) {
  const words = wordCount(authoring.guess);
  const locked = guessLocked(authoring);
  const lock = () =>
    setAuthoring((a) => ({
      ...a,
      guess: a.guess.trim(),
      guessAt: new Date().toISOString(),
      guessBefore: hasClaudeBlocks(blocks) ? "" : "1",
    }));
  const unlock = () => {
    if (!window.confirm(
      "Change your guess? It will be unlocked, and when you lock it again the box says when it was written. " +
      (hasClaudeBlocks(blocks) ? "Claude's draft is in the study already, so it will say the guess was written after the analysis had started." : "")
    )) return;
    setAuthoring((a) => ({ ...a, guessAt: "", guessBefore: "" }));
  };
  return (
    <fieldset id="guess-first" className={panel}>
      <legend className={`${labelClass} px-1`}>Your guess, before Claude&apos;s draft</legend>
      {locked ? (
        <>
          <p className="text-[14px] sm:text-[13px] leading-[1.6] text-fg whitespace-pre-line">{authoring.guess}</p>
          <p className={hintClass}>
            Locked {lockedAt(authoring.guessAt)}
            {authoring.guessBefore === "1" ? ", before any of Claude's draft was in the study." : ", after Claude's draft was already in the study."}
            {" "}Readers see it in the box at the end, next to what the data showed.
          </p>
          <Button onClick={unlock}>Change my guess</Button>
        </>
      ) : (
        <>
          <p className={hintClass}>
            Two or three sentences: what do you expect the data to show, and why? Write it before you read anything
            from Claude. Afterwards you compare it with what the data showed; the gap between the two is what trains
            your instinct. Readers see both in the box at the end of the article.
          </p>
          <textarea
            value={authoring.guess}
            onChange={(e) => setAuthoring((a) => ({ ...a, guess: e.target.value }))}
            rows={3}
            className={growTextareaClass}
            aria-describedby="guess-count"
          />
          <div className="flex flex-wrap items-center gap-3">
            <Button onClick={lock} disabled={words < GUESS_MIN_WORDS} className="max-w-full !whitespace-normal !h-auto min-h-11 py-2">
              {hasDraft ? "Lock my guess and open Claude's version" : "Lock my guess"}
            </Button>
            <span id="guess-count" className={hintClass}>
              {words < GUESS_MIN_WORDS ? `${words} of at least ${GUESS_MIN_WORDS} words` : `${words} words`}
            </span>
          </div>
        </>
      )}
    </fieldset>
  );
}

/** Where Claude's version waits while the guess is not locked yet. */
export function ClaudeMaterialLocked() {
  return (
    <div className={`${panel} bg-bg-subtle`}>
      <p className="text-[13px] leading-[1.6] text-fg-secondary max-w-prose">
        Claude prepared another version of this study. It opens once your guess above is written and locked, so
        your own read comes first.
      </p>
    </div>
  );
}

/** Folders and files on the chart-code branch, read once from GitHub's public
 *  API in the browser, to offer as choices. Empty if GitHub does not answer. */
function useCodePaths() {
  const [paths, setPaths] = useState<string[]>([]);
  useEffect(() => {
    let off = false;
    fetch("https://api.github.com/repos/SurfingWhale/Surfing_Whale_Analyst/git/trees/surfing-whale-data?recursive=1")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { tree?: { path: string; type: string }[] } | null) => {
        if (off || !d?.tree) return;
        setPaths(d.tree.map((t) => t.path).filter((p) => p.startsWith("studies/") && !p.includes("__pycache__")));
      })
      .catch(() => {});
    return () => { off = true; };
  }, []);
  return paths;
}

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
          <textarea value={authoring[f.key]} onChange={(e) => set(f.key, e.target.value)} rows={2} className={growTextareaClass} />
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
  onStep,
}: {
  blocks: Block[];
  authoring: Authoring;
  set: (k: keyof Authoring, v: string) => void;
  live: boolean;
  onGo: (block: number) => void;
  onCheckAll: () => void;
  /** Open a step card at the top of the study. */
  onStep: (step: "tension" | "guess") => void;
}) {
  const s = shares(blocks);
  const p = percents(s);
  const gate = publishGate(blocks, authoring);
  const findings = useMemo(() => lint(blocks), [blocks]);
  const [showAll, setShowAll] = useState(false);
  const note = madeNote(blocks, authoring, "en");
  const unchecked = blocks.filter(needsCheck).length;
  const codePaths = useCodePaths();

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
            {live ? "The tension questions are not answered yet: " : "Answer the tension questions in the steps at the top first: "}
            <button type="button" onClick={() => onStep("tension")} className="underline underline-offset-2 text-left">{gate.frame.join(", ")}</button>.
          </p>
        )}
        {gate.own.length > 0 && (
          <p className="text-[13px] leading-[1.6] text-fg">
            {live ? "Not written yet: " : "Before it goes live, fill in: "}
            <button type="button" className="underline underline-offset-2 text-left"
              onClick={() => gate.own[0].startsWith("Your guess") ? onStep("guess") : document.getElementById("what-data-showed")?.scrollIntoView({ behavior: "smooth", block: "center" })}>
              {gate.own.join(" and ")}
            </button>.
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
        <p className={hintClass}>The box at the end of the article. The first line is counted for you; the fields are yours.</p>
        <div id="what-data-showed" className="space-y-2">
          {authoring.guess.trim() ? (
            <div className="rounded-md border border-border p-3">
              <p className={labelClass}>Your guess{guessLocked(authoring) ? "" : " (not locked yet)"}</p>
              <p className="mt-1 text-[13px] leading-[1.6] text-fg-body whitespace-pre-line">{authoring.guess}</p>
            </div>
          ) : (
            <p className={hintClass}>
              <button type="button" onClick={() => onStep("guess")} className="underline underline-offset-2">Write your guess</button> first; it shows here for comparison.
            </p>
          )}
          <Field label="What the data showed" hint="Next to your guess: what turned out true, what didn't, and where you were off">
            <textarea value={authoring.found} onChange={(e) => set("found", e.target.value)} rows={3} className={growTextareaClass} />
          </Field>
        </div>
        <Field label="What I did" hint="In your words: the question, the checks, the choices you made">
          <textarea value={authoring.did} onChange={(e) => set("did", e.target.value)} rows={2} className={growTextareaClass} />
        </Field>
        <Field label="What Claude helped with" hint="The calculations, the charts, a first draft, a translation">
          <textarea value={authoring.claude} onChange={(e) => set("claude", e.target.value)} rows={2} className={growTextareaClass} />
        </Field>
        <Field label="Chart code on GitHub" hint="This study's folder on the surfing-whale-data branch, like studies/titanic. Empty: the box links to the whole branch">
          <input
            value={authoring.code}
            onChange={(e) => set("code", e.target.value)}
            onBlur={(e) => set("code", cleanCodePath(e.target.value))}
            list="code-paths"
            placeholder="studies/…"
            className={inputClass}
          />
        </Field>
        <datalist id="code-paths">
          {codePaths.map((p) => <option key={p} value={p} />)}
        </datalist>
        {authoring.code && (
          <p className={hintClass}>
            {codePaths.length && !codePaths.includes(cleanCodePath(authoring.code)) ? "Not on the branch yet. " : ""}
            <a href={codeUrl(cleanCodePath(authoring.code))} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
              Open it on GitHub ↗
            </a>
          </p>
        )}
        <div className="rounded-md bg-bg-subtle p-3">
          <p className="text-[12px] font-medium text-fg">{note.heading}</p>
          <p className="mt-1 text-[13px] leading-[1.6] text-fg-body">{note.lead}</p>
          {note.guess && <p className="mt-2 text-[12px] leading-[1.6] text-fg-muted">{note.guess.label}: {note.guess.text}</p>}
          {note.found && <p className="mt-1 text-[12px] leading-[1.6] text-fg-muted">{note.found.label}: {note.found.text}</p>}
        </div>
      </div>
    </section>
  );
}
