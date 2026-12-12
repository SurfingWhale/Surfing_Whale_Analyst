"use client";
// app/components/reading/PlantsViz.tsx
//
// Indonesia's power plants as columns standing on the islands, height by
// capacity. The first view is a light 2.5D SVG drawing (178 thin bars and
// nothing else), so it costs a phone almost nothing and works without
// WebGL. A reader who wants to turn it around can open the 3D map, which
// loads MapLibre (about a megabyte) only at that moment and frees it again
// on close. Devices that say they are short on memory or data, or that have
// no WebGL, keep the drawing.
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import type { PlantsViz as Spec } from "@/app/lib/reading/types";
import { PLANTS, type Fuel, type Plant } from "@/app/lib/reading/viz/plants";
import { INK, fmt } from "@/app/lib/reading/format";
import { useWidth } from "./chartKit";

const Map3D = lazy(() => import("./PlantsMap3D"));

export const FUEL_COLOR: Record<Fuel, string> = {
  coal: INK.point,
  gas: INK.second,
  hydro: INK.green,
  geo: INK.green,
  oil: INK.greyDark,
};

export type Filter = "all" | "coal" | "gas" | "renew" | "oil";
export const inFilter = (f: Fuel, filter: Filter) =>
  filter === "all" || (filter === "renew" ? f === "hydro" || f === "geo" : f === filter);

export const WORDS = {
  en: {
    chips: { all: "All", coal: "Coal", gas: "Gas", renew: "Hydro and geothermal", oil: "Oil" } as Record<Filter, string>,
    fuel: { coal: "Coal", gas: "Gas", hydro: "Hydro", geo: "Geothermal", oil: "Oil" } as Record<Fuel, string>,
    tap: "Tap a column for its name and size.",
    picked: (n: number, mw: string) => `${n} plants, ${mw} MW listed`,
    open: "Open the 3D map",
    close: "Back to the drawing",
    loading: "Loading the map…",
    light: "The 3D map needs more memory or data than this device offers, so the drawing above stays.",
    hint: "Drag with two fingers to tilt and turn. Tap a column for its name.",
    since: (y: number) => `since ${y}`,
  },
  id: {
    chips: { all: "Semua", coal: "Batu bara", gas: "Gas", renew: "Air dan panas bumi", oil: "Minyak" } as Record<Filter, string>,
    fuel: { coal: "Batu bara", gas: "Gas", hydro: "Air", geo: "Panas bumi", oil: "Minyak" } as Record<Fuel, string>,
    tap: "Ketuk sebuah kolom untuk melihat nama dan kapasitasnya.",
    picked: (n: number, mw: string) => `${n} pembangkit, ${mw} MW tercatat`,
    open: "Buka peta 3D",
    close: "Kembali ke gambar",
    loading: "Memuat peta…",
    light: "Peta 3D butuh memori atau kuota lebih dari yang dimiliki perangkat ini, jadi gambarnya tetap seperti di atas.",
    hint: "Geser dengan dua jari untuk memiringkan dan memutar. Ketuk kolom untuk melihat namanya.",
    since: (y: number) => `sejak ${y}`,
  },
};

/** Whether this device can carry a WebGL map without trouble. */
function canMap(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// The ground the columns stand on: longitude and latitude, with latitude
// squashed so the islands read as a floor seen from an angle.
const LON0 = 95.5, LON1 = 141.5, LAT0 = 6.5, LAT1 = -11;
const MAX_MW = Math.max(...PLANTS.map((p) => p[2]));

export function PlantsViz({ spec, lang }: { spec: Spec; lang: Lang }) {
  const t = WORDS[lang];
  const [ref, w] = useWidth<HTMLDivElement>(640);
  const [filter, setFilter] = useState<Filter>("all");
  const [picked, setPicked] = useState<Plant | null>(null);
  const [open3d, setOpen3d] = useState(false);
  const [able, setAble] = useState<boolean | null>(null);
  const [grown, setGrown] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => setAble(canMap()), []);

  // Columns rise once, the first time the drawing comes into view.
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setGrown(true);
      return;
    }
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        setGrown(true);
        io.disconnect();
      }
    }, { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [open3d]);

  const colMax = Math.round(Math.min(150, w * 0.3));
  const groundH = Math.round(w * 0.24);
  const top = colMax + 14;
  const h = top + groundH + 16;
  const x = (lon: number) => 8 + ((lon - LON0) / (LON1 - LON0)) * (w - 16);
  const y = (lat: number) => top + ((LAT0 - lat) / (LAT0 - LAT1)) * groundH;
  const barW = Math.max(2, Math.min(4, w / 160));

  // North first, so the columns nearer the reader are drawn over the ones behind.
  const drawn = useMemo(() => PLANTS.filter((p) => !p[6]).sort((a, b) => b[3] - a[3]), []);
  const sel = PLANTS.filter((p) => inFilter(p[1], filter));
  const selMw = sel.reduce((s, p) => s + p[2], 0);

  const islands: [string, number, number][] = [
    ["Sumatra", 100.5, -1.5], [lang === "id" ? "Jawa" : "Java", 109.5, -8.6], ["Kalimantan", 114, 1.2],
    ["Sulawesi", 121.2, -1.2], ["Papua", 138, -5.5],
  ];

  return (
    <figure className="my-10">
      <h3 className="text-[17px] sm:text-[19px] leading-[1.3] font-medium tracking-[-0.015em] text-fg text-balance mb-3">{spec.title}</h3>

      <div role="group" aria-label={lang === "id" ? "Pilih bahan bakar" : "Choose a fuel"} className="flex flex-wrap gap-1.5 mb-3">
        {(Object.keys(t.chips) as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => { setFilter(f); setPicked(null); }}
            aria-pressed={filter === f}
            className={`min-h-[36px] rounded-full border px-3 text-[13px] transition-colors ${
              filter === f ? "border-[var(--brand-ink)] bg-[var(--brand-ink)] text-white" : "border-border text-fg hover:border-border-strong"
            }`}
          >
            {t.chips[f]}
          </button>
        ))}
      </div>

      <div ref={ref} className="relative">
        {open3d ? (
          <Suspense fallback={<div className="flex h-[440px] items-center justify-center rounded-xl border border-border text-[13px] text-fg-muted">{t.loading}</div>}>
            <Map3D filter={filter} lang={lang} onPick={setPicked} />
          </Suspense>
        ) : (
          <svg ref={svgRef} width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={spec.alt} className="block w-full h-auto select-none">
            {/* The floor */}
            <rect x={4} y={top - 4} width={w - 8} height={groundH + 10} rx={10} fill="var(--bg-subtle)" />
            {islands.map(([name, lon, lat]) => (
              <text key={name} x={x(lon)} y={y(lat)} textAnchor="middle" fontSize={11} className="fill-[var(--fg-muted)]" opacity={0.75}>
                {name}
              </text>
            ))}
            {drawn.map((p, i) => {
              const on = inFilter(p[1], filter);
              const bx = x(p[4]);
              const by = y(p[3]);
              const bh = Math.max(2, (p[2] / MAX_MW) * colMax);
              const color = FUEL_COLOR[p[1]];
              return (
                <g key={p[0] + i} opacity={on ? 1 : 0.1} style={{ transition: "opacity 300ms ease" }}>
                  <ellipse cx={bx} cy={by} rx={barW * 1.3} ry={barW * 0.55} fill={color} opacity={0.35} />
                  <rect
                    x={bx - barW / 2}
                    y={by - bh}
                    width={barW}
                    height={bh}
                    rx={barW / 2}
                    fill={color}
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "bottom",
                      transform: grown ? "scaleY(1)" : "scaleY(0)",
                      transition: `transform 900ms cubic-bezier(0.16,1,0.3,1) ${Math.min(600, i * 3)}ms`,
                    }}
                  />
                  {on && (
                    <rect
                      x={bx - 7}
                      y={by - bh - 4}
                      width={14}
                      height={bh + 8}
                      fill="transparent"
                      className="cursor-pointer"
                      onClick={() => setPicked(p)}
                    />
                  )}
                </g>
              );
            })}
            {/* The two giants, named */}
            {drawn.filter((p) => p[2] >= 3000 && inFilter(p[1], filter)).map((p) => (
              <text
                key={p[0]}
                x={x(p[4])}
                y={y(p[3]) - (p[2] / MAX_MW) * colMax - 6}
                textAnchor="middle"
                fontSize={11}
                fontWeight={500}
                className="fill-[var(--fg)]"
                paintOrder="stroke"
                stroke="var(--bg)"
                strokeWidth={3}
                style={{ opacity: grown ? 1 : 0, transition: "opacity 400ms ease 700ms" }}
              >
                {p[0].replace(/^PLTU /, "").replace(/ I Unit.*/, "")} {fmt(p[2], "mw", lang)} MW
              </text>
            ))}
          </svg>
        )}
      </div>

      <p className="mt-2 min-h-[20px] text-[13px] text-fg tabular-nums" aria-live="polite">
        {picked
          ? `${picked[0]} · ${t.fuel[picked[1]]} · ${fmt(picked[2], "mw", lang)} MW${picked[5] ? ` · ${t.since(picked[5])}` : ""}`
          : filter === "all"
            ? t.tap
            : t.picked(sel.length, fmt(selMw, "mw", lang))}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {able && (
          <button
            type="button"
            onClick={() => { setOpen3d((o) => !o); setPicked(null); }}
            className="min-h-[40px] rounded-full border border-[var(--brand-ink)] px-4 text-[14px] font-medium text-[var(--brand-ink)] hover:bg-[var(--brand-ink)] hover:text-white transition-colors"
          >
            {open3d ? t.close : t.open}
          </button>
        )}
        {able === false && <p className="text-[12px] text-fg-muted">{t.light}</p>}
        {open3d && <p className="text-[12px] text-fg-muted">{t.hint}</p>}
      </div>

      <figcaption className="text-[13px] sm:text-[12px] leading-[1.6] text-fg-muted mt-3">{spec.caption}</figcaption>
    </figure>
  );
}
