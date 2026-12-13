"use client";
// app/components/reading/SurvivorViz.tsx
//
// Two views for survivorship bias, both light enough for a phone (plain SVG
// and CSS transitions; framer-motion only to know when a view is on screen):
//
// BomberViz: the bomber of the Abraham Wald story, drawn from the openly
// licensed Survivorship-bias.svg on Wikimedia Commons (credit in the
// caption and in viz/bomber.ts). It draws itself in and its bullet holes
// land when it comes into view; the reader taps the part they would armour,
// is told what that choice means, and can then show where the planes that
// never came back were hit.
//
// FadeViz: a whole cohort as one square each. The squares fill in when the
// view comes on screen, all alike, as the songs were when they were new;
// then each fades by what became of it; then only the survivors are left,
// which is all we usually see.
//
// Both hold still for a reader who asks for reduced motion.
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";
import type { Lang } from "@/app/lib/ui-text";
import type { BomberViz as BomberSpec, BomberZone, FadeViz as FadeSpec } from "@/app/lib/reading/types";
import { BOMBER } from "@/app/lib/reading/viz/bomber";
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

/** True once the element has been on screen; at once when motion is reduced. */
function useSeen<T extends Element>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [still, setStill] = useState(false);
  useEffect(() => setStill(!!prefersReducedMotion()), []);
  return { ref, seen: inView || still, still };
}

/** A mark that settles from `from` times its size to its own size. */
const grow = (on: boolean, from: number): React.CSSProperties => ({
  transformBox: "fill-box",
  transformOrigin: "center",
  transform: on ? "scale(1)" : `scale(${from})`,
});

/** A CSS transition, or none when motion is reduced. */
const ease = (still: boolean, what: string, ms: number, delay = 0): React.CSSProperties | undefined =>
  still ? undefined : { transition: `${what} ${ms}ms cubic-bezier(.2,.7,.2,1)`, transitionDelay: `${delay}ms` };

export function BomberViz({ spec, lang }: { spec: BomberSpec; lang: Lang }) {
  const [picked, setPicked] = useState<BomberZone | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [hover, setHover] = useState<BomberZone | null>(null);
  const { ref, seen, still } = useSeen<HTMLDivElement>();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pick = (z: BomberZone) => { setPicked(z); setRevealed(false); };
  const reset = () => { setPicked(null); setRevealed(false); };

  // Each part is the plane's own silhouette, cut to that part, so a tap
  // anywhere on it picks the part and the picked part lights up in shape.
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
    d: BOMBER.outline,
    clipPath: `url(#${uid}${z})`,
    fill: picked === z ? INK.point : "var(--fg)",
    fillOpacity: picked === z ? 0.42 : hover === z && !picked ? 0.16 : 0.05,
    stroke: "none",
    className: "cursor-pointer outline-none focus-visible:[stroke:var(--brand-ink)] focus-visible:[stroke-width:2]",
    style: { transition: "fill-opacity .25s, fill .25s" },
  });

  const said = picked
    ? (HOLED.includes(picked) ? spec.pickedHoled : spec.pickedClean).replace("{zone}", spec.zones[picked].toLowerCase())
    : spec.ask;
  const n = BOMBER.holes.length;

  return (
    <figure className="my-10">
      <h3 className="text-[17px] sm:text-[19px] leading-[1.3] font-medium tracking-[-0.015em] text-fg text-balance mb-3">{spec.title}</h3>
      <p className="text-[15px] leading-[1.6] text-fg mb-3 min-h-[48px]" aria-live="polite">{said}</p>

      <div ref={ref} className="mx-auto max-w-[560px]">
        <svg viewBox={BOMBER.viewBox} role="group" aria-label={spec.alt} className="block w-full h-auto select-none touch-manipulation">
          <defs>
            {ZONES.map((z) => (
              <clipPath key={z} id={`${uid}${z}`}>
                {BOMBER.zones[z].map(([x, y, w, h], i) => <rect key={i} x={x} y={y} width={w} height={h} />)}
              </clipPath>
            ))}
          </defs>

          {/* The drawing: the silhouette draws itself in, then its panel lines. */}
          <path
            d={BOMBER.outline}
            fill="var(--bg)"
            stroke="var(--fg)"
            strokeWidth={0.9}
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={seen ? 0 : 1}
            style={ease(still, "stroke-dashoffset", 1400)}
          />
          <g
            fill="none"
            stroke="var(--fg-muted)"
            strokeWidth={0.45}
            opacity={seen ? 1 : 0}
            style={ease(still, "opacity", 700, 700)}
            pointerEvents="none"
          >
            {BOMBER.lines.map((d, i) => <path key={i} d={d} />)}
            {BOMBER.light.map((d, i) => <path key={`l${i}`} d={d} fill="var(--bg)" stroke="var(--fg)" />)}
            {BOMBER.dark.map((d, i) => <path key={`d${i}`} d={d} fill="var(--fg)" stroke="none" />)}
          </g>

          {ZONES.map((z) => <path key={z} {...zoneProps(z)} />)}

          {/* Bullet holes, landing from nose to tail. */}
          <g pointerEvents="none" opacity={revealed ? 0.3 : 1} style={ease(still, "opacity", 500)}>
            {BOMBER.holes.map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={1.9}
                fill={HOLE}
                opacity={seen ? 1 : 0}
                style={{ ...grow(seen, 2.4), ...ease(still, "opacity, transform", 320, 900 + Math.round((i / n) * 1500)) }}
              />
            ))}
          </g>

          {/* The planes that never came back: rings that close in on the
              engines and the cockpit, one after another. */}
          <g pointerEvents="none">
            {BOMBER.lost.map(([x, y], i) => (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={3.4}
                fill="none"
                stroke="var(--fg)"
                strokeWidth={1.3}
                opacity={revealed ? 1 : 0}
                style={{ ...grow(revealed, 3), ...ease(still, "opacity, transform", 450, revealed ? i * 90 : 0) }}
              />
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
  const { ref: seenRef, seen } = useSeen<HTMLDivElement>();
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

      <div ref={seenRef}><div ref={ref}>
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={spec.alt} className="block w-full h-auto">
          {squares.map(({ g, delay }, i) => {
            const grp = spec.groups[g];
            const color = show === "all" ? INK.point : grp.color;
            // Before the view is on screen every square waits unseen, then the
            // whole class of 1965 fills in, square by square.
            const opacity = !seen ? 0 : show === "all" ? 0.85 : show === "fate" ? grp.fade : g === 0 ? 1 : 0;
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
      </div></div>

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
