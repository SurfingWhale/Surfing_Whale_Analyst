"use client";
// app/components/reading/Scene.tsx
//
// A small illustration the reader plays with, drawn before a picture
// (types.ts: Scene). Plain SVG and HTML, no library: it costs a phone about
// as much as a paragraph. Three kinds:
//   icons  – little pictures that re-colour as the reader taps through steps
//   whatif – a slider; the outputs move with it
//   sample – a chance process the reader runs again and again
// Motion is CSS only (globals.css: .sw-pop, .sw-dot, .sw-grow): the little
// pictures pop in when the block rises into view and when a step adds more,
// bars grow in, each run's pictures are dealt again. Reduced motion turns
// all of it off.
import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import type { IconsScene, SampleScene, Scene as SceneSpec, SceneIcon, SceneTone, WhatIfScene } from "@/app/lib/reading/types";
import { fmt, INK } from "@/app/lib/reading/format";
import dynamic from "next/dynamic";

// The isometric power-system picture is bigger, so it loads only where used.
const GridScene = dynamic(() => import("./GridScene").then((m) => m.GridScene), { ssr: false });
// The same for the little figures standing in a living isometric place.
const IsoCrowd = dynamic(() => import("./IsoCrowd").then((m) => m.IsoCrowd), { ssr: false });

// ── Pictures, on a 24 × 24 grid. Stroked ones are drawn as lines.
const ICON: Record<SceneIcon, { d: string; line?: boolean }> = {
  person: { d: "M12 2.5a3.5 3.5 0 1 1 0 7a3.5 3.5 0 0 1 0-7zM5 21v-3.5C5 14 8 11.5 12 11.5s7 2.5 7 6V21z" },
  seat: { d: "M5 4h14v7H5zM3 12h18v3H3zM5 16h2.5v5H5zM16.5 16H19v5h-2.5z" },
  shop: { d: "M3 9l2-5h14l2 5zM4 10.5h16V20h-6v-5h-4v5H4z" },
  bike: { d: "M2 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M15 17.5a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0M5.5 17.5L9 9h6l3.5 8.5M9 9l3.5 8.5M13 6h3", line: true },
  cup: { d: "M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17.5 9h1a2.5 2.5 0 0 1 0 5h-1v-1.5h1a1 1 0 0 0 0-2h-1zM3 20h15v1.5H3z" },
  baby: { d: "M12 3a3.5 3.5 0 1 1 0 7a3.5 3.5 0 0 1 0-7zM7 11.5h10l-1.2 9.5H8.2z" },
  shoe: { d: "M2 14l2-7h4l2 3h4l7 3c1 .5 1 1.5 1 2v2H2z" },
  ball: { d: "M12 2.5a9.5 9.5 0 1 1 0 19a9.5 9.5 0 0 1 0-19zM12 7.5l4 3l-1.5 4.5h-5L8 10.5z", line: true },
  medal: { d: "M7 2h4l2 6H9zM13 2h4l-2 6h-3zM12 9a6 6 0 1 1 0 12a6 6 0 0 1 0-12z" },
  moto: { d: "M2 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0M16 17a3 3 0 1 0 6 0a3 3 0 1 0-6 0M5 17l4-6h6l4 6M15 11l-2-4h-3", line: true },
  plane: { d: "M22 16v-2l-8.5-5V3.5a1.5 1.5 0 0 0-3 0V9L2 14v2l8.5-2.5V19l-2 1.5V22l3.5-1l3.5 1v-1.5l-2-1.5v-5.5z" },
  tree: { d: "M12 2l7 10h-4l5 6H4l5-6H5zM11 18h2v4h-2z" },
  star: { d: "M12 2l3 6.5l7 .8l-5.2 4.8l1.4 7L12 17.6l-6.2 3.5l1.4-7L2 9.3l7-.8z" },
  house: { d: "M12 3l9 8h-3v10h-4.5v-6h-3v6H6V11H3z" },
  coin: { d: "M12 3a9 9 0 1 1 0 18a9 9 0 0 1 0-18zM11 7h2v10h-2z" },
  clock: { d: "M12 3a9 9 0 1 1 0 18a9 9 0 0 1 0-18zM12 7v5l3.5 2", line: true },
  bolt: { d: "M13 2L4 14h7l-1 8l9-12h-7z" },
  factory: { d: "M2 21V10l6 3v-3l6 3V3h4v18z" },
  runner: { d: "M13 3.5a2 2 0 1 0 4 0a2 2 0 1 0-4 0M8 21l3.5-6.5L14 17v4M6 11l3.5-3.5h4l2 3.5h3M11.5 14.5l1.5-7", line: true },
  heart: { d: "M12 21l-8.5-8.5A5 5 0 0 1 12 6a5 5 0 0 1 8.5 6.5z" },
  music: { d: "M8 15.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0zM6.5 15.5V4.5L20 2v11.5h-1.5V5L8 7v8.5zM20 13.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0z" },
  film: { d: "M3 5h18v14H3zM5 7v2h2V7zm0 4v2h2v-2zm0 4v2h2v-2zm12-8v2h2V7zm0 4v2h2v-2zm0 4v2h2v-2z" },
  sofa: { d: "M6.5 6h11v5h-11zM2 11a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v7H2zM4 18.5h2V21H4zM18 18.5h2V21h-2z" },
  hospital: { d: "M4 6h16v15H4zM10.5 9h3v3h3v3h-3v3h-3v-3h-3v-3h3z" },
  passport: { d: "M5 2h14v20H5zM12 7a4 4 0 1 1 0 8a4 4 0 0 1 0-8zM9 17h6v1.5H9z" },
  chess: { d: "M12 2.5a3 3 0 1 1 0 6a3 3 0 0 1 0-6zM9 9.5h6l-1 6.5h-4zM7 17h10v4H7z" },
  wrench: { d: "M15 3a5 5 0 0 0-4.5 7L3 17.5L6.5 21L14 13.5A5 5 0 0 0 21 9l-3 1l-3-1l-1-3z" },
  drop: { d: "M12 2c4 5 7 9 7 12.5a7 7 0 0 1-14 0C5 11 8 7 12 2z" },
  sun: { d: "M12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10zM12 1v3M12 20v3M1 12h3M20 12h3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1", line: true },
  glove: { d: "M7 4h7a5 5 0 0 1 5 5v5a4 4 0 0 1-4 4H8a3 3 0 0 1-3-3V7a3 3 0 0 1 2-3zM7 19h9v3H7z" },
  car: { d: "M3 12l2-5h14l2 5v6h-3v-2H6v2H3z" },
  bowl: { d: "M3 11h18a9 7 0 0 1-18 0zM8 4.5h1.5V9H8zM11.25 3h1.5v6h-1.5zM14.5 4.5H16V9h-1.5z" },
  puck: { d: "M3 9a9 3.5 0 0 1 18 0v5a9 3.5 0 0 1-18 0z" },
  mountain: { d: "M2 20L9 7l4 6l3-4l6 11z" },
  tv: { d: "M3 5h18v12H3zM8 19h8v2H8z" },
  flag: { d: "M5 2h2v20H5zM7 3h12l-3 4l3 4H7z" },
  chat: { d: "M3 4h18v12H9l-5 4v-4H3z" },
  cloud: { d: "M7 18a5 5 0 0 1-.5-10a6 6 0 0 1 11.5 2a4 4 0 0 1 0 8z" },
  check: { d: "M4 12.5l5 5L20 6.5", line: true },
  cross: { d: "M6 6l12 12M18 6L6 18", line: true },
};

const TONE: Record<SceneTone, string> = {
  point: INK.point,
  second: INK.second,
  green: INK.green,
  grey: INK.grey,
  dark: INK.greyDark,
  ghost: INK.grey,
};

function Pic({ icon, tone, size }: { icon: SceneIcon; tone: SceneTone; size: number }) {
  const { d, line } = ICON[icon];
  const c = TONE[tone];
  const ghost = tone === "ghost";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className="block">
      <path
        d={d}
        fillRule="evenodd"
        fill={line || ghost ? "none" : c}
        stroke={line || ghost ? c : "none"}
        strokeWidth={line ? 2 : 1.3}
        strokeDasharray={ghost ? "2.2 1.8" : undefined}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: "fill .35s, stroke .35s" }}
      />
    </svg>
  );
}

const WORDS = {
  id: { next: "Lanjut", back: "Kembali", again: "Mulai lagi", run: "Jalankan", rerun: "Jalankan lagi", runs: "Setiap titik adalah satu percobaan", long: "jangka panjang", step: "Langkah", size: "Ukuran", per: "per" },
  en: { next: "Next", back: "Back", again: "Start again", run: "Run it", rerun: "Run again", runs: "Each dot is one run", long: "long run", step: "Step", size: "Size", per: "per" },
};

function Frame({ title, source, children }: { title: string; source: string; children: React.ReactNode }) {
  return (
    <figure className="my-10 rounded-2xl border border-border bg-[var(--bg-subtle)] px-4 py-5 sm:px-6 sm:py-6">
      <h3 className="text-[17px] sm:text-[19px] leading-[1.3] font-medium tracking-[-0.015em] text-fg text-balance mb-4">{title}</h3>
      {children}
      <figcaption className="text-[13px] sm:text-[12px] leading-[1.6] text-fg-muted mt-4">{source}</figcaption>
    </figure>
  );
}

const btn =
  "min-h-[40px] rounded-full border px-4 text-[14px] font-medium transition-colors disabled:opacity-40";

// ── icons ───────────────────────────────────────────────────────────────
function Icons({ spec, lang }: { spec: IconsScene; lang: Lang }) {
  const t = WORDS[lang];
  const [i, setI] = useState(0);
  const step = spec.steps[i];
  const cols = spec.cols ?? 10;
  const total = step.groups.reduce((s, g) => s + g.n, 0);
  const cells = useMemo(() => {
    const out: { icon: SceneIcon; tone: SceneTone }[] = [];
    for (const g of step.groups) for (let k = 0; k < g.n; k++) out.push({ icon: g.icon ?? spec.icon, tone: g.tone });
    return out;
  }, [step, spec.icon]);
  const last = i === spec.steps.length - 1;
  // Cells already on screen only change colour; the ones a step adds pop in,
  // one after another from where the last step ended.
  const shown = useRef(0);
  const from = shown.current;
  useEffect(() => { shown.current = cells.length; }, [cells.length]);
  const delay = (k: number) => `${Math.min(k < from ? k * 6 : (k - from) * 9, 700)}ms`;
  return (
    <Frame title={spec.title} source={spec.source}>
      <div role="img" aria-label={spec.alt}>
        <div
          className="grid gap-[3px] sm:gap-1 mx-auto"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, maxWidth: cols * 34 }}
        >
          {cells.map((c, k) => (
            <div key={k} className="sw-pop aspect-square flex items-center justify-center" style={{ animationDelay: delay(k) }}>
              <Pic icon={c.icon} tone={c.tone} size={Math.min(26, Math.floor(300 / cols) + 2)} />
            </div>
          ))}
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-fg">
          {step.groups.filter((g) => g.label).map((g) => (
            <li key={g.label} className="flex items-center gap-1.5">
              <Pic icon={g.icon ?? spec.icon} tone={g.tone} size={14} />
              <span className="tabular-nums">{g.label}</span>
            </li>
          ))}
        </ul>
        {(step.unit ?? spec.unit) && (
          <p className="mt-1.5 text-[12px] text-fg-muted">
            {total > 0 && <span className="sr-only">{total} </span>}
            {step.unit ?? spec.unit}
          </p>
        )}
      </div>
      <p className="mt-4 min-h-[48px] text-[15px] leading-[1.6] text-fg-body" aria-live="polite">{step.text}</p>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} className={`${btn} border-border text-fg`}>
          {t.back}
        </button>
        <button
          type="button"
          onClick={() => setI((v) => (last ? 0 : v + 1))}
          className={`${btn} border-[var(--brand-ink)] bg-[var(--brand-ink)] text-white hover:opacity-90`}
        >
          {last ? t.again : t.next}
        </button>
        <span className="ml-auto text-[12px] text-fg-muted tabular-nums">
          {t.step} {i + 1}/{spec.steps.length}
        </span>
      </div>
    </Frame>
  );
}

// ── whatif ──────────────────────────────────────────────────────────────
function lerp(table: [number, number][], x: number): number {
  if (x <= table[0][0]) return table[0][1];
  for (let k = 1; k < table.length; k++) {
    const [x1, y1] = table[k];
    if (x <= x1) {
      const [x0, y0] = table[k - 1];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0 || 1);
    }
  }
  return table[table.length - 1][1];
}

function WhatIf({ spec, lang }: { spec: WhatIfScene; lang: Lang }) {
  const id = useId();
  const { input } = spec;
  const [x, setX] = useState(input.start);
  const ys = spec.outputs.map((o) => lerp(o.table, x));
  const line = spec.say.find((s) => x <= s.upTo) ?? spec.say[spec.say.length - 1];
  const text = line.text
    .replace("{x}", fmt(x, input.unit, lang))
    .replace(/\{(\d)\}/g, (_, n) => fmt(ys[+n], spec.outputs[+n].unit, lang));
  return (
    <Frame title={spec.title} source={spec.source}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[14px] text-fg">
        <span>{input.label}</span>
        <span className="text-[20px] font-medium tabular-nums text-[var(--brand-ink)]">{fmt(x, input.unit, lang)}</span>
      </label>
      <input
        id={id}
        type="range"
        min={input.min}
        max={input.max}
        step={input.step}
        value={x}
        onChange={(e) => setX(+e.target.value)}
        className="mt-2 w-full h-10 accent-[var(--brand-ink)] cursor-pointer"
      />
      <div className="mt-3 space-y-3" role="img" aria-label={spec.alt}>
        {spec.outputs.map((o, k) => {
          const max = o.max ?? Math.max(...o.table.map((p) => p[1]));
          const w = Math.max(0, Math.min(1, ys[k] / (max || 1)));
          return (
            <div key={o.label}>
              <div className="flex items-baseline justify-between gap-3 text-[13px]">
                <span className="text-fg-muted">{o.label}</span>
                <span className="text-[15px] font-medium text-fg tabular-nums">{fmt(ys[k], o.unit, lang)}</span>
              </div>
              <div className="mt-1 h-3 rounded-full bg-[var(--bg-muted)] overflow-hidden">
                <div className="sw-grow h-full rounded-full" style={{ width: `${(w * 100).toFixed(1)}%`, background: TONE[o.tone ?? "point"], transition: "width .2s" }} />
              </div>
            </div>
          );
        })}
      </div>
      <p className="mt-4 min-h-[48px] text-[15px] leading-[1.6] text-fg-body" aria-live="polite">{text}</p>
    </Frame>
  );
}

// ── sample ──────────────────────────────────────────────────────────────
function draw(spec: SampleScene, n: number): number[] {
  const out: number[] = [];
  for (let k = 0; k < n; k++) {
    let r = Math.random();
    let j = 0;
    while (j < spec.outcomes.length - 1 && r >= spec.outcomes[j].p) { r -= spec.outcomes[j].p; j++; }
    out.push(j);
  }
  return out;
}

function Sample({ spec, lang }: { spec: SampleScene; lang: Lang }) {
  const t = WORDS[lang];
  const avg = spec.outcomes.some((o) => o.value !== undefined);
  const [lo, hi] = spec.range ?? (avg ? [1, 5] : [0, 100]);
  const [n, setN] = useState(spec.sizes[0]);
  const [draws, setDraws] = useState<number[] | null>(null);
  const [runs, setRuns] = useState<{ id: number; n: number; v: number }[]>([]);
  const ids = useRef(0);
  const score = (d: number[]) =>
    avg
      ? d.reduce((s, j) => s + (spec.outcomes[j].value ?? 0), 0) / (d.length || 1)
      : (100 * d.filter((j) => j === 0).length) / (d.length || 1);
  const run = (size = n) => {
    const d = draw(spec, size);
    setDraws(d);
    const id = ++ids.current;
    setRuns((r) => [...r.slice(-23), { id, n: size, v: score(d) }]);
  };
  useEffect(() => { run(spec.sizes[0]); /* first run after mount, so the server and client agree */ }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const pos = (v: number) => `${(((v - lo) / (hi - lo)) * 100).toFixed(2)}%`;
  const shown = draws ? draws.slice(0, 100) : [];
  const cur = draws ? score(draws) : null;
  const unit = avg ? "dec1" : "pct";
  return (
    <Frame title={spec.title} source={spec.source}>
      <div role="group" aria-label={t.size} className="flex flex-wrap items-center gap-1.5 mb-3">
        {spec.sizes.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={s === n}
            onClick={() => { setN(s); run(s); }}
            className={`min-h-[36px] rounded-full border px-3 text-[13px] tabular-nums transition-colors ${
              s === n ? "border-[var(--brand-ink)] bg-[var(--brand-ink)] text-white" : "border-border text-fg"
            }`}
          >
            {s.toLocaleString(lang === "id" ? "id-ID" : "en-GB")}
          </button>
        ))}
        <button type="button" onClick={() => run()} className={`${btn} ml-auto border-[var(--brand-ink)] text-[var(--brand-ink)] hover:bg-[var(--brand-ink)] hover:text-white`}>
          {t.rerun}
        </button>
      </div>
      <div role="img" aria-label={spec.alt}>
        <div key={ids.current} className="grid gap-[2px] mx-auto" style={{ gridTemplateColumns: "repeat(20, minmax(0, 1fr))", maxWidth: 440 }}>
          {shown.map((j, k) => (
            <div key={k} className="sw-pop aspect-square flex items-center justify-center" style={{ animationDelay: `${k * 5}ms` }}>
              <Pic icon={spec.icon} tone={spec.outcomes[j].tone} size={18} />
            </div>
          ))}
        </div>
        {draws && draws.length > 100 && (
          <p className="mt-1 text-[12px] text-fg-muted">
            {lang === "id" ? `Menampilkan 100 pertama dari ${draws.length.toLocaleString("id-ID")}.` : `Showing the first 100 of ${draws.length.toLocaleString("en-GB")}.`}
          </p>
        )}
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-fg">
          {spec.outcomes.map((o) => (
            <li key={o.label} className="flex items-center gap-1.5">
              <Pic icon={spec.icon} tone={o.tone} size={14} />
              {o.label}
            </li>
          ))}
        </ul>
        {cur !== null && (
          <p className="mt-3 text-[15px] text-fg tabular-nums" aria-live="polite">
            {lang === "id" ? "Hasil percobaan ini: " : "This run: "}
            <strong className="font-medium text-[var(--brand-ink)]">{fmt(cur, unit, lang)}</strong>
          </p>
        )}
        <div className="relative mt-4 h-12">
          <div className="absolute left-0 right-0 top-5 h-px bg-[var(--border-strong)]" />
          <div className="absolute top-1 bottom-1 w-px bg-[var(--fg)]" style={{ left: pos(spec.truth.value) }} />
          <span className="absolute -top-4 text-[11px] text-fg-muted whitespace-nowrap -translate-x-1/2" style={{ left: pos(spec.truth.value) }}>
            {spec.truth.label}
          </span>
          {runs.map((r) => (
            <span
              key={r.id}
              className="sw-dot absolute top-[14px] h-3 w-3 -translate-x-1/2 rounded-full border border-white"
              style={{ left: pos(Math.max(lo, Math.min(hi, r.v))), background: r.n === n ? INK.point : INK.grey, opacity: 0.85 }}
            />
          ))}
          <span className="absolute left-0 top-8 text-[11px] text-fg-muted tabular-nums">{fmt(lo, unit, lang)}</span>
          <span className="absolute right-0 top-8 text-[11px] text-fg-muted tabular-nums">{fmt(hi, unit, lang)}</span>
        </div>
        <p className="mt-1 text-[12px] text-fg-muted">{t.runs}</p>
      </div>
      {runs.length >= 3 && <p className="mt-3 text-[15px] leading-[1.6] text-fg-body">{spec.explain}</p>}
    </Frame>
  );
}

export function Scene({ spec, lang }: { spec: SceneSpec; lang: Lang }) {
  if (spec.kind === "icons" && spec.world) return <IsoCrowd spec={spec} lang={lang} />;
  if (spec.kind === "icons") return <Icons spec={spec} lang={lang} />;
  if (spec.kind === "whatif") return <WhatIf spec={spec} lang={lang} />;
  if (spec.kind === "grid") return <GridScene spec={spec} lang={lang} />;
  return <Sample spec={spec} lang={lang} />;
}
