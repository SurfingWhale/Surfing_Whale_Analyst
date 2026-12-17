// app/studio/StudySteps.tsx
// The top of a study in the projects room, one step at a time (17 Dec 2026).
// On a phone the panels used to stack: who does what, the three tension
// questions, the guess, Claude's version, and a line over every block. He
// could not tell where to start. Now a row of steps shows where the study
// stands, and one card shows the next thing to do. The safeguards are the
// same ones: the guess still locks before Claude's version opens, the first
// publish still waits on the tension questions and on a read of every block.
"use client";

import { useState } from "react";
import type { Block } from "@/app/lib/writing";
import { guessLocked, hasClaudeBlocks, needsCheck, publishGate, type Authoring } from "@/app/lib/authoring";
import type { ProjectRewrite } from "@/app/lib/projectRewrites";
import { ClaudeMaterial, ClaudeMaterialLocked, GuessFirst, TensionFrame } from "./AuthoringPanel";
import { Button, hintClass, labelClass } from "@/app/studio/ui";

export type StepKey = "tension" | "guess" | "claude" | "read" | "finish";

interface Step {
  key: StepKey;
  /** Short, for the row of steps. */
  short: string;
  title: string;
  done: boolean;
  /** Not needed for this study: a live study can skip the tension questions. */
  optional: boolean;
}

export function stepsFor({
  blocks,
  authoring,
  published,
  hasDraft,
  dirty,
}: {
  blocks: Block[];
  authoring: Authoring;
  published: boolean;
  hasDraft: boolean;
  dirty: boolean;
}): Step[] {
  const gate = publishGate(blocks, authoring);
  const steps: Step[] = [
    { key: "tension", short: "Tension", title: "The tension", done: !gate.frame.length, optional: published },
    { key: "guess", short: "Guess", title: "Your guess", done: guessLocked(authoring), optional: false },
  ];
  if (hasDraft) {
    steps.push({ key: "claude", short: "Claude", title: "Claude's version", done: hasClaudeBlocks(blocks), optional: true });
  }
  steps.push(
    { key: "read", short: "Read", title: "Read the blocks", done: !gate.unchecked.length, optional: published },
    { key: "finish", short: published ? "Update" : "Publish", title: published ? "Put it on the site" : "Publish", done: published && !dirty, optional: false },
  );
  return steps;
}

/** The step a study opens on: the first one still to do. On a live study the
 *  optional steps are passed over, except Claude's version, which is the
 *  reason to open one that has it. */
export function firstStep(steps: Step[]): StepKey {
  const next = steps.find((s) => !s.done && (!s.optional || s.key === "claude"));
  return (next ?? steps[steps.length - 1]).key;
}

export function StudySteps({
  step,
  setStep,
  steps,
  blocks,
  authoring,
  setAuthoring,
  setNote,
  published,
  dirty,
  rewrite,
  onInsert,
  onUseHead,
  onUseAll,
  onGo,
  onCheckAll,
  onBox,
  onPreview,
}: {
  step: StepKey;
  setStep: (k: StepKey) => void;
  steps: Step[];
  blocks: Block[];
  authoring: Authoring;
  setAuthoring: (f: (a: Authoring) => Authoring) => void;
  setNote: (k: keyof Authoring, v: string) => void;
  published: boolean;
  dirty: boolean;
  rewrite?: ProjectRewrite;
  onInsert: (blocks: Block[]) => void;
  onUseHead: (field: "kicker" | "title" | "claim", value: string) => void;
  onUseAll: () => void;
  onGo: (block: number) => void;
  onCheckAll: () => void;
  /** Scroll to the box at the end of the article. */
  onBox: () => void;
  /** The study as a reader sees it, unsaved edits included. */
  onPreview: () => void;
}) {
  const at = Math.max(0, steps.findIndex((s) => s.key === step));
  const current = steps[at];
  const next = steps[at + 1];
  const prev = steps[at - 1];
  const doneCount = steps.filter((s) => s.done).length;

  return (
    <section id="study-steps" aria-label="Steps for this study" className="space-y-3 scroll-mt-4">
      <div>
        <div className="flex items-center justify-between gap-3">
          <p className={labelClass}>
            Step {at + 1} of {steps.length} · {doneCount} done
          </p>
          <button type="button" onClick={onPreview}
            className="min-h-9 px-3 rounded-full border border-border text-[12px] text-fg hover:border-border-strong transition-colors duration-200">
            Preview as reader
          </button>
        </div>
        <ol className="mt-2 grid gap-1" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((s, i) => (
            <li key={s.key} className="min-w-0">
              <button
                type="button"
                onClick={() => setStep(s.key)}
                aria-current={i === at ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${s.title}${s.done ? ", done" : s.optional ? ", optional" : ""}`}
                className="w-full min-h-11 text-left"
              >
                <span
                  className={`block h-1.5 rounded-full ${
                    s.done ? "bg-fg" : i === at ? "bg-fg-muted" : "bg-bg-muted"
                  }`}
                />
                <span
                  className={`mt-1.5 block truncate text-[11px] leading-[1.4] ${
                    i === at ? "text-fg font-medium" : s.done ? "text-fg-body" : "text-fg-muted"
                  }`}
                >
                  {s.done ? "✓ " : ""}
                  {s.short}
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      {current.optional && !current.done && current.key !== "claude" && (
        <p className={hintClass}>Optional for a study that is live already. Skip it if you only came to edit.</p>
      )}

      {current.key === "tension" && <TensionFrame authoring={authoring} set={setNote} required={!published} />}

      {current.key === "guess" && (
        <GuessFirst authoring={authoring} setAuthoring={setAuthoring} blocks={blocks} hasDraft={Boolean(rewrite)} />
      )}

      {current.key === "claude" && rewrite && (
        guessLocked(authoring) ? (
          <ClaudeMaterial rewrite={rewrite} onInsert={onInsert} onUseHead={onUseHead} onUseAll={onUseAll} />
        ) : (
          <div className="space-y-3">
            <ClaudeMaterialLocked />
            <Button variant="primary" onClick={() => setStep("guess")}>Write my guess first</Button>
          </div>
        )
      )}

      {current.key === "read" && <ReadCard blocks={blocks} published={published} onGo={onGo} onCheckAll={onCheckAll} />}

      {current.key === "finish" && (
        <FinishCard blocks={blocks} authoring={authoring} published={published} dirty={dirty} setStep={setStep} onBox={onBox} onGo={onGo} />
      )}

      <div className="flex items-center justify-between gap-2">
        {prev ? (
          <Button onClick={() => setStep(prev.key)}>← {prev.short}</Button>
        ) : <span />}
        {next && (
          <Button variant={current.done || current.optional ? "primary" : "secondary"} onClick={() => setStep(next.key)}>
            {current.done ? "Next" : current.optional ? "Skip" : "Later"}: {next.short} →
          </Button>
        )}
      </div>
    </section>
  );
}

const card = "min-w-0 rounded-lg border border-border p-4 space-y-3";

function ReadCard({
  blocks,
  published,
  onGo,
  onCheckAll,
}: {
  blocks: Block[];
  published: boolean;
  onGo: (block: number) => void;
  onCheckAll: () => void;
}) {
  const waiting = blocks.flatMap((b, i) => (needsCheck(b) ? [i] : []));
  const claude = blocks.filter((b) => needsCheck(b) && b.by === "claude").length;
  const older = waiting.length - claude;
  const [cursor, setCursor] = useState(-1);
  if (!waiting.length) {
    return (
      <div className={card}>
        <p className="text-[14px] sm:text-[13px] leading-[1.6] text-fg">Every block is yours, edited, or read.</p>
      </div>
    );
  }
  const go = () => {
    const i = waiting.find((w) => w > cursor) ?? waiting[0];
    setCursor(i);
    onGo(i);
  };
  return (
    <div className={card}>
      <p className="text-[14px] sm:text-[13px] leading-[1.6] text-fg">
        {waiting.length} block{waiting.length === 1 ? "" : "s"} still to read. Each has a faint dot in the left margin of the text. Tap a block to read it.
      </p>
      <ul className="space-y-1 text-[13px] leading-[1.6] text-fg-body list-disc pl-5">
        {claude > 0 && <li>{claude} from Claude&apos;s draft</li>}
        {older > 0 && (
          <li>
            {older} saved before the site recorded who wrote each paragraph. Older studies were drafted with Claude, so
            the site does not count them as yours until you read them.
          </li>
        )}
      </ul>
      <p className={hintClass}>
        Tap a block to see where it came from and mark it as read. Editing a block counts as reading it.
        {published ? " The study is live already, so this is a reminder: Update works without it." : " Publishing waits on these."}
      </p>
      <div className="flex flex-wrap gap-2">
        <Button variant="primary" onClick={go}>{cursor < 0 ? "Go to the first one" : "Go to the next one"}</Button>
        <Button
          onClick={() => {
            if (window.confirm(`Mark all ${waiting.length} as read? Do this only if you have read every one of them.`)) onCheckAll();
          }}
        >
          I&apos;ve read all {waiting.length}
        </Button>
      </div>
    </div>
  );
}

function FinishCard({
  blocks,
  authoring,
  published,
  dirty,
  setStep,
  onBox,
  onGo,
}: {
  blocks: Block[];
  authoring: Authoring;
  published: boolean;
  dirty: boolean;
  setStep: (k: StepKey) => void;
  onBox: () => void;
  onGo: (block: number) => void;
}) {
  const gate = publishGate(blocks, authoring);
  const left: { text: string; go: () => void }[] = published
    ? []
    : [
        ...(gate.frame.length ? [{ text: "Answer the three tension questions", go: () => setStep("tension") }] : []),
        ...(guessLocked(authoring) ? [] : [{ text: "Write and lock your guess", go: () => setStep("guess") }]),
        ...(gate.own.includes("What the data showed") ? [{ text: "Write what the data showed, in the box at the end", go: onBox }] : []),
        ...(gate.unchecked.length ? [{ text: `Read ${gate.unchecked.length} block${gate.unchecked.length === 1 ? "" : "s"}`, go: () => onGo(gate.unchecked[0]) }] : []),
      ];
  return (
    <div className={card}>
      {left.length ? (
        <>
          <p className="text-[14px] sm:text-[13px] leading-[1.6] text-fg">Before it goes live:</p>
          <ul className="space-y-2">
            {left.map((l) => (
              <li key={l.text}>
                <button type="button" onClick={l.go}
                  className="w-full min-h-11 text-left rounded-md border border-border px-3 py-2 text-[14px] sm:text-[13px] text-fg hover:border-border-strong transition-colors duration-200">
                  {l.text} →
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="text-[14px] sm:text-[13px] leading-[1.6] text-fg">
          {published
            ? dirty
              ? "You have changes that are not on the site yet. Press Update at the bottom of the screen."
              : "Nothing changed since the last save. The site shows this version."
            : "Ready. Press Publish at the bottom of the screen."}
        </p>
      )}
      <p className={hintClass}>
        The box at the end of the article (your guess, what the data showed, what you did) sits under the study.{" "}
        <button type="button" onClick={onBox} className="underline underline-offset-2 text-fg">Go to the box</button>
      </p>
    </div>
  );
}
