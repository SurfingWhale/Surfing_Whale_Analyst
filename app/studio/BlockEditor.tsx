// app/studio/BlockEditor.tsx
// One block per line of thought, the way Notion does it: type `## ` and the
// block becomes a heading, `> ` a quote, `- ` a bullet. Enter splits at the
// caret, Backspace at the start of a block joins it to the one above.
//
// No toolbar. The shortcuts do the work, and a select beside each block is
// there for anything they miss — a real <select>, so it is keyboard-reachable
// and announces itself without any ARIA of its own.
//
// Lifted out of Writer.tsx so that posts and projects are written in the same
// editor, not two that drift. What differs between them is passed in: which
// kinds of block are offered, and whether an image carries a caption. A post
// gets prose; a project also gets tables, live embeds and captions, because a
// case study's evidence is a table of figures or a map you can move.
"use client";

import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import type { Block, BlockKind, QuoteBand } from "@/app/lib/writing";
import { holds, joined, needsCheck } from "@/app/lib/authoring";
import { size } from "@/app/darkroom/downscale";
import { sendPhoto } from "@/app/darkroom/sendPhoto";
import { LibraryPicker, type LibraryPhoto } from "./LibraryPicker";
import { DrawGuessFields } from "./DrawGuessFields";
import { DRAW_UNITS } from "@/app/lib/reading/drawBlock";
import { Button, Field, Plus, Sheet, hintClass, inputClass } from "@/app/studio/ui";
import { CardFields } from "./CardFields";
import { ParallaxCard } from "@/app/components/reading/ParallaxCard";
import { BAND_TONES } from "@/app/lib/reading/cards";

const KIND_LABEL: Record<BlockKind, string> = {
  paragraph: "Text",
  heading: "Heading",
  subheading: "Subheading",
  quote: "Quote",
  bullet: "Bulleted",
  number: "Numbered",
  code: "Code",
  divider: "Divider",
  image: "Image",
  table: "Table",
  embed: "Live embed",
  chart: "Chart from data",
  stat: "Big number",
  pull: "Pull quote",
  footnote: "Footnote",
  sure: "How sure I am",
  guess: "Guess first",
  dataset: "Dataset",
  decisions: "Choices I made",
  parallax: "Parallax card",
};

/** What each kind is for, in the "/" menu (PRD E1). */
const KIND_HINT: Partial<Record<BlockKind, string>> = {
  paragraph: "Plain text",
  heading: "Starts a numbered section",
  quote: "One line said large, edge to edge",
  table: "Rows split by |",
  embed: "A live map or dashboard",
  chart: "A line chart from a small table",
  stat: "One number and what it counts",
  pull: "A line from the text, said large",
  footnote: "A source note; [^1] points to it",
  sure: "solid:, careful:, hunch:, test: lines",
  guess: "The reader guesses a number first",
  dataset: "The data the study stands on",
  decisions: "Your choices, in your own words",
  parallax: "A free archive photo, layered, moving as you scroll",
};

// What a block looks like while it is being written: the published page's
// type, so the editor reads as one document (17 Dec 2026). Headings are
// plainly bigger than text, the body is 17px with room between lines, and
// nothing sits in a box but code, tables and the two note blocks. Every size
// is 16px or more on a phone: iOS zooms into any field set smaller.
const KIND_CLASS: Record<BlockKind, string> = {
  paragraph: "text-[17px] leading-[1.7] text-fg",
  heading: "text-[24px] leading-[1.25] font-semibold tracking-[-0.02em] text-fg",
  subheading: "text-[19px] leading-[1.35] font-semibold tracking-[-0.01em] text-fg",
  quote: "text-[17px] leading-[1.7] text-fg-body italic border-l-2 border-border-strong pl-4",
  bullet: "text-[17px] leading-[1.7] text-fg pl-6",
  number: "text-[17px] leading-[1.7] text-fg pl-6",
  code: "font-mono text-[16px] sm:text-[13px] leading-[1.7] text-fg bg-bg-subtle rounded-md p-3",
  table: "font-mono text-[16px] sm:text-[13px] leading-[1.8] text-fg bg-bg-subtle rounded-md p-3 whitespace-pre-wrap sm:whitespace-pre",
  divider: "",
  image: "",
  embed: "",
  pull: "text-[20px] leading-[1.45] font-medium text-fg border-l-[3px] border-[var(--brand-ink)] pl-4",
  footnote: "text-[16px] sm:text-[14px] leading-[1.6] text-fg-body",
  sure: "text-[16px] leading-[1.7] text-fg bg-bg-subtle rounded-md p-3",
  decisions: "text-[16px] leading-[1.7] text-fg bg-bg-subtle rounded-md p-3",
  chart: "",
  stat: "",
  guess: "",
  dataset: "",
  parallax: "",
};

/** Room above and below each kind of block, as on the page: a section
 *  heading gets air above it, list items sit close together. */
const ROW_SPACE: Partial<Record<BlockKind, string>> = {
  heading: "pt-9 pb-1",
  subheading: "pt-6 pb-0.5",
  paragraph: "py-2",
  bullet: "py-0.5",
  number: "py-0.5",
  footnote: "py-1",
};

/** Kinds written in fields of their own, not one textarea. */
const FIELDS: BlockKind[] = ["divider", "image", "embed", "chart", "stat", "guess", "dataset", "parallax"];
/** Kinds where Enter is a new line inside the block, not a new block. */
const MULTILINE: BlockKind[] = ["table", "code", "sure", "decisions"];

const PLACEHOLDER: Partial<Record<BlockKind, string>> = {
  table: "Region | Courts | Population\nPondok Aren | 14 | 180,000",
  sure: "solid: What the data shows plainly\ncareful: True as far as it goes\nhunch: Fits, but not tested\ntest: One cheap check that would prove me wrong",
  decisions: "One choice per line, in your own words: what you left out, which year you picked, why",
  footnote: "Source: who published it, the year, and where",
  pull: "One line from the study worth saying large",
};

/** A quote section as it will look on the page (projects): the band's
 *  colours, so the editor reads like the published page. */
const BAND_EDIT: Record<(typeof BAND_TONES)[number], { box: string; text: string; accent: string; by: string }> = {
  night: { box: "bg-[#101418]", text: "text-white placeholder:text-white/40", accent: "text-[#c8f169]", by: "text-white/55" },
  paper: { box: "bg-bg border-y border-border rounded-none", text: "text-fg placeholder:text-fg-muted", accent: "text-fg-muted", by: "text-fg-muted" },
  lime: { box: "bg-[#c8f169]", text: "text-[#101418] placeholder:text-[#101418]/40", accent: "text-[#101418]/55", by: "text-[#101418]/60" },
  sky: { box: "bg-[#10283a]", text: "text-white placeholder:text-white/40", accent: "text-[#8fd0f0]", by: "text-white/55" },
};
const bandOf = (b: Block) => BAND_EDIT[b.band?.tone ?? "night"];
const bandSize = (b: Block) =>
  b.band?.size === "m" ? "text-[20px] sm:text-[24px] leading-[1.18]" : "text-[24px] sm:text-[30px] leading-[1.12]";
/** The two lines of a band: the first sentence, and the rest in the accent. */
const bandLines = (b: Block) => (b.band?.split === "none" ? null : b.text.match(/^([\s\S]+?[.!?])\s+([\s\S]+)$/));

/** Leading markers, checked longest-first so `### ` never matches `## `. */
const SHORTCUTS: [string, BlockKind][] = [
  ["### ", "subheading"],
  ["## ", "heading"],
  ["# ", "heading"],
  ["> ", "quote"],
  ["- ", "bullet"],
  ["* ", "bullet"],
  ["1. ", "number"],
  ["```", "code"],
  ["| ", "table"],
];

/** Kinds that live in a textarea, as opposed to a figure with its own fields. */
const typed = (k: BlockKind) => !FIELDS.includes(k);

export const emptyBody = (): Block[] => [{ kind: "paragraph", text: "" }];

export const POST_KINDS: BlockKind[] = [
  "paragraph", "heading", "subheading", "quote", "bullet", "number", "code", "divider",
];
export const PROJECT_KINDS: BlockKind[] = [
  ...POST_KINDS, "table", "embed",
  "chart", "stat", "pull", "footnote", "sure", "guess", "dataset", "decisions", "parallax",
];

export function countWords(blocks: Block[]): number {
  return blocks.reduce(
    (n, b) => n + (typed(b.kind) && b.kind !== "table" && b.kind !== "footnote" ? b.text.trim().split(/\s+/).filter(Boolean).length : 0),
    0
  );
}

export interface BlockEditorHandle {
  /** Put the caret in the first block that takes typing. */
  focus(): void;
  /** Scroll to one block and put the caret in it, if it takes typing. */
  focusBlock(index: number): void;
  /** Put blocks in after the block that last had the caret (or at the end).
   *  Returns where the first one landed. */
  insert(list: Block[]): number;
}

/** A block's origin and read mark, carried over when it changes shape. */
const keep = (b: Block): Pick<Block, "by" | "checked"> => ({
  ...(b.by ? { by: b.by } : {}),
  ...(b.checked ? { checked: true } : {}),
});

export const BlockEditor = forwardRef<
  BlockEditorHandle,
  {
    blocks: Block[];
    setBlocks: React.Dispatch<React.SetStateAction<Block[]>>;
    /** What the block-type select offers. Images arrive through the buttons. */
    kinds: BlockKind[];
    /** Images get a caption under them on the page (projects). */
    captions?: boolean;
    /** ⌘/Ctrl + Enter. */
    onSave: () => void;
    onBusyImage?: (busy: boolean) => void;
    label?: string;
    placeholder?: string;
    extraHint?: ReactNode;
    /** Record who wrote each block and show it (projects, PRD A1). */
    origins?: boolean;
  }
>(function BlockEditor(
  { blocks, setBlocks, kinds, captions = false, onSave, onBusyImage, label = "Body", placeholder = "Start writing.", extraHint, origins = false },
  ref
) {
  const [busyImage, setBusyImageState] = useState(false);
  const [imageNote, setImageNote] = useState<string | null>(null);
  const [picking, setPicking] = useState(false);
  const areas = useRef<(HTMLTextAreaElement | null)[]>([]);
  const wanted = useRef<{ index: number; caret: number } | null>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  const lastFocus = useRef(-1);
  // The block being written in. Its origin line shows; the others show only a
  // thin bar at the left when they wait on a read (17 Dec 2026: a line and a
  // button over every block buried the text on a phone).
  const [active, setActive] = useState(-1);
  const fileInput = useRef<HTMLInputElement>(null);
  const bodyLabel = useId();

  /** A quote is a full-width band in a project, a plain quote in a post. */
  const labelOf = (k: BlockKind) => (k === "quote" && captions ? "Quote section" : KIND_LABEL[k]);
  const hintOf = (k: BlockKind) => (k === "quote" && captions ? "A dark band, one line said large" : KIND_HINT[k]);
  const band = (b: Block) => b.kind === "quote" && captions;

  /** What a newly typed block is: the author's own. */
  const mine: Pick<Block, "by"> = origins ? { by: "me" } : {};
  /** What typing into a block makes of it. An empty block with no origin is
   *  a fresh line, so it becomes the author's; anything else of Claude's, or
   *  saved before origins were kept, becomes an edited draft. */
  const typedInto = (b: Block): Pick<Block, "by"> =>
    !origins ? {} : b.by === "me" || (!b.by && !holds(b)) ? { by: "me" } : { by: "edited" };

  const setBusyImage = (b: boolean) => { setBusyImageState(b); onBusyImage?.(b); };
  useImperativeHandle(ref, () => ({
    focus: () => areas.current.find(Boolean)?.focus(),
    focusBlock: (index: number) => {
      const row = rows.current[index];
      row?.scrollIntoView({ block: "center", behavior: "smooth" });
      const el = areas.current[index];
      if (el) {
        el.focus({ preventScroll: true });
        el.setSelectionRange(0, 0);
      }
      lastFocus.current = index;
      setActive(index);
    },
    insert: (list: Block[]) => {
      const after = lastFocus.current >= 0 && lastFocus.current < blocks.length ? lastFocus.current : blocks.length - 1;
      // An empty line is replaced rather than left above the new blocks.
      const empty = Boolean(blocks[after]) && !holds(blocks[after]) && blocks[after].kind === "paragraph";
      const at = empty ? after : after + 1;
      setBlocks((b) => {
        const next = [...b];
        next.splice(at, empty ? 1 : 0, ...list);
        return next;
      });
      lastFocus.current = at + list.length - 1;
      return at;
    },
  }), [blocks, setBlocks]);

  // Focus moves after the DOM has the new block, not before it.
  useEffect(() => {
    const want = wanted.current;
    if (!want) return;
    wanted.current = null;
    const el = areas.current[want.index];
    if (!el) return;
    el.focus();
    el.setSelectionRange(want.caret, want.caret);
  }, [blocks]);

  const grow = (el: HTMLTextAreaElement | null) => {
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  };
  useEffect(() => {
    areas.current.forEach(grow);
  }, [blocks]);

  const edit = (fn: (b: Block[]) => Block[]) => setBlocks((b) => fn([...b]));
  const patch = (i: number, p: Partial<Block>) => edit((b) => { b[i] = { ...b[i], ...p }; return b; });
  /** A change to the words, which counts as writing (PRD A1). */
  const write = (i: number, p: Partial<Block>) => edit((b) => { b[i] = { ...b[i], ...p, ...typedInto(b[i]) }; return b; });

  const onChange = (i: number, value: string) => {
    for (const [marker, kind] of SHORTCUTS) {
      if (value.startsWith(marker) && kinds.includes(kind) && blocks[i].kind === "paragraph") {
        // A table keeps its first pipe: "| Region | Courts" is already a row.
        const rest = kind === "table" ? value : value.slice(marker.length);
        wanted.current = { index: i, caret: rest.length };
        return edit((b) => { b[i] = { ...keep(b[i]), ...typedInto(b[i]), kind, text: rest }; return b; });
      }
    }
    if (value.trim() === "---" && kinds.includes("divider")) {
      wanted.current = { index: i + 1, caret: 0 };
      return edit((b) => {
        b.splice(i, 1, { ...mine, kind: "divider", text: "" }, { ...mine, kind: "paragraph", text: "" });
        return b;
      });
    }
    write(i, { text: value });
  };

  const onKeyDown = (i: number, e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    const el = e.currentTarget;

    // ⌘/Ctrl+Enter saves, wherever the caret is — checked first so a table or
    // code block, where a plain Enter is a new line, still has it.
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      return onSave();
    }

    // In a table or code block Enter is a new line inside it, not a new block:
    // a table is its rows. Shift+Enter anywhere does the same. Enter on an
    // empty last line leaves the block — so pressing it twice at the end
    // gets out, the way it does in a list in most editors.
    const q = slashQuery(blocks[i]);
    if (q !== null && e.key === "Enter") {
      const hit = slashHits(q)[0];
      if (hit) { e.preventDefault(); return pick(i, hit); }
    }
    if (q !== null && e.key === "Escape") {
      e.preventDefault();
      return write(i, { text: "" });
    }

    const multiline = MULTILINE.includes(blocks[i].kind);
    if (multiline && e.key === "Enter" && !e.shiftKey && el.selectionStart === el.value.length && el.value.endsWith("\n")) {
      e.preventDefault();
      wanted.current = { index: i + 1, caret: 0 };
      return edit((b) => {
        b[i] = { ...b[i], text: el.value.replace(/\n+$/, "") };
        b.splice(i + 1, 0, { ...mine, kind: "paragraph", text: "" });
        return b;
      });
    }
    if (e.key === "Enter" && !e.shiftKey && !multiline) {
      e.preventDefault();
      const caret = el.selectionStart;
      const before = el.value.slice(0, caret);
      const after = el.value.slice(caret);
      // A list carries on as a list; everything else drops back to prose.
      const next: BlockKind =
        blocks[i].kind === "bullet" || blocks[i].kind === "number" ? blocks[i].kind : "paragraph";
      wanted.current = { index: i + 1, caret: 0 };
      return edit((b) => {
        b[i] = { ...b[i], text: before };
        // The rest of a draft is still that draft; a fresh line is the author's.
        b.splice(i + 1, 0, { ...(after.trim() ? keep(b[i]) : mine), kind: next, text: after });
        return b;
      });
    }

    if (e.key === "Backspace" && el.selectionStart === 0 && el.selectionEnd === 0) {
      if (i === 0) {
        // Not a merge — just take a styled block back to plain text.
        if (blocks[0].kind !== "paragraph") {
          e.preventDefault();
          return patch(0, { kind: "paragraph" });
        }
        return;
      }
      const prev = blocks[i - 1];
      if (!typed(prev.kind)) {
        e.preventDefault();
        wanted.current = { index: i - 1, caret: 0 };
        return edit((b) => { b.splice(i - 1, 1); return b; });
      }
      e.preventDefault();
      wanted.current = { index: i - 1, caret: prev.text.length };
      return edit((b) => {
        b[i - 1] = {
          ...prev,
          text: prev.text + b[i].text,
          ...(origins
            ? { by: joined(prev.by, b[i].by), checked: prev.checked && b[i].checked ? true : undefined }
            : {}),
        };
        b.splice(i, 1);
        return b;
      });
    }
  };

  const setKind = (i: number, kind: BlockKind) =>
    patch(i, kind === "embed" ? { kind, text: blocks[i].text, url: "" } : { kind });

  /** A block moved one place up or down (PRD E4). */
  const move = (i: number, by: -1 | 1) => {
    const j = i + by;
    if (j < 0 || j >= blocks.length) return;
    edit((b) => { [b[i], b[j]] = [b[j], b[i]]; return b; });
    lastFocus.current = j;
    requestAnimationFrame(() => rows.current[j]?.scrollIntoView({ block: "nearest", behavior: "smooth" }));
  };

  // The "/" menu (PRD E1): a paragraph that is only "/" and a word opens a
  // list of the blocks on offer; Enter takes the first, a tap takes any.
  const slashQuery = (b: Block) => (b.kind === "paragraph" && /^\/[\p{L} ]{0,20}$/u.test(b.text) ? b.text.slice(1).trim().toLowerCase() : null);
  const slashHits = (q: string) =>
    kinds.filter((k) => !q || labelOf(k).toLowerCase().includes(q) || k.includes(q));
  const pick = (i: number, kind: BlockKind) => {
    wanted.current = typed(kind) ? { index: i, caret: 0 } : null;
    edit((b) => {
      b[i] = {
        ...keep(b[i]), ...mine, kind, text: "",
        ...(kind === "embed" ? { url: "" } : {}),
        ...(kind === "guess" ? { guess: { min: 0, max: 100, step: 1, answer: 50 } } : {}),
      };
      if (kind === "divider") b.splice(i + 1, 0, { ...mine, kind: "paragraph", text: "" });
      return b;
    });
    // A chart, a number, a guess…: straight into its sheet to fill in.
    if (!typed(kind) && kind !== "divider") { setActive(i); setEditing(i); }
  };

  /** Bold, italic, a link or a footnote around what is selected (PRD E5). */
  const mark = (i: number, how: "bold" | "italic" | "link" | "note") => {
    const el = areas.current[i];
    if (!el) return;
    const { selectionStart: a, selectionEnd: z, value } = el;
    const sel = value.slice(a, z);
    let insert: string;
    if (how === "note") {
      const n = blocks.filter((b) => b.kind === "footnote").length + 1;
      insert = `${sel}[^${n}]`;
      edit((b) => {
        b[i] = { ...b[i], text: value.slice(0, a) + insert + value.slice(z), ...typedInto(b[i]) };
        b.push({ ...mine, kind: "footnote", text: "" });
        return b;
      });
      wanted.current = { index: blocks.length, caret: 0 };
      return;
    }
    if (how === "link") {
      const url = window.prompt("Link to (https only)", "https://");
      if (!url || !/^https:\/\/\S+$/.test(url.trim())) return;
      insert = `[${sel || "link"}](${url.trim()})`;
    } else {
      const m = how === "bold" ? "**" : "*";
      insert = `${m}${sel || (how === "bold" ? "bold" : "italic")}${m}`;
    }
    wanted.current = { index: i, caret: a + insert.length };
    write(i, { text: value.slice(0, a) + insert + value.slice(z) });
  };

  const removeBlock = (i: number) =>
    edit((b) => (b.length === 1 ? emptyBody() : b.filter((_, k) => k !== i)));

  const addImage = async (files: FileList) => {
    const file = Array.from(files).find((f) => f.type.startsWith("image/"));
    if (!file) return;
    setBusyImage(true);
    setImageNote(null);
    try {
      const shot = await sendPhoto(file);
      edit((b) => [
        ...b,
        { ...mine, kind: "image", text: "", url: shot.url, width: shot.width, height: shot.height },
        { ...mine, kind: "paragraph", text: "" },
      ]);
      setImageNote(`Photo added, compressed from ${size(shot.before)} to ${size(shot.after)}.`);
    } catch (err) {
      setImageNote(err instanceof Error ? err.message : "Unable to add that photo.");
    }
    setBusyImage(false);
  };

  const fromLibrary = ([photo]: LibraryPhoto[]) => {
    if (!photo) return;
    edit((b) => [
      ...b,
      { ...mine, kind: "image", text: "", url: photo.url, width: photo.width, height: photo.height },
      { ...mine, kind: "paragraph", text: "" },
    ]);
    setImageNote("Photo added from the library.");
  };

  const words = countWords(blocks);
  const offered = (k: BlockKind) => kinds.includes(k);

  // ── the writing toolbar ──────────────────────────────────────────────────
  // One row for the block being written in, at the bottom of the screen in
  // the save bar, or just above the keyboard when one is open (17 Dec 2026).
  // It used to open under every block, which pushed the text about.
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const keyboard = useKeyboardOffset();
  // The save bar of the room on screen. Studio keeps other rooms mounted but
  // hidden, each with a bar of its own, so take the one that is showing.
  useEffect(() => {
    if (active < 0) return;
    const shown = Array.from(document.querySelectorAll<HTMLElement>("[data-studio-toolbar]"))
      .find((el) => el.getClientRects().length > 0);
    setSlot(shown ?? null);
  }, [active]);
  useEffect(() => {
    const away = (e: FocusEvent) => {
      const t = e.target as Node | null;
      if (!t || root.current?.contains(t) || bar.current?.contains(t)) return;
      if ((t as HTMLElement).closest?.("[role=dialog]")) return;
      setActive(-1);
    };
    document.addEventListener("focusin", away);
    return () => document.removeEventListener("focusin", away);
  }, []);

  // A component (chart, number, photo…) is edited in a sheet, not in place.
  const [editing, setEditing] = useState<number | null>(null);
  const editBlock = editing !== null ? blocks[editing] : undefined;

  /** A fresh line after block i, with "/" in it so the insert menu opens. */
  const insertAfter = (i: number) => {
    const at = i < 0 ? blocks.length - 1 : i;
    const here = blocks[at];
    if (here && here.kind === "paragraph" && !here.text) {
      wanted.current = { index: at, caret: 1 };
      return edit((b) => { b[at] = { ...b[at], ...mine, text: "/" }; return b; });
    }
    wanted.current = { index: at + 1, caret: 1 };
    edit((b) => { b.splice(at + 1, 0, { ...mine, kind: "paragraph", text: "/" }); return b; });
  };
  /** Tap under the last block: a new line there, ready to type into. */
  const continueAtEnd = () => {
    const last = blocks[blocks.length - 1];
    if (last && last.kind === "paragraph" && !last.text) {
      areas.current[blocks.length - 1]?.focus();
      return;
    }
    wanted.current = { index: blocks.length, caret: 0 };
    edit((b) => [...b, { ...mine, kind: "paragraph", text: "" }]);
  };

  const a = active >= 0 && active < blocks.length ? active : -1;
  const ab = a >= 0 ? blocks[a] : undefined;
  const tool = "grid place-items-center shrink-0 w-11 h-11 sm:w-9 sm:h-9 rounded-md text-fg-body hover:text-fg hover:bg-bg-muted disabled:opacity-30";
  const keepCaret = (e: React.PointerEvent | React.MouseEvent) => e.preventDefault();
  const toolbar = ab && (
    <div ref={bar} role="toolbar" aria-label={`Block ${a + 1}: ${labelOf(ab.kind)}`}
      className="flex items-center gap-0.5 overflow-x-auto py-1 [scrollbar-width:none]">
      <label className="sr-only" htmlFor={`kind-${bodyLabel}`}>Block type</label>
      <select
        id={`kind-${bodyLabel}`}
        value={ab.kind}
        onChange={(e) => setKind(a, e.target.value as BlockKind)}
        className="h-10 sm:h-8 shrink-0 max-w-[9.5rem] rounded-md border border-border bg-bg px-2 text-[16px] sm:text-[12px] text-fg"
      >
        {(Object.keys(KIND_LABEL) as BlockKind[])
          .filter((k) => (k === "image" ? ab.kind === "image" : offered(k) || k === ab.kind))
          .map((k) => <option key={k} value={k}>{labelOf(k)}</option>)}
      </select>
      {typed(ab.kind) && ab.kind !== "code" && ab.kind !== "table" && (
        ([["bold", "B", "Bold"], ["italic", "I", "Italic"], ["link", "↗", "Link"], ["note", "¹", "Footnote"]] as const).map(([how, glyph, name]) => (
          <button key={how} type="button" onPointerDown={keepCaret} onMouseDown={keepCaret} onClick={() => mark(a, how)}
            aria-label={`${name} around the selected words`} title={name}
            className={`${tool} text-[15px] ${how === "bold" ? "font-semibold" : how === "italic" ? "italic font-serif" : ""}`}>
            {glyph}
          </button>
        ))
      )}
      {!typed(ab.kind) && ab.kind !== "divider" && (
        <button type="button" onClick={() => setEditing(a)} className={`${tool} w-auto px-3 text-[14px] sm:text-[12px]`}>Edit</button>
      )}
      {band(ab) && (
        <button type="button" onClick={() => setEditing(a)} className={`${tool} w-auto px-3 text-[14px] sm:text-[12px]`}>Style</button>
      )}
      <span aria-hidden="true" className="mx-1 h-5 w-px shrink-0 bg-border" />
      <button type="button" onPointerDown={keepCaret} onMouseDown={keepCaret} onClick={() => insertAfter(a)}
        aria-label="Add a block below" title="Add a block below" className={tool}>
        <Plus />
      </button>
      <button type="button" onPointerDown={keepCaret} onMouseDown={keepCaret} onClick={() => move(a, -1)} disabled={a === 0}
        aria-label={`Move block ${a + 1} up`} className={tool}>
        <svg viewBox="0 0 14 14" className="w-3.5 h-3.5 stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]" fill="none" aria-hidden="true"><path d="M3 8.5l4-4 4 4" /></svg>
      </button>
      <button type="button" onPointerDown={keepCaret} onMouseDown={keepCaret} onClick={() => move(a, 1)} disabled={a === blocks.length - 1}
        aria-label={`Move block ${a + 1} down`} className={tool}>
        <svg viewBox="0 0 14 14" className="w-3.5 h-3.5 stroke-current stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]" fill="none" aria-hidden="true"><path d="M3 5.5l4 4 4-4" /></svg>
      </button>
      <button type="button" onClick={() => { removeBlock(a); setActive(-1); }} aria-label={`Remove block ${a + 1}`} className={tool}>
        <svg viewBox="0 0 14 14" className="w-3.5 h-3.5 stroke-current stroke-[1.5] [stroke-linecap:round]" fill="none" aria-hidden="true"><path d="M3 3l8 8M11 3l-8 8" /></svg>
      </button>
      {keyboard > 0 && (
        <button type="button" onClick={() => (document.activeElement as HTMLElement | null)?.blur()}
          className={`${tool} ml-auto w-auto px-3 text-[14px]`}>Done</button>
      )}
    </div>
  );
  const placedToolbar = !toolbar ? null
    : keyboard > 0 ? createPortal(
        <div style={{ bottom: keyboard }} className="fixed inset-x-0 z-[65] border-t border-border bg-bg px-3">{toolbar}</div>,
        document.body,
      )
    : slot ? createPortal(toolbar, slot)
    : <div className="sticky bottom-0 z-10 border-t border-border bg-bg">{toolbar}</div>;

  return (
    <div className="studio-doc tracking-normal">
      <span id={bodyLabel} className="sr-only">{label}</span>
      <div
        ref={root}
        role="group"
        aria-labelledby={bodyLabel}
        className="max-w-[38rem]"
      >
        {blocks.map((block, i) => (
          <div
            key={i}
            ref={(el) => { rows.current[i] = el; }}
            onFocusCapture={() => { lastFocus.current = i; setActive(i); }}
            className={`group/row relative isolate scroll-mt-28 ${ROW_SPACE[block.kind] ?? "py-3"} first:pt-0 ${
              typed(block.kind) && !band(block)
                ? "before:content-[''] before:absolute before:-inset-x-3 before:inset-y-0.5 before:-z-10 before:rounded-md before:bg-bg-subtle before:opacity-0 before:transition-opacity before:duration-200 hover:before:opacity-100"
                : ""
            }`}
          >
            {block.kind !== "divider" && (
              <button type="button" onClick={() => insertAfter(i)} aria-label={`Add a block below block ${i + 1}`} title="Add a block below"
                className={`absolute -left-11 top-[calc(50%-0.875rem)] z-10 hidden lg:grid place-items-center w-7 h-7 rounded-md text-fg-muted hover:text-fg hover:bg-bg-muted transition-opacity duration-200 focus-visible:opacity-100 ${
                  i === active ? "opacity-100" : "opacity-0 group-hover/row:opacity-100"
                }`}>
                <Plus />
              </button>
            )}
            {origins && i === active && block.by !== "me" && holds(block) && (
              <Origin
                block={block}
                onCheck={(checked) => patch(i, { checked: checked || undefined })}
              />
            )}
            {block.kind === "divider" ? (
              <button type="button" onClick={() => setActive(i)} aria-label={`Divider, block ${i + 1}`}
                className="block w-full py-3 focus:outline-none">
                <hr className={`border-0 border-t ${i === active ? "border-fg" : "border-border"}`} />
              </button>
            ) : !typed(block.kind) ? (
              <div className="relative">
                {origins && needsCheck(block) && <Unread top="top-5" />}
                <ComponentPreview block={block} blocks={blocks} selected={i === active}
                  onOpen={() => { setActive(i); lastFocus.current = i; setEditing(i); }} />
              </div>
            ) : (
              <div className={band(block) ? `relative rounded-xl px-5 py-10 sm:px-8 sm:py-12 text-center ${bandOf(block).box}` : "relative"}>
                {origins && needsCheck(block) && <Unread top="top-[12px]" />}
                {band(block) && i !== active && block.text.trim() && (
                  // Not being written in: drawn as the page draws it, the
                  // second sentence in the accent. A tap writes in it.
                  <button type="button" onClick={() => areas.current[i]?.focus()} aria-hidden="true" tabIndex={-1}
                    className={`block w-full font-medium tracking-[-0.035em] text-balance ${bandSize(block)} ${bandOf(block).text}`}>
                    {bandLines(block) ? (
                      <>
                        <span className="block">{bandLines(block)![1]}</span>
                        <span className={`block ${bandOf(block).accent}`}>{bandLines(block)![2]}</span>
                      </>
                    ) : block.text}
                  </button>
                )}
                {block.kind === "bullet" && (
                  <span aria-hidden="true" className="absolute left-1.5 top-0 text-[17px] leading-[1.7] text-fg-muted">•</span>
                )}
                {block.kind === "number" && (
                  <span aria-hidden="true" className="absolute left-0 top-0 text-[17px] leading-[1.7] text-fg-muted tabular-nums">
                    {blocks.slice(0, i + 1).filter((b) => b.kind === "number").length}.
                  </span>
                )}
                <textarea
                  ref={(el) => { areas.current[i] = el; }}
                  rows={1}
                  value={block.text}
                  onChange={(e) => { onChange(i, e.target.value); grow(e.currentTarget); }}
                  onKeyDown={(e) => onKeyDown(i, e)}
                  placeholder={
                    band(block) ? "One line said large. A second sentence turns lime."
                    : i === 0 && blocks.length === 1 ? placeholder
                    : PLACEHOLDER[block.kind]
                      ?? (block.kind === "paragraph" && (i === active || i === blocks.length - 1)
                        ? (kinds.length > 9 ? "Type / for a chart, a number, a photo…" : "Keep writing")
                        : block.kind === "heading" ? "Section title"
                        : "")
                  }
                  spellCheck={block.kind !== "table" && block.kind !== "code"}
                  aria-expanded={slashQuery(block) !== null ? true : undefined}
                  aria-label={`${labelOf(block.kind)} block ${i + 1}`}
                  className={`block w-full bg-transparent border-0 rounded-none p-0 resize-none overflow-hidden focus:outline-none ${
                    band(block)
                      ? `text-center font-medium tracking-[-0.035em] ${bandSize(block)} ${bandOf(block).text} ${i !== active && block.text.trim() ? "absolute inset-0 opacity-0" : ""}`
                      : `placeholder:text-fg-muted/70 ${KIND_CLASS[block.kind]}`
                  }`}
                />
                {band(block) && block.caption && (
                  <p className={`mt-6 font-mono text-[12px] tracking-[0.04em] ${bandOf(block).by}`}>{block.caption}</p>
                )}
                {band(block) && i === active && (
                  <p className={`mt-4 text-[12px] ${bandOf(block).by}`}>Edge to edge on the page. Style sets the colour and who said it.</p>
                )}
                {i === active && block.kind === "table" && (
                  <p className={`${hintClass} mt-1`}>One row per line, cells split by <span className="font-mono">|</span>. The first line is the header. Enter twice at the end to leave the table.</p>
                )}
                {block.kind === "footnote" && (
                  <span aria-hidden="true" className="absolute -left-1 top-0 -translate-x-full pr-1 text-[12px] leading-[1.9] text-fg-muted tabular-nums">
                    {blocks.slice(0, i + 1).filter((b) => b.kind === "footnote").length}
                  </span>
                )}
                {i === active && block.kind === "footnote" && (
                  <p className={`${hintClass} mt-1`}>Footnote {blocks.slice(0, i + 1).filter((b) => b.kind === "footnote").length}. Write [^{blocks.slice(0, i + 1).filter((b) => b.kind === "footnote").length}] in a paragraph to point to it. Notes are listed at the end of the study.</p>
                )}
                {i === active && block.kind === "decisions" && (
                  <p className={`${hintClass} mt-1`}>Yours to write. Shown at the end as &ldquo;Choices I made&rdquo;.</p>
                )}
                {slashQuery(block) !== null && (
                  <ul role="listbox" aria-label="Insert a block"
                    className="mt-2 mb-1 max-h-[320px] overflow-y-auto rounded-lg border border-border bg-bg shadow-sm divide-y divide-border">
                    {slashHits(slashQuery(block) ?? "").map((k, n) => (
                      <li key={k} role="option" aria-selected={n === 0}>
                        <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(i, k)}
                          className={`w-full min-h-11 px-3 py-2 text-left flex items-baseline gap-3 hover:bg-bg-muted ${n === 0 ? "bg-bg-subtle" : ""}`}>
                          <span className="text-[15px] sm:text-[13px] text-fg">{labelOf(k)}</span>
                          {hintOf(k) && <span className="text-[12px] sm:text-[11px] text-fg-muted">{hintOf(k)}</span>}
                        </button>
                      </li>
                    ))}
                    <li>
                      <button type="button" onMouseDown={(e) => e.preventDefault()}
                        onClick={() => { write(i, { text: "" }); fileInput.current?.click(); }}
                        className="w-full min-h-11 px-3 py-2 text-left flex items-baseline gap-3 hover:bg-bg-muted">
                        <span className="text-[15px] sm:text-[13px] text-fg">Photo or chart image</span>
                        <span className="text-[12px] sm:text-[11px] text-fg-muted">Upload a picture</span>
                      </button>
                    </li>
                    <li>
                      <button type="button" onMouseDown={(e) => e.preventDefault()}
                        onClick={() => { write(i, { text: "" }); setPicking(true); }}
                        className="w-full min-h-11 px-3 py-2 text-left flex items-baseline gap-3 hover:bg-bg-muted">
                        <span className="text-[15px] sm:text-[13px] text-fg">Photo from the library</span>
                        <span className="text-[12px] sm:text-[11px] text-fg-muted">One you sent to the site before</span>
                      </button>
                    </li>
                  </ul>
                )}
              </div>
            )}
          </div>
        ))}
        <button type="button" onClick={continueAtEnd} aria-label="Write at the end"
          className="block w-full h-20 cursor-text focus:outline-none" />
      </div>

      <input ref={fileInput} type="file" accept="image/*" hidden
        onChange={(e) => { if (e.target.files) addImage(e.target.files); e.target.value = ""; }} />
      <LibraryPicker open={picking} multiple={false} onPick={fromLibrary} onClose={() => setPicking(false)} />
      <p className="text-[12px] leading-[1.6] text-fg-muted tabular-nums">
        {busyImage ? "Adding photo…" : `${words} word${words === 1 ? "" : "s"}`}
        {extraHint ? <> · {extraHint}</> : null}
        <span role="status">{imageNote ? ` · ${imageNote}` : ""}</span>
      </p>

      {placedToolbar}

      <Sheet open={editing !== null && Boolean(editBlock)} onClose={() => setEditing(null)}
        title={editBlock ? labelOf(editBlock.kind) : ""}>
        {editBlock && editing !== null && (
          <div className="space-y-4">
            {editBlock.kind === "quote" ? (
              <QuoteFields block={editBlock} write={(p) => write(editing, p)} patch={(p) => patch(editing, p)} />
            ) : editBlock.kind === "parallax" ? (
              <CardFields block={editBlock} write={(p) => write(editing, p)} patch={(p) => patch(editing, p)} />
            ) : editBlock.kind === "image" ? (
              <ImageFields block={editBlock} captions={captions} write={(p) => write(editing, p)} patch={(p) => patch(editing, p)} />
            ) : editBlock.kind === "embed" ? (
              <div className="space-y-3">
                <Field label="Live page" hint="A map, a dashboard. https only">
                  <input value={editBlock.url ?? ""} onChange={(e) => patch(editing, { url: e.target.value.trim() })}
                    placeholder="https://…" inputMode="url" className={`${inputClass} font-mono`} />
                </Field>
                <Field label="Title" hint="Read aloud for the frame">
                  <input value={editBlock.text} onChange={(e) => write(editing, { text: e.target.value })} className={inputClass} />
                </Field>
                <Field label="Caption" hint="What a reader is looking at">
                  <input value={editBlock.caption ?? ""} onChange={(e) => write(editing, { caption: e.target.value })} className={inputClass} />
                </Field>
              </div>
            ) : (
              <FieldBlock block={editBlock} blocks={blocks} write={(p) => write(editing, p)} patch={(p) => patch(editing, p)} />
            )}
            {origins && editBlock.by !== "me" && holds(editBlock) && (
              <Origin block={editBlock} onCheck={(checked) => patch(editing, { checked: checked || undefined })} />
            )}
            <div className="flex items-center justify-between gap-2 border-t border-border pt-4">
              <Button variant="quiet" onClick={() => { removeBlock(editing); setEditing(null); setActive(-1); }}>Remove</Button>
              <Button variant="primary" onClick={() => setEditing(null)}>Done</Button>
            </div>
          </div>
        )}
      </Sheet>
    </div>
  );
});

/** The faint mark in the left margin of a block that waits on a read
 *  (PRD A1). It replaced a grey bar down the whole block, which on an older
 *  study put a bar beside every paragraph. */
function Unread({ top }: { top: string }) {
  return (
    <>
      <span aria-hidden="true" title="Not read yet"
        className={`absolute -left-3.5 ${top} h-1.5 w-1.5 rounded-full bg-fg-muted/70`} />
      <span className="sr-only">Not read yet.</span>
    </>
  );
}

/** How far up an open on-screen keyboard reaches, in px (0 when closed).
 *  iOS keeps the page's height when the keyboard opens, so anything pinned
 *  to the bottom of the page sits under it; the visual viewport says where
 *  the keyboard starts. */
function useKeyboardOffset() {
  const [kb, setKb] = useState(0);
  useEffect(() => {
    const vv = window.visualViewport;
    if (!vv) return;
    const f = () => {
      const d = window.innerHeight - vv.height - vv.offsetTop;
      setKb(d > 80 ? Math.round(d) : 0);
    };
    f();
    vv.addEventListener("resize", f);
    vv.addEventListener("scroll", f);
    return () => { vv.removeEventListener("resize", f); vv.removeEventListener("scroll", f); };
  }, []);
  return kb;
}

/** Where a link points, shown short. */
const host = (url?: string) => {
  try { return url ? new URL(url).host.replace(/^www\./, "") : ""; } catch { return url ?? ""; }
};

/**
 * A component in the page, drawn as a clean preview of what it holds (17 Dec
 * 2026). Its fields open in a sheet when it is tapped, so the page reads as
 * one document and not a stack of forms.
 */
function ComponentPreview({
  block,
  blocks,
  selected,
  onOpen,
}: {
  block: Block;
  blocks: Block[];
  selected: boolean;
  onOpen: () => void;
}) {
  const frame = `block w-full text-left rounded-lg transition-colors duration-200 focus:outline-none ${
    selected ? "bg-bg-muted ring-1 ring-border-strong" : "hover:bg-bg-subtle"
  }`;
  const kicker = "font-mono text-[11px] uppercase tracking-[0.08em] text-fg-muted";
  const empty = <span className="text-[15px] text-fg-muted">Tap to fill in</span>;
  let body: ReactNode;
  if (block.kind === "image") {
    body = (
      <>
        {block.url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={block.url} alt={block.text} width={block.width} height={block.height}
            className="w-full h-auto block max-h-[420px] object-contain object-left rounded-md bg-bg-muted" />
        ) : empty}
        {block.caption && <span className="mt-2 block text-[14px] leading-[1.55] text-fg-body">{block.caption}</span>}
        {!block.text && <span className="mt-1 block text-[12px] text-fg-muted">No alt text yet</span>}
      </>
    );
  } else if (block.kind === "stat") {
    body = (
      <>
        <span className="block text-[34px] leading-[1.1] font-semibold tracking-[-0.03em] text-fg">{block.text || "—"}</span>
        <span className="mt-1 block text-[15px] leading-[1.5] text-fg-body">{block.caption || (block.text ? "" : "Big number · tap to fill in")}</span>
      </>
    );
  } else if (block.kind === "chart") {
    body = (
      <>
        <span className={kicker}>Chart</span>
        <span className="mt-1 block text-[16px] leading-[1.45] font-medium text-fg">{block.caption || "No title yet: say the point as a sentence"}</span>
        <Spark text={block.text} focus={block.focus} />
      </>
    );
  } else if (block.kind === "guess") {
    const g = block.guess;
    body = (
      <>
        <span className={kicker}>Guess first</span>
        <span className="mt-1 block text-[16px] leading-[1.45] text-fg">{block.text || "No question yet"}</span>
        {g && <span className="mt-1 block text-[13px] text-fg-muted tabular-nums">Slider {g.min} to {g.max} · answer {g.answer}</span>}
      </>
    );
  } else if (block.kind === "dataset") {
    body = (
      <>
        <span className={kicker}>Dataset {blocks.filter((b) => b.kind === "dataset").indexOf(block) + 1}</span>
        <span className="mt-1 block text-[16px] leading-[1.45] text-fg">{block.text || "No name yet"}</span>
        {(block.url || block.caption) && (
          <span className="mt-1 block text-[13px] leading-[1.5] text-fg-muted">{[host(block.url), block.caption].filter(Boolean).join(" · ")}</span>
        )}
      </>
    );
  } else if (block.kind === "parallax") {
    body = block.url ? (
      <>
        <ParallaxCard block={block} compact still />
        {!block.card?.credit && <span className="mt-1 block text-[12px] text-fg-muted">No credit yet: it stays off the page until it has one</span>}
      </>
    ) : (
      <span className="block px-3 py-6">
        <span className={kicker}>Parallax card</span>
        <span className="mt-1 block text-[16px] leading-[1.45] text-fg">Pick a free archive photo</span>
        <span className="mt-1 block text-[13px] text-fg-muted">Public domain and openly licensed, credited for you</span>
      </span>
    );
  } else {
    // embed
    body = (
      <>
        <span className={kicker}>Live embed</span>
        <span className="mt-1 block text-[16px] leading-[1.45] text-fg">{block.text || host(block.url) || "No page yet"}</span>
        {block.url && <span className="mt-1 block font-mono text-[12px] text-fg-muted truncate">{host(block.url)}</span>}
      </>
    );
  }
  return (
    <button type="button" onClick={onOpen} className={`${frame} ${block.kind === "image" || block.kind === "parallax" ? "p-0" : "px-3 py-3 -mx-3 w-[calc(100%+1.5rem)]"}`}>
      {body}
    </button>
  );
}

/** A small drawing of a chart block's lines, so the page shows what the
 *  chart is without opening it. */
function Spark({ text, focus }: { text: string; focus?: string }) {
  const lines = text.split("\n").map((l) => l.split("|").map((c) => c.trim())).filter((r) => r.length > 1);
  const names = (lines[0] ?? []).slice(1);
  const rows = lines.slice(1).map((r) => r.map((c) => Number(c.replace(/[^0-9.\-]/g, ""))));
  const ok = rows.filter((r) => r.every((n) => Number.isFinite(n)));
  if (ok.length < 2 || !names.length) {
    return <span className="mt-2 block text-[13px] text-fg-muted">{lines.length ? `${Math.max(0, lines.length - 1)} rows` : "No data yet"}</span>;
  }
  const xs = ok.map((r) => r[0]);
  const vals = ok.flatMap((r) => r.slice(1));
  const [x0, x1] = [Math.min(...xs), Math.max(...xs)];
  const [y0, y1] = [Math.min(...vals), Math.max(...vals)];
  const W = 300, H = 64;
  const px = (x: number) => (x1 === x0 ? 0 : ((x - x0) / (x1 - x0)) * W);
  const py = (y: number) => (y1 === y0 ? H / 2 : H - 4 - ((y - y0) / (y1 - y0)) * (H - 8));
  return (
    <span className="mt-2 block">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="block w-full h-16" aria-hidden="true">
        {names.map((n, k) => (
          <polyline key={n} fill="none" vectorEffect="non-scaling-stroke"
            className={!focus || focus === n ? "stroke-fg" : "stroke-fg-muted/50"} strokeWidth={!focus || focus === n ? 2 : 1.25}
            points={ok.map((r) => `${px(r[0])},${py(r[k + 1])}`).join(" ")} />
        ))}
      </svg>
      <span className="mt-1 block text-[12px] text-fg-muted">{names.join(" · ")} · {ok.length} rows · {xs[0]}–{xs[xs.length - 1]}</span>
    </span>
  );
}

/** A photo's fields: alt text, caption, "draw the line first", data link. */
function ImageFields({
  block,
  captions,
  write,
  patch,
}: {
  block: Block;
  captions: boolean;
  write: (p: Partial<Block>) => void;
  patch: (p: Partial<Block>) => void;
}) {
  return (
    <div className="space-y-3">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={block.url} alt="" width={block.width} height={block.height}
        className="w-full h-auto block max-h-[260px] object-contain object-left rounded-md border border-border bg-bg-muted" />
      <Field label="Alt text" hint="Read aloud in its place">
        <input value={block.text} onChange={(e) => write({ text: e.target.value })}
          placeholder="Describe the photograph" className={inputClass} />
      </Field>
      {captions && (
        <Field label="Caption" hint="What it shows, and what it does not">
          <input value={block.caption ?? ""} onChange={(e) => write({ caption: e.target.value })} className={inputClass} />
        </Field>
      )}
      {captions && <DrawGuessFields draw={block.draw} onChange={(draw) => patch({ draw })} />}
      {captions && (
        <Field label="Data and code" hint="Optional. Where this chart's data and code live (https). Shown as “View data and code”">
          <input value={block.code ?? ""} onChange={(e) => patch({ code: e.target.value.trim() || undefined })}
            inputMode="url" placeholder="https://github.com/…" className={`${inputClass} font-mono`} />
        </Field>
      )}
    </div>
  );
}

/** A quote section's style: the band's colour, the accent line, the size and
 *  an optional line saying who said it. */
function QuoteFields({
  block,
  write,
  patch,
}: {
  block: Block;
  write: (p: Partial<Block>) => void;
  patch: (p: Partial<Block>) => void;
}) {
  const b: QuoteBand = block.band ?? {};
  const set = (p: Partial<QuoteBand>) => {
    const next: QuoteBand = { ...b, ...p };
    // Defaults are left out, so a plain band saves as it always has.
    if (next.tone === "night") delete next.tone;
    if (next.split === "sentence") delete next.split;
    if (next.size === "l") delete next.size;
    patch({ band: Object.keys(next).length ? next : undefined });
  };
  const chip = (on: boolean) =>
    `h-9 sm:h-8 px-3 rounded-full border text-[13px] sm:text-[12px] transition-colors duration-200 ${on ? "border-fg bg-fg text-bg" : "border-border text-fg-body hover:border-border-strong hover:text-fg"}`;
  const TONE_LABEL = { night: "Night", paper: "Paper", lime: "Lime", sky: "Deep blue" } as const;
  const t = bandOf(block);
  const lines = bandLines(block);
  return (
    <div className="space-y-4">
      <div className={`rounded-xl px-5 py-8 text-center ${t.box}`}>
        <p className={`font-medium tracking-[-0.035em] text-balance ${bandSize(block)} ${t.text}`}>
          {lines ? (<><span className="block">{lines[1]}</span><span className={`block ${t.accent}`}>{lines[2]}</span></>) : block.text || "Write the line in the page"}
        </p>
        {block.caption && <p className={`mt-5 font-mono text-[12px] ${t.by}`}>{block.caption}</p>}
      </div>
      <div role="group" aria-label="Colour" className="flex flex-wrap gap-1.5">
        {BAND_TONES.map((tone) => (
          <button key={tone} type="button" aria-pressed={(b.tone ?? "night") === tone} onClick={() => set({ tone })} className={chip((b.tone ?? "night") === tone)}>
            {TONE_LABEL[tone]}
          </button>
        ))}
      </div>
      <div role="group" aria-label="Lines" className="flex flex-wrap gap-1.5">
        <button type="button" aria-pressed={b.split !== "none"} onClick={() => set({ split: "sentence" })} className={chip(b.split !== "none")}>Second sentence in colour</button>
        <button type="button" aria-pressed={b.split === "none"} onClick={() => set({ split: "none" })} className={chip(b.split === "none")}>One colour</button>
      </div>
      <div role="group" aria-label="Size" className="flex flex-wrap gap-1.5">
        <button type="button" aria-pressed={b.size !== "m"} onClick={() => set({ size: "l" })} className={chip(b.size !== "m")}>Largest</button>
        <button type="button" aria-pressed={b.size === "m"} onClick={() => set({ size: "m" })} className={chip(b.size === "m")}>A size down, for longer lines</button>
      </div>
      <Field label="Who said it" hint="Optional. A small line under the quote">
        <input value={block.caption ?? ""} onChange={(e) => write({ caption: e.target.value || undefined })} placeholder="Byung-Chul Han, The Burnout Society" className={inputClass} />
      </Field>
    </div>
  );
}

/** The line above a block that is not the author's own (PRD A1, A2), shown
 *  for the block being written in. Shown in the studio only; the page never
 *  marks single paragraphs. */
function Origin({ block, onCheck }: { block: Block; onCheck: (checked: boolean) => void }) {
  const who =
    block.by === "claude" ? "Claude's draft"
    : block.by === "edited" ? "Claude's draft, edited by you"
    : "Saved before the site recorded who wrote it";
  const open = needsCheck(block);
  return (
    <div className="sm:col-span-2 flex items-center justify-between gap-3 pt-1 text-[12px] sm:text-[11px] leading-[1.5]">
      <span className={`min-w-0 ${open ? "text-fg" : "text-fg-muted"}`}>
        {who}
        {block.by !== "edited" && (open ? " · not read yet" : " · read")}
      </span>
      {block.by !== "edited" && (
        <button
          type="button"
          onClick={() => onCheck(open)}
          className={`shrink-0 rounded-full border px-3 h-8 sm:h-6 sm:px-2 text-[12px] sm:text-[11px] transition-colors duration-200 ${
            open ? "border-fg text-fg hover:bg-bg-muted" : "border-border text-fg-muted hover:text-fg"
          }`}
        >
          {open ? "Mark as read" : "Undo"}
        </button>
      )}
    </div>
  );
}

/**
 * The blocks written in fields of their own (PRD Phase 3): a chart from a
 * small table, a big number, a guess and a dataset card. Each keeps its main
 * content in `text` so it translates like any other block.
 */
function FieldBlock({
  block,
  blocks,
  write,
  patch,
}: {
  block: Block;
  blocks: Block[];
  write: (p: Partial<Block>) => void;
  patch: (p: Partial<Block>) => void;
}) {
  const unitSelect = (
    <Field label="Unit" hint="How the numbers read">
      <select value={block.unit ?? "num0"} onChange={(e) => patch({ unit: e.target.value })} className={inputClass}>
        {DRAW_UNITS.map((u) => <option key={u.unit} value={u.unit}>{u.label}</option>)}
      </select>
    </Field>
  );
  const box = "m-0 space-y-3";
  if (block.kind === "chart") {
    const names = (block.text.split("\n")[0] ?? "").split("|").slice(1).map((c) => c.trim()).filter(Boolean);
    return (
      <figure className={box}>
        <Field label="The point, as a sentence" hint="The chart's title: what the reader should see">
          <input value={block.caption ?? ""} onChange={(e) => write({ caption: e.target.value })} className={inputClass} />
        </Field>
        <Field label="Data" hint="First line names the columns (year first). One row per line, cells split by |">
          <textarea value={block.text} onChange={(e) => write({ text: e.target.value })} rows={5} spellCheck={false}
            placeholder={"Year | Indonesia | Malaysia\n2010 | 2.5 | 2.1\n2020 | 2.2 | 1.8"}
            className={`${inputClass} font-mono h-auto py-2 leading-[1.7]`} />
        </Field>
        <div className="grid gap-2 sm:grid-cols-2">
          {unitSelect}
          <Field label="The line it is about" hint="One strong colour, the rest grey">
            <select value={block.focus ?? ""} onChange={(e) => patch({ focus: e.target.value || undefined })} className={inputClass}>
              <option value="">Every line in colour</option>
              {names.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </Field>
        </div>
        <Field label="Data and code" hint="Optional — https. Shown as “View data and code”">
          <input value={block.code ?? ""} onChange={(e) => patch({ code: e.target.value.trim() || undefined })}
            inputMode="url" placeholder="https://github.com/…" className={`${inputClass} font-mono`} />
        </Field>
      </figure>
    );
  }
  if (block.kind === "stat") {
    return (
      <figure className={box}>
        <div className="grid gap-2 sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)]">
          <Field label="Number"><input value={block.text} onChange={(e) => write({ text: e.target.value })} placeholder="1 in 3" className={`${inputClass} font-medium`} /></Field>
          <Field label="What it counts"><input value={block.caption ?? ""} onChange={(e) => write({ caption: e.target.value })} className={inputClass} /></Field>
        </div>
      </figure>
    );
  }
  if (block.kind === "guess") {
    const g = block.guess ?? { min: 0, max: 100, step: 1, answer: 50 };
    const num = (k: keyof typeof g) => (
      <Field label={k === "answer" ? "Answer" : k === "step" ? "Step" : k === "min" ? "From" : "To"}>
        <input type="number" inputMode="decimal" value={Number.isFinite(g[k]) ? g[k] : ""}
          onChange={(e) => patch({ guess: { ...g, [k]: Number(e.target.value) } })} className={`${inputClass} tabular-nums`} />
      </Field>
    );
    return (
      <figure className={box}>
        <Field label="Question" hint="Ask for one number the reader can guess">
          <input value={block.text} onChange={(e) => write({ text: e.target.value })} className={inputClass} />
        </Field>
        <div className="grid gap-2 grid-cols-2 sm:grid-cols-4">{num("min")}{num("max")}{num("step")}{num("answer")}</div>
        {unitSelect}
        <Field label="After the reveal" hint="One or two sentences">
          <input value={block.caption ?? ""} onChange={(e) => write({ caption: e.target.value })} className={inputClass} />
        </Field>
      </figure>
    );
  }
  // dataset
  return (
    <figure className={box}>
      <Field label="Name" hint="Who publishes it and what it is">
        <input value={block.text} onChange={(e) => write({ text: e.target.value })} placeholder="BPS, Statistik Indonesia 2024" className={inputClass} />
      </Field>
      <Field label="Where it lives" hint="https">
        <input value={block.url ?? ""} onChange={(e) => patch({ url: e.target.value.trim() })} inputMode="url" placeholder="https://…" className={`${inputClass} font-mono`} />
      </Field>
      <Field label="What it covers" hint="Years, places, rows, licence">
        <input value={block.caption ?? ""} onChange={(e) => write({ caption: e.target.value })} className={inputClass} />
      </Field>
    </figure>
  );
}
