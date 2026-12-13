"use client";
// app/components/reading/SurvivorViz.tsx
//
// Two hand-drawn views for survivorship bias, both light enough for a phone
// (plain SVG, no library, under a thousand shapes):
//
// BomberViz: the bomber of the Abraham Wald story. The reader taps the part
// they would armour, is told what that choice means, and can then show
// where the planes that never came back were hit.
//
// FadeViz: a whole cohort as one square each. First every square looks
// alike, as they did when they were new; then each fades by what became of
// it; then only the survivors are left, which is all we usually see.
import { useEffect, useMemo, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import type { BomberViz as BomberSpec, BomberZone, FadeViz as FadeSpec } from "@/app/lib/reading/types";
import { BOMBER, type Pt } from "@/app/lib/reading/viz/bomber";
import { INK } from "@/app/lib/reading/format";
import { prefersReducedMotion, useWidth } from "./chartKit";

const HOLE = INK.second;
const ZONES: BomberZone[] = ["wing", "body", "tail", "engine", "cockpit"];
const HOLED: BomberZone[] = ["wing", "body", "tail"];

const chip = (on: boolean) =>
  `min-h-[36px] rounded-full border px-3 text-[13px] transition-colors ${
    on ? "border-[var(--brand-ink)] bg-[var(--brand-ink)] text-white" : "border-border text-fg hover:border-border-strong"
  }`;
const button =
  "min-h-[40px] rounded-full border border-[var(--brand-ink)] px-4 text-[14px] font-medium text-[var(--brand-ink)] hover:bg-[var(--brand-ink)] hover:text-white transition-colors";

const poly = (ps: Pt[]) => ps.map(([x, y]) => `${x},${y}`).join(" ");

export function BomberViz({ spec, lang }: { spec: BomberSpec; lang: Lang }) {
  const [picked, setPicked] = useState<BomberZone | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hover, setHover] = useState<BomberZone | null>(null);
  const pick = (z: BomberZone) => { setPicked(z); setRevealed(false); };
  const reset = () => { setPicked(null); setRevealed(false); };

  // Each part as a tappable shape. The fill shows which part is picked.
  const fill = (z: BomberZone) => (picked === z ? INK.point : "var(--fg)");
  const fillOpacity = (z: BomberZone) => (picked === z ? 0.38 : hover === z && !picked ? 0.2 : 0.1);
  const zoneProps = (z: BomberZone) => ({
    role: "button" as const,
    tabIndex: 0,
    "aria-label": spec.zones[z],
    "aria-pressed": picked === z,
    onClick: () => pick(z),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(z); }
    },
    onPointerEnter: () => setHover(z),
    onPointerLeave: () => setHover(null),
    fill: fill(z),
    fillOpacity: fillOpacity(z),
    stroke: "var(--fg-muted)",
    strokeWidth: 1.2,
    className: "cursor-pointer outline-none focus-visible:stroke-[var(--brand-ink)]",
    style: { transition: "fill-opacity .25s" },
  });

  const said = picked
    ? (HOLED.includes(picked) ? spec.pickedHoled : spec.pickedClean).replace("{zone}", spec.zones[picked].toLowerCase())
    : spec.ask;
  const [ex, ey] = BOMBER.engineR;
  const [cx, cy, crx, cry] = BOMBER.cockpit;

  return (
    <figure className="my-10">
      <h3 className="text-[17px] sm:text-[19px] leading-[1.3] font-medium tracking-[-0.015em] text-fg text-balance mb-3">{spec.title}</h3>
      <p className="text-[15px] leading-[1.6] text-fg mb-3 min-h-[48px]" aria-live="polite">{said}</p>

      <div className="mx-auto max-w-[520px]">
        <svg viewBox="0 0 400 360" role="group" aria-label={spec.alt} className="block w-full h-auto select-none touch-manipulation">
          {BOMBER.wings.map((w, i) => <polygon key={`w${i}`} points={poly(w)} {...zoneProps("wing")} />)}
          {BOMBER.tail.map((t, i) => <polygon key={`t${i}`} points={poly(t)} {...zoneProps("tail")} />)}
          <path d={BOMBER.fuselage} {...zoneProps("body")} />
          {BOMBER.engines.map(([x, y], i) => <ellipse key={`e${i}`} cx={x} cy={y} rx={ex} ry={ey} {...zoneProps("engine")} />)}
          <ellipse cx={cx} cy={cy} rx={crx} ry={cry} {...zoneProps("cockpit")} />

          <g pointerEvents="none" style={{ transition: "opacity .5s" }} opacity={revealed ? 0.35 : 1}>
            {BOMBER.holes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.2} fill={HOLE} />)}
          </g>
          <g pointerEvents="none" style={{ transition: "opacity .6s" }} opacity={revealed ? 1 : 0}>
            {BOMBER.lost.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={3.6} fill="none" stroke="var(--fg)" strokeWidth={1.8} />
            ))}
          </g>
        </svg>
      </div>

      <div role="group" aria-label={lang === "id" ? "Pilih bagian pesawat" : "Choose a part of the plane"} className="mt-3 flex flex-wrap gap-1.5">
        {ZONES.map((z) => (
          <button key={z} type="button" onClick={() => pick(z)} aria-pressed={picked === z} className={chip(picked === z)}>
            {spec.zones[z]}
          </button>
        ))}
      </div>

      {revealed && <p className="mt-3 text-[15px] leading-[1.6] text-fg" aria-live="polite">{spec.reveal}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
        {picked && !revealed && (
          <button type="button" onClick={() => setRevealed(true)} className={button}>{spec.revealButton}</button>
        )}
        {picked && revealed && (
          <button type="button" onClick={reset} className={button}>{spec.again}</button>
        )}
        <span className="flex items-center gap-1.5 text-[12px] text-fg-muted">
          <svg width="10" height="10" aria-hidden><circle cx="5" cy="5" r="4" fill={HOLE} /></svg>
          {spec.legendBack}
        </span>
        {revealed && (
          <span className="flex items-center gap-1.5 text-[12px] text-fg-muted">
            <svg width="12" height="12" aria-hidden><circle cx="6" cy="6" r="4.4" fill="none" stroke="var(--fg)" strokeWidth="1.8" /></svg>
            {spec.legendLost}
          </span>
        )}
      </div>

      <figcaption className="text-[13px] sm:text-[12px] leading-[1.6] text-fg-muted mt-3">{spec.caption}</figcaption>
    </figure>
  );
}

/** A fixed shuffle, so the page draws the same picture on the server and in the browser. */
function shuffled(n: number, seed: number): number[] {
  const out = Array.from({ length: n }, (_, i) => i);
  let s = seed >>> 0;
  const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}

export function FadeViz({ spec }: { spec: FadeSpec; lang: Lang }) {
  const [ref, w] = useWidth<HTMLDivElement>(640);
  const [step, setStep] = useState(0);
  const total = spec.groups.reduce((a, g) => a + g.count, 0);
  // Which group each square belongs to, shuffled so the survivors are
  // scattered through the cohort as they were when the songs were new.
  const squares = useMemo(() => {
    const group: number[] = [];
    spec.groups.forEach((g, gi) => { for (let k = 0; k < g.count; k++) group.push(gi); });
    const order = shuffled(total, 1965);
    return order.map((o, i) => ({ g: group[o], delay: ((i * 7919) % 600) }));
  }, [spec.groups, total]);

  const cols = w < 420 ? 26 : w < 560 ? 32 : 38;
  const cell = w / cols;
  const size = Math.max(4, cell * 0.78);
  const rows = Math.ceil(total / cols);
  const h = Math.ceil(rows * cell);
  const show = spec.steps[step].show;
  const [still, setStill] = useState(false);
  useEffect(() => setStill(!!prefersReducedMotion()), []);

  return (
    <figure className="my-10">
      <h3 className="text-[17px] sm:text-[19px] leading-[1.3] font-medium tracking-[-0.015em] text-fg text-balance mb-3">{spec.title}</h3>
      <div role="group" aria-label={spec.title} className="flex flex-wrap gap-1.5 mb-3">
        {spec.steps.map((s, i) => (
          <button key={i} type="button" onClick={() => setStep(i)} aria-pressed={step === i} className={chip(step === i)}>
            {s.chip}
          </button>
        ))}
      </div>
      <p className="text-[15px] leading-[1.6] text-fg mb-3 min-h-[48px]" aria-live="polite">{spec.steps[step].text}</p>

      <div ref={ref}>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={spec.alt} className="block w-full h-auto">
          {squares.map(({ g, delay }, i) => {
            const grp = spec.groups[g];
            const color = show === "all" ? INK.point : grp.color;
            const opacity = show === "all" ? 0.85 : show === "fate" ? grp.fade : g === 0 ? 1 : 0;
            return (
              <rect
                key={i}
                x={(i % cols) * cell}
                y={Math.floor(i / cols) * cell}
                width={size}
                height={size}
                rx={size * 0.18}
                fill={color}
                opacity={opacity}
                style={still ? undefined : { transition: "opacity .7s ease, fill .7s ease", transitionDelay: `${delay}ms` }}
              />
            );
          })}
        </svg>
      </div>

      {show !== "all" && (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[12px] text-fg-muted">
          {spec.groups.map((g, gi) => (show === "keep" && gi > 0 ? null : (
            <li key={gi} className="flex items-center gap-1.5 tabular-nums">
              <svg width="10" height="10" aria-hidden><rect width="10" height="10" rx="2" fill={g.color} opacity={Math.max(g.fade, 0.25)} /></svg>
              {g.label}: {g.count}
            </li>
          )))}
        </ul>
      )}
      <figcaption className="text-[13px] sm:text-[12px] leading-[1.6] text-fg-muted mt-3">{spec.caption}</figcaption>
    </figure>
  );
}
