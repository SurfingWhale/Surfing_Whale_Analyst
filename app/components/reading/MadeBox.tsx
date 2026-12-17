// app/components/reading/MadeBox.tsx
// "How this article was made", the box at the end of every article (PRD,
// 17 Dec 2026, A3). One box per article, never marks on single paragraphs:
// the studio keeps those, the reader gets the sum and the author's own words.
import { ReadBlock } from "@/app/components/Read";
import { Only } from "@/app/components/Lang";
import { legacyNote, type MadeNote } from "@/app/lib/authoring";

export function MadeBox({ note }: { note: MadeNote }) {
  return (
    <ReadBlock className="mt-12">
      <aside className="rounded-lg border border-border bg-bg-subtle px-5 py-5 max-w-[36rem]">
        <h2 className="text-[13px] leading-[1.5] font-medium tracking-[-0.01em] text-fg">{note.heading}</h2>
        <p className="mt-2 text-[15px] leading-[1.65] text-fg-body">{note.lead}</p>
        {(note.did || note.claude) && (
          <dl className="mt-4 space-y-3">
            {[note.did, note.claude].filter(Boolean).map((row) => (
              <div key={row!.label}>
                <dt className="text-[12px] leading-[1.5] text-fg-muted">{row!.label}</dt>
                <dd className="mt-0.5 text-[15px] leading-[1.65] text-fg-body">{row!.text}</dd>
              </div>
            ))}
          </dl>
        )}
      </aside>
    </ReadBlock>
  );
}

/** For a hand-written page that carries both languages. */
export function MadeBoxBoth({ kind }: { kind: "study" | "app" }) {
  return (
    <>
      <Only lang="en"><MadeBox note={legacyNote(kind, "en")} /></Only>
      <Only lang="id"><MadeBox note={legacyNote(kind, "id")} /></Only>
    </>
  );
}
