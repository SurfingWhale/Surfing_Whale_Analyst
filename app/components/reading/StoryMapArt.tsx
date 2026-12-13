// app/components/reading/StoryMapArt.tsx
//
// One small flat illustration per story map, drawn by hand for this site
// (no outside artwork): a tile of shapes in the explainer style, set beside
// the map's title so the reader knows what the map is about before reading
// a number. Decorative only, so hidden from screen readers. Colours are
// fixed so the tile reads the same in light and dark mode.
import type { StoryMapId } from "@/app/lib/reading/types";

const BLUE = "#2154a4";
const ORANGE = "#c2683a";
const GREEN = "#3f8a63";
const PAPER = "#f3ede3";
const INKY = "#1f2328";
const SOFT = "#d9d2c5";
const SKIN = "#e2b48c";

function Tile({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 160 100" width="100%" height="100%" aria-hidden="true" focusable="false" className="block">
      <rect x="0" y="0" width="160" height="100" rx="14" fill={PAPER} />
      {children}
    </svg>
  );
}

/** A small person: head and body, the queue's unit. */
function Person({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx="0" cy="-17" r="4.2" fill={SKIN} />
      <path d="M-5.5 0v-8a5.5 5.5 0 0 1 11 0V0z" fill={c} />
    </g>
  );
}

function Hospital() {
  return (
    <Tile>
      <path d="M0 78h160v8a14 14 0 0 1-14 14H14A14 14 0 0 1 0 86z" fill={SOFT} />
      {/* The building */}
      <rect x="96" y="26" width="50" height="52" rx="3" fill="#ffffff" />
      <rect x="96" y="26" width="50" height="9" rx="3" fill={BLUE} />
      <rect x="113" y="40" width="16" height="16" rx="3" fill={ORANGE} />
      <path d="M121 43v10M116 48h10" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      {[101, 135].map((x) => [60, 68].map((y) => <rect key={`${x}${y}`} x={x} y={y} width="6" height="5" rx="1" fill={SOFT} />))}
      <rect x="116" y="64" width="10" height="14" rx="1.5" fill={BLUE} opacity=".85" />
      {/* The queue: a long line of neighbours waiting for one door */}
      {[18, 30, 42, 54, 66, 78, 90].map((x, i) => (
        <Person key={x} x={x} y={78} c={[BLUE, ORANGE, GREEN, INKY][i % 4]} s={i === 6 ? 1.05 : 0.95} />
      ))}
      <path d="M14 22h40" stroke={INKY} strokeWidth="2.5" strokeLinecap="round" opacity=".18" />
      <path d="M14 30h26" stroke={INKY} strokeWidth="2.5" strokeLinecap="round" opacity=".12" />
    </Tile>
  );
}

/** A round tree whose crown is `r` wide; r = 0 leaves a stump. */
function Tree({ x, r }: { x: number; r: number }) {
  return (
    <g>
      <rect x={x - 1.6} y={78 - Math.max(6, r * 1.1)} width="3.2" height={Math.max(6, r * 1.1)} fill="#8a5a3b" />
      {r > 0 && <circle cx={x} cy={78 - r * 1.3} r={r} fill={GREEN} />}
    </g>
  );
}

function Green() {
  // Left to right, 1990 to 2020: the crowns shrink and buildings take the gaps.
  const trees: [number, number][] = [[14, 11], [32, 10], [49, 8], [70, 6], [92, 4.5], [118, 3], [146, 0]];
  const blocks: [number, number, number][] = [[58, 10, 22], [80, 9, 30], [100, 12, 38], [126, 13, 46], [134, 8, 30]];
  return (
    <Tile>
      <circle cx="132" cy="22" r="9" fill="#e7b04a" />
      {blocks.map(([x, w, h]) => (
        <rect key={x} x={x} y={78 - h} width={w} height={h} rx="1.5" fill={x > 110 ? "#9aa3ad" : "#b8bfc6"} />
      ))}
      {trees.map(([x, r]) => <Tree key={x} x={x} r={r} />)}
      <path d="M0 78h160v8a14 14 0 0 1-14 14H14A14 14 0 0 1 0 86z" fill={SOFT} />
      <text x="12" y="94" fontSize="8" fontWeight="600" fill={INKY} opacity=".55">1990</text>
      <text x="128" y="94" fontSize="8" fontWeight="600" fill={INKY} opacity=".55">2020</text>
    </Tile>
  );
}

function BlueZone() {
  return (
    <Tile>
      {/* A cake with 100 on it, and a birth record with a question mark */}
      <rect x="18" y="56" width="58" height="24" rx="4" fill={BLUE} />
      <rect x="24" y="44" width="46" height="14" rx="4" fill="#ffffff" />
      <path d="M24 52c4 4 7 4 11 0s7-4 11 0 7 4 11 0 7-4 13 0" fill="none" stroke={BLUE} strokeWidth="2" opacity=".35" />
      {[33, 47, 61].map((x) => (
        <g key={x}>
          <rect x={x - 1.5} y="32" width="3" height="12" rx="1" fill={ORANGE} />
          <path d={`M${x} 24c3 4 2 7 0 8-2-1-3-4 0-8z`} fill="#e7b04a" />
        </g>
      ))}
      <text x="47" y="74" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff">100</text>
      <g transform="rotate(8 118 50)">
        <rect x="94" y="20" width="48" height="60" rx="4" fill="#ffffff" />
        <path d="M102 32h32M102 40h26M102 48h30" stroke={SOFT} strokeWidth="3" strokeLinecap="round" />
        <circle cx="128" cy="66" r="11" fill={ORANGE} />
        <text x="128" y="71" textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff">?</text>
      </g>
    </Tile>
  );
}

function Cappuccino() {
  return (
    <Tile>
      {/* The cup the barista makes, and the clock it costs them */}
      <ellipse cx="54" cy="80" rx="36" ry="6" fill={SOFT} />
      <path d="M24 44h56l-6 30a8 8 0 0 1-8 6H38a8 8 0 0 1-8-6z" fill="#ffffff" />
      <path d="M80 50h5a8 8 0 0 1 0 16h-7" fill="none" stroke="#ffffff" strokeWidth="5" />
      <ellipse cx="52" cy="44" rx="28" ry="6" fill="#b07a4f" />
      <path d="M52 40c-6 0-8 4-4 5 2 .6 4-.4 4-2 0 1.6 2 2.6 4 2 4-1 2-5-4-5z" fill="#f3e6d6" />
      <path d="M40 30c0-5 4-5 4-10M52 30c0-5 4-5 4-10M64 30c0-5 4-5 4-10" fill="none" stroke={INKY} strokeWidth="2" strokeLinecap="round" opacity=".25" />
      <circle cx="122" cy="48" r="26" fill={ORANGE} />
      <circle cx="122" cy="48" r="20" fill="#fff" />
      {/* 78 minutes: a full turn and a bit, shaded */}
      <path d="M122 48V28A20 20 0 1 1 102.98 54.18z" fill={ORANGE} opacity=".25" />
      <path d="M122 48V33M122 48l11 7" stroke={INKY} strokeWidth="3" strokeLinecap="round" />
      <circle cx="122" cy="48" r="2.5" fill={INKY} />
    </Tile>
  );
}

function Measles() {
  return (
    <Tile>
      {/* A calendar with two empty years, and the shot that was missed */}
      <rect x="16" y="20" width="76" height="62" rx="6" fill="#ffffff" />
      <rect x="16" y="20" width="76" height="14" rx="6" fill={BLUE} />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => {
          const gap = r === 1 || r === 2;
          return <rect key={`${r}${c}`} x={22 + c * 14} y={40 + r * 10} width="10" height="7" rx="2" fill={gap ? SOFT : GREEN} opacity={gap ? 0.6 : 0.85} />;
        }),
      )}
      <path d="M20 48l68 22" stroke={ORANGE} strokeWidth="3" strokeLinecap="round" />
      <g transform="rotate(-35 124 52)">
        <rect x="104" y="46" width="34" height="12" rx="3" fill="#ffffff" />
        <rect x="108" y="48" width="18" height="8" rx="2" fill={BLUE} opacity=".35" />
        <rect x="138" y="49" width="8" height="6" rx="1.5" fill={INKY} opacity=".6" />
        <rect x="98" y="50" width="6" height="4" fill={INKY} opacity=".6" />
        <path d="M98 52h-12" stroke={INKY} strokeWidth="1.5" strokeLinecap="round" />
      </g>
      <circle cx="132" cy="80" r="7" fill={ORANGE} opacity=".85" />
      <circle cx="146" cy="72" r="4.5" fill={ORANGE} opacity=".6" />
      <circle cx="118" cy="86" r="3.5" fill={ORANGE} opacity=".5" />
    </Tile>
  );
}

const ART: Record<StoryMapId, () => React.ReactElement> = {
  hospital: Hospital,
  green: Green,
  bluezone: BlueZone,
  cappuccino: Cappuccino,
  measles: Measles,
};

export function StoryMapArt({ id }: { id: StoryMapId }) {
  const A = ART[id];
  return <A />;
}
