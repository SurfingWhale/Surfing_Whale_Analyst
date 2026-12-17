// app/studio/Interview.tsx
// PRD W3: interview mode. One question at a time about the study, the kind
// only the author can answer: why this topic, what surprised them in the
// data, what they doubt. The answers go into the study as their own
// paragraphs, word for word; nothing here rewrites them. Questions are fixed
// (no model call), so the words that come out are only ever the author's.
"use client";

import { useState } from "react";
import type { Block } from "@/app/lib/writing";
import { Button, hintClass, labelClass, growTextareaClass } from "@/app/studio/ui";

const QUESTIONS: { q: string; hint: string }[] = [
  { q: "Why this topic? What in your own life made you ask it?", hint: "A moment, a place, a conversation. One or two sentences." },
  { q: "What did you expect to find before you opened the data?", hint: "Your honest guess, even if it turned out wrong." },
  { q: "What in the data surprised you most?", hint: "Name the number or the chart." },
  { q: "What doesn't fit? What still bothers you?", hint: "The tension the study is really about." },
  { q: "What do you doubt in your own result?", hint: "A weak source, a small sample, a choice you could have made differently." },
  { q: "What would change your mind?", hint: "One piece of evidence that would prove you wrong." },
  { q: "Who should care, and what could they do with it?", hint: "A person or a group, not everyone." },
];

export function Interview({ onInsert }: { onInsert: (blocks: Block[]) => void }) {
  const [open, setOpen] = useState(false);
  const [at, setAt] = useState(0);
  const [answers, setAnswers] = useState<string[]>(() => QUESTIONS.map(() => ""));
  const written = answers.filter((a) => a.trim()).length;
  const last = at === QUESTIONS.length - 1;

  const insert = () => {
    const blocks: Block[] = answers
      .flatMap((a) => a.split(/\n\s*\n/))
      .map((p) => p.trim())
      .filter(Boolean)
      .map((text) => ({ kind: "paragraph", text, by: "me" }));
    if (!blocks.length) return;
    onInsert(blocks);
    setAnswers(QUESTIONS.map(() => ""));
    setAt(0);
    setOpen(false);
  };

  if (!open) {
    return (
      <Button onClick={() => setOpen(true)}>Interview me</Button>
    );
  }
  const { q, hint } = QUESTIONS[at];
  return (
    <section aria-label="Interview" className="w-full rounded-lg border border-border p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className={labelClass}>Interview · question {at + 1} of {QUESTIONS.length}</span>
        <button type="button" onClick={() => setOpen(false)} className="min-h-10 px-2 text-[12px] text-fg-muted hover:text-fg">Close</button>
      </div>
      <p className="text-[16px] sm:text-[15px] leading-[1.5] font-medium text-fg">{q}</p>
      <p className={hintClass}>{hint} Your words go into the study as you write them. Skip any question.</p>
      <textarea
        key={at}
        autoFocus
        value={answers[at]}
        onChange={(e) => setAnswers((a) => a.map((x, k) => (k === at ? e.target.value : x)))}
        rows={4}
        className={growTextareaClass}
      />
      <div className="flex flex-wrap items-center gap-2">
        {at > 0 && <Button onClick={() => setAt(at - 1)}>Back</Button>}
        {!last && <Button onClick={() => setAt(at + 1)}>{answers[at].trim() ? "Next" : "Skip"}</Button>}
        <Button onClick={insert} disabled={!written}>
          Put {written || "my"} answer{written === 1 ? "" : "s"} in the study
        </Button>
        <span className={hintClass}>They land where the caret was last, as your own paragraphs.</span>
      </div>
    </section>
  );
}
