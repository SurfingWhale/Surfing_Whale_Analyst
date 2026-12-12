// app/components/ChartFigure.tsx
//
// One picture in a study, mostly a chart. On a phone a 1600px chart squeezed
// into a 340px column sets its labels at four or five pixels: the picture is
// there and nobody can read it. So on a phone the figure runs edge to edge,
// a chart sits on white with its own margins, and a tap opens it full screen
// at reading size, where it can be panned and pinched. On a wide screen it is
// the plain figure it always was, with the same tap to enlarge.
"use client";

import { useEffect, useState } from "react";
import { thumb } from "@/app/lib/thumb";
import type { Lang } from "@/app/lib/ui-text";
import { useLang } from "./useLang";

const isChart = (src: string) => /\.png(\?|$)/i.test(src);

export function ChartFigure({
  src,
  alt,
  caption,
  width,
  height,
  lang: given,
  title,
}: {
  /** A sentence that says the chart's point, set above it. */
  title?: string;
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
  lang?: Lang;
}) {
  const site = useLang() as Lang;
  const lang = given ?? site;
  const [open, setOpen] = useState(false);
  const chart = isChart(src);
  const small = thumb(src, 828);
  const mid = thumb(src, 1080);
  const ours = small !== src;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prev; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <figure className="my-8 max-sm:-mx-6" data-chart-figure>
      {title && (
        <h3 className="max-sm:px-6 mb-3 text-[16px] sm:text-[17px] font-medium leading-[1.35] text-fg text-balance">{title}</h3>
      )}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={lang === "id" ? `Perbesar: ${alt}` : `Enlarge: ${alt}`}
        className={`group relative block w-full overflow-hidden border-border sm:rounded-md sm:border max-sm:border-y ${
          chart ? "bg-white" : "bg-bg-muted"
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={ours ? mid : src}
          srcSet={ours ? `${small} 828w, ${mid} 1080w, ${src} 1600w` : undefined}
          sizes="(max-width: 640px) 100vw, 720px"
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className={`w-full h-auto block ${chart ? "sm:p-2" : ""}`}
        />
        <span
          aria-hidden="true"
          className="absolute right-2 bottom-2 rounded-full bg-black/65 px-2.5 py-1 text-[11px] text-white
                     sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
        >
          {lang === "id" ? "Ketuk untuk perbesar" : "Tap to enlarge"}
        </span>
      </button>
      {caption && (
        <figcaption className="max-sm:px-6 text-[13px] sm:text-[12px] leading-[1.6] text-fg-muted mt-2.5">{caption}</figcaption>
      )}

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] bg-black/90 flex flex-col"
          onClick={() => setOpen(false)}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 text-white">
            <p className="text-[12px] text-white/70">
              {lang === "id" ? "Geser dan cubit untuk melihat detail" : "Pan and pinch for detail"}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full border border-white/40 px-3.5 py-1.5 text-[13px]"
            >
              {lang === "id" ? "Tutup" : "Close"}
            </button>
          </div>
          {/* Wider than the screen on a phone, so the labels come up to
              reading size; scroll sideways for the rest. */}
          <div className="flex-1 overflow-auto [touch-action:pan-x_pan-y_pinch-zoom]" onClick={(e) => e.stopPropagation()}>
            <div className={`min-h-full flex items-center ${chart ? "" : "justify-center"}`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                className={`block h-auto max-w-none ${chart ? "bg-white w-[180vw] sm:w-[min(1600px,96vw)] p-2" : "w-full max-w-[1600px]"}`}
              />
            </div>
          </div>
        </div>
      )}
    </figure>
  );
}
