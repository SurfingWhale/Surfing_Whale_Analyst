// app/components/PhoneShelf.tsx
//
// The case studies on a phone, laid out like a magazine's front page rather
// than a filing cabinet. Wide screens keep the folders (FolderRail); this is
// rendered only below 640px.
//
// WHY NOT FOLDERS ON A PHONE. A folder needs about 300px to read: the sheets
// fan up above a flap that carries the title. Two to a row on a 390px screen
// left each folder 165px wide, so titles sat on top of the pictures and the
// one-line method wrapped into five or six letter-spaced lines. One to a row
// was 2,700px of page with one study per screen. Either way the section read
// as a library catalogue: the same box, over and over.
//
// WHAT AN EDITORIAL FRONT PAGE DOES INSTEAD. One story is given the room: its
// picture full width, its headline large. The rest sit in a row you swipe,
// picture above the title, never under it, each with one line saying what it
// is. Topic chips at the top cut across the tracks, because a reader arrives
// wanting "the sport ones" more often than "the data analysis ones".
"use client";

import Link from "next/link";
import { useMemo, useRef, useState, type ReactNode } from "react";
import type { ShelfCard } from "@/app/lib/shelf";
import { useLang } from "./useLang";
import { thumb } from "@/app/lib/thumb";
import { AppFolders } from "./AppFolders";

type Lang = "en" | "id";

/** A topic is a set of words in a study's title or method. Kept here, in one
 *  list, so a new study lands under the right chip without a database
 *  column. A study can sit under several topics, or none (it still shows
 *  under "All"). */
const TOPICS: { key: string; en: string; id: string; test: (c: ShelfCard) => boolean }[] = [
  {
    key: "sport", en: "Sport", id: "Olahraga",
    test: (c) => /padel|marathon|olymp|runn|sport|court|lari|sepatu|hoka|olahraga|timnas|penalti|stadion|kandang|liga|\bf1\b|formula|sepak ?bola|piala|football|soccer/i.test(text(c)),
  },
  {
    key: "life", en: "Life & wellness", id: "Hidup & wellness",
    test: (c) => /life|healthy|happiness|achievement|waiting|wellness|burnout|titanic|lifeboat|babies|wedding|commute|hidup/i.test(text(c)),
  },
  {
    key: "city", en: "Cities & maps", id: "Kota & peta",
    test: (c) => /\bmap|peta|isochrone|kelurahan|coffee|city|kota|leaflet|folium|los angeles|jabodetabek|bintaro|commute|konbini|indomaret|motorbike/i.test(text(c)),
  },
  {
    key: "money", en: "Money", id: "Uang",
    test: (c) => /rupiah|price|wage|ledger|money|harga|buying|\bgdp|economy|finance|keuangan|buku besar|revenue|laporan/i.test(text(c)),
  },
  {
    key: "energy", en: "Energy & climate", id: "Energi & iklim",
    test: (c) => /electric|emission|power plant|energy|carbon|climate/i.test(text(c)),
  },
  {
    key: "apps", en: "Apps", id: "Aplikasi",
    test: (c) => c.track === "apps",
  },
];

function text(c: ShelfCard) {
  return `${c.title} ${c.method} ${c.short ?? ""}`;
}

/** The method line, cut at its first " · " or comma run so it fits one line:
 *  "Gap analysis · 140 courts against BPS population" → kept whole by the
 *  clamp; the full line is on the study's own page. */
function oneLine(method: string) {
  return method.replace(/\s+/g, " ").trim();
}

/** The picture a card leads with. A study's own pictures win; the drawn ones
 *  (the padel isochrone, the finance sheets) stand in where none is set. The
 *  drawn set is painted in pile order, last on top, so its last is the face. */
function cover(c: ShelfCard, builtIn?: { art?: ReactNode; src?: string }[]) {
  if (c.sheets[0]?.src) return { src: c.sheets[0].src, alt: c.sheets[0].alt || c.title };
  if (builtIn?.length) {
    const top = builtIn[builtIn.length - 1];
    return { art: top.art, src: top.src, alt: c.title };
  }
  if (c.backdrop) return { src: c.backdrop, alt: c.title };
  return null;
}

function Picture({
  card,
  builtIn,
  className,
  width = 640,
}: {
  card: ShelfCard;
  builtIn?: { art?: ReactNode; src?: string }[];
  className: string;
  width?: 640 | 828;
}) {
  const pic = cover(card, builtIn);
  return (
    <div
      className={`relative overflow-hidden rounded-xl border border-border ${
        pic?.src && !pic.art && isChart(pic.src) ? "bg-white" : "bg-bg-muted"
      } ${className}`}
    >
      {pic?.art ? (
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 [&_svg]:!w-full [&_svg]:!h-auto">{pic.art}</div>
      ) : pic?.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={thumb(pic.src, width)}
          alt={pic.alt}
          loading="lazy"
          decoding="async"
          className={`absolute inset-0 w-full h-full ${
            isChart(pic.src) ? "object-contain p-1.5" : "object-cover object-top"
          }`}
        />
      ) : (
        // No picture yet: the study's short name, set large, so the card still
        // has a face instead of a grey box.
        <div className="absolute inset-0 flex items-end p-4 bg-[linear-gradient(140deg,var(--bg-muted),var(--bg-subtle))]">
          <span className="font-display text-[28px] leading-none uppercase text-fg/80">
            {card.short ?? card.title.split(/[:—–]/)[0]}
          </span>
        </div>
      )}
    </div>
  );
}

/** A chart is drawn on white with its own margins: shown whole, on white,
 *  rather than cropped to fill the frame like a photograph or a map. */
const isChart = (src: string) => /\.png(\?|$)/i.test(src);

/** The lead study's pictures, side by side, swiped one at a time. Only the
 *  slide in view and its neighbours carry an <img>: the rest are empty
 *  frames, so a study with five charts costs three pictures, never five. */
function Gallery({ card, lang }: { card: ShelfCard; lang: Lang }) {
  const pics = card.gallery ?? [];
  const [at, setAt] = useState(0);
  const ref = useRef<HTMLUListElement>(null);
  const onScroll = () => {
    const el = ref.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== at) setAt(i);
  };
  return (
    <div className="relative" data-shelf-gallery>
      <ul
        ref={ref}
        onScroll={onScroll}
        aria-label={lang === "id" ? `${pics.length} gambar dari studi ini` : `${pics.length} pictures from this study`}
        className="-mx-6 flex overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {pics.map((p, i) => (
          <li key={p.src} className="shrink-0 w-full snap-center px-6">
            <Link
              href={card.href}
              className={`relative block aspect-[16/11] overflow-hidden rounded-xl border border-border ${
                isChart(p.src) ? "bg-white" : "bg-bg-muted"
              }`}
            >
              {Math.abs(i - at) <= 1 && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={thumb(p.src, 828)}
                  alt={p.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  className={`absolute inset-0 w-full h-full ${
                    isChart(p.src) ? "object-contain p-2" : "object-cover object-top"
                  }`}
                />
              )}
            </Link>
          </li>
        ))}
      </ul>
      <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-black/65 px-2.5 py-1 text-[11px] font-mono tabular-nums text-white">
        {at + 1} / {pics.length}
      </span>
      <div className="mt-3 flex justify-center gap-1.5" aria-hidden="true">
        {pics.map((p, i) => (
          <span
            key={p.src}
            className={`h-1.5 rounded-full transition-all ${i === at ? "w-5 bg-fg" : "w-1.5 bg-border-strong"}`}
          />
        ))}
      </div>
    </div>
  );
}

function Featured({ card, builtIn, lang }: { card: ShelfCard; builtIn?: { art?: ReactNode; src?: string }[]; lang: Lang }) {
  const many = (card.gallery?.length ?? 0) > 1;
  return (
    <div data-shelf-featured>
      {many ? (
        <Gallery card={card} lang={lang} />
      ) : (
        <Link href={card.href} className="block">
          <Picture card={card} builtIn={builtIn} className="aspect-[16/11]" width={828} />
        </Link>
      )}
      <Link href={card.href} className="group block">
        <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-fg-label">
          {lang === "id" ? "Studi pilihan" : "Featured study"}
          {card.year ? <span className="text-fg-muted"> · ’{card.year}</span> : null}
          {many ? (
            <span className="text-fg-muted">
              {" "}· {card.gallery!.length} {lang === "id" ? "gambar, geser" : "pictures, swipe"}
            </span>
          ) : null}
        </p>
        <h3 className="mt-2 font-serif text-[26px] leading-[1.15] text-fg text-balance">
          {card.title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.5] text-fg-secondary line-clamp-2">{oneLine(card.method)}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-fg underline underline-offset-4 decoration-border-strong group-active:decoration-fg">
          {lang === "id" ? "Baca studinya" : "Read the study"} <span aria-hidden="true">→</span>
        </span>
      </Link>
    </div>
  );
}

function Card({ card, builtIn, lang }: { card: ShelfCard; builtIn?: { art?: ReactNode; src?: string }[]; lang: Lang }) {
  return (
    <Link href={card.href} data-shelf-card className="block">
      <div className="relative">
        <Picture card={card} builtIn={builtIn} className="aspect-[4/3]" />
        {(card.gallery?.length ?? 0) > 1 && (
          <span className="absolute left-2 bottom-2 rounded-full bg-black/65 px-2 py-0.5 text-[10.5px] font-mono tabular-nums text-white">
            {card.gallery!.length} {lang === "id" ? "gambar" : "pictures"}
          </span>
        )}
      </div>
      <h4 className="mt-3 text-[15px] font-semibold leading-[1.3] text-fg line-clamp-2">{card.title}</h4>
      <p className="mt-1 text-[12.5px] leading-[1.45] text-fg-muted line-clamp-1">{oneLine(card.method)}</p>
    </Link>
  );
}

export function PhoneShelf({
  groups,
  builtIn,
}: {
  groups: { track: string; label: string; cards: ShelfCard[] }[];
  /** Drawn pictures for studies that have none set in the studio, by href. */
  builtIn: Record<string, { art?: ReactNode; src?: string }[]>;
}) {
  const lang = useLang() as Lang;
  const [topic, setTopic] = useState("all");

  const all = useMemo(() => groups.flatMap((g) => g.cards), [groups]);
  const topics = useMemo(() => TOPICS.filter((t) => all.some(t.test)), [all]);
  const test = TOPICS.find((t) => t.key === topic)?.test;

  const shown = groups
    .map((g) => ({ ...g, cards: test ? g.cards.filter(test) : g.cards }))
    .filter((g) => g.cards.length > 0);

  const trackName = (label: string) =>
    lang === "id"
      ? ({ "Data analysis": "Analisis data", Apps: "Aplikasi", "Early work": "Karya awal" } as Record<string, string>)[label] ?? label
      : label;

  return (
    <div className="sm:hidden" data-phone-shelf>
      <div
        role="tablist"
        aria-label={lang === "id" ? "Topik" : "Topics"}
        className="-mx-6 px-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {[{ key: "all", en: "All", id: "Semua" }, ...topics].map((t) => {
          const on = t.key === topic;
          return (
            <button
              key={t.key}
              type="button"
              role="tab"
              aria-selected={on}
              data-topic={t.key}
              onClick={() => setTopic(t.key)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] whitespace-nowrap transition-colors ${
                on ? "bg-fg text-bg" : "border border-border-strong text-fg-secondary"
              }`}
            >
              {lang === "id" ? t.id : t.en}
            </button>
          );
        })}
      </div>

      {shown.map((g, i) => {
        // The lead is the first study, in his order, that has a picture of
        // its own: a full-width slot is the one place a drawn stand-in, cut
        // to a landscape frame, reads as grey noise rather than a map.
        const at = Math.max(0, g.cards.findIndex((c) => !!c.sheets[0]?.src));
        const lead = g.cards[at];
        const rest = g.cards.filter((_, j) => j !== at);
        return (
          <section key={g.track} data-track={g.track} className={i === 0 ? "mt-8" : "mt-14 pt-10 border-t border-border"}>
            <div className="flex items-baseline justify-between gap-4 mb-5">
              <h2 className="font-serif text-[30px] leading-none text-fg">{trackName(g.label)}</h2>
              <span className="text-[11px] font-mono tabular-nums text-fg-muted">
                {g.cards.length} {lang === "id" ? "studi" : g.cards.length === 1 ? "study" : "studies"}
              </span>
            </div>

            {/* Apps stay folders, one to a row (AppFolders explains). */}
            {g.track === "apps" ? (
              <AppFolders cards={g.cards} builtIn={builtIn} lang={lang} />
            ) : (
            <>
            <Featured card={lead} builtIn={builtIn[lead.href]} lang={lang} />

            {rest.length > 0 && (
              <>
                <div className="mt-8 mb-3 flex items-baseline justify-between">
                  <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-label">
                    {lang === "id" ? "Lainnya" : "More"}
                  </p>
                  {rest.length > 1 && (
                    <p className="text-[12px] text-fg-muted">
                      {lang === "id" ? `Geser, ${rest.length} studi` : `Swipe, ${rest.length} more`} <span aria-hidden="true">→</span>
                    </p>
                  )}
                </div>
                <ul
                  aria-label={trackName(g.label)}
                  className="-mx-6 px-6 flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-px-6 pb-2
                             [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {rest.map((c) => (
                    <li key={c.href} className={`shrink-0 snap-start ${rest.length === 1 ? "w-full" : "w-[72%]"}`}>
                      <Card card={c} builtIn={builtIn[c.href]} lang={lang} />
                    </li>
                  ))}
                </ul>
              </>
            )}
            </>
            )}
          </section>
        );
      })}
    </div>
  );
}
