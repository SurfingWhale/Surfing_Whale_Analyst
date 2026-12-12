// app/components/FolderRail.tsx
//
// The case-study folders: a two-up shelf on a phone, a grid on anything wider.
//
// WHY A SHELF AND NOT A DECK. Stacked one under another on a 390px screen,
// seven folders were 2,740px of page, so this became a sideways deck: one
// folder in front, the next peeking at the edge. That fixed the length and
// lost the point. A deck shows one folder at a time, so on a phone each track
// read as a single large folder with a strip of map above its flap, a lot of
// empty flap below it, and every other study behind a swipe nobody was told
// about ("cuma liat satu card per object").
//
// Two to a row shows four studies at once, and every one of them open: the
// shelf opens its folders as it comes on screen, so the maps fan up out of
// them instead of hiding behind the flap. A long track shows its first four
// and a button for the rest, so the section stays about as long as the deck
// was (three tracks, well under 2,000px) without hiding anything behind a
// gesture.
//
// On a wide screen nothing here changes: the grid, hover-to-open, every card.
"use client";

import { Children, cloneElement, isValidElement, useEffect, useRef, useState, type ReactElement } from "react";
import { useLang } from "./useLang";

/** How many folders a track shows on a phone before "show all". Four is two
 *  rows: enough to read as a shelf, few enough that three tracks fit. */
const FIRST = 4;

export function FolderRail({
  children,
  label,
  className = "",
}: {
  children: React.ReactNode;
  /** Names the shelf for a screen reader: "Data analysis". */
  label: string;
  className?: string;
}) {
  const items = Children.toArray(children).filter(isValidElement) as ReactElement<{
    forceOpen?: boolean;
    compact?: boolean;
  }>[];
  const rail = useRef<HTMLDivElement>(null);
  // False on the server and on a wide screen, where the folders keep their
  // own hover. Set once the phone media query has been read.
  const [phone, setPhone] = useState(false);
  const [seen, setSeen] = useState(false);
  const [all, setAll] = useState(false);
  const lang = useLang();

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);

    // The shelf opens its folders while it is on screen, so the motion
    // happens where the reader is looking, and shuts them once it is past.
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), {
      rootMargin: "-18% 0px -18% 0px",
    });
    io.observe(el);

    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const n = items.length;
  const more = n - FIRST;
  const showAll = lang === "id" ? `Lihat semua ${n}` : `Show all ${n}`;
  const showFewer = lang === "id" ? "Tampilkan lebih sedikit" : "Show fewer";

  return (
    <div className={className}>
      <div
        ref={rail}
        role="region"
        aria-label={label}
        data-folder-rail
        className="folder-rail grid grid-cols-2 gap-x-4 gap-y-9 pt-8 sm:gap-8 sm:pt-0"
      >
        {items.map((child, i) => (
          <div
            key={child.key ?? i}
            data-folder-card
            // Past the first four, hidden on a phone until "show all". A class
            // rather than a condition, so the server and a wide screen render
            // every card and nothing shifts when the script arrives.
            className={`folder-rail-card min-w-0 ${!all && i >= FIRST ? "max-sm:hidden" : ""}`}
          >
            {cloneElement(child, phone ? { forceOpen: seen, compact: true } : {})}
          </div>
        ))}
      </div>

      {more > 0 && (
        <div className="sm:hidden mt-7">
          <button
            type="button"
            data-folder-more
            onClick={() => {
              // Collapsing from far down the list would leave the reader
              // below a shelf that just got shorter; bring them back to it.
              if (all) rail.current?.scrollIntoView({ block: "start", behavior: "smooth" });
              setAll((a) => !a);
            }}
            aria-expanded={all}
            className="w-full h-11 rounded-full border border-border text-[13px] font-medium text-fg
                       flex items-center justify-center gap-2 active:scale-[0.98] transition-transform duration-150"
          >
            {all ? showFewer : showAll}
            <span
              aria-hidden="true"
              className={`transition-transform duration-300 motion-reduce:transition-none ${all ? "rotate-180" : ""}`}
            >
              ↓
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
