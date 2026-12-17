// app/studio/Versions.tsx
// Earlier versions of the study (PRD M3): what each save replaced, newest
// first, with what changed since and a way to bring one back. Bringing one
// back only fills the editor; nothing is saved until Save or Update.
"use client";

import { useState } from "react";
import type { Block } from "@/app/lib/writing";
import { diff, type Version } from "@/app/lib/versions";
import { Button, hintClass, labelClass } from "@/app/studio/ui";

const when = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleString(undefined, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
};

const line = (b: Block) => (b.text.trim() || b.caption || b.url || "").split("\n")[0].slice(0, 160);

export function Versions({
  history,
  blocks,
  onRestore,
}: {
  history: Version[];
  blocks: Block[];
  onRestore: (v: Version) => void;
}) {
  const [open, setOpen] = useState<number | null>(null);
  if (!history.length) return null;
  return (
    <details className="mt-6 rounded-lg border border-border">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-2 [&::-webkit-details-marker]:hidden">
        <span className={labelClass}>Earlier versions · {history.length}</span>
        <span className="text-[12px] text-fg-muted">Kept on each save that changed the study</span>
      </summary>
      <ol className="divide-y divide-border border-t border-border">
        {history.map((v, i) => {
          const d = open === i ? diff(v.blocks, blocks) : null;
          return (
            <li key={`${v.at}-${i}`} className="px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="min-w-0">
                  <span className="block text-[14px] sm:text-[13px] text-fg truncate">{v.title || "Untitled"}</span>
                  <span className={hintClass}>Replaced {when(v.at)} · {v.words} words</span>
                </span>
                <span className="flex gap-2">
                  <Button onClick={() => setOpen(open === i ? null : i)}>{open === i ? "Hide changes" : "What changed"}</Button>
                  <Button onClick={() => {
                    if (window.confirm("Put this version in the editor? Your current text stays saved until you press Save or Update.")) onRestore(v);
                  }}>Bring back</Button>
                </span>
              </div>
              {d && (
                <div className="mt-3 space-y-2 text-[13px] leading-[1.6]">
                  {!d.removed.length && !d.added.length && !d.changed.length && <p className={hintClass}>The body is the same; the title or claim changed.</p>}
                  {d.changed.map((c, k) => (
                    <div key={`c${k}`} className="rounded-md bg-bg-subtle p-2">
                      <p className="text-fg-muted line-through">{line(c.from)}</p>
                      <p className="text-fg">{line(c.to)}</p>
                    </div>
                  ))}
                  {d.removed.map((b, k) => (
                    <p key={`r${k}`} className="text-fg-muted"><span className="font-mono text-[11px] mr-2">only then</span><span className="line-through">{line(b)}</span></p>
                  ))}
                  {d.added.map((b, k) => (
                    <p key={`a${k}`} className="text-fg"><span className="font-mono text-[11px] mr-2 text-fg-muted">new since</span>{line(b)}</p>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </details>
  );
}
