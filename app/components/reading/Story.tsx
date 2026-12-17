"use client";
// app/components/reading/Story.tsx
//
// A scrolling story over a chart that changes form as the reader moves:
// bars, then a slope, then a waffle, each step colouring the one thing the
// paragraph beside it talks about. The chart stays pinned near the top of
// the screen while short step cards scroll past it, so on a phone the reader
// never has to look back up to find what the sentence refers to.
//
// Everything is SVG drawn from the numbers in the spec (a few dozen at most),
// with one IntersectionObserver for the steps. Each view keeps its elements
// keyed, so a change of focus is a colour transition, not a redraw.
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import type { Story as StorySpec, StoryItem, StoryView } from "@/app/lib/reading/types";
import { INK, fmt, niceTicks, tick } from "@/app/lib/reading/format";
import { PAD, linePath, scale, useWidth, yearTicks } from "./chartKit";

const GREY = "#d4d0c8";
const GREY_TEXT = "var(--fg-muted)";
const T = "fill 400ms ease, stroke 400ms ease, opacity 400ms ease, width 500ms ease, x 500ms ease, cx 500ms ease";

const on = (focus: string[] | undefined, key: string) => !focus || focus.length === 0 || focus.includes(key);
const colorOf = (it: StoryItem) => it.color ?? INK.point;

function Bars({ v, w, focus, lang }: { v: Extract<StoryView, { kind: "bars" }>; w: number; focus?: string[]; lang: Lang }) {
  const row = 34;
  const labelW = Math.min(150, Math.round(w * 0.36));
  const h = v.items.length * row + 8;
  const lo = Math.min(0, ...v.items.map((i) => i.value));
  const hi = v.max ?? Math.max(0, ...v.items.map((i) => i.value));
  const valueRoom = 70;
  const x = scale(lo, hi, labelW + 6, w - valueRoom);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block w-full h-auto overflow-visible">
      {lo < 0 && <line x1={x(0)} x2={x(0)} y1={0} y2={h} stroke="var(--border-strong)" />}
      {v.items.map((it, i) => {
        const lit = on(focus, it.key);
        const y = i * row + 6;
        const x0 = Math.min(x(0), x(it.value));
        const bw = Math.max(1.5, Math.abs(x(it.value) - x(0)));
        return (
          <g key={it.key}>
            <text x={labelW} y={y + 17} textAnchor="end" fontSize={12} style={{ transition: T }}
              className={lit ? "fill-[var(--fg)]" : "fill-[var(--fg-muted)]"}>{it.label}</text>
            <rect x={x0} y={y + 4} width={bw} height={row - 14} rx={3}
              fill={lit ? colorOf(it) : GREY} style={{ transition: T }} />
            <text x={it.value < 0 ? x0 - 6 : x0 + bw + 6} y={y + 17} textAnchor={it.value < 0 ? "end" : "start"} fontSize={12}
              fontWeight={lit ? 600 : 400} style={{ transition: T, fill: lit ? "var(--fg)" : GREY_TEXT }}
              className="tabular-nums">{fmt(it.value, v.unit, lang)}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Slope({ v, w, focus, lang }: { v: Extract<StoryView, { kind: "slope" }>; w: number; focus?: string[]; lang: Lang }) {
  const h = Math.round(Math.min(360, Math.max(260, w * 0.7)));
  const vals = v.items.flatMap((i) => [i.value, i.b ?? i.value]);
  const y = scale(v.min ?? Math.min(...vals), v.max ?? Math.max(...vals), h - 26, 30);
  const xl = Math.round(w * 0.3), xr = Math.round(w * 0.7);
  // Focused items drawn last, so they sit on top of the grey ones.
  const order = [...v.items].sort((a, b) => Number(on(focus, a.key)) - Number(on(focus, b.key)));
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block w-full h-auto overflow-visible">
      <text x={xl} y={14} textAnchor="middle" fontSize={12} className="fill-[var(--fg-muted)]">{v.from}</text>
      <text x={xr} y={14} textAnchor="middle" fontSize={12} className="fill-[var(--fg-muted)]">{v.to}</text>
      <line x1={xl} x2={xl} y1={24} y2={h - 18} stroke="var(--border-strong)" />
      <line x1={xr} x2={xr} y1={24} y2={h - 18} stroke="var(--border-strong)" />
      {order.map((it) => {
        const lit = on(focus, it.key);
        const c = lit ? colorOf(it) : GREY;
        const b = it.b ?? it.value;
        return (
          <g key={it.key} style={{ transition: T }}>
            <line x1={xl} x2={xr} y1={y(it.value)} y2={y(b)} stroke={c} strokeWidth={lit ? 2.5 : 1.5} style={{ transition: T }} />
            <circle cx={xl} cy={y(it.value)} r={lit ? 4.5 : 3} fill={c} style={{ transition: T }} />
            <circle cx={xr} cy={y(b)} r={lit ? 4.5 : 3} fill={c} style={{ transition: T }} />
            {lit && (
              <>
                <text x={xl - 8} y={y(it.value) + 4} textAnchor="end" fontSize={11} className="fill-[var(--fg)] tabular-nums">
                  {fmt(it.value, v.unit, lang)}
                </text>
                <text x={xr + 8} y={y(b) + 4} textAnchor="start" fontSize={11} className="fill-[var(--fg)] tabular-nums">
                  {fmt(b, v.unit, lang)} · {it.label}
                </text>
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Dots({ v, w, focus, lang }: { v: Extract<StoryView, { kind: "dots" }>; w: number; focus?: string[]; lang: Lang }) {
  const row = 30;
  const labelW = Math.min(140, Math.round(w * 0.34));
  const h = v.items.length * row + 34;
  const vals = v.items.map((i) => i.value).concat(v.ref ? [v.ref.value] : []);
  const lo = v.min ?? Math.min(...vals), hi = v.max ?? Math.max(...vals);
  const x = scale(lo, hi, labelW + 12, w - 16);
  const ticks = niceTicks(lo, hi, w < 420 ? 3 : 4);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block w-full h-auto overflow-visible">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(t)} x2={x(t)} y1={4} y2={h - 22} stroke="var(--border)" />
          <text x={x(t)} y={h - 6} textAnchor="middle" fontSize={11} className="fill-[var(--fg-muted)]">{tick(t, v.unit, lang)}</text>
        </g>
      ))}
      {v.ref && (
        <g>
          <line x1={x(v.ref.value)} x2={x(v.ref.value)} y1={0} y2={h - 22} stroke="var(--fg)" strokeDasharray="4 4" />
        </g>
      )}
      {v.items.map((it, i) => {
        const lit = on(focus, it.key);
        const y = i * row + 18;
        return (
          <g key={it.key}>
            <line x1={labelW + 12} x2={w - 16} y1={y} y2={y} stroke="var(--border)" strokeDasharray="2 4" />
            <text x={labelW} y={y + 4} textAnchor="end" fontSize={12} className={lit ? "fill-[var(--fg)]" : "fill-[var(--fg-muted)]"}>{it.label}</text>
            <circle cx={x(it.value)} cy={y} r={lit ? 6 : 4.5} fill={lit ? colorOf(it) : GREY} style={{ transition: T }} />
            {lit && (
              <text x={x(it.value) + (x(it.value) > w - 70 ? -10 : 10)} y={y - 8} textAnchor={x(it.value) > w - 70 ? "end" : "start"}
                fontSize={11} fontWeight={600} className="fill-[var(--fg)] tabular-nums">{fmt(it.value, v.unit, lang)}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function Waffle({ v, w, focus }: { v: Extract<StoryView, { kind: "waffle" }>; w: number; focus?: string[] }) {
  const side = Math.min(w, 300);
  const cell = side / 10;
  // Round shares to whole squares, giving the leftovers to the largest parts.
  const exact = v.items.map((i) => Math.max(0, i.value));
  const counts = exact.map((e) => Math.floor(e));
  let left = Math.min(100, Math.round(exact.reduce((a, b) => a + b, 0))) - counts.reduce((a, b) => a + b, 0);
  exact.map((e, i) => [e - Math.floor(e), i] as const).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left > 0) { counts[i]++; left--; } });
  const owner: number[] = [];
  counts.forEach((c, i) => { for (let k = 0; k < c; k++) owner.push(i); });
  return (
    <div className="flex flex-wrap items-start gap-4">
      <svg width={side} height={side} viewBox={`0 0 ${side} ${side}`} className="block shrink-0">
        {Array.from({ length: 100 }, (_, k) => {
          const i = owner[k];
          const it = i === undefined ? undefined : v.items[i];
          const fill = !it ? "var(--border)" : on(focus, it.key) ? colorOf(it) : GREY;
          // Fill from the bottom-left, row by row, the way a jar fills.
          const r = 9 - Math.floor(k / 10), c = k % 10;
          return <rect key={k} x={c * cell + 1} y={r * cell + 1} width={cell - 2} height={cell - 2} rx={2} fill={fill} style={{ transition: T }} />;
        })}
      </svg>
      <ul className="text-[12px] leading-[1.6] min-w-[9rem] flex-1">
        {v.items.map((it, i) => (
          <li key={it.key} className={on(focus, it.key) ? "text-fg" : "text-fg-muted"}>
            <span style={{ color: on(focus, it.key) ? colorOf(it) : GREY }}>■ </span>
            {it.label} <span className="tabular-nums">· {counts[i]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Lines({ v, w, focus, lang }: { v: Extract<StoryView, { kind: "lines" }>; w: number; focus?: string[]; lang: Lang }) {
  const h = Math.round(Math.min(340, Math.max(230, w * 0.6)));
  const xs = v.series.flatMap((s) => s.points.map((p) => p[0]));
  const ys = v.series.flatMap((s) => s.points.map((p) => p[1]));
  const y0 = v.yMin ?? Math.min(...ys), y1 = v.yMax ?? Math.max(...ys);
  const x = scale(Math.min(...xs), Math.max(...xs), PAD.l, w - PAD.r - 64);
  const y = scale(y0, y1, h - PAD.b, PAD.t);
  const order = [...v.series].sort((a, b) => Number(on(focus, a.key)) - Number(on(focus, b.key)));
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} className="block w-full h-auto overflow-visible">
      {niceTicks(y0, y1, 4).map((t) => (
        <g key={t}>
          <line x1={PAD.l} x2={w - PAD.r - 64} y1={y(t)} y2={y(t)} stroke="var(--border-strong)" />
          <text x={PAD.l - 8} y={y(t) + 4} textAnchor="end" fontSize={11} className="fill-[var(--fg-muted)]">{tick(t, v.unit, lang)}</text>
        </g>
      ))}
      {yearTicks(Math.min(...xs), Math.max(...xs), w - 40).map((t) => (
        <text key={t} x={x(t)} y={h - 8} textAnchor="middle" fontSize={11} className="fill-[var(--fg-muted)]">{t}</text>
      ))}
      {v.ref && (
        <g>
          <line x1={PAD.l} x2={w - PAD.r - 64} y1={y(v.ref.y)} y2={y(v.ref.y)} stroke="var(--fg)" strokeDasharray="4 4" />
          <text x={PAD.l + 4} y={y(v.ref.y) - 5} fontSize={11} className="fill-[var(--fg-muted)]">{v.ref.label}</text>
        </g>
      )}
      {order.map((s) => {
        const lit = on(focus, s.key);
        const last = s.points[s.points.length - 1];
        return (
          <g key={s.key}>
            <path d={linePath(s.points, x, y, v.gap ?? 1)} fill="none" stroke={lit ? s.color : GREY} strokeWidth={lit ? 2.5 : 1.5}
              strokeLinejoin="round" style={{ transition: T }} />
            {lit && (
              <text x={x(last[0]) + 6} y={y(last[1]) + 4} fontSize={11} fontWeight={600} style={{ fill: s.color }}>{s.label}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function View({ v, w, focus, lang }: { v: StoryView; w: number; focus?: string[]; lang: Lang }) {
  switch (v.kind) {
    case "bars": return <Bars v={v} w={w} focus={focus} lang={lang} />;
    case "slope": return <Slope v={v} w={w} focus={focus} lang={lang} />;
    case "dots": return <Dots v={v} w={w} focus={focus} lang={lang} />;
    case "waffle": return <Waffle v={v} w={w} focus={focus} />;
    case "lines": return <Lines v={v} w={w} focus={focus} lang={lang} />;
  }
}

export function Story({ spec, lang }: { spec: StorySpec; lang: Lang }) {
  const [step, setStep] = useState(0);
  const steps = useRef<(HTMLDivElement | null)[]>([]);
  const [wrap, width] = useWidth<HTMLDivElement>();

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

  const s = spec.steps[Math.min(step, spec.steps.length - 1)];
  const view = spec.views[s.view] ?? spec.views[0];

  return (
    <section className="my-12 relative" aria-label={spec.title}>
      <div className="sticky top-[60px] z-10 bg-bg pt-2 pb-3 max-sm:-mx-6 max-sm:px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-muted mb-1">
          {lang === "id" ? "Gulir untuk mengikuti" : "Scroll to follow"} · {step + 1}/{spec.steps.length}
        </p>
        <h3 className="text-[16px] sm:text-[17px] font-medium leading-[1.35] text-fg text-balance mb-2">{spec.title}</h3>
        <div ref={wrap} className="relative max-h-[52svh] overflow-hidden" role="img" aria-label={spec.alt}>
          {s.note && (
            <p className="mb-1 text-[13px] font-semibold text-[var(--brand-ink)] tabular-nums">{s.note}</p>
          )}
          <div key={s.view} className="sw-story-in">
            <View v={view} w={width} focus={s.focus} lang={lang} />
          </div>
        </div>
        <p className="mt-1 text-[11px] leading-[1.5] text-fg-muted">{spec.source}</p>
      </div>

      <div className="relative z-20">
        {spec.steps.map((st, i) => (
          <div
            key={i}
            ref={(el) => { steps.current[i] = el; }}
            data-step={i}
            className="min-h-[65svh] flex items-center first:min-h-[40svh] last:min-h-[50svh]"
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
    </section>
  );
}
