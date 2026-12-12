"use client";
// app/components/reading/chartKit.ts
// The small pieces every hand-drawn chart here shares: the chart's own width
// (so text is drawn at real pixel sizes rather than shrunk with a viewBox),
// linear scales, and a line path that breaks where a year is missing.
import { useEffect, useRef, useState } from "react";

export const PAD = { l: 52, r: 14, t: 18, b: 30 };

/** The element's width in CSS pixels, kept up to date. */
export function useWidth<T extends HTMLElement>(fallback = 640) {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(fallback);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => { const w = el.clientWidth; if (w > 0) setWidth(w); };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export const chartHeight = (w: number) => Math.round(Math.min(380, Math.max(240, w * 0.62)));

export function scale(d0: number, d1: number, r0: number, r1: number) {
  const k = (r1 - r0) / (d1 - d0 || 1);
  const f = (v: number) => r0 + (v - d0) * k;
  f.invert = (p: number) => d0 + (p - r0) / k;
  return f;
}

/** "M…L…" through the points, starting a new run wherever x jumps by more than `gap`. */
export function linePath(points: [number, number][], x: (v: number) => number, y: (v: number) => number, gap = Infinity): string {
  let d = "";
  points.forEach(([px, py], i) => {
    const jump = i === 0 || px - points[i - 1][0] > gap;
    d += `${jump ? "M" : "L"}${x(px).toFixed(1)},${y(py).toFixed(1)}`;
  });
  return d;
}

/** Years to label on the x axis: the ends, and a few evenly between. */
export function yearTicks(x0: number, x1: number, width: number): number[] {
  const span = x1 - x0;
  const room = Math.max(2, Math.floor(width / 70));
  const step = [1, 2, 5, 10, 20, 25].find((s) => span / s <= room) ?? 25;
  const out: number[] = [];
  for (let v = Math.ceil(x0 / step) * step; v <= x1; v += step) out.push(v);
  return out;
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
