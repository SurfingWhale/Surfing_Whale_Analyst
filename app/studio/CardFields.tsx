// app/studio/CardFields.tsx
//
// The parallax card's sheet (17 Dec 2026): find a free archive photo, make
// the card from it, and tune how it looks. Picking a photo fills the credit
// and the licence from the archive; the card is never saved without them
// (app/lib/reading/cards.ts). Every look has a default, so a picked photo is
// a finished card, and Shuffle tries another set of looks.
"use client";

import { useRef, useState } from "react";
import type { Block, CardCredit, ParallaxSpec } from "@/app/lib/writing";
import { PALETTES } from "@/app/lib/openers/types";
import { CARD_CLIPS, CARD_DEFAULTS, CARD_SHAPES, PALETTE_NAMES, openLicense, shuffled } from "@/app/lib/reading/cards";
import { ParallaxCard } from "@/app/components/reading/ParallaxCard";
import { Button, Field, hintClass, inputClass, labelClass } from "./ui";
import { searchOpenImages, sendCardImage, takeOpenImage, type OpenImage } from "./openImages";

const IDEAS = ["factory 1920s", "Olympic Games 1908", "typist office", "steamship", "bicycle race", "coffee harvest"];

const SHAPE_LABEL: Record<(typeof CARD_SHAPES)[number], string> = {
  sun: "Sun", circle: "Circle", arch: "Arch", bars: "Bars", stripe: "Stripe", none: "None",
};
const CLIP_LABEL: Record<(typeof CARD_CLIPS)[number], string> = { arch: "Arch", circle: "Circle", square: "Square" };

/** A label over a row of buttons. Not a <label>: a label around buttons
 *  would press the first one when its words are tapped. */
function Group({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div role="group" aria-label={label}>
      <span className="flex items-baseline justify-between gap-3 mb-1.5">
        <span className={labelClass}>{label}</span>
        {hint && <span className={hintClass}>{hint}</span>}
      </span>
      {children}
    </div>
  );
}

function Chips<T extends string>({ value, all, label, onPick }: { value: T; all: readonly T[]; label: (v: T) => string; onPick: (v: T) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {all.map((v) => (
        <button key={v} type="button" onClick={() => onPick(v)} aria-pressed={v === value}
          className={`h-9 sm:h-8 px-3 rounded-full border text-[13px] sm:text-[12px] transition-colors duration-200 ${
            v === value ? "border-fg bg-fg text-bg" : "border-border text-fg-body hover:border-border-strong hover:text-fg"
          }`}>
          {label(v)}
        </button>
      ))}
    </div>
  );
}

export function CardFields({
  block,
  write,
  patch,
}: {
  block: Block;
  write: (p: Partial<Block>) => void;
  patch: (p: Partial<Block>) => void;
}) {
  const card: ParallaxSpec = { ...CARD_DEFAULTS, ...block.card };
  const credit: CardCredit = card.credit ?? { author: "", license: "", source: "" };
  const [browsing, setBrowsing] = useState(!block.url);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<OpenImage[] | null>(null);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const cutInput = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLDivElement>(null);

  const look = (p: Partial<ParallaxSpec>) => patch({ card: { ...card, ...p } });
  const setCredit = (p: Partial<CardCredit>) => patch({ card: { ...card, credit: { ...credit, ...p } } });

  const search = async (query = q) => {
    if (!query.trim()) return;
    setQ(query);
    setBusy("search");
    setNote(null);
    const { images, failed } = await searchOpenImages(query);
    setResults(images);
    setBusy(null);
    if (failed.length === 2) setNote("Neither archive answered. Check the connection and try again.");
    else if (failed.length) setNote(`${failed[0]} did not answer, so these are from the other archive only.`);
    else if (!images.length) setNote("Nothing free to use came back. Try fewer or plainer words, in English.");
  };

  const use = async (img: OpenImage) => {
    setBusy(img.key);
    setNote(null);
    try {
      const shot = await takeOpenImage(img);
      write({
        url: shot.url, width: shot.width, height: shot.height,
        text: block.text || img.title.slice(0, 300),
        card: { ...card, credit: img.credit, ...(img.credit.year ? { tag: img.credit.year } : {}), cut: undefined },
      });
      setBrowsing(false);
      // Show the finished card, not the bottom of the old results list.
      requestAnimationFrame(() => root.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
    } catch (err) {
      setNote(err instanceof Error ? err.message : "Could not copy that photo.");
    }
    setBusy(null);
  };

  const addCut = async (files: FileList | null) => {
    const file = files?.[0];
    if (!file) return;
    setBusy("cut");
    setNote(null);
    try {
      const shot = await sendCardImage(file, true);
      look({ cut: { url: shot.url, width: shot.width, height: shot.height } });
    } catch (err) {
      setNote(err instanceof Error ? err.message : "Could not add that cut-out.");
    }
    setBusy(null);
  };

  const licenceOk = Boolean(openLicense(credit.license));
  const sourceOk = /^https:\/\//.test(credit.source);
  const [fx, fy] = (card.pos ?? "50% 35%").split(" ").map((v) => parseInt(v, 10));

  return (
    <div ref={root} className="space-y-5 scroll-mt-4">
      {block.url && !browsing && (
        <>
          <ParallaxCard block={{ ...block, card }} compact still />
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" onClick={() => look(shuffled(card))}>Shuffle the look</Button>
            <Button onClick={() => setBrowsing(true)}>Pick another photo</Button>
          </div>
        </>
      )}

      {browsing && (
        <section className="space-y-3" aria-label="Free archive photos">
          <p className={hintClass}>
            Public domain and openly licensed photos from Wikimedia Commons and Openverse (Smithsonian, the Met, Flickr Commons and more). The credit and licence fill in from the archive.
          </p>
          <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); search(); }}>
            <label className="sr-only" htmlFor="card-search">Search free archive photos</label>
            <input id="card-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, in English: mechanic 1920"
              enterKeyHint="search" className={inputClass} />
            <Button type="submit" disabled={busy === "search" || !q.trim()}>{busy === "search" ? "…" : "Search"}</Button>
          </form>
          {!results && (
            <div className="flex flex-wrap gap-1.5">
              {IDEAS.map((idea) => (
                <button key={idea} type="button" onClick={() => search(idea)}
                  className="h-8 px-3 rounded-full border border-border text-[12px] text-fg-body hover:text-fg hover:border-border-strong">
                  {idea}
                </button>
              ))}
            </div>
          )}
          {results && results.length > 0 && (
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {results.map((img) => (
                <li key={img.key}>
                  <button type="button" onClick={() => use(img)} disabled={Boolean(busy)}
                    className="group block w-full text-left rounded-md overflow-hidden border border-border hover:border-fg focus-visible:border-fg disabled:opacity-60">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img.thumb} alt={img.title} loading="lazy" referrerPolicy="no-referrer"
                      className="block w-full aspect-[4/3] object-cover bg-bg-muted grayscale group-hover:grayscale-0 transition-[filter] duration-300" />
                    <span className="block px-2 py-1.5">
                      <span className="block truncate text-[12px] text-fg">{busy === img.key ? "Copying…" : img.title}</span>
                      <span className="block truncate font-mono text-[10px] text-fg-muted">
                        {img.credit.license}{img.credit.year ? ` · ${img.credit.year}` : ""} · {img.credit.via?.replace(/^Openverse \((.+)\)$/, "$1")}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {block.url && <Button variant="quiet" onClick={() => setBrowsing(false)}>Keep the current photo</Button>}
        </section>
      )}
      {note && <p role="status" className="text-[13px] leading-[1.6] text-fg">{note}</p>}

      {block.url && !browsing && (
        <>
          <fieldset className="space-y-3">
            <legend className="text-[13px] font-medium text-fg mb-2">Look</legend>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Colours">
              {PALETTE_NAMES.map((name) => {
                const p = PALETTES[name];
                return (
                  <button key={name} type="button" onClick={() => look({ palette: name })} aria-pressed={card.palette === name}
                    aria-label={`Colours: ${name}`} title={name}
                    className={`h-9 w-9 rounded-full border-2 grid place-items-center ${card.palette === name ? "border-fg" : "border-transparent"}`}>
                    <span className="h-7 w-7 rounded-full overflow-hidden grid grid-cols-2" style={{ background: p.paper }}>
                      <span style={{ background: p.accent }} />
                      <span style={{ background: p.ink }} />
                    </span>
                  </button>
                );
              })}
            </div>
            <Group label="Shape behind">
              <Chips value={card.shape ?? "sun"} all={CARD_SHAPES} label={(v) => SHAPE_LABEL[v]} onPick={(shape) => look({ shape })} />
            </Group>
            <Group label="Subject stands">
              <Chips value={card.side ?? "left"} all={["left", "center", "right"] as const} label={(v) => v[0].toUpperCase() + v.slice(1)} onPick={(side) => look({ side })} />
            </Group>
            {!card.cut && (
              <Group label="Clipping" hint="A paper clipping of the same photo">
                <Chips value={card.clip ?? "arch"} all={CARD_CLIPS} label={(v) => CLIP_LABEL[v]} onPick={(clip) => look({ clip })} />
              </Group>
            )}
            <div className="grid grid-cols-2 gap-3">
              <Field label="Clipping shows" hint="Left to right">
                <input type="range" min={0} max={100} value={Number.isFinite(fx) ? fx : 50}
                  onChange={(e) => look({ pos: `${e.target.value}% ${Number.isFinite(fy) ? fy : 35}%` })} className="w-full accent-[var(--fg)]" />
              </Field>
              <Field label={"\u00a0"} hint="Top to bottom">
                <input type="range" min={0} max={100} value={Number.isFinite(fy) ? fy : 35}
                  onChange={(e) => look({ pos: `${Number.isFinite(fx) ? fx : 50}% ${e.target.value}%` })} className="w-full accent-[var(--fg)]" />
              </Field>
            </div>
            <Field label="Tape tag" hint="Digits only, like a year. Empty for none">
              <input value={card.tag ?? ""} onChange={(e) => look({ tag: e.target.value.replace(/[^0-9\-–/. ]/g, "").slice(0, 12) || undefined })}
                inputMode="numeric" className={inputClass} />
            </Field>
          </fieldset>

          <fieldset className="space-y-2">
            <legend className="text-[13px] font-medium text-fg mb-1">Cut-out</legend>
            <p className={hintClass}>
              Optional. A PNG of the subject with a see-through background (on an iPhone, hold the subject in Photos and copy or share it). Without one, the subject is a paper clipping.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => cutInput.current?.click()} disabled={busy === "cut"}>{busy === "cut" ? "Adding…" : card.cut ? "Replace cut-out" : "Add a cut-out"}</Button>
              {card.cut && <Button variant="quiet" onClick={() => look({ cut: undefined })}>Use the clipping</Button>}
            </div>
            <input ref={cutInput} type="file" accept="image/png,image/webp" hidden onChange={(e) => { addCut(e.target.files); e.target.value = ""; }} />
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-[13px] font-medium text-fg mb-1">Credit</legend>
            <p className={hintClass}>Shown under the card. Filled from the archive; correct it if the archive has it wrong.</p>
            <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_7rem]">
              <Field label="Photographer or maker">
                <input value={credit.author} onChange={(e) => setCredit({ author: e.target.value })} className={inputClass} />
              </Field>
              <Field label="Year">
                <input value={credit.year ?? ""} onChange={(e) => setCredit({ year: e.target.value || undefined })} inputMode="numeric" className={inputClass} />
              </Field>
            </div>
            <Field label="Licence" hint={licenceOk ? undefined : "Public domain, CC0, CC BY or CC BY-SA only"}>
              <input value={credit.license} onChange={(e) => setCredit({ license: e.target.value })} className={`${inputClass} ${licenceOk ? "" : "border-fg"}`} />
            </Field>
            <Field label="Source page" hint={sourceOk ? undefined : "The photo's page at the archive, https"}>
              <input value={credit.source} onChange={(e) => setCredit({ source: e.target.value.trim() })} inputMode="url" className={`${inputClass} font-mono`} />
            </Field>
            <Field label="Found through" hint="Wikimedia Commons, Openverse (…)">
              <input value={credit.via ?? ""} onChange={(e) => setCredit({ via: e.target.value || undefined })} className={inputClass} />
            </Field>
            {(!licenceOk || !sourceOk) && (
              <p className="text-[13px] text-fg">The card is left off the page until it has an open licence and a source page.</p>
            )}
          </fieldset>

          <fieldset className="space-y-3">
            <legend className="text-[13px] font-medium text-fg mb-1">Words</legend>
            <Field label="Alt text" hint="What the photo shows, read aloud in its place">
              <input value={block.text} onChange={(e) => write({ text: e.target.value })} className={inputClass} />
            </Field>
            <Field label="Caption" hint="Optional. One line above the credit">
              <input value={block.caption ?? ""} onChange={(e) => write({ caption: e.target.value || undefined })} className={inputClass} />
            </Field>
          </fieldset>
        </>
      )}
    </div>
  );
}
