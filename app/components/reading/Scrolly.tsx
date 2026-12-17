"use client";
// app/components/reading/Scrolly.tsx
//
// A chart that stays put while the text scrolls past it, and changes with
// each step: one band coloured, a stretch of years shaded, a label written
// on. The reader is walked through the chart one idea at a time instead of
// being handed all of it at once.
//
// The chart is SVG drawn from about 200 numbers, so a phone keeps nothing in
// memory but the paths. Steps are watched with one IntersectionObserver.
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import type { Scrolly as ScrollySpec } from "@/app/lib/reading/types";
import { ELECTRICITY } from "@/app/lib/reading/data";
import { INK, fmt, niceTicks, tick } from "@/app/lib/reading/format";
import { PAD, chartHeight, scale, useWidth, yearTicks } from "./chartKit";

type Band = { key: string; label: Record<Lang, string>; color: string; col: number };

// Bottom to top. `col` is the column in ELECTRICITY.
const MIX: Band[] = [
  { key: "coal", label: { id: "Batubara", en: "Coal" }, color: INK.point, col: 1 },
  { key: "gas", label: { id: "Gas", en: "Gas" }, color: INK.second, col: 2 },
  { key: "oil", label: { id: "Minyak", en: "Oil" }, color: "#8a6d4b", col: 3 },
  { key: "hydro", label: { id: "Air", en: "Hydro" }, color: "#4b8fb5", col: 4 },
  { key: "other", label: { id: "Bioenergi dan panas bumi", en: "Bioenergy and geothermal" }, color: INK.green, col: 5 },
  { key: "solarWind", label: { id: "Surya dan angin", en: "Solar and wind" }, color: "#e0a526", col: 6 },
];
const GREYS = ["#d9d6cf", "#cfcbc3", "#e3e0da", "#d4d0c8", "#ddd9d2", "#c9c5bd"];

export function Scrolly({ spec, lang }: { spec: ScrollySpec; lang: Lang }) {
  const [step, setStep] = useState(0);
  const [year, setYear] = useState<number | null>(null);
  const steps = useRef<(HTMLDivElement | null)[]>([]);
  const [wrap, width] = useWidth<HTMLDivElement>();
  const height = chartHeight(width);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step));
      },
      { rootMargin: "-55% 0px -40% 0px" }
    );
    steps.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const s = spec.steps[step];
  const rows = ELECTRICITY;
  const x = scale(rows[0][0], rows[rows.length - 1][0], PAD.l, width - PAD.r);
  const top = Math.max(...rows.map((r) => r[7]));
  const yMax = niceTicks(0, top, 4).at(-1)! < top ? top * 1.05 : niceTicks(0, top, 4).at(-1)!;
  const y = scale(0, yMax, height - PAD.b, PAD.t);
  const xt = yearTicks(rows[0][0], rows[rows.length - 1][0], width);

  // Cumulative tops for each band, so each band's area is between two lines.
  const stacks = MIX.map((_, i) => rows.map((r) => MIX.slice(0, i + 1).reduce((n, b) => n + r[b.col], 0)));
  const area = (i: number) => {
    const upper = stacks[i].map((v, k) => `${k ? "L" : "M"}${x(rows[k][0]).toFixed(1)},${y(v).toFixed(1)}`).join("");
    const lower = (i === 0 ? rows.map(() => 0) : stacks[i - 1])
      .map((v, k) => [x(rows[k][0]), y(v)] as const)
      .reverse()
      .map(([a, b]) => `L${a.toFixed(1)},${b.toFixed(1)}`)
      .join("");
    return `${upper}${lower}Z`;
  };
  const outline = stacks[MIX.length - 1].map((v, k) => `${k ? "L" : "M"}${x(rows[k][0]).toFixed(1)},${y(v).toFixed(1)}`).join("");
  const focusTotal = s.focus.includes("total");
  const tip = year !== null ? rows.find((r) => r[0] === year) : undefined;

  const pick = (clientX: number, el: Element) => {
    const r = el.getBoundingClientRect();
    const v = Math.round(x.invert(((clientX - r.left) / r.width) * width));
    setYear(Math.min(rows[rows.length - 1][0], Math.max(rows[0][0], v)));
  };

  return (
    <div className="my-10 relative">
      <div className="sticky top-[60px] z-10 bg-bg pt-2 pb-3 max-sm:-mx-6 max-sm:px-6">
        <div ref={wrap} className="relative">
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={spec.alt}
            className="block w-full h-auto overflow-visible"
            style={{ touchAction: "pan-y" }}
            onPointerDown={(e) => pick(e.clientX, e.currentTarget)}
            onPointerMove={(e) => { if (e.pointerType === "mouse" || e.buttons) pick(e.clientX, e.currentTarget); }}
            onPointerLeave={(e) => { if (e.pointerType === "mouse") setYear(null); }}
          >
            {niceTicks(0, yMax, 4).map((v) => (
              <g key={v}>
                <line x1={PAD.l} x2={width - PAD.r} y1={y(v)} y2={y(v)} stroke="var(--border-strong)" strokeWidth={1} />
                <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" fontSize={11} className="fill-[var(--fg-muted)]">{tick(v, "twh", lang)}</text>
              </g>
            ))}
            {xt.map((v) => (
              <text key={v} x={x(v)} y={height - 8} textAnchor="middle" fontSize={11} className="fill-[var(--fg-muted)]">{v}</text>
            ))}
            {s.band && (
              <rect x={x(s.band[0])} y={PAD.t} width={x(s.band[1]) - x(s.band[0])} height={height - PAD.t - PAD.b}
                fill="var(--fg)" fillOpacity={0.06} />
            )}
            {MIX.map((b, i) => (
              <path
                key={b.key}
                d={area(i)}
                fill={s.focus.includes(b.key) ? b.color : GREYS[i]}
                fillOpacity={s.focus.includes(b.key) ? 0.9 : 0.75}
                style={{ transition: "fill 400ms ease, fill-opacity 400ms ease" }}
              />
            ))}
            <path d={outline} fill="none" stroke="var(--fg)" strokeWidth={focusTotal ? 2.5 : 0} style={{ transition: "stroke-width 300ms" }} />
            {s.note && (
              <text x={PAD.l + 8} y={PAD.t + 16} fontSize={14} fontWeight={600} className="fill-[var(--fg)]">{s.note}</text>
            )}
            {tip && (
              <line x1={x(tip[0])} x2={x(tip[0])} y1={PAD.t} y2={height - PAD.b} stroke="var(--fg)" strokeWidth={1} />
            )}
          </svg>
          {tip && (
            <div
              aria-live="polite"
              className="pointer-events-none absolute top-6 rounded-lg border border-border bg-bg/95 px-3 py-2 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.3)]"
              style={{ left: `${(x(tip[0]) / width) * 100}%`, transform: `translateX(${x(tip[0]) / width > 0.6 ? "-105%" : "5%"})` }}
            >
              <p className="font-mono text-[11px] text-fg-muted">{tip[0]}</p>
              <p className="text-[13px] font-medium tabular-nums text-fg whitespace-nowrap">
                {lang === "id" ? "Total" : "Total"} {fmt(tip[7], "twh", lang)}
              </p>
              {MIX.filter((b) => s.focus.includes(b.key)).map((b) => (
                <p key={b.key} className="text-[12px] tabular-nums text-fg-secondary whitespace-nowrap">
                  <span style={{ color: b.color }}>● </span>{b.label[lang]} {fmt(tip[b.col], "twh", lang)} · {fmt((100 * tip[b.col]) / tip[7], "pct", lang)}
                </p>
              ))}
            </div>
          )}
        </div>
        <p className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 text-[11px] text-fg-muted">
          {MIX.map((b) => (
            <span key={b.key} className={s.focus.includes(b.key) ? "text-fg" : ""}>
              <span style={{ color: s.focus.includes(b.key) ? b.color : GREYS[0] }}>■ </span>{b.label[lang]}
            </span>
          ))}
        </p>
      </div>

      <div className="relative z-20">
        {spec.steps.map((st, i) => (
          <div
            key={i}
            ref={(el) => { steps.current[i] = el; }}
            data-step={i}
            className="min-h-[70svh] flex items-center first:min-h-[45svh] last:min-h-[55svh]"
          >
            <p
              className={`w-full rounded-xl border px-5 py-4 text-[15px] sm:text-[16px] leading-[1.55] bg-bg shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] transition-colors duration-300 ${
                i === step ? "border-[var(--brand-ink)] text-fg" : "border-border text-fg-muted"
              }`}
            >
              {st.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
