"use client";
// app/components/reading/LineChart.tsx
//
// A line chart drawn here rather than shipped as a picture, so a reader can
// tap or drag along it and read the value for any year. The title says the
// point; the caption says what is drawn and where it came from. On a phone
// it is a few hundred bytes of SVG, not a 1600px PNG.
//
// 17 Dec 2026, from the research on data stories (Burn-Murdoch, Muth): with
// more than one line, each line carries its name at its end instead of a
// legend; `focus` keeps one line in colour and greys the rest; `notes` put a
// few words beside the points that matter. On a phone the notes would cover
// the lines, so they become numbered dots with the words under the chart.
import { useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import type { LineChartSpec, Series } from "@/app/lib/reading/types";
import { fmt, INK, niceTicks, tick } from "@/app/lib/reading/format";
import { PAD, chartHeight, linePath, scale, useWidth, yearTicks } from "./chartKit";

export function LineChart({ spec, lang }: { spec: LineChartSpec; lang: Lang }) {
  const [wrap, width] = useWidth<HTMLDivElement>();
  const height = chartHeight(width);
  const [active, setActive] = useState<number | null>(null);

  const xs = Array.from(new Set(spec.series.flatMap((s) => s.points.map((p) => p[0])))).sort((a, b) => a - b);
  const ys = spec.series.flatMap((s) => s.points.map((p) => p[1]));
  const y0 = spec.yMin ?? Math.min(...ys);
  const y1 = spec.yMax ?? Math.max(...ys);
  const multi = spec.series.length > 1;
  const dim = (s: Series) => !!spec.focus && s.key !== spec.focus;
  const colorOf = (s: Series) => (dim(s) ? INK.grey : s.color);
  // Room on the right for the names at the line ends.
  const longest = multi ? Math.max(...spec.series.map((s) => s.label.length)) : 0;
  const right = multi ? Math.min(Math.round(width * 0.32), Math.max(PAD.r, Math.round(longest * 6.6) + 12 + (width < 480 && spec.notes?.length ? 9 : 0))) : PAD.r;
  const xEnd = width - right;
  const x = scale(xs[0], xs[xs.length - 1], PAD.l, xEnd);
  const y = scale(y0, y1, height - PAD.b, PAD.t);
  const yt = niceTicks(y0, y1, 4);
  const xt = yearTicks(xs[0], xs[xs.length - 1], width);

  const pick = (clientX: number, el: Element) => {
    const r = el.getBoundingClientRect();
    const px = ((clientX - r.left) / r.width) * width;
    const v = x.invert(px);
    let best = 0;
    xs.forEach((xv, i) => { if (Math.abs(xv - v) < Math.abs(xs[best] - v)) best = i; });
    setActive(best);
  };

  const at = active !== null ? xs[active] : null;
  const rows = at === null ? [] : spec.series
    .map((s) => ({ s, p: s.points.find((p) => p[0] === at) }))
    .filter((r): r is { s: typeof spec.series[number]; p: [number, number] } => !!r.p);
  const tipLeft = at === null ? 0 : (x(at) / width) * 100;

  // Notes on a phone would cover the lines: numbered dots, words below.
  const small = width < 480;
  const notes = (spec.notes ?? []).flatMap((n) => {
    const s = spec.series.find((q) => q.key === n.series) ?? spec.series[0];
    const i = s.points.findIndex((p) => p[0] === n.x);
    if (i < 0) return [];
    return [{ text: n.text, p: s.points[i], pos: markLabel(s.points, i, x, y) }];
  });

  return (
    <figure className="my-8" data-chart-figure>
      <h3 className="text-[16px] sm:text-[17px] font-medium leading-[1.35] text-fg text-balance mb-3">{spec.title}</h3>
      <div ref={wrap} className="relative select-none">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={spec.alt}
          tabIndex={0}
          className="block w-full h-auto overflow-visible outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-ink)] rounded"
          style={{ touchAction: "pan-y" }}
          onPointerDown={(e) => pick(e.clientX, e.currentTarget)}
          onPointerMove={(e) => { if (e.pointerType === "mouse" || e.buttons) pick(e.clientX, e.currentTarget); }}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") setActive(null); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") setActive((a) => Math.min(xs.length - 1, (a ?? -1) + 1));
            else if (e.key === "ArrowLeft") setActive((a) => Math.max(0, (a ?? xs.length) - 1));
            else if (e.key === "Escape") setActive(null);
            else return;
            e.preventDefault();
          }}
        >
          {yt.map((v) => (
            <g key={v}>
              <line x1={PAD.l} x2={xEnd} y1={y(v)} y2={y(v)} stroke="var(--border-strong)" strokeWidth={1} />
              <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" fontSize={11} className="fill-[var(--fg-muted)]">{tick(v, spec.unit, lang)}</text>
            </g>
          ))}
          {xt.map((v) => (
            <text key={v} x={x(v)} y={height - 8} textAnchor="middle" fontSize={11} className="fill-[var(--fg-muted)]">{v}</text>
          ))}
          {spec.ref && (
            <g>
              <line x1={PAD.l} x2={xEnd} y1={y(spec.ref.y)} y2={y(spec.ref.y)} stroke={INK.greyDark} strokeDasharray="4 4" strokeWidth={1.2} />
              <text x={xEnd} y={y(spec.ref.y) - 6} textAnchor="end" fontSize={11} className="fill-[var(--fg-muted)]">{spec.ref.label}</text>
            </g>
          )}
          {/* Grey lines first, so the line the chart is about sits on top. */}
          {[...spec.series].sort((a, b) => Number(!dim(a)) - Number(!dim(b))).map((s) => (
            <g key={s.key}>
              <path d={linePath(s.points, x, y)} pathLength={1} className="sw-draw" fill="none" stroke={colorOf(s)} strokeWidth={dim(s) ? 1.6 : 2.5} strokeLinejoin="round" strokeLinecap="round" />
              {spec.dots && s.points.map(([px, py]) => (
                <circle key={px} cx={x(px)} cy={y(py)} r={dim(s) ? 2.5 : 3.5} fill={colorOf(s)} />
              ))}
            </g>
          ))}
          {multi && endLabels(spec.series, y).map(({ s, ly, py }) => (
            <g key={s.key}>
              {Math.abs(ly - py) > 3 && (
                <line x1={x(s.points[s.points.length - 1][0]) + 3} x2={xEnd + 5} y1={py} y2={ly - 4} stroke={colorOf(s)} strokeWidth={1} />
              )}
              <text x={xEnd + 7 + (small && notes.some((n) => n.p === s.points[s.points.length - 1]) ? 9 : 0)} y={ly} fontSize={12} fontWeight={dim(s) ? 400 : 600}
                className={dim(s) ? "fill-[var(--fg-muted)]" : undefined} style={dim(s) ? undefined : { fill: s.color }}>
                {s.label}
              </text>
            </g>
          ))}
          {notes.map((n, k) => (
            <g key={`note-${k}`}>
              <circle cx={x(n.p[0])} cy={y(n.p[1])} r={small ? 8 : 4} fill={small ? "var(--fg)" : "var(--bg)"} stroke="var(--fg)" strokeWidth={1.5} />
              {small ? (
                <text x={x(n.p[0])} y={y(n.p[1]) + 3.5} textAnchor="middle" fontSize={10} fontWeight={600} className="fill-[var(--bg)]">{k + 1}</text>
              ) : (
                <text x={x(n.p[0]) + n.pos.dx} y={y(n.p[1]) + n.pos.dy} textAnchor={n.pos.anchor} fontSize={12} className="fill-[var(--fg)]"
                  paintOrder="stroke" stroke="var(--bg)" strokeWidth={4} strokeLinejoin="round">{n.text}</text>
              )}
            </g>
          ))}
          {placeMarks(spec.marks ?? [], spec.series[0].points, x, y, (v) => fmt(v, spec.unit, lang)).map(({ m, i, pos }) => {
            const pts = spec.series[0].points;
            if (at === m) return null;
            const p = pts[i];
            return (
              <g key={m}>
                <circle cx={x(p[0])} cy={y(p[1])} r={4} fill={spec.series[0].color} stroke="var(--bg)" strokeWidth={2} />
                <text x={x(p[0]) + pos.dx} y={y(p[1]) + pos.dy} textAnchor={pos.anchor} fontSize={11} fontWeight={500} className="fill-[var(--fg)]" paintOrder="stroke" stroke="var(--bg)" strokeWidth={3} strokeLinejoin="round">
                  {fmt(p[1], spec.unit, lang)}
                </text>
              </g>
            );
          })}
          {at !== null && (
            <g>
              <line x1={x(at)} x2={x(at)} y1={PAD.t} y2={height - PAD.b} stroke={INK.greyDark} strokeWidth={1} />
              {rows.map(({ s, p }) => (
                <circle key={s.key} cx={x(p[0])} cy={y(p[1])} r={5} fill={s.color} stroke="var(--bg)" strokeWidth={2} />
              ))}
            </g>
          )}
        </svg>
        {at !== null && rows.length > 0 && (
          <div
            aria-live="polite"
            className="pointer-events-none absolute top-0 rounded-lg border border-border bg-bg/95 px-3 py-2 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.3)]"
            style={{ left: `${tipLeft}%`, transform: `translateX(${tipLeft > 60 ? "-105%" : "5%"})` }}
          >
            <p className="font-mono text-[11px] text-fg-muted">{at}</p>
            {rows.map(({ s, p }) => (
              <p key={s.key} className="text-[13px] font-medium text-fg tabular-nums whitespace-nowrap">
                {multi && <span style={{ color: colorOf(s) }}>● </span>}
                {multi && <span className="font-normal text-fg-muted">{s.label} </span>}
                {fmt(p[1], spec.unit, lang)}
              </p>
            ))}
          </div>
        )}
      </div>
      {small && notes.length > 0 && (
        <ol className="mt-2 space-y-1 text-[13px] leading-[1.5] text-fg">
          {notes.map((n, k) => (
            <li key={k} className="flex gap-2">
              <span aria-hidden="true" className="mt-[1px] inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[var(--fg)] text-[10px] font-semibold text-[var(--bg)]">{k + 1}</span>
              <span>{n.text}</span>
            </li>
          ))}
        </ol>
      )}
      {spec.caption && <figcaption className="text-[13px] sm:text-[12px] leading-[1.6] text-fg-muted mt-2.5">{spec.caption}</figcaption>}
    </figure>
  );
}

/**
 * Where each line's name goes at its right end: level with its last point,
 * then pushed apart so two names never sit on top of each other.
 */
function endLabels(series: Series[], y: (v: number) => number) {
  const gap = 14;
  const rows = series
    .filter((s) => s.points.length > 0)
    .map((s) => { const py = y(s.points[s.points.length - 1][1]); return { s, py, ly: py + 4 }; })
    .sort((a, b) => a.ly - b.ly);
  for (let i = 1; i < rows.length; i++) rows[i].ly = Math.max(rows[i].ly, rows[i - 1].ly + gap);
  return rows;
}

type MarkPos = { dx: number; dy: number; anchor: "start" | "middle" | "end" };

/**
 * Places every mark label, then moves a label below its point when its box
 * would overlap the label before it (two marks close together on a phone).
 */
function placeMarks(
  marks: number[],
  pts: [number, number][],
  x: (v: number) => number,
  y: (v: number) => number,
  label: (v: number) => string,
): { m: number; i: number; pos: MarkPos }[] {
  const out: { m: number; i: number; pos: MarkPos; box: [number, number, number, number] }[] = [];
  const boxOf = (i: number, pos: MarkPos): [number, number, number, number] => {
    const w = label(pts[i][1]).length * 6.4;
    const cx = x(pts[i][0]) + pos.dx;
    const left = pos.anchor === "start" ? cx : pos.anchor === "end" ? cx - w : cx - w / 2;
    const base = y(pts[i][1]) + pos.dy;
    return [left, base - 11, left + w, base + 2];
  };
  const hits = (a: number[], b: number[]) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  for (const m of [...marks].sort((a, b) => a - b)) {
    const i = pts.findIndex((q) => q[0] === m);
    if (i < 0) continue;
    let pos = markLabel(pts, i, x, y);
    let box = boxOf(i, pos);
    if (out.some((o) => hits(o.box, box))) {
      const flipped: MarkPos = { ...pos, dy: pos.dy < 0 ? 18 : -10 };
      const fbox = boxOf(i, flipped);
      if (!out.some((o) => hits(o.box, fbox))) {
        pos = flipped;
        box = fbox;
      }
    }
    out.push({ m, i, pos, box });
  }
  return out.map(({ m, i, pos }) => ({ m, i, pos }));
}

/**
 * Where a point's label goes so it sits in the empty side of the line.
 * A falling line leaves room above-right and below-left of a point;
 * a rising one, above-left and below-right. The ends of the line take
 * the side that stays inside the chart.
 */
function markLabel(
  pts: [number, number][],
  i: number,
  x: (v: number) => number,
  y: (v: number) => number,
): MarkPos {
  const a = pts[Math.max(0, i - 1)];
  const b = pts[Math.min(pts.length - 1, i + 1)];
  const run = x(b[0]) - x(a[0]) || 1;
  const slope = (y(b[1]) - y(a[1])) / run; // screen pixels: positive means falling
  const above = -10;
  const below = 18;
  if (Math.abs(slope) < 0.15) {
    if (i === pts.length - 1) return { dx: 0, dy: above, anchor: "end" };
    if (i === 0) return { dx: 0, dy: above, anchor: "start" };
    return { dx: 0, dy: above, anchor: "middle" };
  }
  const falling = slope > 0;
  if (i === pts.length - 1) return falling ? { dx: -6, dy: below, anchor: "end" } : { dx: -6, dy: above, anchor: "end" };
  if (i === 0) return falling ? { dx: 6, dy: above, anchor: "start" } : { dx: 6, dy: below, anchor: "start" };
  return falling ? { dx: 6, dy: above, anchor: "start" } : { dx: -6, dy: above, anchor: "end" };
}
