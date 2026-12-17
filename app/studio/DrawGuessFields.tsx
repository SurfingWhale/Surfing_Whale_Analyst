// app/studio/DrawGuessFields.tsx
//
// Under a chart in a study: "draw the line first" (research, 17 Dec 2026).
// The reader sees the line up to a year, draws the rest, then sees the real
// line and the chart. Written here so the guess lives with the study rather
// than in code. The fields say what goes in each, and the problems list says
// what is still missing; a guess that is not ready is simply not shown.
"use client";

import { DRAW_UNITS, drawPoints, drawProblems, type BlockDraw } from "@/app/lib/reading/drawBlock";
import type { Unit } from "@/app/lib/reading/types";
import { Button, Field, hintClass, inputClass, growTextareaClass } from "@/app/studio/ui";

const EMPTY: BlockDraw = { question: "", data: "", until: 0, unit: "num0", label: "", explain: "" };

export function DrawGuessFields({ draw, onChange }: { draw?: BlockDraw; onChange: (d: BlockDraw | undefined) => void }) {
  if (!draw) {
    return (
      <div className="mt-3">
        <Button onClick={() => onChange({ ...EMPTY })}>Add “draw the line first”</Button>
        <p className={`${hintClass} mt-1`}>
          The reader draws where they think a line goes before the chart shows. Best on the one chart the study turns on.
        </p>
      </div>
    );
  }

  const set = (p: Partial<BlockDraw>) => onChange({ ...draw, ...p });
  const pts = drawPoints(draw.data);
  const problems = drawProblems(draw);
  const num = (v: string) => (v.trim() === "" ? undefined : Number(v));

  return (
    <div className="mt-3 space-y-2 rounded-md border border-dashed border-border-strong p-3">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[13px] font-medium text-fg">Draw the line first</p>
        <button type="button" onClick={() => onChange(undefined)} className="text-[12px] text-fg-muted underline underline-offset-[3px]">
          Remove
        </button>
      </div>
      <Field label="Question" hint="What to draw, and from when. Give the number that makes it a fair guess.">
        <textarea rows={2} value={draw.question} onChange={(e) => set({ question: e.target.value })}
          placeholder="Finishers grew four times over from 1980 to 2013. Did the average time get faster or slower? Draw it from 1990."
          className={growTextareaClass} />
      </Field>
      <Field label="The real numbers" hint="One point per line: year, then value, the same numbers the chart is drawn from. 12.507 and 12,507 both read as twelve thousand; 3,5 and 3.5 as three and a half.">
        <textarea rows={5} value={draw.data} onChange={(e) => set({ data: e.target.value })}
          placeholder={"1980 226\n1985 231\n1990 238\n…"} className={`${growTextareaClass} font-mono`} spellCheck={false} />
      </Field>
      <p className={hintClass}>
        {pts.length ? `Read ${pts.length} points, ${pts[0][0]} to ${pts[pts.length - 1][0]}.` : "No points read yet."}
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        <Field label="Shown up to" hint="The reader draws everything after this.">
          <input type="number" value={draw.until || ""} onChange={(e) => set({ until: Number(e.target.value) || 0 })}
            className={inputClass} />
        </Field>
        <Field label="Unit">
          <select value={draw.unit} onChange={(e) => set({ unit: e.target.value as Unit })} className={inputClass}>
            {DRAW_UNITS.map((u) => <option key={u.unit} value={u.unit}>{u.label}</option>)}
          </select>
        </Field>
      </div>
      <Field label="What the line is" hint="A few words, shown beside the line.">
        <input value={draw.label} onChange={(e) => set({ label: e.target.value })} placeholder="Average finishing time" className={inputClass} />
      </Field>
      <Field label="After the reveal" hint="What the real line did, with its numbers. No lesson, just what happened.">
        <textarea rows={2} value={draw.explain} onChange={(e) => set({ explain: e.target.value })} className={growTextareaClass} />
      </Field>
      <div className="grid gap-2 sm:grid-cols-2">
        <Field label="Axis bottom (optional)" hint="Leave empty to fit the data.">
          <input type="number" value={draw.yMin ?? ""} onChange={(e) => set({ yMin: num(e.target.value) })} className={inputClass} />
        </Field>
        <Field label="Axis top (optional)" hint="Set it when the automatic one hints at the answer.">
          <input type="number" value={draw.yMax ?? ""} onChange={(e) => set({ yMax: num(e.target.value) })} className={inputClass} />
        </Field>
      </div>
      {problems.length > 0 ? (
        <ul className="text-[12px] leading-[1.6] text-[var(--brand-ink)] list-disc pl-4" aria-live="polite">
          {problems.map((p) => <li key={p}>{p}</li>)}
        </ul>
      ) : (
        <p className="text-[12px] text-fg-muted" aria-live="polite">Ready. It shows above this chart on the page.</p>
      )}
    </div>
  );
}
