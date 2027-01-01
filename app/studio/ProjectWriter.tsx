// app/studio/ProjectWriter.tsx
// The projects room: a case study, written here and published to
// /work/p/<slug> and the home page directory. It used to be a Notion row.
//
// The form is the page, top to bottom. The header fields are the case-study
// header every hand-written study opens with (CaseHeader): the kicker, the
// title, the facts line, the claim, and what it was made from. Then the body,
// in the same block editor as a post, plus the two things a data study needs
// that a post does not: tables and live embeds. Each `##` heading in the body
// becomes a numbered section, as on the written-up pages.
"use client";

import { forwardRef, useCallback, useEffect, useLayoutEffect, useRef, useState, type TextareaHTMLAttributes } from "react";
import { withIds, type Block } from "@/app/lib/writing";
import type { MadeRow, ProjectMeta, Sheet, Track } from "@/app/lib/projects";
import { AssetPicker } from "./AssetPicker";
import { BlockEditor, PROJECT_KINDS, countWords, emptyBody, type BlockEditorHandle } from "./BlockEditor";
import {
  ActionBar,
  Button,
  Field,
  ItemList,
  Plus,
  RoomHeader,
  Sheet as Panel,
  TwoPane,
  hintClass,
  inputClass,
  labelClass,
  growTextareaClass,
  type Busy,
  type Item,
  type Message,
} from "@/app/studio/ui";
import { DraftImport } from "./DraftImport";
import { BeforeLive, Roles } from "./AuthoringPanel";
import { StudySteps, firstStep, stepsFor, type StepKey } from "./StudySteps";
import { HONEST_ROLE, emptyAuthoring, gateMessage, gateOpen, needsCheck, oldRole, publishGate, roleLang, type Authoring } from "@/app/lib/authoring";
import { RewriteRoom, rewritable } from "./RewriteRoom";
import { rewriteFor } from "@/app/lib/projectRewrites";
import { TranslationEditor, blankIdHead, idWritten, type IdHead } from "./TranslationEditor";
import { preparedTranslationFor } from "@/app/lib/projectTranslations";
import { PREVIEW_KEY } from "./preview/key";
import { Versions } from "./Versions";
import { Interview } from "./Interview";
import type { Version } from "@/app/lib/versions";

// Kept here rather than imported from app/lib/projects, which is server code.
const TRACK_OPTIONS: { value: Track; label: string }[] = [
  { value: "data", label: "Data analysis" },
  { value: "apps", label: "Apps — products, tools, vibecoding" },
  { value: "early", label: "Early work" },
];

const today = () => new Date().toISOString().slice(0, 10);

interface Head {
  title: string;
  short: string;
  kicker: string;
  claim: string;
  method: string;
  track: Track;
  featured: boolean;
  sort: number;
  href: string;
  sheets: Sheet[];
  mark: string;
  backdrop: string;
  facts: string;
  made: MadeRow[];
  link: string;
  date: string;
}

const blankHead = (): Head => ({
  title: "", short: "", kicker: "", claim: "", method: "",
  track: "data", featured: false, sort: 0, href: "", sheets: [], mark: "", backdrop: "",
  facts: "", made: [{ label: "Data", value: "" }, { label: "Tools", value: "" }],
  link: "", date: today(),
});

const snap = (h: Head, blocks: Block[], idh: IdHead = blankIdHead(), idb: Block[] = emptyBody(), a: Authoring = emptyAuthoring()) =>
  JSON.stringify([h, blocks, idh, idb, a]);
const factsOf = (s: string) => s.split("\n").map((f) => f.trim()).filter(Boolean);

export function ProjectWriter() {
  const [projects, setProjects] = useState<ProjectMeta[] | null>(null);
  const [listError, setListError] = useState<string | null>(null);
  const [id, setId] = useState<string | undefined>();
  const [slug, setSlug] = useState("");
  const [head, setHead] = useState<Head>(blankHead);
  const [published, setPublished] = useState(false);
  const [blocks, setBlocks] = useState<Block[]>(emptyBody);
  const [authoring, setAuthoring] = useState<Authoring>(emptyAuthoring);
  const [savedAs, setSavedAs] = useState(() => snap(blankHead(), emptyBody()));
  const [savedHere, setSavedHere] = useState(false);
  const [busy, setBusy] = useState<Busy>(null);
  const [message, setMessage] = useState<Message | null>(null);
  const [busyImage, setBusyImage] = useState(false);
  // The project being fetched, so its row can say so while the server answers.
  const [openingId, setOpeningId] = useState<string | undefined>();
  const [editorKey, setEditorKey] = useState(0);
  // The Indonesian version, and which side of the study the form shows.
  const [idHead, setIdHead] = useState<IdHead>(blankIdHead);
  const [idBlocks, setIdBlocks] = useState<Block[]>(emptyBody);
  const [editLang, setEditLang] = useState<"en" | "id">("en");
  const idEditor = useRef<BlockEditorHandle>(null);
  // The writing page holds only the study (17 Dec 2026). Its details (facts,
  // shelf, pictures…) and its checks (tension, guess, Claude, read) open in
  // sheets; on a wide screen the checks sit beside the text instead.
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [checksOpen, setChecksOpen] = useState(false);
  // The writing darkroom: the whole screen, one paragraph at a time.
  const [darkroom, setDarkroom] = useState(false);
  const wide = useWide();
  // Earlier versions of the open study (PRD M3).
  const [history, setHistory] = useState<Version[]>([]);
  // "See as reader" (PRD E3): a phone or a computer, or closed.
  const [preview, setPreview] = useState<"phone" | "wide" | null>(null);
  // Which step card shows at the top (17 Dec 2026). Set when a study opens.
  const [step, setStep] = useState<StepKey>("tension");

  const editor = useRef<BlockEditorHandle>(null);
  const titleInput = useRef<HTMLTextAreaElement>(null);

  const dirty = snap(head, blocks, idHead, idBlocks, authoring) !== savedAs;
  const set = <K extends keyof Head>(k: K, v: Head[K]) => setHead((h) => ({ ...h, [k]: v }));
  const setNote = (k: keyof Authoring, v: string) => setAuthoring((a) => ({ ...a, [k]: v }));

  const refresh = useCallback(() => {
    fetch("/api/studio/project")
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(d.error ?? `HTTP ${r.status}`);
        setProjects(d.projects ?? []);
        setListError(null);
      })
      .catch((err) => {
        setProjects([]);
        setListError(`Unable to load your projects. ${err instanceof Error ? err.message : ""}`.trim());
      });
  }, []);
  useEffect(refresh, [refresh]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const load = (
    h: Head,
    b: Block[],
    meta: { id?: string; slug?: string; published: boolean },
    idh: IdHead = blankIdHead(),
    idb: Block[] = emptyBody(),
    a: Authoring = emptyAuthoring(),
  ) => {
    // Every block gets its id on the way in, so the first save is not a
    // change (PRD M2). The Indonesian blocks keep theirs.
    b = withIds(b);
    idb = withIds(idb);
    setId(meta.id);
    setSlug(meta.slug ?? "");
    setPublished(meta.published);
    setHead(h);
    setDetailsOpen(false);
    setChecksOpen(false);
    setHistory([]);
    setBlocks(b);
    setIdHead(idh);
    setIdBlocks(idb);
    setAuthoring(a);
    setEditLang("en");
    setStep(firstStep(stepsFor({ blocks: b, authoring: a, published: meta.published, hasDraft: Boolean(meta.id && rewriteFor(h.short)), dirty: false })));
    setSavedAs(snap(h, b, idh, idb, a));
    setSavedHere(false);
    setMessage(null);
    setEditorKey((k) => k + 1);
  };

  const leave = () =>
    !dirty || window.confirm("Leave this project without saving? The changes since your last save will be lost.");

  const blank = () => {
    if (!leave()) return;
    load(blankHead(), emptyBody(), { published: false });
    titleInput.current?.focus();
  };

  const open = async (item: Item) => {
    if (openingId || item.id === id || !leave()) return;
    setOpeningId(item.id);
    const data = await fetch(`/api/studio/project?slug=${encodeURIComponent(item.slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    setOpeningId(undefined);
    if (!data?.project) return setMessage({ tone: "error", text: "Unable to open that one. Try again in a moment." });
    const { project: p, history: kept } = data;
    const t = p.translations?.id;
    load(
      {
        title: p.title, short: p.short, kicker: p.kicker, claim: p.claim, method: p.method,
        track: p.track ?? "data", featured: Boolean(p.featured), sort: p.sort ?? 0, href: p.href ?? "",
        sheets: p.sheets ?? [], mark: p.mark ?? "", backdrop: p.backdrop ?? "",
        facts: (p.facts ?? []).join("\n"),
        made: p.made?.length ? p.made : blankHead().made,
        link: p.link, date: p.date || today(),
      },
      p.blocks?.length ? p.blocks : emptyBody(),
      { id: p.id, slug: p.slug, published: p.published },
      t
        ? { title: t.title, kicker: t.kicker, claim: t.claim, method: t.method, facts: (t.facts ?? []).join("\n"), made: t.made ?? [] }
        : blankIdHead(),
      t?.blocks?.length ? t.blocks : emptyBody(),
      { ...emptyAuthoring(), ...(p.authoring ?? {}) },
    );
    setHistory(Array.isArray(kept) ? kept : []);
  };

  const reloadHistory = (at: string) =>
    fetch(`/api/studio/project?slug=${encodeURIComponent(at)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && Array.isArray(d.history)) setHistory(d.history); })
      .catch(() => {});

  /** PRD M1: the pieces still in code, moved into this side's blocks. */
  const moveFromCode = async () => {
    if (!slug) return;
    const lang = editLang;
    const res = await fetch("/api/studio/project/extras", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, lang, blocks: lang === "id" ? idBlocks : blocks }),
    }).catch(() => null);
    const d = res?.ok ? await res.json().catch(() => null) : null;
    if (!d) return setMessage({ tone: "error", text: "Unable to read the pieces in code. Try again in a moment." });
    const left = d.left?.length ? ` Still in code: ${d.left.join("; ")}.` : "";
    if (!d.moved?.length) return setMessage({ tone: "done", text: `Nothing in code that a block can hold.${left}` });
    if (!window.confirm(`Move ${d.moved.length} piece${d.moved.length === 1 ? "" : "s"} from code into the ${lang === "id" ? "Indonesian" : "English"} body?\n\n${d.moved.join("\n")}\n\nNothing is saved until you press Save or Update.`)) return;
    (lang === "id" ? setIdBlocks : setBlocks)(withIds(d.blocks));
    setEditorKey((k) => k + 1);
    setMessage({ tone: "done", text: `Moved ${d.moved.length} piece${d.moved.length === 1 ? "" : "s"} into blocks, marked as Claude's for you to read. Save or Update to keep them.${left}` });
  };

  const restore = (v: Version) => {
    setHead((h) => ({ ...h, title: v.title || h.title, claim: v.claim }));
    setBlocks(withIds(v.blocks.length ? v.blocks : emptyBody()));
    setEditLang("en");
    setEditorKey((k) => k + 1);
    setMessage({ tone: "done", text: "That version is in the editor. Save or Update to keep it; the version it replaces is kept too." });
  };

  /** Open one step card in the checks and bring it into view. */
  const showStep = (k: StepKey) => {
    setEditLang("en");
    setStep(k);
    setChecksOpen(true);
    requestAnimationFrame(() => document.getElementById("study-steps")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const toBox = () => {
    setEditLang("en");
    setChecksOpen(true);
    setTimeout(() => document.getElementById("what-data-showed")?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
  };
  /** From the checks to one block of the study: the sheet closes first. */
  const goBlock = (i: number) => {
    setEditLang("en");
    if (!wide) setChecksOpen(false);
    setTimeout(() => editor.current?.focusBlock(i), 60);
  };

  const words = countWords(blocks);
  const hasContent = words > 0 || blocks.some((b) => b.kind === "image" || b.kind === "embed" || b.kind === "table");

  const save = async (publish: boolean) => {
    if (busy) return;
    if (!head.title.trim()) {
      setMessage({ tone: "error", text: "Add a title first." });
      titleInput.current?.focus();
      return;
    }
    if (publish && !head.claim.trim()) {
      setMessage({ tone: "error", text: "Write the claim before publishing — it is the first thing a reader sees." });
      return;
    }
    if (publish && !hasContent) {
      setMessage({ tone: "error", text: "Write something in the body before publishing." });
      editor.current?.focus();
      return;
    }
    // PRD A2, W2: the first publish waits on the tension questions and on a
    // read of every block from Claude's draft. The route refuses it too.
    if (publish && !published) {
      const gate = publishGate(blocks, authoring);
      if (!gateOpen(gate)) {
        setEditLang("en");
        setMessage({ tone: "error", text: gateMessage(gate) });
        if (gate.frame.length) showStep("tension");
        else if (gate.own.length && gate.own[0].startsWith("Your guess")) showStep("guess");
        else if (gate.own.length) toBox();
        else editor.current?.focusBlock(gate.unchecked[0]);
        return;
      }
    }
    if (busyImage) {
      setMessage({ tone: "error", text: "Wait for the photo to finish uploading." });
      return;
    }

    const was = published;
    setBusy(publish ? (was ? "update" : "publish") : was ? "unpublish" : "draft");
    setMessage(null);
    // An Indonesian version needs at least its title; without one the
    // study is English only and nothing Indonesian is kept.
    const idOn = idWritten(idHead, idBlocks);
    if (idOn && !idHead.title.trim()) {
      setEditLang("id");
      setMessage({ tone: "error", text: "Give the Indonesian version a title, or clear it to keep this study English only." });
      setBusy(null);
      return;
    }
    const sendBlocks = withIds(blocks);
    const sendId = withIds(idBlocks);
    if (sendBlocks.some((b, i) => b !== blocks[i])) setBlocks(sendBlocks);
    if (sendId.some((b, i) => b !== idBlocks[i])) setIdBlocks(sendId);
    const sending = snap(head, sendBlocks, idHead, sendId, authoring);
    const res = await fetch("/api/studio/project", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id, ...head, facts: factsOf(head.facts), published: publish, blocks: sendBlocks, authoring,
        translations: idOn
          ? { id: { ...idHead, facts: factsOf(idHead.facts), made: idHead.made.filter((m) => m.label.trim() && m.value.trim()), blocks: sendId } }
          : {},
      }),
    }).catch(() => null);
    const data = await res?.json().catch(() => ({}));
    if (res?.ok) {
      setId(data.id);
      setSlug(data.slug);
      if (data.slug) reloadHistory(data.slug);
      setPublished(publish);
      setSavedAs(sending);
      setSavedHere(true);
      setMessage({
        tone: "done",
        text: publish
          ? was ? "Updated. The site shows this version now." : "Published. It is on the site and in the directory now."
          : was ? "Unpublished. It is a draft again." : "Saved as a draft. Only you can see it.",
      });
      refresh();
    } else {
      setMessage({ tone: "error", text: data?.error ?? "Unable to save. Check the connection and try again." });
      if (typeof data?.block === "number") editor.current?.focusBlock(data.block);
    }
    setBusy(null);
  };

  // A prepared second version of this study, if there is one. Since the PRD
  // (W4) it is offered a paragraph at a time, never as one swap of the whole
  // study: what goes in is marked as Claude's draft and must be read.
  const rewrite = id ? rewriteFor(head.short) : undefined;
  const insertClaude = (list: Block[]) => {
    setEditLang("en");
    const at = editor.current?.insert(list) ?? -1;
    if (at >= 0) setTimeout(() => editor.current?.focusBlock(at), 50);
  };
  // The whole prepared version at once, for a rework that replaces the study
  // (Titanic, Dec 2026). Every block still comes in as Claude's draft, so
  // the "Still to read" count shows what has not been read yet.
  const useAll = () => {
    if (!rewrite) return;
    if (!window.confirm(
      "Replace the whole study in the editor with Claude's version? " +
      (rewrite.lang === "id" ? "It is written in Indonesian and replaces the Indonesian tab too; the site translates it to English. " : "") +
      "Every paragraph comes in marked as Claude's draft. Nothing is saved until you press " +
      (published ? "Update" : "Save") + ". To go back, leave without saving."
    )) return;
    setHead((h) => ({
      ...h,
      title: rewrite.title, kicker: rewrite.kicker, claim: rewrite.claim, method: rewrite.method,
      facts: rewrite.facts.join("\n"), made: rewrite.made, sheets: rewrite.sheets,
      mark: h.mark || rewrite.mark || "",
    }));
    setBlocks(rewrite.blocks.map((b) => ({ ...b, by: "claude" as const, checked: false })));
    if (rewrite.lang === "id") {
      setIdHead(blankIdHead());
      setIdBlocks(emptyBody());
    }
    setEditLang("en");
    setEditorKey((k) => k + 1);
    setMessage({
      tone: "done",
      text: published
        ? "Claude's version is in the editor. The site still shows the old one until you press Update."
        : "Claude's version is in the editor. Nothing is saved yet.",
    });
  };
  const checkAll = () => setBlocks((b) => b.map((x) => (needsCheck(x) ? { ...x, checked: true } : x)));

  // A prepared Indonesian version of this study (projectTranslations.ts),
  // matched by its English title, address or short name. Loading it only
  // fills the Indonesian side of the editor.
  const prepared = id ? preparedTranslationFor({ title: head.title, slug, short: head.short }) : undefined;
  const loadPrepared = () => {
    if (!prepared) return;
    if (idWritten(idHead, idBlocks) && !window.confirm(
      "Replace the Indonesian version in the editor with the prepared translation? Nothing is saved until you press " +
      (published ? "Update" : "Save") + "."
    )) return;
    setIdHead({
      title: prepared.title, kicker: prepared.kicker, claim: prepared.claim, method: prepared.method,
      facts: prepared.facts.join("\n"), made: prepared.made,
    });
    setIdBlocks(prepared.blocks);
    setEditorKey((k) => k + 1);
    setMessage({
      tone: "done",
      text: published
        ? "Translation loaded into the editor. Visitors see it after you press Update."
        : "Translation loaded into the editor. Nothing is saved yet.",
    });
  };
  const copyEnglish = () => {
    if (idWritten(idHead, idBlocks) && !window.confirm("Replace the Indonesian body with a copy of the English one?")) return;
    setIdBlocks(blocks.map((b) => ({ ...b })));
    setIdHead((h) => ({ ...h, made: h.made.length ? h.made : head.made.map((m) => ({ ...m })) }));
    setEditorKey((k) => k + 1);
  };

  const leaveForPreview = useCallback(() => {
    const lang = editLang;
    const h = lang === "id" ? { title: idHead.title, kicker: idHead.kicker, claim: idHead.claim } : head;
    try {
      window.localStorage.setItem(PREVIEW_KEY, JSON.stringify({
        title: h.title, kicker: h.kicker, claim: h.claim, blocks: lang === "id" ? idBlocks : blocks, lang,
      }));
      return true;
    } catch {
      setMessage({ tone: "error", text: "This browser would not hold the preview. Try again after saving." });
      return false;
    }
  }, [editLang, head, idHead, blocks, idBlocks]);
  const openPreview = (size: "phone" | "wide") => { if (leaveForPreview()) setPreview(size); };
  // While it is open, the preview follows the writing.
  useEffect(() => { if (preview) leaveForPreview(); }, [preview, leaveForPreview]);

  const steps = stepsFor({ blocks, authoring, published, hasDraft: Boolean(rewrite), dirty });
  /** Steps still open that matter for this study, for the button's count. */
  const toDo = steps.filter((st) => !st.done && !st.optional && st.key !== "finish").length;
  const checks = (
          <div className="space-y-6">
            <StudySteps
              step={step}
              setStep={setStep}
              steps={steps}
              blocks={blocks}
              authoring={authoring}
              setAuthoring={setAuthoring}
              setNote={setNote}
              published={published}
              dirty={dirty}
              rewrite={rewrite}
              onInsert={insertClaude}
              onUseHead={(k, v) => set(k, v)}
              onUseAll={useAll}
              onGo={goBlock}
              onCheckAll={checkAll}
              onBox={toBox}
              onPreview={() => openPreview("phone")}
            />
            <BeforeLive
              blocks={blocks}
              authoring={authoring}
              set={setNote}
              live={published}
              onGo={goBlock}
              onCheckAll={checkAll}
              onStep={showStep}
            />
            <Roles />
          </div>
        );

  const setMade = (i: number, p: Partial<MadeRow>) =>
    set("made", head.made.map((m, k) => (k === i ? { ...m, ...p } : m)));

  return (
    <>
      <RoomHeader room="projects" action={<DraftImport onDone={refresh} />} />
      <TwoPane
        label="Your projects"
        list={
          <ItemList
            noun="project"
            items={projects?.map((p) => ({ ...p, find: `${p.short} ${p.kicker} ${p.claim} ${p.method}` })) ?? null}
            tracks={TRACK_OPTIONS.map((o) => ({ value: o.value, label: o.label.split(" — ")[0] }))}
            error={listError}
            openId={id}
            openingId={openingId}
            draftTitle={head.title}
            onOpen={open}
            onNew={blank}
          />
        }
      >
        {/* Stays under the bar while writing, so the language, the details
            and the checks are one tap away at any point in a long study. */}
        <div className="sticky top-12 z-20 -mx-6 px-6 lg:mx-0 lg:px-0 mb-4 py-2 flex items-center gap-2 bg-bg">
          <div role="tablist" aria-label="Language of the study" className="inline-flex rounded-lg border border-border p-0.5 gap-0.5">
            {(["en", "id"] as const).map((l) => (
              <button key={l} type="button" role="tab" aria-selected={editLang === l} onClick={() => setEditLang(l)}
                className={`min-h-9 px-2.5 rounded-md whitespace-nowrap text-[13px] transition-colors duration-200 ${editLang === l ? "bg-bg-muted text-fg font-medium" : "text-fg-muted hover:text-fg"}`}>
                {l === "en" ? "EN" : idWritten(idHead, idBlocks) ? "ID" : (
                  <>ID<span className="sr-only">, empty</span><span aria-hidden="true" title="No Indonesian version yet"
                    className="ml-1 inline-block w-1.5 h-1.5 rounded-full border border-fg-muted align-middle" /></>
                )}
              </button>
            ))}
          </div>
          {editLang === "en" && (
            <span className="ml-auto flex items-center gap-0.5">
              <button type="button" onClick={() => setDetailsOpen(true)}
                className="min-h-10 px-2.5 rounded-md whitespace-nowrap text-[13px] text-fg-body hover:text-fg hover:bg-bg-muted">
                Details
              </button>
              {!wide && (
                <button type="button" onClick={() => setChecksOpen(true)}
                  className="min-h-10 px-3 rounded-full border border-border whitespace-nowrap text-[13px] text-fg hover:border-border-strong">
                  Before publish{toDo ? <span className="ml-1.5 tabular-nums text-fg-muted">· {toDo}</span> : <span aria-hidden="true" className="ml-1.5">✓</span>}
                </button>
              )}
            </span>
          )}
        </div>

        {(editLang === "en" ? blocks : idBlocks).some(rewritable) && (
          <div className="mb-5">
            <Button onClick={() => setDarkroom(true)}>Rewrite in the darkroom</Button>
          </div>
        )}
        {darkroom && (
          <RewriteRoom
            blocks={editLang === "en" ? blocks : idBlocks}
            setBlocks={editLang === "en" ? setBlocks : setIdBlocks}
            onClose={() => setDarkroom(false)}
          />
        )}

        {editLang === "id" && (
          <TranslationEditor
            head={idHead}
            setHead={setIdHead}
            blocks={idBlocks}
            setBlocks={setIdBlocks}
            editorKey={editorKey}
            editor={idEditor}
            onSave={() => save(published)}
            onBusyImage={setBusyImage}
            onCopyEnglish={copyEnglish}
            prepared={Boolean(prepared)}
            onLoadPrepared={loadPrepared}
          />
        )}

        {editLang === "en" && (
        <div className={wide ? "grid grid-cols-[minmax(0,1fr)_22rem] gap-10 items-start" : ""}>
          <article className="studio-doc min-w-0 max-w-[38rem]">
            <input value={head.kicker} onChange={(e) => set("kicker", e.target.value)} aria-label="Kicker, the small line above the title"
              placeholder="Kicker · Data · Dec 2026"
              className="block w-full bg-transparent border-0 p-0 text-[16px] sm:text-[13px] leading-[1.6] tracking-normal text-fg-muted placeholder:text-fg-muted/60 focus:outline-none" />
            <AutoText ref={titleInput} value={head.title} onChange={(e) => set("title", e.target.value)} aria-label="Title"
              placeholder="Title: what you found, as a sentence"
              className="mt-2 text-[28px] leading-[1.2] font-semibold tracking-[-0.025em] text-fg" />
            <AutoText value={head.claim} onChange={(e) => set("claim", e.target.value)} aria-label="Claim"
              placeholder="The claim: the answer in one or two sentences, before any of the working"
              className="mt-3 text-[18px] leading-[1.55] tracking-normal text-fg-body" />
            <hr className="my-7 border-0 border-t border-border" />
            <BlockEditor
              key={editorKey}
              ref={editor}
              blocks={blocks}
              setBlocks={setBlocks}
              kinds={PROJECT_KINDS}
              captions
              label="The study"
              placeholder="Start with the question. Type # for a section, / for a chart or a number."
              onSave={() => save(published)}
              onBusyImage={setBusyImage}
              origins
            />
          </article>
          {wide && (
            <aside aria-label="Before publish" className="sticky top-[7.5rem] max-h-[calc(100dvh-8.5rem)] overflow-y-auto pr-1">
              {checks}
            </aside>
          )}
        </div>
        )}

        <Panel open={editLang === "en" && checksOpen && !wide} onClose={() => setChecksOpen(false)} title="Before publish" wide>
          {checks}
        </Panel>

        <Panel open={editLang === "en" && detailsOpen} onClose={() => setDetailsOpen(false)} title="Details" wide>
          <div className="space-y-5">
          <Field label="Facts" hint="One per line — year, place, method. Shown as a row under the title">
            <textarea value={head.facts} onChange={(e) => set("facts", e.target.value)} rows={3}
              placeholder={"2026\nBintaro, 22 kelurahan\nPython · GeoPandas"} className={growTextareaClass} />
          </Field>

          <fieldset className="min-w-0 space-y-2">
            <legend className={labelClass}>Made from</legend>
            <p className={hintClass}>What the work stands on: the data, the tools, the method.</p>
            {head.made.map((m, i) => (
              <div key={i} className="grid grid-cols-[minmax(0,5.5rem)_minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,8rem)_minmax(0,1fr)_auto] gap-2 items-center">
                <input aria-label={`Row ${i + 1} label`} value={m.label} onChange={(e) => setMade(i, { label: e.target.value })}
                  placeholder="Data" className={inputClass} />
                <div className="min-w-0">
                  <input aria-label={`Row ${i + 1} value`} value={m.value} onChange={(e) => setMade(i, { value: e.target.value })}
                    placeholder={i === 0 ? "BPS 2024, OpenStreetMap" : ""} className={inputClass} />
                  {oldRole(m) && (
                    <p className={`${hintClass} mt-1`}>
                      This says you wrote it all.{" "}
                      <button type="button" className="underline underline-offset-2 text-fg"
                        onClick={() => setMade(i, { value: HONEST_ROLE[roleLang(m.label) ?? "en"] })}>
                        Use the honest line
                      </button>
                    </p>
                  )}
                </div>
                <button type="button" onClick={() => set("made", head.made.filter((_, k) => k !== i))}
                  aria-label={`Remove row ${i + 1}`}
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
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Short name" hint="One or two words, for the home page list">
              <input value={head.short} onChange={(e) => set("short", e.target.value)} maxLength={24} className={inputClass} />
            </Field>
            <Field label="Shelf" hint="Which section of the home page">
              <select value={head.track} onChange={(e) => set("track", e.target.value as Track)} className={inputClass}>
                {TRACK_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Method line" hint="Under the name in the directory — “Isochrone · drive-time bands against population”">
            <input value={head.method} onChange={(e) => set("method", e.target.value)} className={inputClass} />
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Order" hint="Lower comes first on its shelf">
              <input type="number" value={head.sort} onChange={(e) => set("sort", Number(e.target.value) || 0)}
                className={inputClass} />
            </Field>
            <label className="flex items-center gap-3 sm:pt-7">
              <input type="checkbox" checked={head.featured} onChange={(e) => set("featured", e.target.checked)}
                className="w-5 h-5 accent-[var(--fg)]" />
              <span className="text-[13px] text-fg">Featured — first on its shelf</span>
            </label>
          </div>

          <Field label="Opens" hint="Leave empty to open this study at /work/p/…; or a hand-written page, e.g. /work/padel">
            <input value={head.href} onChange={(e) => set("href", e.target.value.trim())}
              placeholder="/work/…" className={`${inputClass} font-mono`} />
          </Field>

          <fieldset className="min-w-0 space-y-4 rounded-lg border border-border p-4">
            <legend className={`${labelClass} px-1`}>Card pictures</legend>
            <AssetPicker square label="Icon" hint="The logo or app icon beside the title"
              value={head.mark} onChange={(v) => set("mark", v)} />
            {[0, 1, 2].map((k) => (
              <AssetPicker key={k}
                label={`Folder sheet ${k + 1}`}
                hint={k === 0 ? "Mockups, screens, a map — the last one sits on top" : undefined}
                value={head.sheets[k]?.src ?? ""}
                onChange={(v) => {
                  const next = [...head.sheets];
                  if (v) next[k] = { src: v, alt: next[k]?.alt || head.title };
                  else next.splice(k, 1);
                  set("sheets", next.filter(Boolean));
                }} />
            ))}
            <AssetPicker label="Index backdrop" hint="Behind the name in the dark index; the first sheet if empty"
              value={head.backdrop} onChange={(v) => set("backdrop", v)} />
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_200px]">
            <Field label="Link" hint="Optional — the live app, notebook or repo (https)">
              <input value={head.link} onChange={(e) => set("link", e.target.value.trim())} inputMode="url"
                placeholder="https://…" className={`${inputClass} font-mono`} />
            </Field>
            <Field label="Date">
              <input type="date" value={head.date} onChange={(e) => set("date", e.target.value)} className={inputClass} />
            </Field>
          </div>

            <div className="space-y-3 border-t border-border pt-5">
              <p className={labelClass}>Tools</p>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => { setDetailsOpen(false); openPreview("wide"); }}>Preview on a computer</Button>
                {slug && <Button onClick={() => { setDetailsOpen(false); moveFromCode(); }}>Move code pieces into blocks</Button>}
              </div>
              <Interview onInsert={(list) => {
                const at = editor.current?.insert(list.map((b) => ({ ...b })));
                if (typeof at === "number") requestAnimationFrame(() => editor.current?.focusBlock(at));
              }} />
              <p className={hintClass}>
                Every heading starts a numbered section. Keys, passwords and private repo links are refused on
                publish, so keep them out of the study.
              </p>
            </div>
            <Versions history={history} blocks={blocks} onRestore={(v) => { restore(v); setDetailsOpen(false); }} />
          </div>
        </Panel>

        {preview && (
          <div role="dialog" aria-modal="true" aria-label="See as reader"
            className="fixed inset-0 z-[80] bg-black/50 flex flex-col items-center p-3 sm:p-6"
            onKeyDown={(e) => { if (e.key === "Escape") setPreview(null); }}>
            <div className="flex w-full max-w-[1200px] items-center justify-between gap-2 mb-2">
              <span className="text-[13px] text-white">As a reader sees it · {preview === "phone" ? "phone, 390px" : "computer"} · not saved, not published</span>
              <span className="flex gap-2">
                <button type="button" onClick={() => setPreview(preview === "phone" ? "wide" : "phone")}
                  className="min-h-10 rounded-md bg-white/15 px-3 text-[13px] text-white hover:bg-white/25">
                  {preview === "phone" ? "Computer" : "Phone"}
                </button>
                <button type="button" autoFocus onClick={() => setPreview(null)}
                  className="min-h-10 rounded-md bg-white px-3 text-[13px] text-black">Close</button>
              </span>
            </div>
            <iframe src="/studio/preview" title="The study as a reader sees it"
              className={`flex-1 rounded-lg bg-white border-0 ${preview === "phone" ? "w-[390px] max-w-full" : "w-full max-w-[1200px]"}`} />
          </div>
        )}

        <ActionBar
          published={published}
          dirty={dirty}
          saved={savedHere}
          busy={busy}
          live={slug ? `/work/p/${slug}` : undefined}
          message={message}
          onDraft={() => save(false)}
          onPublish={() => save(true)}
          onUnpublish={() => save(false)}
          onPreview={() => openPreview("phone")}
          compact
        />
      </TwoPane>
    </>
  );
}

/** A borderless text box that grows with its text: the title and the claim,
 *  written in the page's own type rather than in form fields. */
const AutoText = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function AutoText(
  { className = "", value, ...rest },
  ref,
) {
  const own = useRef<HTMLTextAreaElement | null>(null);
  useLayoutEffect(() => {
    const el = own.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight}px`;
  }, [value]);
  return (
    <textarea
      {...rest}
      value={value}
      rows={1}
      ref={(el) => {
        own.current = el;
        if (typeof ref === "function") ref(el);
        else if (ref) ref.current = el;
      }}
      className={`block w-full bg-transparent border-0 p-0 resize-none overflow-hidden focus:outline-none placeholder:text-fg-muted/60 ${className}`}
    />
  );
});

/** True from 80rem, where the checks sit beside the text instead of in a sheet. */
function useWide() {
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 80rem)");
    const f = () => setWide(mq.matches);
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);
  return wide;
}
