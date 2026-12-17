// app/studio/TranslationEditor.tsx
//
// The Indonesian version of a case study, in the projects room. The words a
// reader reads (kicker, title, claim, facts, the made-from rows, the method
// line and the body) are written again here; the pictures, links, shelf and
// order belong to the study and stay on the English side.
//
// Nothing here reaches the site by itself. It is saved with the study when he
// presses Save or Update, like every other field, and a published study shows
// it to a visitor whose language button is on ID.
"use client";

import type { Block } from "@/app/lib/writing";
import type { MadeRow } from "@/app/lib/projects";
import { BlockEditor, PROJECT_KINDS, type BlockEditorHandle } from "./BlockEditor";
import { Button, Field, Plus, hintClass, inputClass, labelClass, growTextareaClass } from "@/app/studio/ui";
import type { RefObject } from "react";
import { HONEST_ROLE, oldRole, roleLang } from "@/app/lib/authoring";

/** The Indonesian header, as the form holds it: facts one per line. */
export interface IdHead {
  title: string;
  kicker: string;
  claim: string;
  method: string;
  facts: string;
  made: MadeRow[];
}

export const blankIdHead = (): IdHead => ({ title: "", kicker: "", claim: "", method: "", facts: "", made: [] });

/** True when the Indonesian side has anything written in it. */
export const idWritten = (h: IdHead, blocks: Block[]) =>
  Boolean(h.title.trim()) || blocks.some((b) => b.kind !== "paragraph" || b.text.trim());

export function TranslationEditor({
  head,
  setHead,
  blocks,
  setBlocks,
  editorKey,
  editor,
  onSave,
  onBusyImage,
  onCopyEnglish,
  prepared,
  onLoadPrepared,
}: {
  head: IdHead;
  setHead: (h: IdHead) => void;
  blocks: Block[];
  setBlocks: React.Dispatch<React.SetStateAction<Block[]>>;
  editorKey: number;
  editor: RefObject<BlockEditorHandle | null>;
  onSave: () => void;
  onBusyImage: (busy: boolean) => void;
  /** Fills the body with the English blocks, to translate in place. */
  onCopyEnglish: () => void;
  /** A prepared translation of this study exists. */
  prepared: boolean;
  onLoadPrepared: () => void;
}) {
  const set = <K extends keyof IdHead>(k: K, v: IdHead[K]) => setHead({ ...head, [k]: v });
  const setMade = (i: number, p: Partial<MadeRow>) =>
    set("made", head.made.map((m, k) => (k === i ? { ...m, ...p } : m)));

  return (
    <div lang="id">
      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-bg-subtle p-4 space-y-3">
          <p className="text-[13px] text-fg-secondary max-w-prose">
            The Indonesian version. A visitor with the language button on ID reads these words; the
            pictures, links and shelf come from the English side. Leave the title empty to have no
            Indonesian version.
          </p>
          <div className="flex flex-wrap gap-2">
            {prepared && <Button onClick={onLoadPrepared}>Load the prepared translation</Button>}
            <Button onClick={onCopyEnglish}>Start from the English body</Button>
          </div>
        </div>

        <Field label="Kicker" hint="Baris kecil di atas judul">
          <input value={head.kicker} onChange={(e) => set("kicker", e.target.value)} className={inputClass} />
        </Field>
        <Field label="Title" hint="Judul dalam bahasa Indonesia">
          <input value={head.title} onChange={(e) => set("title", e.target.value)} className={`${inputClass} font-medium`} />
        </Field>
        <Field label="Claim" hint="Jawabannya, satu atau dua kalimat">
          <textarea value={head.claim} onChange={(e) => set("claim", e.target.value)} rows={3} className={growTextareaClass} />
        </Field>
        <Field label="Facts" hint="Satu per baris">
          <textarea value={head.facts} onChange={(e) => set("facts", e.target.value)} rows={3} className={growTextareaClass} />
        </Field>

        <fieldset className="min-w-0 space-y-2">
          <legend className={labelClass}>Made from</legend>
          {head.made.map((m, i) => (
            <div key={i} className="grid grid-cols-[minmax(0,5.5rem)_minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)_auto] gap-2 items-center">
              <input aria-label={`Baris ${i + 1}, label`} value={m.label} onChange={(e) => setMade(i, { label: e.target.value })}
                className={inputClass} />
              <div className="min-w-0">
                <input aria-label={`Baris ${i + 1}, isi`} value={m.value} onChange={(e) => setMade(i, { value: e.target.value })}
                  className={inputClass} />
                {oldRole(m) && (
                  <p className={`${hintClass} mt-1`}>
                    This says you wrote it all.{" "}
                    <button type="button" className="underline underline-offset-2 text-fg"
                      onClick={() => setMade(i, { value: HONEST_ROLE[roleLang(m.label) ?? "id"] })}>
                      Use the honest line
                    </button>
                  </p>
                )}
              </div>
              <button type="button" onClick={() => set("made", head.made.filter((_, k) => k !== i))}
                aria-label={`Hapus baris ${i + 1}`}
                className="grid place-items-center w-11 h-11 rounded-md text-fg-muted hover:text-fg hover:bg-bg-muted transition-colors duration-200">
                <svg viewBox="0 0 14 14" className="w-3 h-3 stroke-current stroke-[1.5] [stroke-linecap:round]" fill="none" aria-hidden="true">
                  <path d="M3 3l8 8M11 3l-8 8" />
                </svg>
              </button>
            </div>
          ))}
          <Button onClick={() => set("made", [...head.made, { label: "", value: "" }])}>
            <Plus /> Add a row
          </Button>
          <p className={hintClass}>
            Keep a row labelled “Source” starting “Public data” on the English side: that is what opens a
            public-data study to everyone, in both languages.
          </p>
        </fieldset>

        <Field label="Method line" hint="Baris metode">
          <input value={head.method} onChange={(e) => set("method", e.target.value)} className={inputClass} />
        </Field>
      </div>

      <div className="mt-8">
        <BlockEditor
          key={`id-${editorKey}`}
          ref={editor}
          blocks={blocks}
          setBlocks={setBlocks}
          kinds={PROJECT_KINDS}
          captions
          label="Isi studi (Indonesia)"
          placeholder="Mulai dari pertanyaannya. Ketik ## untuk bagian bernomor."
          onSave={onSave}
          onBusyImage={onBusyImage}
        />
      </div>
    </div>
  );
}
