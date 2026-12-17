// app/components/reading/MadeBox.tsx
// "How this article was made", the box at the end of every article (PRD,
// 17 Dec 2026, A3). One box per article, never marks on single paragraphs:
// the studio keeps those, the reader gets the sum and the author's own words.
import { ReadBlock } from "@/app/components/Read";
import { Only } from "@/app/components/Lang";
import { CODE_BRANCH, codeUrl, legacyNote, type MadeNote } from "@/app/lib/authoring";

export function MadeBox({ note, code }: { note: MadeNote; code?: "en" | "id" }) {
  return (
    <ReadBlock className="mt-12">
      <aside className="rounded-lg border border-border bg-bg-subtle px-5 py-5 max-w-[36rem]">
        <h2 className="text-[13px] leading-[1.5] font-medium tracking-[-0.01em] text-fg">{note.heading}</h2>
        <p className="mt-2 text-[15px] leading-[1.65] text-fg-body">{note.lead}</p>
        {(note.guess || note.found) && (
          <dl className="mt-4 grid gap-3 sm:grid-cols-2">
            {[note.guess, note.found].filter(Boolean).map((row) => (
              <div key={row!.label} className="rounded-md border border-border bg-bg px-3 py-3">
                <dt className="text-[12px] leading-[1.5] text-fg-muted">{row!.label}</dt>
                <dd className="mt-1 text-[15px] leading-[1.65] text-fg-body">{row!.text}</dd>
              </div>
            ))}
          </dl>
        )}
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
        {(code || note.code) && (
          <p className="mt-4 text-[13px] leading-[1.6] text-fg-muted">
            <a href={note.code ? codeUrl(note.code) : CODE_BRANCH} target="_blank" rel="noopener noreferrer"
              className="underline underline-offset-2 decoration-border hover:text-fg transition-colors duration-200">
              {note.code
                ? note.heading.startsWith("Cara") ? "Kode grafik studi ini, di GitHub ↗" : "The chart code for this study, on GitHub ↗"
                : code === "id" ? "Kode grafik studi di situs ini, di GitHub ↗" : "The chart code for the studies on this site, on GitHub ↗"}
            </a>
          </p>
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
