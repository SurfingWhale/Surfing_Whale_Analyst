// app/components/AppFolders.tsx
//
// The apps on a phone, as folders again. The studies read best as a front
// page (PhoneShelf), but an app is a thing you open, and he likes the folder
// for that: screens fanning up out of it as it reaches the middle of the
// screen.
//
// WHAT CHANGED FROM THE OLD TWO-UP SHELF. Two folders to a row left each one
// 165px wide, so the title sat on the pictures and the method line wrapped
// into a column of letters. Here each folder is the full width, one to a row,
// and nothing is written over the screens: the flap carries only the app's
// name and icon, and the headline, what it does and its tags sit under the
// folder.
//
// MEMORY. iPhone Safari reloads a page that decodes too many large pictures
// at once (it did, on this page). So a folder fetches its screens only when it
// comes within a screen of view, at 384px wide through the image optimizer,
// three at most, and the flap is a plain gradient rather than a backdrop blur.
"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ShelfCard } from "@/app/lib/shelf";
import { thumb } from "@/app/lib/thumb";

type Lang = "en" | "id";
type Pic = { art?: ReactNode; src?: string; alt?: string };

/** How many folders show before "show all". */
const FIRST = 4;

/** Where each of the three screens rests, and where it goes once open. The
 *  last is painted on top. */
const FAN = [
  { closed: "translateX(-62%) rotate(-5deg)", open: "translateX(-118%) translateY(-34%) rotate(-10deg)" },
  { closed: "translateX(-38%) rotate(5deg)", open: "translateX(18%) translateY(-34%) rotate(10deg)" },
  { closed: "translateX(-50%)", open: "translateX(-50%) translateY(-44%)" },
];

/** Tints for an app with no screens yet, picked by its address so an app
 *  keeps its colour. */
const TINTS = ["#E8562A", "#2F6FEB", "#14946B", "#9B4FD1", "#C98A12", "#D6336C"];

function tint(href: string) {
  let h = 0;
  for (const ch of href) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TINTS[h % TINTS.length];
}

/** "Product · a PWA that reads the chat" → kind "Product", line "A PWA that
 *  reads the chat". A method with no " · " is all line. */
function split(method: string) {
  const at = method.indexOf(" · ");
  if (at < 0) return { kind: "", line: method };
  const line = method.slice(at + 3).trim();
  return { kind: method.slice(0, at).trim(), line: line.charAt(0).toUpperCase() + line.slice(1) };
}

/** Tags from words already in the method line, so no new column is needed. */
const TECH: [RegExp, string][] = [
  [/\bpwa\b/i, "PWA"],
  [/local-first/i, "Local-first"],
  [/next\.?js/i, "Next.js"],
  [/supabase/i, "Supabase"],
  [/apps script/i, "Apps Script"],
  [/\bsheets\b/i, "Google Sheets"],
  [/whatsapp/i, "WhatsApp"],
  [/static/i, "Static site"],
  [/double-entry|\bgl\b|ledger/i, "Double-entry"],
  [/forecast/i, "Forecasting"],
  [/reconciliation/i, "Reconciliation"],
  [/audit/i, "Audit"],
  [/no accounts/i, "No sign-up"],
];

function tags(c: ShelfCard, kind: string) {
  const out: string[] = [];
  if (kind && kind.split(" ").length <= 2) out.push(kind);
  for (const [re, name] of TECH) {
    if (!re.test(c.method) || out.some((t) => t.toLowerCase().includes(name.toLowerCase()))) continue;
    out.push(name);
  }
  return out.slice(0, 4);
}

function screens(c: ShelfCard, builtIn?: Pic[]): Pic[] {
  // A drawn set (the finance app's) wins over a gallery that only found the
  // backdrop: three screens beat one.
  if (!c.sheets.length && builtIn?.length) return builtIn.slice(0, 3);
  const own = (c.gallery?.length ? c.gallery : c.sheets).filter((s) => !!s.src);
  if (own.length) {
    // Paint order: the first picture is the face, so it goes last.
    return own.slice(0, 3).map((s) => ({ src: s.src, alt: s.alt })).reverse();
  }
  return builtIn?.slice(0, 3) ?? [];
}

function Folder({ card, builtIn, lang }: { card: ShelfCard; builtIn?: Pic[]; lang: Lang }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [near, setNear] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Fetch once it is within a screen; after that the pictures stay.
    const load = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          load.disconnect();
        }
      },
      { rootMargin: "100% 0px 100% 0px" }
    );
    // Open while it is in the middle band of the screen, shut once past.
    const mid = new IntersectionObserver(([e]) => setOpen(e.isIntersecting), {
      rootMargin: "-28% 0px -32% 0px",
    });
    load.observe(el);
    mid.observe(el);
    return () => {
      load.disconnect();
      mid.disconnect();
    };
  }, []);

  const pics = screens(card, builtIn);
  const color = tint(card.href);
  const name = card.short ?? card.title.split(/[:—–]/)[0];
  const { kind, line } = split(card.method);
  const chips = tags(card, kind);

  return (
    <Link ref={ref} href={card.href} data-app-folder={open ? "open" : "shut"} className="group block no-underline text-fg">
      <div className="relative w-full aspect-[16/9] mt-[18%]">
        {/* The back of the folder, with its tab on the left. */}
        <svg viewBox="0 0 400 225" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 w-full h-full overflow-visible">
          <path
            d="M0 24a24 24 0 0 1 24-24h96a24 24 0 0 1 24 24 20 20 0 0 0 20 20h212a24 24 0 0 1 24 24v133a24 24 0 0 1-24 24H24a24 24 0 0 1-24-24Z"
            className="fill-folder"
          />
        </svg>

        {/* The screens inside. */}
        <div className="absolute inset-0">
          {(pics.length ? pics : [{}, {}, {}]).map((p, i, all) => {
            const fan = FAN[i + (3 - all.length)] ?? FAN[2];
            const face = i === all.length - 1;
            return (
              <figure
                key={i}
                style={{
                  transform: open ? fan.open : fan.closed,
                  transitionDelay: face ? "0ms" : "40ms",
                  background: p.src || p.art ? "#fff" : face ? color : `${color}${i === 0 ? "55" : "88"}`,
                }}
                className="absolute left-1/2 bottom-[30%] w-[30%] aspect-[4/5] m-0 overflow-hidden rounded-[8px] origin-bottom
                  shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_6px_14px_rgba(0,0,0,0.14)]
                  transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none"
              >
                {p.art ? (
                  <div className="w-full h-full [&_svg]:!w-full [&_svg]:!h-full">{p.art}</div>
                ) : p.src ? (
                  near && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={thumb(p.src, 384)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  )
                ) : face ? (
                  // No screens yet: the app's name on its own colour, so the
                  // folder still has something to show.
                  <div className="w-full h-full flex items-end p-2.5">
                    <span className="font-display text-[17px] leading-[0.95] uppercase text-white break-words">{name}</span>
                  </div>
                ) : null}
              </figure>
            );
          })}
        </div>

        {/* The front flap: name and icon only, so nothing sits on a screen. */}
        <div
          style={{ transform: open ? "rotateX(-22deg)" : "none" }}
          className="absolute inset-x-0 bottom-0 h-[44%] rounded-[14px] origin-bottom [transform-style:preserve-3d]
            bg-gradient-to-b from-[#fbfaf7] to-[#f2f0ea] dark:from-[#2e2e2e] dark:to-[#232323]
            shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7),0_-3px_10px_-3px_rgba(65,59,49,0.18)]
            transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none
            flex items-center gap-3 px-4"
        >
          {card.mark ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.mark} alt="" width={32} height={32} className="flex-none w-8 h-8 rounded-[8px] object-cover shadow-[0_0_0_1px_rgba(0,0,0,0.06)]" />
          ) : (
            <span
              aria-hidden="true"
              style={{ background: color }}
              className="flex-none w-8 h-8 rounded-[8px] grid place-items-center text-white text-[15px] font-semibold"
            >
              {name.charAt(0)}
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block text-[15px] font-semibold leading-tight truncate">{name}</span>
            <span className="block text-[11px] font-mono tabular-nums text-fg-muted">
              {kind || (lang === "id" ? "Aplikasi" : "App")}
              {card.year ? ` · ’${card.year}` : ""}
            </span>
          </span>
          <span aria-hidden="true" className="flex-none w-8 h-8 rounded-full border border-border-strong grid place-items-center text-[14px] text-fg">
            ↗
          </span>
        </div>
      </div>

      <h3 className="mt-4 font-serif text-[22px] leading-[1.2] text-fg text-balance">{card.title}</h3>
      <p className="mt-1.5 text-[14px] leading-[1.5] text-fg-secondary line-clamp-2">{line}</p>
      {chips.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={lang === "id" ? "Label" : "Tags"}>
          {chips.map((t) => (
            <li key={t} className="rounded-full border border-border px-2.5 py-0.5 text-[11.5px] text-fg-secondary">
              {t}
            </li>
          ))}
        </ul>
      )}
    </Link>
  );
}

export function AppFolders({
  cards,
  builtIn,
  lang,
}: {
  cards: ShelfCard[];
  builtIn: Record<string, Pic[]>;
  lang: Lang;
}) {
  const [all, setAll] = useState(false);
  const top = useRef<HTMLUListElement>(null);
  const more = cards.length - FIRST;
  return (
    <div data-app-folders>
      <ul ref={top} className="flex flex-col gap-9">
        {cards.map((c, i) => (
          <li key={c.href} className={!all && i >= FIRST ? "hidden" : ""}>
            <Folder card={c} builtIn={builtIn[c.href]} lang={lang} />
          </li>
        ))}
      </ul>
      {more > 0 && (
        <button
          type="button"
          aria-expanded={all}
          onClick={() => {
            if (all) top.current?.scrollIntoView({ block: "start", behavior: "smooth" });
            setAll((a) => !a);
          }}
          className="mt-10 w-full h-11 rounded-full border border-border text-[13px] font-medium text-fg active:scale-[0.98] transition-transform"
        >
          {all
            ? lang === "id" ? "Tampilkan lebih sedikit" : "Show fewer"
            : lang === "id" ? `Lihat ${more} aplikasi lainnya` : `Show ${more} more apps`}
        </button>
      )}
    </div>
  );
}
