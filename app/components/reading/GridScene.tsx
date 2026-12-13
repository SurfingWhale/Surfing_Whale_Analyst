"use client";
// app/components/reading/GridScene.tsx
//
// An illustrated, moving scene of a power system, drawn in isometric SVG:
// power plants on the left, a line of SUTET towers (high-voltage pylons)
// across the middle, a city on the right. Current flows along the cables
// as glowing pulses, one pulse colour per source, and the number of
// pulses follows the study's own figures for each step. Smoke rises from
// the coal stacks, water runs over the dam, steam drifts off the
// geothermal well, windows light up as the city gets more power, and the
// "camera" moves in on what each step is about.
//
// Light on a phone: one SVG, no library, no canvas. Pulses use SMIL
// animateMotion (cheap, works in Safari), everything else is CSS. All of it
// pauses while the scene is off screen, and reduced motion gets a still
// picture with the pulses parked along the lines.
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { SceneZoom } from "./SceneZoom";
import type { Lang } from "@/app/lib/ui-text";
import type { GridScene as GridSpec, GridFlows } from "@/app/lib/reading/types";

// ── Isometric projection. World units: x runs right-down, y left-down,
// z up. One unit is S px on the 340 × 250 drawing.
const S = 18;
const OX = 112;
const OY = 66;
const C30 = 0.866;
type Pt = [number, number];
const P = (x: number, y: number, z = 0): Pt => [OX + (x - y) * S * C30, OY + (x + y) * S * 0.5 - z * S];
const pts = (a: Pt[]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

/** A box from (x, y) with width w (along x), depth d (along y), height h,
 *  raised by z. Returns the three visible faces. */
function box(x: number, y: number, w: number, d: number, h: number, z = 0) {
  const top = [P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const left = [P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)];
  const right = [P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)];
  return { top: pts(top), left: pts(left), right: pts(right) };
}

function Box({ x, y, w, d, h, z = 0, c }: { x: number; y: number; w: number; d: number; h: number; z?: number; c: [string, string, string] }) {
  const f = box(x, y, w, d, h, z);
  return (
    <g>
      <polygon points={f.left} fill={c[1]} />
      <polygon points={f.right} fill={c[2]} />
      <polygon points={f.top} fill={c[0]} />
    </g>
  );
}

// ── Colours: the site's own inks for the sources, soft paper tones for the land.
const SRC = {
  coal: { core: "#3b3833", halo: "#6d6860" },
  fossil: { core: "#c2683a", halo: "#e9a57f" },
  renew: { core: "#3f8a63", halo: "#86c4a2" },
  solar: { core: "#d9a21b", halo: "#f3d27a" },
} as const;
type Src = keyof typeof SRC;

const WALL: [string, string, string] = ["#f1ede4", "#dcd6ca", "#c6bfb1"];
const CONC: [string, string, string] = ["#e4e0d8", "#c9c4ba", "#aea89c"];
const STEEL = "#7d8794";

// ── Where things stand.
const SUB = { x: 3.3, y: 3.0 };
const TOWERS = [4.6, 6.6, 8.6];
const CITY_IN = { x: 9.9 };
// Four conductors: upper pair and lower pair, either side of the tower.
const WIRES: { y: number; z: number }[] = [
  { y: 2.42, z: 2.62 },
  { y: 3.58, z: 2.62 },
  { y: 2.55, z: 2.08 },
  { y: 3.45, z: 2.08 },
];
const PLANT_OUT: Record<Src, Pt> = {
  coal: P(1.9, 1.1, 1.1),
  fossil: P(1.7, 2.6, 0.9),
  renew: P(1.6, 4.2, 0.9),
  solar: P(1.5, 5.4, 0.4),
};

const f1 = (p: Pt) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;

/** One conductor over the three towers, sagging between them, into the
 *  edge of the city. Returns the path without its opening move. */
function cable(wire: number): { start: Pt; rest: string } {
  const w = WIRES[wire];
  const t = TOWERS.map((x) => P(x, w.y, w.z - 0.16));
  const end = P(CITY_IN.x, w.y, 1.35);
  const sag = (p: Pt, q: Pt, k = 13): Pt => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + k];
  let rest = "";
  for (let k = 1; k < t.length; k++) rest += ` Q${f1(sag(t[k - 1], t[k]))} ${f1(t[k])}`;
  rest += ` Q${f1(sag(t[t.length - 1], end, 9))} ${f1(end)}`;
  return { start: t[0], rest };
}

/** The visible conductor. */
const wirePath = (wire: number) => {
  const c = cable(wire);
  return `M${f1(c.start)}${c.rest}`;
};

/** The route a pulse takes: plant → substation → up to the first tower →
 *  along its conductor → into the heart of the city. */
function route(src: Src, wire: number): string {
  const c = cable(wire);
  const core = P(11.2, 3.0, 0.7);
  return `M${f1(PLANT_OUT[src])} L${f1(P(SUB.x, SUB.y, 1.0))} L${f1(c.start)}${c.rest} L${f1(core)}`;
}

/** Shares → pulse counts, by largest remainder so they add up. */
function counts(flows: GridFlows, total: number): Record<Src, number> {
  const keys = (Object.keys(flows) as Src[]).filter((k) => (flows[k] ?? 0) > 0);
  const sum = keys.reduce((s, k) => s + (flows[k] ?? 0), 0) || 1;
  const raw = keys.map((k) => ({ k, v: ((flows[k] ?? 0) / sum) * total }));
  const out = { coal: 0, fossil: 0, renew: 0, solar: 0 } as Record<Src, number>;
  raw.forEach((r) => (out[r.k] = Math.floor(r.v)));
  let left = total - raw.reduce((s, r) => s + Math.floor(r.v), 0);
  raw.sort((a, b) => (b.v % 1) - (a.v % 1)).forEach((r) => { if (left > 0) { out[r.k] += 1; left -= 1; } });
  return out;
}

// ── Pieces of the picture ────────────────────────────────────────────────
function Ground() {
  const land = [P(0, 0), P(13.2, 0), P(13.2, 6.2), P(0, 6.2)];
  const side = [P(0, 6.2), P(13.2, 6.2), P(13.2, 6.2, -0.45), P(0, 6.2, -0.45)];
  const side2 = [P(13.2, 0), P(13.2, 6.2), P(13.2, 6.2, -0.45), P(13.2, 0, -0.45)];
  // A river from the dam down to the front edge.
  const river = [P(0.4, 4.75), P(1.0, 4.75), P(1.05, 6.2), P(0.35, 6.2)];
  return (
    <g>
      <polygon points={pts(side)} fill="#b7c49a" />
      <polygon points={pts(side2)} fill="#a3b086" />
      <polygon points={pts(land)} fill="#dfe7c8" />
      {/* Fields and a road for texture. */}
      <polygon points={pts([P(4, 4.3), P(9.5, 4.3), P(9.5, 5.9), P(4, 5.9)])} fill="#d3dfb6" />
      <polygon points={pts([P(4, 0.3), P(9.5, 0.3), P(9.5, 1.6), P(4, 1.6)])} fill="#d7e1bd" />
      <polygon points={pts([P(2.6, 2.86), P(13.2, 2.86), P(13.2, 3.14), P(2.6, 3.14)])} fill="#e9e3d3" />
      <polygon points={pts(river)} fill="#8fc1dd" />
      <polyline className="gs-ripple" points={pts([P(0.6, 5.0), P(0.75, 5.6), P(0.62, 6.15)])} fill="none" stroke="#e8f4fb" strokeWidth="1" strokeDasharray="3 6" />
    </g>
  );
}

function Smoke({ x, y, puffs, dense }: { x: number; y: number; puffs: number; dense: boolean }) {
  const [sx, sy] = P(x, y, 3.1);
  return (
    <g>
      {Array.from({ length: puffs }, (_, k) => (
        <circle
          key={k}
          className="gs-smoke"
          cx={sx}
          cy={sy}
          r={dense ? 4.2 : 3.4}
          fill={dense ? "#8f8a82" : "#b9b5ad"}
          style={{ animationDelay: `${-(k * 3.6) / puffs}s`, transformOrigin: `${sx}px ${sy}px` }}
        />
      ))}
    </g>
  );
}

function Stack({ x, y, h }: { x: number; y: number; h: number }) {
  const [bx, by] = P(x, y, 0);
  const [, ty] = P(x, y, h);
  return (
    <g>
      <rect x={bx - 3.2} y={ty} width={6.4} height={by - ty} fill="#cfc9bd" />
      <rect x={bx} y={ty} width={3.2} height={by - ty} fill="#b5ae9f" />
      <rect x={bx - 3.2} y={ty + 3} width={6.4} height={2} fill="#c2683a" opacity="0.8" />
      <ellipse cx={bx} cy={ty} rx={3.2} ry={1.3} fill="#77726a" />
    </g>
  );
}

function CoalPlant({ units, smoke }: { units: number; smoke: number }) {
  return (
    <g>
      {/* Coal yard */}
      <polygon points={pts([P(0.3, 0.2), P(1.2, 0.2), P(1.2, 0.8), P(0.3, 0.8)])} fill="#4a4741" />
      <polygon points={pts([P(0.35, 0.3, 0.25), P(0.75, 0.45, 0), P(0.4, 0.75, 0)])} fill="#2f2d29" />
      <Box x={1.3} y={0.5} w={1.2} d={1.1} h={1.05} c={WALL} />
      <Box x={1.45} y={0.65} w={0.8} d={0.8} h={0.3} z={1.05} c={CONC} />
      {units >= 2 && (
        <g className="gs-rise">
          <Box x={2.6} y={0.55} w={0.8} d={0.95} h={0.8} c={WALL} />
        </g>
      )}
      {units >= 3 && (
        <g className="gs-rise">
          <Box x={0.25} y={1.0} w={0.9} d={0.85} h={0.75} c={WALL} />
        </g>
      )}
      <Stack x={1.7} y={0.25} h={3.1} />
      {units >= 2 && <Stack x={2.3} y={0.2} h={3.1} />}
      <Smoke x={1.7} y={0.25} puffs={Math.max(2, smoke)} dense={smoke >= 5} />
      {units >= 2 && <Smoke x={2.3} y={0.2} puffs={Math.max(2, smoke - 1)} dense={smoke >= 5} />}
    </g>
  );
}

function GasPlant({ dim }: { dim: boolean }) {
  const t1 = P(0.75, 2.45, 0.5);
  const t2 = P(1.05, 3.0, 0.45);
  return (
    <g opacity={dim ? 0.75 : 1} style={{ transition: "opacity .8s" }}>
      <Box x={1.3} y={2.15} w={1.0} d={0.8} h={0.8} c={WALL} />
      <Box x={1.55} y={2.3} w={0.25} d={0.25} h={1.0} z={0.8} c={CONC} />
      {/* Gas spheres and an oil tank */}
      <circle cx={t1[0]} cy={t1[1]} r={7} fill="#e6dccd" />
      <path d={`M${t1[0] - 7},${t1[1]} a7,7 0 0 0 14,0`} fill="#cdbfab" />
      <circle cx={t2[0]} cy={t2[1]} r={5.5} fill="#e6dccd" />
      <path d={`M${t2[0] - 5.5},${t2[1]} a5.5,5.5 0 0 0 11,0`} fill="#cdbfab" />
      <Box x={0.25} y={3.15} w={0.45} d={0.45} h={0.45} c={["#d9cfc0", "#c2683a", "#a3562f"]} />
      {/* Heat shimmer over the stack */}
      <path className="gs-shimmer" d={`M${P(1.67, 2.42, 1.9)[0]},${P(1.67, 2.42, 1.9)[1]} q2,-4 0,-8 q-2,-4 0,-8`} fill="none" stroke="#e9a57f" strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );
}

function HydroGeo() {
  // Dam across the river, a reservoir behind it, and a small geothermal
  // well with its steam.
  const res = [P(0, 3.75), P(1.2, 3.75), P(1.2, 4.55), P(0, 4.55)];
  const [fx, fy] = P(0.7, 4.72, 0.55);
  const [gx, gy] = P(2.15, 4.4, 1.0);
  return (
    <g>
      <polygon points={pts(res)} fill="#79b0d1" />
      <Box x={0} y={4.55} w={1.3} d={0.22} h={0.62} c={CONC} />
      <g className="gs-falls">
        {[-4, 0, 4].map((dx) => (
          <line key={dx} x1={fx + dx} y1={fy} x2={fx + dx + 1} y2={fy + 9} stroke="#e8f4fb" strokeWidth="1.4" strokeDasharray="2 3" strokeLinecap="round" />
        ))}
      </g>
      <Box x={1.45} y={3.9} w={0.7} d={0.6} h={0.55} c={WALL} />
      {/* Geothermal: a short cooling tower and steam */}
      <path d={`M${gx - 6},${gy + 10} q2,-6 1,-11 h10 q-1,5 1,11 z`} fill="#e4e0d8" />
      <path d={`M${gx + 0.5},${gy + 10} q2,-6 1,-11 h4.5 q-1,5 1,11 z`} fill="#c9c4ba" />
      {[0, 1, 2].map((k) => (
        <circle key={k} className="gs-steam" cx={gx} cy={gy - 2} r={3} fill="#ffffff" style={{ animationDelay: `${-k * 1.3}s`, transformOrigin: `${gx}px ${gy - 2}px` }} />
      ))}
    </g>
  );
}

function Solar({ on }: { on: boolean }) {
  const rows = [5.15, 5.6];
  return (
    <g>
      {rows.map((y) =>
        [1.0, 1.55, 2.1].map((x) => {
          const a = P(x, y, 0.25);
          const b = P(x + 0.45, y, 0.25);
          const c = P(x + 0.45, y + 0.3, 0.05);
          const d = P(x, y + 0.3, 0.05);
          return <polygon key={`${x}-${y}`} points={pts([a, b, c, d])} fill="#36557e" stroke="#9db3cf" strokeWidth="0.5" />;
        }),
      )}
      {on && <circle className="gs-glint" cx={P(1.8, 5.3, 0.2)[0]} cy={P(1.8, 5.3, 0.2)[1]} r={2} fill="#fff6d6" />}
    </g>
  );
}

function Substation() {
  return (
    <g>
      <polygon points={pts([P(2.85, 2.55), P(3.75, 2.55), P(3.75, 3.45), P(2.85, 3.45)])} fill="#d6d1c6" />
      <polyline points={pts([P(2.85, 3.45, 0.25), P(3.75, 3.45, 0.25), P(3.75, 2.55, 0.25)])} fill="none" stroke="#a8a294" strokeWidth="0.6" strokeDasharray="1.2 1.2" />
      <Box x={3.05} y={2.75} w={0.35} d={0.3} h={0.55} c={CONC} />
      <Box x={3.45} y={2.85} w={0.2} d={0.4} h={0.8} c={["#cfd5dc", "#9aa4b0", STEEL]} />
    </g>
  );
}

/** A lattice pylon whose cross-arms run along y, across the line. */
function Tower({ x }: { x: number }) {
  const y = 3.0;
  const base = 0.34;
  const topH = 2.95;
  const topW = 0.1;
  const legs: [Pt, Pt][] = [
    [P(x - base, y - base), P(x - topW, y - topW, topH)],
    [P(x + base, y - base), P(x + topW, y - topW, topH)],
    [P(x + base, y + base), P(x + topW, y + topW, topH)],
    [P(x - base, y + base), P(x - topW, y + topW, topH)],
  ];
  const at = (sx: number, sy: number, t: number): Pt => {
    const w = base + (topW - base) * t;
    return P(x + sx * w, y + sy * w, topH * t);
  };
  const lines: [Pt, Pt][] = [];
  const levels = [0, 0.22, 0.42, 0.6, 0.75, 0.88];
  for (let k = 0; k < levels.length - 1; k++) {
    const a = levels[k];
    const b = levels[k + 1];
    // Two visible faces: front-left (y + w) and front-right (x + w).
    lines.push([at(-1, 1, a), at(1, 1, b)], [at(1, 1, a), at(-1, 1, b)]);
    lines.push([at(1, -1, a), at(1, 1, b)], [at(1, 1, a), at(1, -1, b)]);
    lines.push([at(-1, 1, b), at(1, 1, b)], [at(1, -1, b), at(1, 1, b)]);
  }
  const arms = [
    { z: 2.62, half: 0.62 },
    { z: 2.08, half: 0.5 },
  ];
  const peak = P(x, y, 3.25);
  return (
    <g stroke={STEEL} strokeLinecap="round" fill="none">
      {legs.map(([a, b], k) => (
        <line key={`l${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={k === 2 ? 1.4 : 1.1} />
      ))}
      {lines.map(([a, b], k) => (
        <line key={`b${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeWidth={0.45} opacity={0.85} />
      ))}
      {arms.map((arm) => {
        const l = P(x, y - arm.half, arm.z);
        const r = P(x, y + arm.half, arm.z);
        const lb = P(x, y - arm.half * 0.2, arm.z - 0.2);
        const rb = P(x, y + arm.half * 0.2, arm.z - 0.2);
        return (
          <g key={arm.z}>
            <line x1={l[0]} y1={l[1]} x2={r[0]} y2={r[1]} strokeWidth={1.1} />
            <line x1={l[0]} y1={l[1]} x2={lb[0]} y2={lb[1]} strokeWidth={0.5} />
            <line x1={r[0]} y1={r[1]} x2={rb[0]} y2={rb[1]} strokeWidth={0.5} />
            {/* Insulator strings */}
            <line x1={l[0]} y1={l[1]} x2={l[0]} y2={l[1] + 3} stroke="#5b6573" strokeWidth={1.6} strokeDasharray="0.8 0.6" />
            <line x1={r[0]} y1={r[1]} x2={r[0]} y2={r[1] + 3} stroke="#5b6573" strokeWidth={1.6} strokeDasharray="0.8 0.6" />
          </g>
        );
      })}
      <line x1={P(x - topW, y, topH)[0]} y1={P(x - topW, y, topH)[1]} x2={peak[0]} y2={peak[1]} strokeWidth={0.9} />
      {/* Red-and-white warning band near the top */}
      <line x1={P(x, y, 2.75)[0] - 2} y1={P(x, y, 2.75)[1]} x2={P(x, y, 2.75)[0] + 2} y2={P(x, y, 2.75)[1]} stroke="#c2683a" strokeWidth={1.2} />
    </g>
  );
}

// Trees: [x, y, size]. Back ones stand behind the line, front ones before it.
const TREES_BACK: [number, number, number][] = [
  [4.3, 0.7, 1], [5.0, 1.2, 0.8], [5.7, 0.5, 1.1], [6.6, 1.1, 0.9], [7.4, 0.6, 1], [8.3, 1.2, 0.8], [9.1, 0.7, 1.1],
];
const TREES_FRONT: [number, number, number][] = [
  [3.0, 4.6, 1], [3.6, 5.4, 0.9], [4.4, 5.9, 1.1], [5.6, 4.6, 0.8], [6.3, 5.5, 1], [7.5, 4.8, 1.1], [8.2, 5.8, 0.9], [9.2, 5.1, 1],
];
function Trees({ list }: { list: [number, number, number][] }) {
  return (
    <g>
      {list.map(([x, y, k]) => {
        const [bx, by] = P(x, y);
        const r = 5 * k;
        return (
          <g key={`${x}-${y}`}>
            <ellipse cx={bx + 1} cy={by + 0.5} rx={r * 0.9} ry={r * 0.4} fill="#b9c79e" />
            <rect x={bx - 0.8} y={by - 5 * k} width={1.6} height={5 * k} fill="#8a6f52" />
            <circle cx={bx} cy={by - 7 * k} r={r} fill="#6f9e6a" />
            <circle cx={bx + r * 0.35} cy={by - 7 * k + r * 0.25} r={r * 0.7} fill="#5b8a58" />
          </g>
        );
      })}
    </g>
  );
}

/** Two little cars driving the road under the line. */
function Cars({ still }: { still: boolean }) {
  const a = P(2.8, 3.0, 0.05);
  const b = P(9.6, 3.0, 0.05);
  const road = `M${a[0].toFixed(1)},${a[1].toFixed(1)} L${b[0].toFixed(1)},${b[1].toFixed(1)}`;
  const back = `M${b[0].toFixed(1)},${(b[1] + 2).toFixed(1)} L${a[0].toFixed(1)},${(a[1] + 2).toFixed(1)}`;
  return (
    <g>
      {[{ d: road, c: "#c2683a", dur: 9, at: 0 }, { d: back, c: "#2154a4", dur: 11, at: -5 }, { d: road, c: "#f1ede4", dur: 9, at: -4.5 }].map((car, k) => (
        <g key={k}>
          <rect x={-3} y={-2.2} width={6} height={3.4} rx={1} fill={car.c} stroke="#55514a" strokeWidth="0.4" transform="skewY(30)" />
          {!still && <animateMotion dur={`${car.dur}s`} repeatCount="indefinite" begin={`${car.at}s`} path={car.d} />}
          {still && <animateMotion dur="1s" fill="freeze" keyPoints={`${0.3 + k * 0.25};${0.3 + k * 0.25}`} keyTimes="0;1" calcMode="linear" path={car.d} />}
        </g>
      ))}
    </g>
  );
}

// City blocks: [x, y, w, d, h, step from which it stands]
const BLOCKS: [number, number, number, number, number, number][] = [
  [10.1, 1.0, 0.8, 0.8, 1.6, 0],
  [11.2, 0.9, 0.9, 0.7, 2.4, 1],
  [12.3, 1.2, 0.7, 0.7, 1.2, 0],
  [10.0, 1.9, 0.7, 0.7, 2.9, 2],
  [10.3, 3.6, 0.9, 0.8, 1.4, 0],
  [11.5, 2.0, 0.8, 0.8, 3.5, 2],
  [12.4, 2.2, 0.6, 0.8, 1.9, 1],
  [11.4, 3.5, 0.7, 0.7, 2.2, 1],
  [12.3, 3.4, 0.7, 0.8, 1.5, 0],
  [10.4, 4.7, 0.8, 0.7, 1.1, 0],
  [11.5, 4.6, 0.8, 0.7, 1.7, 2],
  [12.4, 4.6, 0.6, 0.7, 1.0, 1],
];

function City({ step, lit }: { step: number; lit: number }) {
  // Windows on the two visible faces; a fixed pseudo-random order decides
  // which light first, so more power lights more of the same city.
  let n = 0;
  return (
    <g>
      {BLOCKS.filter((b) => b[5] <= step)
        .sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
        .map(([x, y, w, d, h, from]) => {
          const wins: React.ReactNode[] = [];
          const floors = Math.max(1, Math.floor(h / 0.32));
          for (let f = 0; f < floors; f++) {
            const z0 = 0.18 + f * 0.32;
            if (z0 + 0.14 > h) break;
            for (const [fx, face] of [[0.22, "l"], [0.58, "l"], [0.25, "r"], [0.6, "r"]] as [number, "l" | "r"][]) {
              const order = (n * 37) % 101;
              n += 1;
              const on = order / 101 < lit;
              const a = face === "l" ? P(x + fx * w, y + d, z0) : P(x + w, y + fx * d, z0);
              const b = face === "l" ? P(x + (fx + 0.16) * w, y + d, z0) : P(x + w, y + (fx + 0.16) * d, z0);
              const c = face === "l" ? P(x + (fx + 0.16) * w, y + d, z0 + 0.13) : P(x + w, y + (fx + 0.16) * d, z0 + 0.13);
              const e = face === "l" ? P(x + fx * w, y + d, z0 + 0.13) : P(x + w, y + fx * d, z0 + 0.13);
              wins.push(
                <polygon
                  key={`${f}-${fx}-${face}`}
                  points={pts([a, b, c, e])}
                  fill={on ? "#f6c54a" : "#9aa3ad"}
                  className={on && order % 7 === 0 ? "gs-twinkle" : undefined}
                  style={{ transition: "fill .6s", transitionDelay: `${(order % 13) * 40}ms`, animationDelay: `${-(order % 5)}s` }}
                />,
              );
            }
          }
          return (
            <g key={`${x}-${y}`} className={from > 0 ? "gs-rise" : undefined}>
              <Box x={x} y={y} w={w} d={d} h={h} c={["#eef0f2", "#c9d0d8", "#aeb7c2"]} />
              {wins}
            </g>
          );
        })}
    </g>
  );
}

// ── The scene ────────────────────────────────────────────────────────────
const WORDS = {
  id: { next: "Lanjut", back: "Kembali", again: "Mulai lagi", step: "Langkah" },
  en: { next: "Next", back: "Back", again: "Start again", step: "Step" },
};

const CAMERA: Record<string, { s: number; fx: number; fy: number }> = {
  wide: { s: 1, fx: 170, fy: 125 },
  city: { s: 1.35, fx: 225, fy: 150 },
  coal: { s: 1.55, fx: 125, fy: 72 },
  line: { s: 1.25, fx: 175, fy: 120 },
};

export function GridScene({ spec, lang }: { spec: GridSpec; lang: Lang }) {
  const t = WORDS[lang];
  const [i, setI] = useState(0);
  const step = spec.steps[i];
  const last = i === spec.steps.length - 1;
  const svgRef = useRef<SVGSVGElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);
  const [play, setPlay] = useState(true);
  const [zoomOpen, setZoomOpen] = useState(false);
  const gid = `gs-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setStill(mq.matches);
    const on = () => setStill(mq.matches);
    mq.addEventListener?.("change", on);
    const node = wrapRef.current;
    let io: IntersectionObserver | undefined;
    if (node && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((es) => setPlay(es.some((e) => e.isIntersecting)), { rootMargin: "80px" });
      io.observe(node);
    }
    return () => { mq.removeEventListener?.("change", on); io?.disconnect(); };
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || typeof svg.pauseAnimations !== "function") return;
    if (play && !still && !zoomOpen) svg.unpauseAnimations();
    else svg.pauseAnimations();
  }, [play, still, zoomOpen]);

  const n = useMemo(() => counts(step.flows, step.pulses), [step]);
  const pulses = useMemo(() => {
    const out: { src: Src; wire: number; k: number; of: number; bright: boolean }[] = [];
    let w = 0;
    (["coal", "fossil", "renew", "solar"] as Src[]).forEach((src) => {
      for (let k = 0; k < n[src]; k++) {
        out.push({ src, wire: w % WIRES.length, k, of: n[src], bright: true });
        w += 1;
      }
    });
    // Spread them along the route so they do not travel in clumps.
    return out.map((p, j) => ({ ...p, phase: (j * 0.618) % 1 }));
  }, [n]);
  const ghost = useMemo(() => (step.base ? counts(step.base, step.basePulses ?? 0) : null), [step]);
  const ghostPulses = useMemo(() => {
    if (!ghost) return [];
    const out: { wire: number; phase: number }[] = [];
    const total = Object.values(ghost).reduce((s, v) => s + v, 0);
    for (let j = 0; j < total; j++) out.push({ wire: j % WIRES.length, phase: (j * 0.618 + 0.31) % 1 });
    return out;
  }, [ghost]);

  const cam = CAMERA[step.camera ?? "wide"];
  const camStyle = {
    transform: `translate(${170 - cam.fx * cam.s}px, ${125 - cam.fy * cam.s}px) scale(${cam.s})`,
    transformOrigin: "0 0",
    transition: still ? "none" : "transform 1.4s cubic-bezier(.22,.8,.2,1)",
  } as React.CSSProperties;
  const DUR = 6.5;

  const label = (x: number, y: number, z: number, text: string, anchor: "start" | "middle" | "end" = "middle") => {
    const [lx, ly] = P(x, y, z);
    return (
      <text x={lx} y={ly} textAnchor={anchor} fontSize="8.5" fontWeight={500} fill="#3d3a35" stroke="#fbfaf6" strokeWidth="2.6" paintOrder="stroke" style={{ letterSpacing: "0.01em" }}>
        {text}
      </text>
    );
  };

  const draw = (where: "page" | "dialog") => (
    <div className={`gs relative overflow-hidden ${where === "dialog" ? "" : "rounded-xl"} ${(where === "dialog" ? !still : play && !still && !zoomOpen) ? "" : "gs-paused"}`}>
      <svg ref={where === "page" ? svgRef : undefined} viewBox="0 0 340 250" className="block w-full h-auto" aria-hidden="true">
        <defs>
          <linearGradient id={`${gid}-sky-${where}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#dfeaf3" />
            <stop offset="1" stopColor="#f6f3ea" />
          </linearGradient>
          <radialGradient id={`${gid}-glow-${where}`}>
            <stop offset="0" stopColor="#fff7c2" stopOpacity="0.9" />
            <stop offset="1" stopColor="#fff7c2" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="340" height="250" fill={`url(#${gid}-sky-${where})`} />
        <g className="gs-clouds" opacity="0.9">
          <ellipse cx="60" cy="28" rx="20" ry="6" fill="#fff" />
          <ellipse cx="74" cy="24" rx="12" ry="6" fill="#fff" />
          <ellipse cx="250" cy="40" rx="24" ry="6" fill="#fff" />
          <ellipse cx="236" cy="36" rx="11" ry="5" fill="#fff" />
        </g>
        <g style={camStyle}>
          <Ground />
          <CoalPlant units={step.coalUnits} smoke={step.smoke} />
          <GasPlant dim={step.dimFossil ?? false} />
          <HydroGeo />
          <Solar on={(step.flows.solar ?? 0) > 0} />
          <Trees list={TREES_BACK} />
          <Substation />
          {/* Short feeder lines from each plant into the substation */}
          {(Object.keys(PLANT_OUT) as Src[]).map((s) => {
            const a = PLANT_OUT[s];
            const b = P(SUB.x, SUB.y, 1.0);
            return <line key={s} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#8d96a1" strokeWidth="0.6" opacity="0.8" />;
          })}
          <Cars still={still} />
          {TOWERS.map((x) => <Tower key={x} x={x} />)}
          <Trees list={TREES_FRONT} />
          {WIRES.map((_, k) => (
            <g key={k}>
              <path d={wirePath(k)} fill="none" stroke="#5b6573" strokeWidth="0.7" />
              {!still && <path className="gs-current" d={wirePath(k)} fill="none" stroke="#ffe27a" strokeWidth="1.1" strokeDasharray="1.5 9" strokeLinecap="round" opacity={0.55 + 0.4 * Math.min(1, step.pulses / 36)} />}
            </g>
          ))}
          {/* Earth wire over the peaks */}
          <polyline points={pts(TOWERS.map((x) => P(x, 3.0, 3.25)))} fill="none" stroke="#8d96a1" strokeWidth="0.5" />
          <City step={step.cityStep} lit={step.lit} />
          {/* City glow grows with the power it gets */}
          <ellipse cx={P(11.4, 3.0, 1.2)[0]} cy={P(11.4, 3.0, 1.2)[1]} rx={60} ry={34} fill={`url(#${gid}-glow-${where})`} opacity={0.2 + 0.6 * step.lit} style={{ transition: "opacity 1s" }} />
          {/* Pulses of current */}
          {ghostPulses.map((g, j) => {
            const d = route("coal", g.wire);
            return (
              <circle key={`g${i}-${j}`} r={1.6} fill="#b9b5ad" opacity={0.6}>
                {!still && <animateMotion dur={`${DUR}s`} repeatCount="indefinite" begin={`${-g.phase * DUR}s`} path={d} />}
                {still && <animateMotion dur="1s" fill="freeze" keyPoints={`${g.phase};${g.phase}`} keyTimes="0;1" calcMode="linear" path={d} />}
              </circle>
            );
          })}
          {pulses.map((p, j) => {
            const d = route(p.src, p.wire);
            const c = SRC[p.src];
            return (
              <g key={`p${i}-${j}`}>
                <circle r={4} fill={c.halo} opacity={0.45}>
                  {!still && <animateMotion dur={`${DUR}s`} repeatCount="indefinite" begin={`${-p.phase * DUR}s`} path={d} />}
                  {still && <animateMotion dur="1s" fill="freeze" keyPoints={`${p.phase};${p.phase}`} keyTimes="0;1" calcMode="linear" path={d} />}
                </circle>
                <circle r={2} fill={c.core} stroke="#fff" strokeWidth="0.6">
                  {!still && <animateMotion dur={`${DUR}s`} repeatCount="indefinite" begin={`${-p.phase * DUR}s`} path={d} />}
                  {still && <animateMotion dur="1s" fill="freeze" keyPoints={`${p.phase};${p.phase}`} keyTimes="0;1" calcMode="linear" path={d} />}
                </circle>
              </g>
            );
          })}
          {label(1.6, 0.6, 3.9, spec.labels.coal)}
          {label(0.6, 2.9, 1.5, spec.labels.fossil)}
          {label(0.6, 4.3, 1.4, spec.labels.renew)}
          {label(1.5, 5.9, -0.1, spec.labels.solar, "end")}
          {label(6.6, 3.0, 3.7, spec.labels.line)}
          {label(11.6, 1.5, 4.3, spec.labels.city)}
        </g>
        {/* Fixed readout: year and the size of the system */}
        <g>
          <text x="14" y="24" fontSize="15" fontWeight={600} fill="#1f1d1a" style={{ fontVariantNumeric: "tabular-nums" }}>{step.year}</text>
          <text x="14" y="38" fontSize="9.5" fill="#5b5750" style={{ fontVariantNumeric: "tabular-nums" }}>{step.total}</text>
        </g>
      </svg>
    </div>
  );

  const controls = (
    <>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-fg">
        {step.legend.map((g) => (
          <li key={g.label} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: g.src === "ghost" ? "#b9b5ad" : SRC[g.src].core }} />
            <span className="tabular-nums">{g.label}</span>
          </li>
        ))}
      </ul>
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
      <SceneZoom title={spec.title} alt={spec.alt} lang={lang} aspect={340 / 250} still={still} scene={draw} controls={controls} onOpenChange={setZoomOpen} />
      {controls}
      <figcaption className="text-[13px] sm:text-[12px] leading-[1.6] text-fg-muted mt-4">{spec.source}</figcaption>
    </figure>
  );
}
