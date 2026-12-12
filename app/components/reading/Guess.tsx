"use client";
// app/components/reading/Guess.tsx
//
// "Tebak dulu": before a key chart, the reader commits to a guess, by a
// slider or by drawing the rest of a line (after the New York Times' "You
// Draw It"), and only then sees the data and how close they were. A guess
// you made yourself is a number you remember; a number you were told is one
// you skim past.
//
// The chart that answers the question is passed in as children and stays
// faded and out of reach until the guess is in or the reader skips it.
import { useMemo, useRef, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import type { DrawGuess, Guess, SliderGuess } from "@/app/lib/reading/types";
import { INK, fmt, gap, niceTicks, tick } from "@/app/lib/reading/format";
import { PAD, chartHeight, linePath, scale, useWidth, yearTicks } from "./chartKit";

const WORDS: Record<Lang, {
  label: string; lock: string; show: string; skip: string; you: string; real: string;
  near: string; fair: string; far: string; off: (g: string) => string; drawHere: string;
  hidden: string; again: string; avgOff: (g: string) => string;
}> = {
  id: {
    label: "Tebak dulu",
    lock: "Kunci tebakan",
    show: "Tunjukkan jawabannya",
    skip: "Lewati, langsung lihat",
    you: "Tebakanmu",
    real: "Data",
    near: "Tajam sekali.",
    fair: "Lumayan dekat.",
    far: "Datanya berkata lain.",
    off: (g) => `Selisihmu ${g}.`,
    drawHere: "Gambar garisnya di sini",
    hidden: "Grafiknya muncul setelah kamu menebak.",
    again: "Ulangi",
    avgOff: (g) => `Rata-rata garismu meleset ${g} per tahun.`,
  },
  en: {
    label: "Guess first",
    lock: "Lock in my guess",
    show: "Show me the answer",
    skip: "Skip, just show it",
    you: "Your guess",
    real: "Data",
    near: "Spot on.",
    fair: "Not far off.",
    far: "The data says otherwise.",
    off: (g) => `You were off by ${g}.`,
    drawHere: "Draw the line here",
    hidden: "The chart appears once you have guessed.",
    again: "Try again",
    avgOff: (g) => `On average your line was off by ${g} a year.`,
  },
};

function verdict(diff: number, near: number, lang: Lang) {
  const w = WORDS[lang];
  return diff <= near ? w.near : diff <= near * 2.5 ? w.fair : w.far;
}

export function GuessBlock({ guess, lang, children }: { guess: Guess; lang: Lang; children: React.ReactNode }) {
  const [done, setDone] = useState(false);
  const w = WORDS[lang];
  return (
    <div className="my-10">
      <section aria-label={w.label} className="rounded-xl border border-[var(--brand-ink)]/30 bg-bg-subtle px-5 py-5 sm:px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[var(--brand-ink)]">{w.label}</p>
        <p className="mt-2 text-[16px] sm:text-[17px] leading-[1.45] font-medium text-fg">{guess.question}</p>
        {guess.kind === "slider"
          ? <Slider guess={guess} lang={lang} onDone={() => setDone(true)} />
          : <Draw guess={guess} lang={lang} forced={done} onDone={() => setDone(true)} />}
        {!done && (
          <button type="button" onClick={() => setDone(true)} className="mt-3 min-h-11 text-[12px] text-fg-muted underline underline-offset-[3px]">
            {w.skip}
          </button>
        )}
      </section>
      <div
        aria-hidden={!done}
        className={`relative transition-opacity duration-500 ${done ? "opacity-100" : "opacity-[0.08] pointer-events-none"}`}
      >
        {children}
      </div>
      {!done && <p className="-mt-2 text-center text-[12px] text-fg-muted">{w.hidden}</p>}
    </div>
  );
}

function Slider({ guess, lang, onDone }: { guess: SliderGuess; lang: Lang; onDone: () => void }) {
  const w = WORDS[lang];
  const [v, setV] = useState(guess.start);
  const [locked, setLocked] = useState(false);
  const pos = (n: number) => ((n - guess.min) / (guess.max - guess.min)) * 100;
  const diff = Math.abs(v - guess.answer);

  return (
    <div className="mt-4">
      <p className="text-[32px] sm:text-[40px] font-medium tracking-[-0.04em] tabular-nums text-fg leading-none">
        {fmt(v, guess.unit, lang)}
      </p>
      <input
        type="range"
        min={guess.min}
        max={guess.max}
        step={guess.step}
        value={v}
        disabled={locked}
        onChange={(e) => setV(Number(e.target.value))}
        aria-label={w.you}
        aria-valuetext={fmt(v, guess.unit, lang)}
        className="mt-4 w-full h-11 accent-[var(--brand-ink)] disabled:opacity-60"
      />
      <div className="flex justify-between font-mono text-[11px] text-fg-muted">
        <span>{tick(guess.min, guess.unit, lang)}</span>
        <span>{tick(guess.max, guess.unit, lang)}</span>
      </div>

      {!locked ? (
        <button
          type="button"
          onClick={() => { setLocked(true); onDone(); }}
          className="mt-4 min-h-11 rounded-full bg-[var(--brand-ink)] px-5 text-[14px] font-medium text-white"
        >
          {w.lock}
        </button>
      ) : (
        <div className="mt-5" aria-live="polite">
          <div className="relative h-14">
            <div className="absolute inset-x-0 top-6 h-[3px] rounded bg-[var(--border-strong)]" />
            <Marker at={pos(v)} color={INK.greyDark} label={`${w.you}: ${fmt(v, guess.unit, lang)}`} up={pos(v) > pos(guess.answer)} />
            <Marker at={pos(guess.answer)} color={INK.point} label={`${w.real}: ${fmt(guess.answer, guess.unit, lang)}`} up={pos(guess.answer) >= pos(v)} />
          </div>
          <p className="mt-6 text-[15px] leading-[1.55] text-fg">
            <strong className="font-medium">{verdict(diff, guess.near, lang)}</strong>{" "}
            {diff > 0 && w.off(gap(v, guess.answer, guess.unit, lang))} {guess.explain}
          </p>
        </div>
      )}
    </div>
  );
}

function Marker({ at, color, label, up }: { at: number; color: string; label: string; up: boolean }) {
  return (
    <div className="absolute top-0 h-14" style={{ left: `${at}%` }}>
      <div className="absolute top-[18px] -ml-[7px] h-[15px] w-[15px] rounded-full border-2 border-[var(--bg)]" style={{ background: color }} />
      <p
        className={`absolute whitespace-nowrap text-[11px] font-medium ${up ? "-top-1" : "top-9"}`}
        style={{ color, transform: `translateX(${at > 65 ? "-100%" : at < 35 ? "0" : "-50%"})` }}
      >
        {label}
      </p>
    </div>
  );
}

function Draw({ guess, lang, forced, onDone }: { guess: DrawGuess; lang: Lang; forced: boolean; onDone: () => void }) {
  const w = WORDS[lang];
  const [wrap, width] = useWidth<HTMLDivElement>();
  const height = chartHeight(width);
  const known = useMemo(() => guess.points.filter((p) => p[0] <= guess.knownUntil), [guess]);
  const toDraw = useMemo(() => guess.points.filter((p) => p[0] > guess.knownUntil).map((p) => p[0]), [guess]);
  const [drawn, setDrawn] = useState<Record<number, number>>({});
  const [revealed, setShown] = useState(false);
  const shown = revealed || forced;
  const last = useRef<[number, number] | null>(null);

  const xs = guess.points.map((p) => p[0]);
  const x = scale(xs[0], xs[xs.length - 1], PAD.l, width - PAD.r);
  const y = scale(guess.yMin, guess.yMax, height - PAD.b, PAD.t);
  const yt = niceTicks(guess.yMin, guess.yMax, 4);
  const xt = yearTicks(xs[0], xs[xs.length - 1], width);
  const start = known[known.length - 1];
  const count = Object.keys(drawn).length;
  const ready = count >= Math.ceil(toDraw.length * 0.6);

  const at = (e: React.PointerEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * width;
    const py = ((e.clientY - r.top) / r.height) * height;
    const yr = x.invert(px);
    const val = Math.min(guess.yMax, Math.max(guess.yMin, y.invert(py)));
    return [yr, val] as [number, number];
  };

  const paint = (e: React.PointerEvent<SVGSVGElement>) => {
    if (shown) return;
    const [yr, val] = at(e);
    if (yr < guess.knownUntil - 0.5) return;
    const from = last.current ?? [start[0], drawn[start[0]] ?? start[1]];
    setDrawn((d) => {
      const next = { ...d };
      for (const t of toDraw) {
        const lo = Math.min(from[0], yr), hi = Math.max(from[0], yr);
        if (t >= lo - 0.5 && t <= hi + 0.5) {
          const k = hi === lo ? 1 : (t - from[0]) / (yr - from[0]);
          next[t] = Math.min(guess.yMax, Math.max(guess.yMin, from[1] + (val - from[1]) * Math.min(1, Math.max(0, k))));
        }
      }
      return next;
    });
    last.current = [yr, val];
  };

  // The reader's line, from the last given year through every drawn year in
  // order; a year they skipped carries the last value on.
  const mine: [number, number][] = [[start[0], start[1]]];
  for (const t of toDraw) {
    if (drawn[t] !== undefined) mine.push([t, drawn[t]]);
    else if (shown && mine.length > 0) mine.push([t, mine[mine.length - 1][1]]);
  }
  const truth = guess.points.filter((p) => p[0] >= start[0]);
  const err = shown
    ? toDraw.reduce((s, t) => {
        const real = guess.points.find((p) => p[0] === t)![1];
        const g = mine.find((p) => p[0] === t)?.[1] ?? start[1];
        return s + Math.abs(real - g);
      }, 0) / toDraw.length
    : 0;
  const near = (guess.yMax - guess.yMin) / 20;

  return (
    <div className="mt-4">
      <div ref={wrap} className="relative select-none">
        <svg
          width={width}
          height={height}
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={guess.question}
          className="block w-full h-auto overflow-visible"
          style={{ touchAction: shown ? "pan-y" : "none", cursor: shown ? "default" : "crosshair" }}
          onPointerDown={(e) => { last.current = null; e.currentTarget.setPointerCapture(e.pointerId); paint(e); }}
          onPointerMove={(e) => { if (e.buttons) paint(e); }}
          onPointerUp={() => { last.current = null; }}
        >
          {yt.map((v) => (
            <g key={v}>
              <line x1={PAD.l} x2={width - PAD.r} y1={y(v)} y2={y(v)} stroke="var(--border-strong)" strokeWidth={1} />
              <text x={PAD.l - 8} y={y(v) + 4} textAnchor="end" fontSize={11} className="fill-[var(--fg-muted)]">{tick(v, guess.unit, lang)}</text>
            </g>
          ))}
          {xt.map((v) => (
            <text key={v} x={x(v)} y={height - 8} textAnchor="middle" fontSize={11} className="fill-[var(--fg-muted)]">{v}</text>
          ))}
          {!shown && (
            <rect x={x(start[0])} y={PAD.t} width={width - PAD.r - x(start[0])} height={height - PAD.t - PAD.b}
              fill={INK.point} fillOpacity={0.05} stroke={INK.point} strokeOpacity={0.35} strokeDasharray="4 4" />
          )}
          {!shown && count === 0 && (
            <text x={(x(start[0]) + width - PAD.r) / 2} y={(PAD.t + height - PAD.b) / 2} textAnchor="middle" fontSize={13}
              fontWeight={500} fill={INK.point}>{w.drawHere} →</text>
          )}
          <path d={linePath(known, x, y, 1.5)} fill="none" stroke="var(--fg)" strokeWidth={2.5} strokeLinejoin="round" />
          <circle cx={x(start[0])} cy={y(start[1])} r={5} fill="var(--fg)" />
          {mine.length > 1 && (
            <path d={linePath(mine, x, y)} fill="none" stroke={shown ? INK.greyDark : INK.second} strokeWidth={2.5}
              strokeDasharray={shown ? "5 4" : undefined} strokeLinejoin="round" strokeLinecap="round" />
          )}
          {shown && (
            <path d={linePath(truth, x, y, 1.5)} fill="none" stroke={INK.point} strokeWidth={3} strokeLinejoin="round"
              className="draw-reveal" pathLength={1} />
          )}
          {shown && (
            <text x={width - PAD.r} y={y(truth[truth.length - 1][1]) - 10} textAnchor="end" fontSize={12} fontWeight={600} fill={INK.point}>
              {fmt(truth[truth.length - 1][1], guess.unit, lang)}
            </text>
          )}
        </svg>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-fg-muted">
        <span><span className="inline-block w-3 h-[3px] align-middle bg-[var(--fg)] mr-1.5" />{guess.label}</span>
        <span><span className="inline-block w-3 h-[3px] align-middle mr-1.5" style={{ background: shown ? INK.greyDark : INK.second }} />{w.you}</span>
        {shown && <span><span className="inline-block w-3 h-[3px] align-middle mr-1.5" style={{ background: INK.point }} />{w.real}</span>}
      </div>
      {!shown ? (
        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            disabled={!ready}
            onClick={() => { setShown(true); onDone(); }}
            className="min-h-11 rounded-full bg-[var(--brand-ink)] px-5 text-[14px] font-medium text-white disabled:opacity-40"
          >
            {w.show}
          </button>
          {count > 0 && (
            <button type="button" onClick={() => { setDrawn({}); last.current = null; }} className="min-h-11 px-2 text-[13px] text-fg-muted underline underline-offset-[3px]">
              {w.again}
            </button>
          )}
        </div>
      ) : (
        <p className="mt-4 text-[15px] leading-[1.55] text-fg" aria-live="polite">
          {count > 0 && <><strong className="font-medium">{verdict(err, near, lang)}</strong> {w.avgOff(gap(err, 0, guess.unit, lang))} </>}
          {guess.explain}
        </p>
      )}
    </div>
  );
}
