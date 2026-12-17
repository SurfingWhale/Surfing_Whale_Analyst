"use client";

// app/studio/DraftImport.tsx
// The button in the Projects room's header that brings in the prepared case
// studies (app/lib/projectDrafts.ts). It shows only while there is something
// to bring in, says how many, and asks twice — the second press is the one
// that writes. Everything it writes is a draft; publishing stays in the
// editor, one project at a time.
import { useCallback, useEffect, useState } from "react";
import { Button, hintClass } from "./ui";

type State = "new" | "empty" | "kept";
type Status = { slug: string; title: string; state: State };
type Result = { added: string[]; filled: string[]; kept: string[]; refused: string[] };

const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;

export function DraftImport({ onDone }: { onDone: () => void }) {
  const [pending, setPending] = useState<Status[] | null>(null);
  const [armed, setArmed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<{ tone: "done" | "error"; text: string } | null>(null);

  const check = useCallback(() => {
    fetch("/api/studio/project/import")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setPending(d ? (d.drafts as Status[]).filter((s) => s.state !== "kept") : []))
      .catch(() => setPending([]));
  }, []);
  useEffect(check, [check]);

  const run = async () => {
    setBusy(true);
    setNote(null);
    const res = await fetch("/api/studio/project/import", { method: "POST" }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as (Result & { error?: string }) | null;
    if (res?.ok && data) {
      const done = data.added.length + data.filled.length;
      const parts = [
        done ? `${plural(done, "draft")} added. Open each one, read it, and publish when it is right.` : "Nothing new to add.",
        data.refused.length ? `Held back ${data.refused.join(", ")}: it looks like it holds a key.` : "",
      ];
      setNote({ tone: data.refused.length ? "error" : "done", text: parts.filter(Boolean).join(" ") });
      onDone();
    } else {
      setNote({ tone: "error", text: data?.error ?? "Unable to add the drafts. Check the connection and try again." });
    }
    setArmed(false);
    setBusy(false);
    check();
  };

  if (!pending) return null;
  if (!pending.length) {
    return note ? <p className={`${hintClass} max-w-[22rem]`} role="status">{note.text}</p> : null;
  }

  const n = pending.length;
  return (
    <div className="flex flex-col items-start lg:items-end gap-2 max-w-[22rem]">
      {armed ? (
        <div className="flex items-center gap-2">
          <Button variant="quiet" onClick={() => setArmed(false)} disabled={busy}>Cancel</Button>
          <Button variant="primary" onClick={run} disabled={busy}>
            {busy ? "Adding…" : `Add ${plural(n, "draft")}`}
          </Button>
        </div>
      ) : (
        <Button onClick={() => { setArmed(true); setNote(null); }}>
          Import {plural(n, "prepared draft")}
        </Button>
      )}
      <p className={`${hintClass} lg:text-right`} role="status">
        {armed
          ? `${pending.map((s) => s.title).join(" · ")}. They go in unpublished; nothing you have written is changed.`
          : note?.text ?? "Case studies written from your repos, ready to read."}
      </p>
    </div>
  );
}
