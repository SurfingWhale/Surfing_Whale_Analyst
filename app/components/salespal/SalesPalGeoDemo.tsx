"use client";
// app/components/salespal/SalesPalGeoDemo.tsx
//
// SalesPal's "Peta 3D" lead map, shown on its case study. First a flat
// drawing of a neighbourhood with the pins in SalesPal's own colours and
// icons (cheap, no WebGL); on a tap, the real thing: a tilted 3D city
// (MapLibre with OpenFreeMap's liberty style, as in the app) with the same
// pins, loaded only then and freed on close. The leads are made-up samples
// (./geoLeads.ts): the real ones are private and never come to this site.
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import { FAMILY, LEADS, QUADRANT, pinSvg, quadrantOf, type DemoLead, type Quadrant } from "./geoLeads";

const Geo3D = lazy(() => import("./SalesPalGeo3D"));

const W = {
  en: {
    title: "The same leads, on a street map",
    lede: "The quadrant view says who to chase. The map says who is on your way. Tap a pin for its card.",
    all: "All",
    open: "Open the 3D map",
    close: "Back to the drawing",
    loading: "Loading the map…",
    light: "The 3D map needs more memory or data than this device offers, so the drawing stays.",
    hint: "Drag with two fingers to tilt and turn the city.",
    score: "Score",
    caption:
      "Twelve sample leads on a test account. The business names, numbers and points are made up; the basemap in 3D is real (© OpenStreetMap, OpenFreeMap). Pin colours and icons are SalesPal's own: colour by kind of business, a blue ring for the leads worth chasing today. In the app, a tap also offers Open lead, Route and Chat.",
    jt: (v: number) => `Rp ${v.toLocaleString("en-GB", { maximumFractionDigits: 1 })}m`,
  },
  id: {
    title: "Lead yang sama, di peta jalan",
    lede: "Tampilan kuadran bilang siapa yang dikejar. Petanya bilang siapa yang searah jalan kamu. Ketuk pin untuk melihat kartunya.",
    all: "Semua",
    open: "Buka peta 3D",
    close: "Kembali ke gambar",
    loading: "Memuat peta…",
    light: "Peta 3D butuh memori atau kuota lebih dari yang dimiliki perangkat ini, jadi gambarnya tetap seperti di atas.",
    hint: "Geser dengan dua jari untuk memiringkan dan memutar kotanya.",
    score: "Skor",
    caption:
      "Dua belas lead contoh di akun uji. Nama usaha, angka dan titiknya karangan; peta dasar 3D-nya nyata (© OpenStreetMap, OpenFreeMap). Warna dan ikon pin adalah milik SalesPal sendiri: warna menurut jenis usaha, cincin biru untuk lead yang layak dikejar hari ini. Di aplikasinya, ketukan juga memberi tombol Buka lead, Rute dan Chat.",
    jt: (v: number) => `Rp ${v.toLocaleString("id-ID", { maximumFractionDigits: 1 })} jt`,
  },
};

function canMap(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

// The drawing: the leads' box laid on a tilted floor.
const BOX = { w: 106.703, e: 106.753, n: -6.259, s: -6.299 };
const VW = 640, VH = 360;
function floor(lng: number, lat: number): [number, number] {
  const u = (lng - BOX.w) / (BOX.e - BOX.w); // 0 left, 1 right
  const v = (BOX.n - lat) / (BOX.n - BOX.s); // 0 far, 1 near
  const depth = 0.72 + 0.28 * v; // far rows narrower: a hint of perspective
  return [VW / 2 + (u - 0.5) * VW * 0.92 * depth, 70 + v * (VH - 110)];
}

export function SalesPalGeoDemo({ lang }: { lang: Lang }) {
  const t = W[lang];
  const [q, setQ] = useState<Quadrant | "all">("all");
  const [sel, setSel] = useState<string | null>(null);
  const [open3d, setOpen3d] = useState(false);
  const [able, setAble] = useState<boolean | null>(null);
  useEffect(() => setAble(canMap()), []);

  const shown = useMemo(() => LEADS.filter((l) => q === "all" || quadrantOf(l) === q), [q]);
  const s = LEADS.find((l) => l.name === sel) ?? null;
  const counts = useMemo(() => {
    const c: Record<Quadrant, number> = { kejar: 0, rawat: 0, cepat: 0, nanti: 0 };
    LEADS.forEach((l) => c[quadrantOf(l)]++);
    return c;
  }, []);

  return (
    <figure className="my-8 -mx-6 sm:mx-0">
      <div className="px-6 sm:px-0">
        <h3 className="text-[17px] font-medium leading-[1.3] text-fg">{t.title}</h3>
        <p className="mt-1 text-[14px] leading-[1.55] text-fg-muted">{t.lede}</p>
        <div role="group" aria-label={lang === "id" ? "Pilih kuadran" : "Choose a quadrant"} className="mt-3 flex flex-wrap gap-1.5">
          {(["all", "kejar", "rawat", "cepat", "nanti"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={q === k}
              onClick={() => { setQ(k); setSel(null); }}
              className={`min-h-[36px] rounded-full border px-3 text-[13px] transition-colors ${
                q === k ? "border-[#005eb0] bg-[#005eb0] text-white" : "border-border text-fg hover:border-border-strong"
              }`}
            >
              {k === "all" ? t.all : `${QUADRANT[k][lang]} · ${counts[k]}`}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-3 overflow-hidden border-y border-border sm:rounded-xl sm:border">
        {open3d ? (
          <Suspense fallback={<div className="flex h-[460px] items-center justify-center text-[13px] text-fg-muted">{t.loading}</div>}>
            <Geo3D leads={shown} selected={sel} onPick={setSel} lang={lang} />
          </Suspense>
        ) : (
          <Drawing leads={shown} selected={sel} onPick={setSel} lang={lang} />
        )}
      </div>

      <div className="px-6 sm:px-0">
        {s ? <Card lead={s} lang={lang} onClose={() => setSel(null)} /> : null}
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {able && (
            <button
              type="button"
              onClick={() => setOpen3d((o) => !o)}
              className="min-h-[40px] rounded-full border border-[#005eb0] px-4 text-[14px] font-medium text-[#005eb0] transition-colors hover:bg-[#005eb0] hover:text-white dark:border-[#8eaef0] dark:text-[#8eaef0]"
            >
              {open3d ? t.close : t.open}
            </button>
          )}
          {able === false && <p className="text-[12px] text-fg-muted">{t.light}</p>}
          {open3d && <p className="text-[12px] text-fg-muted">{t.hint}</p>}
        </div>
        <figcaption className="mt-3 text-[11px] leading-[1.7] text-fg-muted">{t.caption}</figcaption>
      </div>
    </figure>
  );
}

function Card({ lead, lang, onClose }: { lead: DemoLead; lang: Lang; onClose: () => void }) {
  const t = W[lang];
  const f = FAMILY[lead.family];
  const quad = quadrantOf(lead);
  const hot = quad === "kejar";
  return (
    <div className="mt-3 flex items-start gap-3 rounded-2xl border border-border bg-[var(--bg-subtle)] p-3" role="region" aria-label={lead.name}>
      <span
        aria-hidden="true"
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
        style={{ background: `linear-gradient(145deg, color-mix(in srgb, ${f.color} 72%, #fff), ${f.color})` }}
        dangerouslySetInnerHTML={{ __html: pinSvg(f.icon, 24) }}
      />
      <div className="min-w-0 flex-1">
        <p className="text-[12px] font-medium" style={{ color: hot ? "#005eb0" : undefined }}>
          <span className={hot ? "" : "text-fg-muted"}>{f[lang]} · {lead.status[lang]}</span>
        </p>
        <p className="truncate text-[16px] font-medium text-fg">{lead.name}</p>
        <div className="mt-1.5 flex items-center gap-2 text-[13px] text-fg-muted tabular-nums">
          <span>{t.score} <b className="text-fg">{lead.score}</b></span>
          <span className="h-1.5 flex-1 overflow-hidden rounded bg-[var(--bg)]" aria-hidden="true">
            <span className="block h-full rounded" style={{ width: `${lead.score}%`, background: hot ? "#005eb0" : "#7d93ad" }} />
          </span>
          <b className="text-fg">{t.jt(lead.value)}</b>
        </div>
        <p className="mt-1 text-[12px]" style={{ color: QUADRANT[quad].color }}>{QUADRANT[quad][lang]}</p>
      </div>
      <button type="button" onClick={onClose} aria-label={lang === "id" ? "Tutup kartu" : "Close card"} className="-mr-1 -mt-1 flex h-9 w-9 items-center justify-center rounded-full text-fg-muted hover:text-fg">
        ×
      </button>
    </div>
  );
}

/** A flat neighbourhood in the explainer style: blocks, two main roads, a
 *  canal and a park, drawn by hand, with the pins standing on it. */
function Drawing({ leads, selected, onPick, lang }: { leads: DemoLead[]; selected: string | null; onPick: (n: string) => void; lang: Lang }) {
  // Far pins first, so nearer ones overlap them as on a real tilted map.
  const order = [...leads].sort((a, b) => b.lat - a.lat);
  const corner = (u: number, v: number) => floor(BOX.w + u * (BOX.e - BOX.w), BOX.n - v * (BOX.n - BOX.s));
  const poly = (pts: [number, number][]) => pts.map(([u, v]) => corner(u, v).join(",")).join(" ");
  return (
    <svg viewBox={`0 0 ${VW} ${VH}`} className="block h-auto w-full select-none" role="img"
      aria-label={lang === "id" ? "Gambar datar sebuah lingkungan dengan dua belas pin lead berwarna menurut jenis usaha" : "A flat drawing of a neighbourhood with twelve lead pins coloured by kind of business"}>
      <rect width={VW} height={VH} fill="#eef0ea" />
      {/* The floor, its blocks and the park */}
      <polygon points={poly([[-0.05, -0.1], [1.05, -0.1], [1.05, 1.15], [-0.05, 1.15]])} fill="#f6f4ee" />
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => {
          const u0 = c / 6 + 0.012, v0 = r / 5 + 0.02;
          const park = r === 1 && c === 4;
          return <polygon key={`${r}${c}`} points={poly([[u0, v0], [u0 + 1 / 6 - 0.024, v0], [u0 + 1 / 6 - 0.024, v0 + 1 / 5 - 0.04], [u0, v0 + 1 / 5 - 0.04]])} fill={park ? "#cfe3c4" : (r + c) % 3 === 0 ? "#e7e3d9" : "#ece9e1"} />;
        }),
      )}
      {/* A canal */}
      <path d={`M${corner(-0.05, 0.62).join(" ")} Q${corner(0.35, 0.5).join(" ")} ${corner(0.6, 0.78).join(" ")} T${corner(1.05, 0.7).join(" ")}`} fill="none" stroke="#bcd6ea" strokeWidth="7" strokeLinecap="round" />
      {/* Two main roads */}
      <line x1={corner(0.5, -0.1)[0]} y1={corner(0.5, -0.1)[1]} x2={corner(0.47, 1.15)[0]} y2={corner(0.47, 1.15)[1]} stroke="#ffffff" strokeWidth="9" />
      <line x1={corner(-0.05, 0.4)[0]} y1={corner(-0.05, 0.4)[1]} x2={corner(1.05, 0.38)[0]} y2={corner(1.05, 0.38)[1]} stroke="#ffffff" strokeWidth="9" />
      <line x1={corner(0.5, -0.1)[0]} y1={corner(0.5, -0.1)[1]} x2={corner(0.47, 1.15)[0]} y2={corner(0.47, 1.15)[1]} stroke="#f1c27d" strokeWidth="2" strokeDasharray="8 8" />
      {order.map((l) => {
        const [x, y] = floor(l.lng, l.lat);
        const f = FAMILY[l.family];
        const hot = quadrantOf(l) === "kejar";
        const on = selected === l.name;
        const s = on ? 1.15 : 1;
        return (
          <g key={l.name} transform={`translate(${x} ${y})`} onClick={() => onPick(l.name)} className="cursor-pointer" role="button" aria-label={`${l.name}, ${f[lang]}, ${lang === "id" ? "skor" : "score"} ${l.score}`}>
            <ellipse cx="0" cy="0" rx="9" ry="3.5" fill="#000" opacity=".14" />
            <g transform={`scale(${s}) translate(0 -26)`}>
              <rect x="-6" y="10" width="12" height="12" rx="2" fill="#fff" transform="rotate(45 0 16)" />
              {hot && <circle cx="0" cy="0" r="20" fill="none" stroke="#005eb0" strokeWidth="2.5" />}
              <circle cx="0" cy="0" r="17" fill={f.color} stroke="#fff" strokeWidth="2.5" />
              <g transform="translate(-10 -10)" color="#fff" dangerouslySetInnerHTML={{ __html: pinSvg(f.icon, 20) }} />
              <rect x="8" y="-23" width="22" height="15" rx="7.5" fill={hot ? "#005eb0" : "#fff"} />
              <text x="19" y="-12" textAnchor="middle" fontSize="10" fontWeight="700" fill={hot ? "#fff" : "#14181d"}>{l.score}</text>
            </g>
            {(hot || on) && (
              <g transform="translate(24 -40)">
                <rect x="0" y="0" width={l.name.length * 6.4 + 14} height="18" rx="9" fill="#fff" opacity=".95" />
                <text x="7" y="12.5" fontSize="11" fontWeight="700" fill="#14181d">{l.name}</text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}
