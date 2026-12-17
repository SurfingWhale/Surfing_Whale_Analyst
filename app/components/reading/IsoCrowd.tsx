"use client";
// app/components/reading/IsoCrowd.tsx
//
// The "little pictures" scene (types.ts: IconsScene) drawn as a living
// isometric diorama instead of a flat grid. Each picture becomes a small
// figure standing in a place that fits the study: a stadium, a running
// track, a shopping street, a neighbourhood, a busy road, a ship's deck, a
// mountain base camp, a cinema, the islands of Indonesia. When the reader
// taps through, the figures walk to their new groups and change colour; a
// pin over each group gives its count. Around them the place keeps moving:
// cars and bikes go by, runners lap the track, smoke and steam rise, waves
// roll, the screen flickers.
//
// The numbers are the scene's own groups, exactly as before; the place is
// only the setting. One SVG, no library: figures move with CSS transitions,
// passers-by with SMIL animateMotion. Everything pauses off screen, and
// reduced motion gets a still picture.
//
// 17 Dec 2026 (PRD V1, V2): a movement that carries no number is gone. The
// place is drawn still — no cars, smoke, waves, flicker or bobbing — and the
// only things that move are the figures walking to their new groups and the
// count pins, because those are the data. AMBIENT turns the old life back on.
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { SceneZoom } from "./SceneZoom";
import type { Lang } from "@/app/lib/ui-text";
import type { IconsScene, IsoWorld, SceneTone } from "@/app/lib/reading/types";

// ── Projection: a 12 × 12 world on a 340 × 236 drawing.
const S = 15;
const OX = 170;
const OY = 46;
type Pt = [number, number];
const P = (x: number, y: number, z = 0): Pt => [OX + (x - y) * S * 0.866, OY + (x + y) * S * 0.5 - z * S];
const f1 = (p: Pt) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
const pts = (a: Pt[]) => a.map(f1).join(" ");
const path = (a: Pt[], close = false) => `M${a.map(f1).join(" L")}${close ? " Z" : ""}`;
const ring = (cx: number, cy: number, rx: number, ry: number, z = 0, n = 48): Pt[] =>
  Array.from({ length: n }, (_, k) => {
    const t = (k / n) * Math.PI * 2;
    return P(cx + rx * Math.cos(t), cy + ry * Math.sin(t), z);
  });

type C3 = [string, string, string];
function Box({ x, y, w, d, h, z = 0, c, cls }: { x: number; y: number; w: number; d: number; h: number; z?: number; c: C3; cls?: string }) {
  const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const left = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const right = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
  return (
    <g className={cls}>
      <polygon points={pts(left)} fill={c[1]} />
      <polygon points={pts(right)} fill={c[2]} />
      <polygon points={pts(top)} fill={c[0]} />
    </g>
  );
}

/** A house: a box with a gabled roof running along x. */
function House({ x, y, w, d, h, wall, roof }: { x: number; y: number; w: number; d: number; h: number; wall: C3; roof: [string, string] }) {
  const ridgeA = P(x, y + d / 2, h + d * 0.55);
  const ridgeB = P(x + w, y + d / 2, h + d * 0.55);
  const gable = [P(x + w, y, h), P(x + w, y + d, h), ridgeB];
  const front = [P(x, y + d, h), P(x + w, y + d, h), ridgeB, ridgeA];
  return (
    <g>
      <Box x={x} y={y} w={w} d={d} h={h} c={wall} />
      <polygon points={pts(gable)} fill={wall[2]} />
      <polygon points={pts(front)} fill={roof[0]} />
      <polyline points={pts([ridgeA, ridgeB])} stroke={roof[1]} strokeWidth="0.8" />
      {/* door and a lit window on the front */}
      <polygon points={pts([P(x + w * 0.2, y + d, 0), P(x + w * 0.38, y + d, 0), P(x + w * 0.38, y + d, h * 0.62), P(x + w * 0.2, y + d, h * 0.62)])} fill="#7a5a43" />
      <polygon className="ic-window" points={pts([P(x + w * 0.55, y + d, h * 0.35), P(x + w * 0.8, y + d, h * 0.35), P(x + w * 0.8, y + d, h * 0.75), P(x + w * 0.55, y + d, h * 0.75)])} fill="#f6d27a" />
    </g>
  );
}

function Tree({ x, y, k = 1, c = "#6f9e6a" }: { x: number; y: number; k?: number; c?: string }) {
  const [bx, by] = P(x, y);
  const r = 6 * k;
  return (
    <g>
      <ellipse cx={bx + 1} cy={by + 0.5} rx={r * 0.9} ry={r * 0.4} fill="rgba(60,70,40,0.18)" />
      <rect x={bx - 0.9} y={by - 6 * k} width={1.8} height={6 * k} fill="#8a6f52" />
      <circle cx={bx} cy={by - 8.5 * k} r={r} fill={c} />
      <circle cx={bx + r * 0.35} cy={by - 8.5 * k + r * 0.25} r={r * 0.66} fill="rgba(0,0,0,0.12)" />
    </g>
  );
}

function Smoke({ at, n = 3, c = "#c9c5bd", big = 1 }: { at: Pt; n?: number; c?: string; big?: number }) {
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} className="ic-smoke" cx={at[0]} cy={at[1]} r={3 * big} fill={c}
          style={{ animationDelay: `${-(k * 3.4) / n}s`, transformOrigin: `${at[0]}px ${at[1]}px` }} />
      ))}
    </g>
  );
}

// ── Passers-by: small things that move along paths on their own.
type Walker = { d: string; dur: number; at: number; kind: "person" | "runner" | "car" | "bike" | "moto" | "boat" | "bird" | "racer" | "climber"; c: string };

function WalkerShape({ kind, c }: { kind: Walker["kind"]; c: string }) {
  switch (kind) {
    case "car":
    case "racer":
      return (
        <g>
          <ellipse cx="0" cy="1.6" rx="5" ry="1.8" fill="rgba(0,0,0,0.18)" />
          <rect x={kind === "racer" ? -4 : -4.4} y="-2.6" width={kind === "racer" ? 8 : 8.8} height={kind === "racer" ? 3.2 : 4} rx="1.3" fill={c} stroke="rgba(0,0,0,0.35)" strokeWidth="0.4" />
          {kind === "car" && <rect x="-2.4" y="-4.4" width="4.6" height="2.2" rx="0.8" fill="#d8e3ec" />}
          {kind === "racer" && <rect x="-1" y="-3.8" width="2" height="1.6" rx="0.6" fill="#2b2b2b" />}
        </g>
      );
    case "bike":
    case "moto":
      return (
        <g>
          <circle cx="-2.2" cy="0" r="1.5" fill="none" stroke="#3b3833" strokeWidth="0.7" />
          <circle cx="2.2" cy="0" r="1.5" fill="none" stroke="#3b3833" strokeWidth="0.7" />
          <path d="M-2.2 0 L0 -2 L2.2 0" stroke={c} strokeWidth="0.9" fill="none" />
          <rect x="-1" y="-6.2" width="2" height="4.2" rx="0.8" fill={c} />
          <circle cx="0" cy="-7.4" r="1.2" fill={kind === "moto" ? "#3b3833" : "#e8c4a0"} />
        </g>
      );
    case "boat":
      return (
        <g>
          <path d="M-6 0 L6 0 L4 2.4 L-4 2.4 Z" fill={c} />
          <path d="M0 0 L0 -7 L4 -1 Z" fill="#fbfaf6" stroke="#b9b5ad" strokeWidth="0.3" />
        </g>
      );
    case "bird":
      return <path className="ic-flap" d="M-3 0 Q-1.5 -1.6 0 0 Q1.5 -1.6 3 0" fill="none" stroke="#5b5750" strokeWidth="0.7" />;
    default:
      return (
        <g className={kind === "runner" || kind === "climber" ? "ic-run" : "ic-walk"}>
          <ellipse cx="0" cy="0.4" rx="2" ry="0.9" fill="rgba(0,0,0,0.16)" />
          <rect x="-1" y="-3.4" width="2" height="3.4" fill="#4a4741" />
          <rect x="-1.6" y="-7.2" width="3.2" height="4.2" rx="1.2" fill={c} />
          <circle cx="0" cy="-8.6" r="1.4" fill="#e8c4a0" />
          {kind === "climber" && <rect x="0.8" y="-7.4" width="1.8" height="3" rx="0.6" fill="#c2683a" />}
        </g>
      );
  }
}

function Walkers({ list, still }: { list: Walker[]; still: boolean }) {
  return (
    <g>
      {list.map((w, k) => (
        <g key={k}>
          <WalkerShape kind={w.kind} c={w.c} />
          {!still && <animateMotion dur={`${w.dur}s`} repeatCount="indefinite" begin={`${w.at}s`} path={w.d} />}
          {still && <animateMotion dur="1s" fill="freeze" keyPoints={`${(Math.abs(w.at) / w.dur) % 1};${(Math.abs(w.at) / w.dur) % 1}`} keyTimes="0;1" calcMode="linear" path={w.d} />}
        </g>
      ))}
    </g>
  );
}

// ── Places. Each has a ground, a backdrop, things in front, passers-by and
// the zones where the figures stand (rectangles in world units).
type Rect = [number, number, number, number];
type Place = { ground: C3; back: React.ReactNode; front?: React.ReactNode; walkers: Walker[]; zones: Record<string, Rect[]>; dark?: boolean; token?: Token };

const GRASS: C3 = ["#dfe7c8", "#c3cf9f", "#aab986"];
const PAVE: C3 = ["#ece6da", "#d3ccbd", "#bdb5a5"];
const SEA: C3 = ["#9cc9e2", "#7fb2cf", "#6a9fbd"];
const WALL: C3 = ["#f4f0e7", "#ddd6c8", "#c8c0b0"];

const loop = (cx: number, cy: number, rx: number, ry: number) => {
  const r = ring(cx, cy, rx, ry, 0, 40);
  return path([...r, r[0]]);
};
const line = (a: [number, number], b: [number, number], z = 0) => path([P(a[0], a[1], z), P(b[0], b[1], z)]);

function crowdDots(x0: number, x1: number, y0: number, y1: number, z: number, seed: number, n: number) {
  const cols = ["#2154a4", "#c2683a", "#3f8a63", "#e9c46a", "#fbfaf6", "#8d6fb0", "#d65a5a"];
  return Array.from({ length: n }, (_, k) => {
    const a = ((k * 37 + seed * 11) % 97) / 97;
    const b = ((k * 53 + seed * 7) % 89) / 89;
    const p = P(x0 + (x1 - x0) * a, y0 + (y1 - y0) * b, z);
    return <circle key={k} cx={p[0]} cy={p[1] - 1} r={1.15} fill={cols[(k + seed) % cols.length]} className={k % 9 === 0 ? "ic-cheer" : undefined} style={{ animationDelay: `${-(k % 7) * 0.3}s` }} />;
  });
}

function stadium(): Place {
  const pitch: [number, number][] = [[1.6, 1.6], [10.4, 1.6], [10.4, 10.4], [1.6, 10.4]];
  const stripes = Array.from({ length: 8 }, (_, k) => {
    const x0 = 1.6 + k * 1.1;
    return <polygon key={k} points={pts([P(x0, 1.6), P(x0 + 1.1, 1.6), P(x0 + 1.1, 10.4), P(x0, 10.4)])} fill={k % 2 ? "#79ad64" : "#83b86d"} />;
  });
  const back = (
    <g>
      {/* Stands along the two back edges, tiered, full of people */}
      {[0, 1, 2].map((t) => (
        <Box key={`a${t}`} x={0} y={0.9 - t * 0.3} w={12} d={0.3} h={0.35 + t * 0.35} c={["#d9d3c7", "#bdb5a6", "#a49c8c"]} />
      ))}
      {[0, 1, 2].map((t) => (
        <Box key={`b${t}`} x={0.9 - t * 0.3} y={1.2} w={0.3} d={10.8} h={0.35 + t * 0.35} c={["#d9d3c7", "#bdb5a6", "#a49c8c"]} />
      ))}
      {crowdDots(0.1, 11.9, 0.05, 1.15, 0.9, 1, 110)}
      {crowdDots(0.05, 1.15, 1.3, 11.9, 0.9, 2, 100)}
      {/* Floodlights */}
      {[[11.7, 0.2], [0.2, 11.7], [0.2, 0.2]].map(([x, y], k) => {
        const b = P(x, y, 0.9);
        const t = P(x, y, 3.4);
        return (
          <g key={k}>
            <line x1={b[0]} y1={b[1]} x2={t[0]} y2={t[1]} stroke="#8d96a1" strokeWidth="1.2" />
            <rect x={t[0] - 5} y={t[1] - 4} width={10} height={5} rx="1" fill="#e6ebef" stroke="#8d96a1" strokeWidth="0.5" />
            <circle className="ic-glow" cx={t[0]} cy={t[1] - 1.5} r={9} fill="#fff7c2" opacity="0.35" />
          </g>
        );
      })}
      {/* Flags on the stand roof */}
      {[3, 6, 9].map((x) => {
        const b = P(x, 0.1, 1.25);
        return (
          <g key={x}>
            <line x1={b[0]} y1={b[1]} x2={b[0]} y2={b[1] - 9} stroke="#5b5750" strokeWidth="0.6" />
            <path className="ic-flag" d={`M${b[0]},${b[1] - 9} q3,-1.5 6,0 q-3,1.5 -6,3 z`} fill={x === 6 ? "#c2683a" : "#2154a4"} style={{ transformOrigin: `${b[0]}px ${b[1] - 8}px` }} />
          </g>
        );
      })}
      <polygon points={pts(pitch.map(([x, y]) => P(x, y)))} fill="#7fb069" />
      {stripes}
      <g stroke="#f4f7ef" strokeWidth="0.8" fill="none" opacity="0.9">
        <polygon points={pts(pitch.map(([x, y]) => P(x, y)))} />
        <path d={line([6, 1.6], [6, 10.4])} />
        <path d={loop(6, 6, 1.3, 1.3) + " Z"} />
        <polygon points={pts([P(1.6, 4), P(3.2, 4), P(3.2, 8), P(1.6, 8)])} />
        <polygon points={pts([P(8.8, 4), P(10.4, 4), P(10.4, 8), P(8.8, 8)])} />
      </g>
      {/* Goals */}
      {[1.45, 10.55].map((x) => (
        <polyline key={x} points={pts([P(x, 5.3, 0), P(x, 5.3, 0.55), P(x, 6.7, 0.55), P(x, 6.7, 0)])} fill="none" stroke="#fbfaf6" strokeWidth="1.1" />
      ))}
    </g>
  );
  const walkers: Walker[] = [
    { d: loop(6, 6, 4.1, 4.1), dur: 26, at: 0, kind: "runner", c: "#e9c46a" },
    { d: loop(6, 6, 4.1, 4.1), dur: 26, at: -13, kind: "runner", c: "#e9c46a" },
    { d: path([P(2.2, 9.6), P(9.8, 9.6), P(9.8, 2.4), P(2.2, 2.4), P(2.2, 9.6)]), dur: 30, at: -6, kind: "runner", c: "#2b2b2b" },
  ];
  return { ground: ["#cfdcae", "#b7c49a", "#a3b086"], back, walkers, zones: { main: [[3.6, 3.4, 8.6, 8.6]] } };
}

function track(cars = false): Place {
  const outer = ring(6, 6.1, 5.3, 4.3);
  const inner = ring(6, 6.1, 3.9, 2.9);
  const surface = cars ? "#7e7b77" : "#c9705a";
  const back = (
    <g>
      {[[0.6, 0.6], [11.3, 0.8], [0.7, 11.2], [11.4, 11.3], [1.4, 0.4], [10.6, 0.4]].map(([x, y], k) => <Tree key={k} x={x} y={y} k={0.9} />)}
      <path d={`${path(outer, true)} ${path([...inner].reverse(), true)}`} fill={surface} fillRule="evenodd" />
      {cars ? (
        <>
          <path d={path(outer, true)} fill="none" stroke="#e45b4a" strokeWidth="1.6" strokeDasharray="3 3" />
          <path d={path(inner, true)} fill="none" stroke="#fbfaf6" strokeWidth="1.6" strokeDasharray="3 3" />
        </>
      ) : (
        [4.25, 4.6, 4.95].map((rx, k) => <path key={k} d={path(ring(6, 6.1, rx, rx - 1.0), true)} fill="none" stroke="#f2d6cc" strokeWidth="0.45" />)
      )}
      <path d={path(inner, true)} fill="#8cbf73" />
      {/* Start line and arch */}
      <path d={line([6, 9.0], [6, 10.4], 0)} stroke="#fbfaf6" strokeWidth="1.4" strokeDasharray={cars ? "1.4 1.4" : undefined} />
      {(() => {
        const a = P(5.95, 8.85, 0), b = P(5.95, 10.55, 0), at = P(5.95, 8.85, 1.8), bt = P(5.95, 10.55, 1.8);
        return (
          <g>
            <line x1={a[0]} y1={a[1]} x2={at[0]} y2={at[1]} stroke="#5b5750" strokeWidth="1.4" />
            <polygon points={pts([P(5.95, 8.85, 1.45), P(5.95, 10.55, 1.45), P(5.95, 10.55, 1.95), P(5.95, 8.85, 1.95)])} fill={cars ? "#2b2b2b" : "#2154a4"} />
            <polygon className="ic-glint" points={pts([P(5.95, 9.2, 1.55), P(5.95, 10.2, 1.55), P(5.95, 10.2, 1.85), P(5.95, 9.2, 1.85)])} fill="#fbfaf6" opacity="0.35" />
            <line x1={b[0]} y1={b[1]} x2={bt[0]} y2={bt[1]} stroke="#5b5750" strokeWidth="1.4" />
          </g>
        );
      })()}
      {/* A small grandstand on the back straight */}
      <Box x={3} y={0.15} w={6} d={0.9} h={0.7} c={["#d9d3c7", "#bdb5a6", "#a49c8c"]} />
      {crowdDots(3.1, 8.9, 0.2, 1.0, 0.7, 4, 70)}
    </g>
  );
  const lane = (rx: number, ry: number) => loop(6, 6.1, rx, ry);
  const walkers: Walker[] = cars
    ? [0, 1, 2, 3, 4].map((k) => ({ d: lane(4.6, 3.6), dur: 7 + (k % 2), at: -k * 1.5, kind: "racer" as const, c: ["#d65a5a", "#2154a4", "#e9c46a", "#3f8a63", "#2b2b2b"][k] }))
    : [0, 1, 2, 3, 4, 5, 6].map((k) => ({ d: lane(4.3 + (k % 3) * 0.35, 3.3 + (k % 3) * 0.35), dur: 20 + (k % 3) * 2, at: -k * 3, kind: "runner" as const, c: ["#2154a4", "#c2683a", "#3f8a63", "#e9c46a", "#8d6fb0", "#d65a5a", "#2b2b2b"][k] }));
  return { ground: GRASS, back, walkers, zones: { main: [[3.4, 4.6, 8.6, 7.6]] } };
}

function street(): Place {
  const shops: { x: number; w: number; h: number; awn: string }[] = [
    { x: 0.3, w: 2.6, h: 1.7, awn: "#2154a4" },
    { x: 3.1, w: 2.6, h: 2.3, awn: "#c2683a" },
    { x: 5.9, w: 2.6, h: 1.5, awn: "#3f8a63" },
    { x: 8.7, w: 3.0, h: 2.0, awn: "#d65a5a" },
  ];
  const back = (
    <g>
      {shops.map((s, k) => (
        <g key={k}>
          <Box x={s.x} y={0.3} w={s.w} d={1.8} h={s.h} c={WALL} />
          {/* shop window, lit */}
          <polygon className="ic-window" points={pts([P(s.x + 0.25, 2.1, 0.2), P(s.x + s.w * 0.62, 2.1, 0.2), P(s.x + s.w * 0.62, 2.1, 0.95), P(s.x + 0.25, 2.1, 0.95)])} fill="#f6d98a" />
          <polygon points={pts([P(s.x + s.w * 0.7, 2.1, 0), P(s.x + s.w * 0.9, 2.1, 0), P(s.x + s.w * 0.9, 2.1, 0.95), P(s.x + s.w * 0.7, 2.1, 0.95)])} fill="#7a5a43" />
          {/* striped awning */}
          <polygon points={pts([P(s.x, 2.1, 1.25), P(s.x + s.w, 2.1, 1.25), P(s.x + s.w, 2.65, 1.0), P(s.x, 2.65, 1.0)])} fill={s.awn} />
          {Array.from({ length: Math.floor(s.w / 0.4) }, (_, j) => (
            <polygon key={j} points={pts([P(s.x + j * 0.4, 2.1, 1.25), P(s.x + j * 0.4 + 0.2, 2.1, 1.25), P(s.x + j * 0.4 + 0.2, 2.65, 1.0), P(s.x + j * 0.4, 2.65, 1.0)])} fill="#fbfaf6" opacity="0.55" />
          ))}
          {/* sign */}
          <polygon points={pts([P(s.x + 0.4, 2.1, s.h - 0.05), P(s.x + s.w - 0.4, 2.1, s.h - 0.05), P(s.x + s.w - 0.4, 2.1, s.h - 0.4), P(s.x + 0.4, 2.1, s.h - 0.4)])} fill={s.awn} opacity="0.85" />
        </g>
      ))}
      {/* paving lines */}
      {[3.6, 5.0, 6.4].map((y) => <path key={y} d={line([0.2, y], [11.8, y])} stroke="#ddd5c6" strokeWidth="0.5" />)}
      {/* road */}
      <polygon points={pts([P(0, 8.7), P(12, 8.7), P(12, 10.7), P(0, 10.7)])} fill="#6d6a66" />
      <path d={line([0, 9.7], [12, 9.7])} stroke="#f2e6b8" strokeWidth="0.8" strokeDasharray="4 4" className="ic-road" />
      <polygon points={pts([P(0, 8.3), P(12, 8.3), P(12, 8.7), P(0, 8.7)])} fill="#cfc8b9" />
      {[1.2, 4.6, 8.0, 11.2].map((x) => <Tree key={x} x={x} y={8.05} k={0.85} />)}
      {[2.9, 9.6].map((x) => {
        const b = P(x, 8.2), t = P(x, 8.2, 2.2);
        return (
          <g key={x}>
            <line x1={b[0]} y1={b[1]} x2={t[0]} y2={t[1]} stroke="#5b6573" strokeWidth="0.9" />
            <circle className="ic-glow" cx={t[0]} cy={t[1]} r={2.2} fill="#fff1b8" />
          </g>
        );
      })}
    </g>
  );
  const walkers: Walker[] = [
    { d: line([-0.5, 9.25], [12.5, 9.25]), dur: 7, at: 0, kind: "car", c: "#2154a4" },
    { d: line([-0.5, 9.25], [12.5, 9.25]), dur: 9, at: -4, kind: "moto", c: "#c2683a" },
    { d: line([12.5, 10.2], [-0.5, 10.2]), dur: 8, at: -2, kind: "car", c: "#e9c46a" },
    { d: line([12.5, 10.2], [-0.5, 10.2]), dur: 10, at: -7, kind: "moto", c: "#3f8a63" },
    { d: line([0, 2.95], [12, 2.95]), dur: 24, at: -5, kind: "person", c: "#8d6fb0" },
    { d: line([12, 3.05], [0, 3.05]), dur: 28, at: -14, kind: "person", c: "#3f8a63" },
  ];
  return { ground: PAVE, back, walkers, zones: { main: [[1.4, 3.4, 10.6, 7.8]] } };
}

function town(): Place {
  const back = (
    <g>
      <polygon points={pts([P(0, 10.6), P(12, 10.6), P(12, 11.6), P(0, 11.6)])} fill="#8a8781" />
      <polygon points={pts([P(10.6, 0), P(11.6, 0), P(11.6, 10.6), P(10.6, 10.6)])} fill="#8a8781" />
      <path d={line([0, 11.1], [12, 11.1])} stroke="#f2e6b8" strokeWidth="0.6" strokeDasharray="3 4" />
      <path d={line([11.1, 0], [11.1, 10.6])} stroke="#f2e6b8" strokeWidth="0.6" strokeDasharray="3 4" />
      <House x={0.4} y={0.4} w={1.6} d={1.3} h={0.9} wall={WALL} roof={["#c2683a", "#8f4a28"]} />
      <House x={2.4} y={0.4} w={1.6} d={1.3} h={1.0} wall={["#eef1f4", "#cfd6de", "#b4bec9"]} roof={["#2154a4", "#173d78"]} />
      <House x={4.4} y={0.4} w={1.6} d={1.3} h={0.85} wall={WALL} roof={["#3f8a63", "#2b6447"]} />
      {/* School with a flag */}
      <Box x={6.6} y={0.3} w={3.6} d={1.5} h={1.3} c={["#f4ead2", "#dccfae", "#c6b895"]} />
      {[7.0, 7.8, 8.6, 9.4].map((x) => (
        <polygon key={x} className="ic-window" points={pts([P(x, 1.8, 0.45), P(x + 0.5, 1.8, 0.45), P(x + 0.5, 1.8, 0.95), P(x, 1.8, 0.95)])} fill="#f6d27a" />
      ))}
      {(() => {
        const b = P(8.4, 1.0, 1.3);
        return (
          <g>
            <line x1={b[0]} y1={b[1]} x2={b[0]} y2={b[1] - 14} stroke="#5b5750" strokeWidth="0.6" />
            <path className="ic-flag" d={`M${b[0]},${b[1] - 14} h7 v2.4 h-7 z`} fill="#d65a5a" style={{ transformOrigin: `${b[0]}px ${b[1] - 13}px` }} />
            <path className="ic-flag" d={`M${b[0]},${b[1] - 11.6} h7 v2.4 h-7 z`} fill="#fbfaf6" style={{ transformOrigin: `${b[0]}px ${b[1] - 13}px` }} />
          </g>
        );
      })()}
      {/* Clinic with a cross */}
      <Box x={0.3} y={3.4} w={1.6} d={2.6} h={1.2} c={["#f7f8fa", "#dde2e7", "#c6ced6"]} />
      {(() => {
        const c = P(1.9, 4.7, 0.75);
        return <path d={`M${c[0] - 1},${c[1] - 3} h2 v2 h2 v2 h-2 v2 h-2 v-2 h-2 v-2 h2 z`} fill="#d65a5a" />;
      })()}
      <House x={0.3} y={6.6} w={1.5} d={1.4} h={0.9} wall={WALL} roof={["#8d6fb0", "#64497f"]} />
      <House x={0.3} y={8.4} w={1.5} d={1.4} h={0.8} wall={["#eef1f4", "#cfd6de", "#b4bec9"]} roof={["#c2683a", "#8f4a28"]} />
      <Smoke at={P(1.4, 0.8, 1.9)} n={2} />
      <Smoke at={P(3.4, 0.8, 2.0)} n={2} />
      {/* Park paths */}
      <polygon points={pts([P(2.6, 2.6), P(10.2, 2.6), P(10.2, 10.2), P(2.6, 10.2)])} fill="#d3dfb6" />
      <path d={line([2.6, 6.4], [10.2, 6.4])} stroke="#ece2c8" strokeWidth="2.2" />
      {[[2.8, 2.8], [10.0, 2.9], [2.9, 10.0], [10.0, 10.0], [6.4, 2.8]].map(([x, y], k) => <Tree key={k} x={x} y={y} k={0.85} />)}
    </g>
  );
  const walkers: Walker[] = [
    { d: line([-0.5, 10.85], [12.5, 10.85]), dur: 8, at: 0, kind: "car", c: "#2154a4" },
    { d: line([12.5, 11.35], [-0.5, 11.35]), dur: 9, at: -3, kind: "moto", c: "#c2683a" },
    { d: line([11.35, -0.5], [11.35, 10.6]), dur: 8, at: -5, kind: "car", c: "#e9c46a" },
    { d: path([P(1, -1, 3.2), P(6, 3, 4.2), P(13, 1, 3.6)]), dur: 18, at: -4, kind: "bird", c: "" },
    { d: path([P(-1, 4, 3.4), P(5, 1, 4.4), P(12, -1, 4.0)]), dur: 22, at: -11, kind: "bird", c: "" },
  ];
  return { ground: GRASS, back, walkers, zones: { main: [[3.1, 3.3, 9.8, 9.7]] } };
}

function road(): Place {
  const back = (
    <g>
      {/* Buildings behind the road */}
      {[[0.2, 1.3, 1.6], [1.7, 1.1, 2.4], [3.1, 1.4, 1.2], [4.8, 1.2, 2.8], [6.3, 1.5, 1.6], [8.1, 1.3, 2.2], [9.7, 1.2, 1.4], [11.0, 0.8, 2.0]].map(([x, w, h], k) => (
        <g key={k}>
          <Box x={x} y={0.1} w={w} d={0.9} h={h} c={["#eef0f2", "#c9d0d8", "#aeb7c2"]} />
          {Array.from({ length: Math.floor(h / 0.45) }, (_, j) => (
            <polygon key={j} className={j % 3 === 0 ? "ic-window" : undefined} points={pts([P(x + 0.15, 1.0, 0.25 + j * 0.45), P(x + w - 0.15, 1.0, 0.25 + j * 0.45), P(x + w - 0.15, 1.0, 0.45 + j * 0.45), P(x + 0.15, 1.0, 0.45 + j * 0.45)])} fill={(j + k) % 2 ? "#f6d27a" : "#9aa3ad"} />
          ))}
        </g>
      ))}
      <polygon points={pts([P(0, 1.2), P(12, 1.2), P(12, 1.5), P(0, 1.5)])} fill="#cfc8b9" />
      <polygon points={pts([P(0, 1.5), P(12, 1.5), P(12, 4.9), P(0, 4.9)])} fill="#6d6a66" />
      {[2.35, 4.05].map((y) => <path key={y} d={line([0, y], [12, y])} stroke="#fbfaf6" strokeWidth="0.6" strokeDasharray="4 4" />)}
      <path d={line([0, 3.2], [12, 3.2])} stroke="#f2c14e" strokeWidth="0.9" />
      <polygon points={pts([P(0, 4.9), P(12, 4.9), P(12, 5.3), P(0, 5.3)])} fill="#cfc8b9" />
      {/* Zebra crossing */}
      {Array.from({ length: 6 }, (_, j) => (
        <polygon key={j} points={pts([P(9.0, 1.7 + j * 0.55), P(10.0, 1.7 + j * 0.55), P(10.0, 1.95 + j * 0.55), P(9.0, 1.95 + j * 0.55)])} fill="#f4f2ec" />
      ))}
      {/* Traffic light */}
      {(() => {
        const b = P(8.7, 5.1), t = P(8.7, 5.1, 2.2);
        return (
          <g>
            <line x1={b[0]} y1={b[1]} x2={t[0]} y2={t[1]} stroke="#3b3833" strokeWidth="1" />
            <rect x={t[0] - 2} y={t[1] - 7} width={4} height={9} rx="1" fill="#2b2b2b" />
            <circle className="ic-light-r" cx={t[0]} cy={t[1] - 5} r={1.2} fill="#d65a5a" />
            <circle className="ic-light-g" cx={t[0]} cy={t[1] - 1.2} r={1.2} fill="#5cc28a" />
          </g>
        );
      })()}
      {[0.8, 3.6, 6.4, 11.2].map((x) => <Tree key={x} x={x} y={5.6} k={0.8} />)}
    </g>
  );
  const lanes = [1.95, 2.75, 3.65, 4.45];
  const kinds: Walker["kind"][] = ["moto", "car", "moto", "moto", "car", "moto", "moto", "car"];
  const cols = ["#c2683a", "#2154a4", "#3f8a63", "#d65a5a", "#e9c46a", "#8d6fb0", "#2b2b2b", "#fbfaf6"];
  const walkers: Walker[] = kinds.map((kind, k) => {
    const y = lanes[k % 4];
    const fwd = y < 3.2;
    return { d: fwd ? line([-0.8, y], [12.8, y]) : line([12.8, y], [-0.8, y]), dur: kind === "car" ? 6.5 : 5 + (k % 3), at: -k * 1.3, kind, c: cols[k] };
  });
  walkers.push({ d: line([0.2, 5.1], [11.8, 5.1]), dur: 26, at: -8, kind: "person", c: "#2154a4" });
  return { ground: GRASS, back, walkers, zones: { main: [[1.4, 6.2, 10.6, 11.0]] } };
}

function ship(): Place {
  const back = (
    <g>
      {[2, 4.5, 7, 9.5, 11].map((y, k) => (
        <path key={k} className="ic-wave" d={line([0.4, y + (k % 2) * 0.3], [11.6, y + (k % 2) * 0.3])} stroke="#e8f4fb" strokeWidth="0.8" strokeDasharray="5 7" opacity="0.8" />
      ))}
      <g className="ic-bob">
        {/* Hull */}
        <polygon points={pts([P(0.6, 7.2, 0), P(11.4, 7.2, 0), P(11.9, 7.2, 1.1), P(0.4, 7.2, 1.1)])} fill="#2f3a4a" />
        <polygon points={pts([P(0.6, 7.2, 0), P(11.4, 7.2, 0), P(11.4, 7.2, 0.25), P(0.6, 7.2, 0.25)])} fill="#a8392f" />
        <polygon points={pts([P(11.4, 3.2, 0), P(11.4, 7.2, 0), P(11.9, 7.2, 1.1), P(12.2, 5.2, 1.1), P(11.9, 3.2, 1.1)])} fill="#253040" />
        <polygon points={pts([P(0.4, 3.2, 1.1), P(11.9, 3.2, 1.1), P(12.2, 5.2, 1.1), P(11.9, 7.2, 1.1), P(0.4, 7.2, 1.1)])} fill="#eadfc6" />
        {Array.from({ length: 16 }, (_, j) => <path key={j} d={line([0.6 + j * 0.7, 3.25], [0.6 + j * 0.7, 7.15], 1.1)} stroke="#d9cbaa" strokeWidth="0.4" />)}
        {/* Railing */}
        <path d={line([0.4, 7.2], [11.9, 7.2], 1.35)} stroke="#fbfaf6" strokeWidth="0.6" />
        <path d={line([0.4, 3.2], [11.9, 3.2], 1.35)} stroke="#fbfaf6" strokeWidth="0.6" />
        {/* Bridge and funnels at the bow */}
        <Box x={8.7} y={3.9} w={2.2} d={2.6} h={0.8} z={1.1} c={["#fbfaf6", "#e3ddd0", "#cfc7b6"]} />
        {[9.3, 10.4].map((x, k) => {
          const b = P(x, 5.2, 1.9), t = P(x, 5.2, 3.3);
          return (
            <g key={x}>
              <rect x={b[0] - 4} y={t[1]} width={8} height={b[1] - t[1]} fill="#e2b45c" />
              <rect x={b[0]} y={t[1]} width={4} height={b[1] - t[1]} fill="#c99a44" />
              <rect x={b[0] - 4} y={t[1]} width={8} height={4} fill="#2b2b2b" />
              <ellipse cx={b[0]} cy={t[1]} rx={4} ry={1.6} fill="#1d1d1d" />
              <Smoke at={[b[0], t[1] - 1]} n={3} c="#8f8a82" big={1.2 + k * 0.1} />
            </g>
          );
        })}
        {/* Lifeboats along the far rail */}
        {[1.2, 2.6, 4.0, 5.4, 6.8].map((x) => (
          <g key={x}>
            <polygon points={pts([P(x, 3.25, 1.45), P(x + 0.9, 3.25, 1.45), P(x + 0.8, 3.25, 1.7), P(x + 0.1, 3.25, 1.7)])} fill="#fbfaf6" stroke="#b9b5ad" strokeWidth="0.4" />
          </g>
        ))}
      </g>
    </g>
  );
  const front = (
    <g className="ic-bob">
      {[1.2, 2.6, 4.0, 5.4, 6.8].map((x) => (
        <polygon key={x} points={pts([P(x, 7.25, 1.45), P(x + 0.9, 7.25, 1.45), P(x + 0.8, 7.25, 1.7), P(x + 0.1, 7.25, 1.7)])} fill="#fbfaf6" stroke="#b9b5ad" strokeWidth="0.4" />
      ))}
    </g>
  );
  const walkers: Walker[] = [
    { d: path([P(-1, 2, 4.4), P(6, 0, 5.2), P(13, 2, 4.6)]), dur: 16, at: -3, kind: "bird", c: "" },
    { d: path([P(-1, 9, 3.8), P(6, 11, 4.6), P(13, 9, 4.2)]), dur: 19, at: -9, kind: "bird", c: "" },
  ];
  return { ground: SEA, back, front, walkers, zones: { main: [[0.9, 3.6, 8.4, 6.9]] }, token: { lift: 1.1 } };
}

function mountain(): Place {
  const apex = P(4, 2.6, 5.2);
  const apex2 = P(9.6, 1.6, 3.2);
  const back = (
    <g>
      {/* Far peak */}
      <polygon points={pts([P(7.6, 0.2), P(11.8, 0.2), apex2])} fill="#9aa5ae" />
      <polygon points={pts([P(11.8, 0.2), P(11.8, 3.4), apex2])} fill="#7f8a94" />
      <polygon points={pts([P(7.6, 0.2), P(11.8, 3.4), apex2])} fill="#8d98a1" />
      <polygon points={pts([P(9.0, 1.1, 2.3), P(10.2, 1.2, 2.3), apex2])} fill="#f4f7fa" />
      {/* Main peak */}
      <polygon points={pts([P(0.3, 0.3), P(7.7, 0.3), apex])} fill="#a9b3bb" />
      <polygon points={pts([P(0.3, 5.6), P(0.3, 0.3), apex])} fill="#b9c2c9" />
      <polygon points={pts([P(0.3, 5.6), P(7.7, 5.6), apex])} fill="#8f9aa3" />
      <polygon points={pts([P(7.7, 5.6), P(7.7, 0.3), apex])} fill="#7d8891" />
      {/* Snow caps */}
      <polygon points={pts([P(2.8, 4.2, 3.4), P(5.2, 4.2, 3.4), apex])} fill="#f4f7fa" />
      <polygon points={pts([P(5.2, 4.2, 3.4), P(5.4, 1.8, 3.4), apex])} fill="#dfe6ec" />
      <polygon points={pts([P(1.2, 4.6, 3.0), P(2.8, 4.2, 3.4), apex])} fill="#eef2f6" />
      {/* Summit flag */}
      <line x1={apex[0]} y1={apex[1]} x2={apex[0]} y2={apex[1] - 10} stroke="#3b3833" strokeWidth="0.7" />
      <path className="ic-flag" d={`M${apex[0]},${apex[1] - 10} h6 l-1.5,2 l1.5,2 h-6 z`} fill="#d65a5a" style={{ transformOrigin: `${apex[0]}px ${apex[1] - 9}px` }} />
      {/* The route up */}
      <path d={path([P(6.2, 6.3, 0), P(6.4, 5.6, 0.7), P(4.8, 5.4, 1.4), P(5.6, 4.7, 2.2), P(4.4, 4.4, 3.0), P(4.6, 3.6, 3.9), P(4, 2.6, 5.2)])} fill="none" stroke="#c2683a" strokeWidth="0.8" strokeDasharray="1.6 1.6" />
      {/* Base camp tents */}
      {[[1.0, 6.2, "#e9c46a"], [2.0, 6.4, "#c2683a"], [8.6, 6.2, "#2154a4"], [10.2, 6.6, "#3f8a63"], [11.0, 9.6, "#e9c46a"], [1.0, 10.4, "#c2683a"]].map(([x, y, c], k) => {
        const a = P(x as number, y as number), b = P((x as number) + 0.8, y as number), t = P((x as number) + 0.4, (y as number) + 0.3, 0.6), d = P((x as number) + 0.4, (y as number) + 0.6, 0);
        return <g key={k}><polygon points={pts([a, b, t])} fill={c as string} /><polygon points={pts([b, d, t])} fill="rgba(0,0,0,0.2)" /></g>;
      })}
      {/* Prayer flags strung across camp */}
      <path d={path([P(1.4, 6.0, 1.0), P(5.6, 6.0, 0.7), P(9.6, 6.0, 1.0)])} fill="none" stroke="#5b5750" strokeWidth="0.4" />
      {Array.from({ length: 12 }, (_, j) => {
        const p = P(1.6 + j * 0.68, 6.0, 0.92 - Math.sin((j / 11) * Math.PI) * 0.25);
        return <rect key={j} className="ic-flag" x={p[0]} y={p[1]} width={2.4} height={3} fill={["#2154a4", "#fbfaf6", "#d65a5a", "#3f8a63", "#e9c46a"][j % 5]} style={{ transformOrigin: `${p[0]}px ${p[1]}px` }} />;
      })}
      {/* Snowfall */}
      {Array.from({ length: 22 }, (_, j) => {
        const p = P(((j * 37) % 120) / 10, ((j * 53) % 110) / 10, 3 + (j % 4));
        return <circle key={j} className="ic-snow" cx={p[0]} cy={p[1]} r={0.9} fill="#ffffff" style={{ animationDelay: `${-(j % 8) * 0.7}s` }} />;
      })}
    </g>
  );
  const up = path([P(6.2, 6.3, 0), P(6.4, 5.6, 0.7), P(4.8, 5.4, 1.4), P(5.6, 4.7, 2.2), P(4.4, 4.4, 3.0), P(4.6, 3.6, 3.9), P(4, 2.6, 5.2)]);
  const walkers: Walker[] = [0, 1, 2, 3].map((k) => ({ d: up, dur: 40, at: -k * 10, kind: "climber" as const, c: ["#c2683a", "#2154a4", "#e9c46a", "#3f8a63"][k] }));
  return { ground: ["#e8ecef", "#c9d1d7", "#b3bcc4"], back, walkers, zones: { main: [[1.4, 7.0, 10.8, 11.2]] } };
}

function cinema(): Place {
  const back = (
    <g>
      {/* Back wall and the glowing screen */}
      <polygon points={pts([P(0, 0, 0), P(12, 0, 0), P(12, 0, 3.6), P(0, 0, 3.6)])} fill="#3a3140" />
      <polygon points={pts([P(0, 0, 0), P(0, 12, 0), P(0, 12, 3.6), P(0, 0, 3.6)])} fill="#463c4d" />
      <polygon className="ic-screen" points={pts([P(1.2, 0.05, 0.9), P(10.8, 0.05, 0.9), P(10.8, 0.05, 3.3), P(1.2, 0.05, 3.3)])} fill="#9cc9e2" />
      <polygon className="ic-screen2" points={pts([P(1.2, 0.05, 0.9), P(10.8, 0.05, 0.9), P(10.8, 0.05, 3.3), P(1.2, 0.05, 3.3)])} fill="#e9a57f" />
      <polygon className="ic-beam" points={pts([P(6, 12, 3.0), P(1.2, 0.1, 3.3), P(10.8, 0.1, 0.9)])} fill="#fff7d6" opacity="0.12" />
      {/* Wall lights */}
      {[2, 5, 8, 11].map((y) => {
        const p = P(0.05, y, 2.4);
        return <ellipse key={y} className="ic-glow" cx={p[0]} cy={p[1]} rx={2.6} ry={1.6} fill="#f6c54a" opacity="0.6" />;
      })}
      {/* Seat rows */}
      {Array.from({ length: 8 }, (_, r) => (
        <polygon key={r} points={pts([P(1.0, 3.0 + r * 1.0), P(11.4, 3.0 + r * 1.0), P(11.4, 3.25 + r * 1.0), P(1.0, 3.25 + r * 1.0)])} fill="#8a2f3a" opacity="0.75" />
      ))}
    </g>
  );
  const walkers: Walker[] = [
    { d: line([11.7, 11.5], [11.7, 2.4]), dur: 18, at: -4, kind: "person", c: "#e9c46a" },
  ];
  return { ground: ["#5d4b5e", "#4a3b4b", "#3d313e"], back, walkers, zones: { main: [[1.2, 2.6, 11.2, 11.2]] }, dark: true };
}

/** Indonesia as islands on a sea, for the power plant study. */
function islands(lang: Lang): Place {
  const isl = (ps: [number, number][], k: number) => (
    <g key={k}>
      <polygon points={pts(ps.map(([x, y]) => P(x, y, -0.05)))} fill="#b9a77d" transform="translate(0,2)" />
      <polygon points={pts(ps.map(([x, y]) => P(x, y)))} fill="#cfdcae" stroke="#e8e0c4" strokeWidth="0.8" />
    </g>
  );
  const back = (
    <g>
      {[1.0, 3.4, 6.2, 9.6, 11.4].map((y, k) => (
        <path key={k} className="ic-wave" d={line([0.4, y], [11.6, y + 0.2])} stroke="#e8f4fb" strokeWidth="0.7" strokeDasharray="4 8" opacity="0.7" />
      ))}
      {isl([[0.4, 1.0], [1.4, 0.6], [4.9, 4.4], [4.6, 5.6], [3.6, 5.5], [0.6, 2.3]], 0)}
      {isl([[2.7, 6.6], [9.8, 6.9], [10.0, 9.2], [2.8, 8.9]], 1)}
      {isl([[5.0, 1.0], [7.5, 0.8], [8.2, 2.6], [7.4, 4.8], [5.4, 4.6], [4.8, 2.8]], 2)}
      {isl([[8.6, 2.2], [10.2, 2.0], [9.4, 3.0], [10.0, 4.4], [9.6, 5.6], [8.8, 5.4], [9.0, 4.0], [8.6, 3.2]], 3)}
      {isl([[10.6, 4.4], [12.0, 4.6], [12.0, 7.4], [10.8, 6.8], [10.3, 5.6]], 4)}
      {isl([[10.3, 8.3], [11.9, 8.2], [11.9, 9.2], [10.4, 9.3]], 5)}
      {([[lang === "id" ? "Jawa" : "Java", 3.4, 9.3], ["Sumatra", 0.4, 3.2], ["Kalimantan", 6.2, 0.3], ["Sulawesi", 9.9, 1.6], ["Papua", 12.2, 5.4], [lang === "id" ? "Nusa Tenggara" : "Nusa Tenggara", 10.6, 9.8]] as [string, number, number][]).map(([name, x, y]) => {
        const p = P(x, y);
        return <text key={name} x={p[0]} y={p[1]} textAnchor="middle" fontSize="7.5" fontWeight={600} fill="#3f6f8c" opacity="0.85" style={{ letterSpacing: "0.04em" }}>{name.toUpperCase()}</text>;
      })}
    </g>
  );
  const walkers: Walker[] = [
    { d: path([P(0.5, 6.0), P(3.6, 9.6), P(9, 10.6), P(12, 10)]), dur: 34, at: -4, kind: "boat", c: "#c2683a" },
    { d: path([P(11.6, 1.0), P(8.4, 0.4), P(4.4, 0.2)]), dur: 30, at: -15, kind: "boat", c: "#2154a4" },
    { d: path([P(-1, 3, 4.2), P(6, 5, 5.2), P(13, 3, 4.4)]), dur: 20, at: -6, kind: "bird", c: "" },
  ];
  return {
    ground: SEA,
    back,
    walkers,
    zones: {
      java: [[3.0, 7.0, 9.6, 8.8]],
      others: [[1.0, 1.4, 2.4, 2.4], [2.0, 2.6, 3.4, 4.0], [5.4, 1.3, 7.2, 3.6], [8.85, 2.3, 9.6, 3.0], [9.15, 3.3, 9.7, 4.6], [10.6, 5.0, 11.8, 6.6]],
      balambano: [[9.25, 4.95, 9.45, 5.15]],
      sumatra: [[3.4, 4.2, 4.3, 5.0]],
      kalimantan: [[5.4, 3.7, 7.2, 4.4]],
      nusa: [[10.6, 8.5, 11.6, 9.0]],
    },
    token: { kind: "factory" },
  };
}

function placeFor(world: IsoWorld, lang: Lang): Place {
  switch (world) {
    case "stadium": return stadium();
    case "track": return track(false);
    case "circuit": return track(true);
    case "street": return street();
    case "town": return town();
    case "road": return road();
    case "ship": return ship();
    case "mountain": return mountain();
    case "cinema": return cinema();
    case "islands": return islands(lang);
  }
}

// ── The figures.
const TONE: Record<SceneTone, string> = {
  point: "#2154a4",
  second: "#c2683a",
  green: "#3f8a63",
  grey: "#b9b5ad",
  dark: "#3b3833",
  ghost: "transparent",
};
type TokenKind = "person" | "coin" | "tree" | "block" | "factory";
type Token = { kind?: TokenKind; lift?: number };

function tokenKindFor(icon: string): TokenKind {
  if (["person", "runner", "baby", "seat", "glove", "passport", "chat", "medal", "ball", "puck", "shoe", "chess", "flag", "heart", "hospital", "check", "cross", "mountain", "moto", "bike", "car", "plane"].includes(icon)) return "person";
  if (icon === "coin") return "coin";
  if (icon === "tree") return "tree";
  if (icon === "factory" || icon === "bolt") return "factory";
  return "block";
}

function Figure({ kind, tone, k }: { kind: TokenKind; tone: SceneTone; k: number }) {
  const c = TONE[tone];
  const ghost = tone === "ghost";
  const stroke = ghost ? "#6f6b64" : "rgba(0,0,0,0.25)";
  const dash = ghost ? "1.2 1" : undefined;
  const fill = ghost ? "rgba(255,255,255,0.6)" : c;
  switch (kind) {
    case "coin":
      return (
        <g>
          <ellipse cx="0" cy="0.6" rx={3.2 * k} ry={1.3 * k} fill="rgba(0,0,0,0.15)" />
          {[0, 1, 2].map((j) => (
            <g key={j}>
              <rect x={-2.8 * k} y={(-1.4 - j * 1.5) * k} width={5.6 * k} height={1.4 * k} fill={ghost ? "rgba(255,255,255,0.3)" : c} stroke={stroke} strokeWidth="0.3" strokeDasharray={dash} />
              <ellipse cx="0" cy={(-1.4 - j * 1.5) * k} rx={2.8 * k} ry={1.1 * k} fill={ghost ? "rgba(255,255,255,0.5)" : c} stroke={stroke} strokeWidth="0.3" strokeDasharray={dash} />
            </g>
          ))}
          {!ghost && <ellipse cx="0" cy={-4.4 * k} rx={1.6 * k} ry={0.5 * k} fill="rgba(255,255,255,0.45)" />}
        </g>
      );
    case "tree":
      return (
        <g>
          <ellipse cx="0" cy="0.4" rx={2.6 * k} ry={1.1 * k} fill="rgba(0,0,0,0.15)" />
          <rect x={-0.5 * k} y={-3 * k} width={k} height={3 * k} fill={ghost ? "none" : "#8a6f52"} stroke={ghost ? stroke : undefined} strokeWidth="0.3" />
          <circle cx="0" cy={-5.2 * k} r={2.9 * k} fill={fill} stroke={stroke} strokeWidth="0.4" strokeDasharray={dash} />
        </g>
      );
    case "block":
    case "factory": {
      const w = 2.6 * k;
      return (
        <g>
          <ellipse cx="0" cy="0.4" rx={3.2 * k} ry={1.2 * k} fill="rgba(0,0,0,0.15)" />
          <polygon points={`${-w},${-w * 0.5} 0,0 0,${-w * 1.3} ${-w},${-w * 1.8}`} fill={fill} stroke={stroke} strokeWidth="0.3" strokeDasharray={dash} />
          <polygon points={`0,0 ${w},${-w * 0.5} ${w},${-w * 1.8} 0,${-w * 1.3}`} fill={fill} stroke={stroke} strokeWidth="0.3" strokeDasharray={dash} opacity={ghost ? 1 : 0.8} />
          <polygon points={`${-w},${-w * 1.8} 0,${-w * 1.3} ${w},${-w * 1.8} 0,${-w * 2.3}`} fill={ghost ? "rgba(255,255,255,0.5)" : "rgba(255,255,255,0.35)"} stroke={stroke} strokeWidth="0.3" strokeDasharray={dash} />
          {kind === "factory" && <rect x={0.4 * w} y={-w * 3.2} width={0.45 * w} height={w * 1.6} fill={ghost ? "none" : "#7a756c"} stroke={ghost ? stroke : undefined} strokeWidth="0.3" />}
        </g>
      );
    }
    default:
      return (
        <g>
          <ellipse cx="0" cy="0.4" rx={2.3 * k} ry={1 * k} fill="rgba(0,0,0,0.16)" />
          <rect x={-1.1 * k} y={-3.6 * k} width={2.2 * k} height={3.6 * k} fill={ghost ? "none" : "#4a4741"} stroke={ghost ? stroke : undefined} strokeWidth="0.3" strokeDasharray={dash} />
          <rect x={-1.8 * k} y={-7.8 * k} width={3.6 * k} height={4.6 * k} rx={1.4 * k} fill={fill} stroke={stroke} strokeWidth="0.3" strokeDasharray={dash} />
          <circle cx="0" cy={-9.4 * k} r={1.55 * k} fill={ghost ? "rgba(255,255,255,0.5)" : "#e8c4a0"} stroke={ghost ? stroke : undefined} strokeWidth="0.3" strokeDasharray={dash} />
        </g>
      );
  }
}

type Slot = { x: number; y: number; z: number; tone: SceneTone; group: number; on: boolean };

/** Lay the step's groups out in their zones: each group starts a new row,
 *  so the groups read as blocks; a stacked group piles up on one spot. */
function layout(spec: IconsScene, stepIndex: number, zones: Record<string, Rect[]>, total: number): { slots: Slot[]; d: number; pins: { x: number; y: number; z: number; n: number; tone: SceneTone }[] } {
  const groups = spec.steps[stepIndex].groups;
  const slots: Slot[] = [];
  const pins: { x: number; y: number; z: number; n: number; tone: SceneTone }[] = [];
  // One spacing for every step, so the figures keep their size as they move.
  const fitsStep = (gs: typeof groups, dd: number) => {
    const byZone = new Map<string, number>();
    gs.forEach((g) => { if (!g.stack) byZone.set(g.zone ?? "main", (byZone.get(g.zone ?? "main") ?? 0) + g.n); });
    return [...byZone.entries()].every(([z, n]) => {
      const rects = zones[z] ?? zones.main;
      const gz = gs.filter((g) => !g.stack && (g.zone ?? "main") === z);
      let cap = 0;
      rects.forEach(([x0, y0, x1, y1]) => { cap += Math.max(1, Math.floor((x1 - x0) / dd)) * Math.max(1, Math.floor((y1 - y0) / dd)); });
      const cols = Math.max(1, Math.floor((rects[0][2] - rects[0][0]) / dd));
      const waste = rects.length === 1 ? gz.reduce((s, g) => s + ((cols - (g.n % cols)) % cols), 0) : 0;
      return n + waste <= cap;
    });
  };
  let d = 0.75;
  while (d > 0.24 && !spec.steps.every((st) => fitsStep(st.groups, d))) d -= 0.01;
  const cursor = new Map<string, number>();
  // One ordered list of spots per zone. A zone made of several areas mixes
  // them in proportion to their size, so a group spreads over all of them.
  const cellsOf = (z: string): [number, number][] => {
    const rects = zones[z] ?? zones.main;
    const lists = rects.map(([x0, y0, x1, y1]) => {
      const cols = Math.max(1, Math.floor((x1 - x0) / d));
      const rows = Math.max(1, Math.floor((y1 - y0) / d));
      const ox = x0 + (x1 - x0 - cols * d) / 2 + d / 2;
      const oy = y0 + (y1 - y0 - rows * d) / 2 + d / 2;
      const rs: [number, number][] = [];
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) rs.push([ox + c * d, oy + r * d]);
      return rs;
    });
    if (lists.length === 1) return lists[0];
    return lists
      .flatMap((rs, a) => rs.map((cell, k) => ({ cell, o: (k + 0.5) / rs.length + a * 1e-6 })))
      .sort((p, q) => p.o - q.o)
      .map((v) => v.cell);
  };
  const cache = new Map<string, [number, number][]>();
  groups.forEach((g, gi) => {
    const z = g.zone ?? "main";
    const mine: Slot[] = [];
    if (g.stack) {
      const [x0, y0, x1, y1] = (zones[z] ?? zones.main)[0];
      for (let j = 0; j < g.n; j++) mine.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, z: j * 0.16, tone: g.tone, group: gi, on: true });
    } else {
      if (!cache.has(z)) cache.set(z, cellsOf(z));
      const cells = cache.get(z)!;
      let i0 = cursor.get(z) ?? 0;
      const rects = zones[z] ?? zones.main;
      if (rects.length === 1) {
        // Start each group on a fresh row, so the groups read as blocks.
        const cols = Math.max(1, Math.floor((rects[0][2] - rects[0][0]) / d));
        if (i0 % cols !== 0) i0 += cols - (i0 % cols);
      }
      for (let j = 0; j < g.n; j++) {
        const cell = cells[Math.min(i0 + j, cells.length - 1)];
        mine.push({ x: cell[0], y: cell[1], z: 0, tone: g.tone, group: gi, on: true });
      }
      cursor.set(z, i0 + g.n);
    }
    if (mine.length && g.pin !== false) {
      const cx = mine.reduce((s, m) => s + m.x, 0) / mine.length;
      const cy = mine.reduce((s, m) => s + m.y, 0) / mine.length;
      const top = Math.max(...mine.map((m) => m.z));
      const back = mine.reduce((a, m) => (m.x + m.y < a.x + a.y ? m : a), mine[0]);
      pins.push({ x: g.stack ? cx : (cx + back.x) / 2, y: g.stack ? cy : (cy + back.y) / 2, z: top + (g.stack ? 1.3 : 1.1), n: g.n, tone: g.tone });
    }
    slots.push(...mine);
  });
  // Figures not used in this step wait where they last stood, hidden.
  while (slots.length < total) slots.push({ x: 6, y: 6, z: 0, tone: "grey", group: -1, on: false });
  return { slots, d, pins };
}

/** Screen spots for the count pins, nudged up so no two overlap. */
function placePins(pins: { x: number; y: number; z: number; n: number; tone: SceneTone }[], lift: number, lang: Lang) {
  const out: { px: number; py: number; foot: number; label: string; w: number; n: number; tone: SceneTone }[] = [];
  pins.forEach((p) => {
    const [px, py0] = P(p.x, p.y, p.z + lift);
    const label = p.n.toLocaleString(lang === "id" ? "id-ID" : "en-US");
    const w = 6 + label.length * 5.2;
    let py = py0;
    for (let tries = 0; tries < 8 && out.some((o) => Math.abs(o.px - px) < (o.w + w) / 2 + 2 && Math.abs(o.py - py) < 13); tries++) py -= 13;
    out.push({ px, py, foot: py0 + 7, label, w, n: p.n, tone: p.tone });
  });
  return out;
}

const WORDS = {
  id: { next: "Lanjut", back: "Kembali", again: "Mulai lagi", step: "Langkah" },
  en: { next: "Next", back: "Back", again: "Start again", step: "Step" },
};

/** Background life in the place (cars, smoke, waves). Off: it carried no data. */
const AMBIENT = false;

export function IsoCrowd({ spec, lang, preview }: { spec: IconsScene; lang: Lang; /** Only for a still render in tests. */ preview?: number }) {
  const t = WORDS[lang];
  const [i, setI] = useState(preview ?? 0);
  const step = spec.steps[i];
  const unitNow = step.unit ?? spec.unit;
  const last = i === spec.steps.length - 1;
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLElement>(null);
  const [still, setStill] = useState(false);
  const [play, setPlay] = useState(true);
  const [seen, setSeen] = useState(preview !== undefined);
  const [zoomOpen, setZoomOpen] = useState(false);
  const gid = `ic-sky-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const on = () => setStill(mq.matches);
    mq.addEventListener?.("change", on);
    const node = wrapRef.current;
    let io: IntersectionObserver | undefined;
    if (node && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((es) => {
        const vis = es.some((e) => e.isIntersecting);
        setPlay(vis);
        if (vis) setSeen(true);
      }, { rootMargin: "60px" });
      io.observe(node);
    } else setSeen(true);
    return () => { mq.removeEventListener?.("change", on); io?.disconnect(); };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof svg.pauseAnimations !== "function") return;
    if (play && !still && !zoomOpen) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [play, still, zoomOpen]);

  const place = useMemo(() => placeFor(spec.world!, lang), [spec.world, lang]);
  const kind: TokenKind = place.token?.kind ?? tokenKindFor(spec.icon);
  const lift = place.token?.lift ?? 0;
  const total = useMemo(() => Math.max(...spec.steps.map((s) => s.groups.reduce((a, g) => a + g.n, 0))), [spec]);
  const lay = useMemo(() => layout(spec, i, place.zones, total), [spec, i, place, total]);
  const k = Math.max(0.42, Math.min(1, lay.d / 0.62));

  const draw = (where: "page" | "dialog") => (
    <div className={`ic ${AMBIENT ? "" : "ic-still"} relative overflow-hidden ${where === "dialog" ? "" : "rounded-xl"} ${(where === "dialog" ? !still : play && !still && !zoomOpen) ? "" : "ic-paused"}`}>
      <svg ref={where === "page" ? svgRef : undefined} viewBox="0 0 340 236" className="block w-full h-auto" aria-hidden="true">
        <defs>
          <linearGradient id={`${gid}-${where}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={place.dark ? "#2a2330" : "#dfeaf3"} />
            <stop offset="1" stopColor={place.dark ? "#3a3140" : "#f6f3ea"} />
          </linearGradient>
        </defs>
        <rect width="340" height="236" fill={`url(#${gid}-${where})`} />
        {!place.dark && (
          <g className="ic-clouds" opacity="0.9">
            <ellipse cx="56" cy="26" rx="20" ry="6" fill="#fff" />
            <ellipse cx="70" cy="22" rx="11" ry="6" fill="#fff" />
            <ellipse cx="272" cy="34" rx="22" ry="6" fill="#fff" />
          </g>
        )}
        {/* Ground slab */}
        <polygon points={pts([P(0, 12), P(12, 12), P(12, 12, -0.5), P(0, 12, -0.5)])} fill={place.ground[1]} />
        <polygon points={pts([P(12, 0), P(12, 12), P(12, 12, -0.5), P(12, 0, -0.5)])} fill={place.ground[2]} />
        <polygon points={pts([P(0, 0), P(12, 0), P(12, 12), P(0, 12)])} fill={place.ground[0]} />
        {place.back}
        <Walkers list={place.walkers} still={still || !AMBIENT} />
        {/* The figures. When the step changes what one picture stands for,
            they are new things, not the same ones moved: the group swaps
            with a short fade instead of sliding (object constancy). */}
        <g key={unitNow ?? ""} className="sw-story-in">
        {lay.slots.map((s, j) => {
          const [sx, sy] = P(s.x, s.y, s.z + lift);
          const shown = s.on && seen;
          return (
            <g
              key={j}
              style={{
                transform: `translate(${sx}px, ${shown ? sy : sy + 10}px)`,
                opacity: shown ? 1 : 0,
                transition: still ? "none" : `transform .9s cubic-bezier(.22,.8,.2,1) ${Math.min(j * 5, 700)}ms, opacity .5s ease ${Math.min(j * 5, 700)}ms`,
              }}
            >
              <g className={kind === "person" && s.z === 0 ? "ic-idle" : undefined} style={{ animationDelay: `${-(j % 11) * 0.27}s` }}>
                <Figure kind={kind} tone={s.tone} k={k} />
              </g>
            </g>
          );
        })}
        </g>
        {place.front}
        {/* Count pins over each group */}
        {seen && placePins(lay.pins, lift, lang).map((p, j) => {
          const { px, py, foot, label, w } = p;
          return (
            <g key={`${i}-${j}`} className="ic-pin" style={{ animationDelay: `${300 + j * 120}ms` }}>
              <line x1={px} y1={py} x2={px} y2={foot} stroke={p.tone === "ghost" ? "#8d8a83" : TONE[p.tone]} strokeWidth="1" />
              <rect x={px - w / 2} y={py - 11} width={w} height={12} rx={6} fill={p.tone === "ghost" ? "#fbfaf6" : TONE[p.tone]} stroke={p.tone === "ghost" ? "#8d8a83" : "#fff"} strokeWidth="0.8" strokeDasharray={p.tone === "ghost" ? "1.5 1" : undefined} />
              <text x={px} y={py - 2.4} textAnchor="middle" fontSize="8.5" fontWeight={600} fill={p.tone === "ghost" || p.tone === "grey" ? "#3b3833" : "#fff"} style={{ fontVariantNumeric: "tabular-nums" }}>{label}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );

  const controls = (
    <>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-fg">
        {step.groups.filter((g) => g.label).map((g, j) => (
          <li key={j} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={g.tone === "ghost" ? { border: "1px dashed #8d8a83" } : { background: TONE[g.tone] }} />
            <span className="tabular-nums">{g.label}</span>
          </li>
        ))}
      </ul>
      {unitNow && <p className="mt-2 text-[12px] text-fg-muted">{unitNow}</p>}
      <p className="mt-3 min-h-[72px] text-[15px] leading-[1.6] text-fg-body" aria-live="polite">{step.text}</p>
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} className="min-h-[40px] rounded-full border px-4 text-[14px] font-medium transition-colors disabled:opacity-40 border-border text-fg">
          {t.back}
        </button>
        <button type="button" onClick={() => setI((v) => (last ? 0 : v + 1))} className="min-h-[40px] rounded-full border px-4 text-[14px] font-medium transition-colors border-[var(--brand-ink)] bg-[var(--brand-ink)] text-white hover:opacity-90">
          {last ? t.again : t.next}
        </button>
        <span className="ml-auto text-[12px] text-fg-muted tabular-nums">
          {t.step} {i + 1}/{spec.steps.length}
        </span>
      </div>
    </>
  );

  return (
    <figure ref={wrapRef} className="my-10 rounded-2xl border border-border bg-[var(--bg-subtle)] px-4 py-5 sm:px-6 sm:py-6">
      <h3 className="text-[17px] sm:text-[19px] leading-[1.3] font-medium tracking-[-0.015em] text-fg text-balance mb-4">{spec.title}</h3>
      <SceneZoom title={spec.title} alt={spec.alt} lang={lang} aspect={340 / 236} still={still} scene={draw} controls={controls} onOpenChange={setZoomOpen} />
      {controls}
      <figcaption className="text-[13px] sm:text-[12px] leading-[1.6] text-fg-muted mt-4">{spec.source}</figcaption>
    </figure>
  );
}
