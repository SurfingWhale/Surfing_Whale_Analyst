"use client";
// app/components/WorkBrowse.tsx
//
// The /work page (PRD N3): search, topic chips, and the work grouped by
// topic. A study sits under the first topic its words match, so it shows
// once; one that matches none goes under "Other". Picking a chip shows that
// topic alone, with every study that matches it, first topic or not.
import Link from "next/link";
import { useMemo, useState } from "react";
import { TOPICS, inTopic } from "@/app/lib/topics";
import { thumb } from "@/app/lib/thumb";
import { useLang } from "./useLang";

export interface BrowseCard {
  href: string;
  title: string;
  method: string;
  year: string;
  app: boolean;
  image?: string;
  /** The claim's first sentence. */
  line: string;
}

const fold = (s: string) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

export function WorkBrowse({ cards }: { cards: BrowseCard[] }) {
  const lang = useLang();
  const id = lang === "id";
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<string | null>(null);

  const text = (c: BrowseCard) => `${c.title} ${c.method} ${c.line}`;
  const words = fold(q).split(/\s+/).filter(Boolean);
  const hits = cards.filter((c) => {
    const t = TOPICS.find((x) => x.key === topic);
    if (t && !inTopic(t, text(c), c.app)) return false;
    const hay = fold(text(c));
    return words.every((w) => hay.includes(w));
  });

  const present = useMemo(() => TOPICS.filter((t) => cards.some((c) => inTopic(t, text(c), c.app))), [cards]);

  const groups = topic
    ? [{ key: topic, name: TOPICS.find((t) => t.key === topic)?.[id ? "id" : "en"] ?? "", cards: hits }]
    : [
        ...TOPICS.map((t) => ({
          key: t.key,
          name: id ? t.id : t.en,
          cards: hits.filter((c) => TOPICS.find((x) => inTopic(x, text(c), c.app))?.key === t.key),
        })),
        { key: "other", name: id ? "Lainnya" : "Other", cards: hits.filter((c) => !TOPICS.some((x) => inTopic(x, text(c), c.app))) },
      ].filter((g) => g.cards.length > 0);

  return (
    <div className="frame pt-24 pb-24">
      <h1 className="read-h1">{id ? "Semua karya" : "All work"}</h1>
      <p className="mt-2 text-[15px] leading-[1.6] text-fg-secondary">
        {id ? `${cards.length} studi dan aplikasi. Cari judul atau temuannya, atau pilih topik.` : `${cards.length} studies and apps. Search a title or a finding, or pick a topic.`}
      </p>

      <div role="search" className="sticky top-14 z-20 -mx-6 px-6 py-3 mt-6 bg-bg/95 backdrop-blur-md border-b border-border">
        <label className="sr-only" htmlFor="work-search">{id ? "Cari karya" : "Search the work"}</label>
        <input
          id="work-search"
          type="search"
          inputMode="search"
          enterKeyHint="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={id ? "Cari: maraton, kopi, listrik…" : "Search: marathon, coffee, electricity…"}
          className="w-full min-h-11 rounded-full border border-border bg-bg px-4 text-[16px] text-fg placeholder:text-fg-muted"
        />
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          <Chip on={topic === null} onClick={() => setTopic(null)}>{id ? "Semua" : "All"}</Chip>
          {present.map((t) => (
            <Chip key={t.key} on={topic === t.key} onClick={() => setTopic(topic === t.key ? null : t.key)}>
              {id ? t.id : t.en}
            </Chip>
          ))}
        </div>
      </div>

      <p className="mt-4 text-[12px] text-fg-muted" aria-live="polite">
        {hits.length === cards.length ? "" : id ? `${hits.length} cocok` : `${hits.length} found`}
      </p>

      {groups.length === 0 && (
        <p className="mt-10 text-[15px] text-fg-secondary">{id ? "Tidak ada yang cocok. Coba kata lain." : "Nothing matches. Try another word."}</p>
      )}

      {groups.map((g) => (
        <section key={g.key} className="mt-10" aria-labelledby={`topic-${g.key}`}>
          <h2 id={`topic-${g.key}`} className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
            {g.name} <span className="ml-1">{g.cards.length}</span>
          </h2>
          <ul className="mt-3 divide-y divide-border border-y border-border">
            {g.cards.map((c) => (
              <li key={c.href}>
                <Link href={c.href} className="group grid grid-cols-[72px_1fr] sm:grid-cols-[112px_1fr] gap-4 py-4 no-underline">
                  <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-bg-muted">
                    {c.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb(c.image, 384)} alt="" aria-hidden="true" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[16px] sm:text-[17px] font-medium leading-[1.3] tracking-[-0.015em] text-fg text-balance group-hover:underline underline-offset-[3px] decoration-border-strong">
                      {c.title}
                    </p>
                    {c.line && <p className="mt-1 text-[13px] leading-[1.5] text-fg-secondary line-clamp-2">{c.line}</p>}
                    <p className="mt-1 font-mono text-[11px] text-fg-muted truncate">
                      {c.year && `'${c.year} · `}{c.method}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`shrink-0 min-h-9 rounded-full border px-3.5 text-[13px] whitespace-nowrap ${
        on ? "border-fg bg-fg text-bg" : "border-border text-fg-secondary hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}
