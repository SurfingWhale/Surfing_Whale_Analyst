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
import { FAMILY, LEADS, QUADRANT, TYPES, pinSvg, quadrantOf, typeSrc, type DemoLead, type Quadrant } from "./geoLeads";

const Geo3D = lazy(() => import("./SalesPalGeo3D"));

const W = {
  en: {
    title: "Try SalesPal's lead map",
    lede: "Two views of the same leads, as in the app. Potential says who to chase; Location says who is on your way. Tap a lead for its card.",
    views: { potensi: "Potential", lokasi: "Location" },
    axisScore: "100 · score",
    potDesc: "Further right, the higher the potential score. Higher up, the bigger the deal. One dot per lead; the shaded corner holds the leads worth chasing.",
    type: "Customer type",
    all: "All",
    open: "Open the 3D map",
    close: "Back to the drawing",
    loading: "Loading the map…",
    light: "The 3D map needs more memory or data than this device offers, so the drawing stays.",
    hint: "Drag with two fingers to tilt and turn the city.",
    score: "Score",
    caption:
      "Twelve sample leads on a test account. The business names, numbers and points are made up; the basemap in 3D is real (© OpenStreetMap, OpenFreeMap). Pin colours, icons and the clay characters for the four customer types are SalesPal's own: colour by kind of business, a character once the chat shows the customer's type, a blue ring for the leads worth chasing today. In the app, a tap also offers Open lead, Route and Chat.",
    jt: (v: number) => `Rp ${v.toLocaleString("en-GB", { maximumFractionDigits: 1 })}m`,
  },
  id: {
    title: "Coba peta lead SalesPal",
    lede: "Dua tampilan dari lead yang sama, seperti di aplikasinya. Potensi bilang siapa yang dikejar; Lokasi bilang siapa yang searah jalan kamu. Ketuk lead untuk melihat kartunya.",
    views: { potensi: "Potensi", lokasi: "Lokasi" },
    axisScore: "100 · skor",
    potDesc: "Makin ke kanan, skor potensinya makin tinggi. Makin ke atas, nilai deal-nya makin besar. Satu titik satu lead; sudut yang diarsir berisi lead yang layak dikejar.",
    type: "Tipe customer",
    all: "Semua",
    open: "Buka peta 3D",
    close: "Kembali ke gambar",
    loading: "Memuat peta…",
    light: "Peta 3D butuh memori atau kuota lebih dari yang dimiliki perangkat ini, jadi gambarnya tetap seperti di atas.",
    hint: "Geser dengan dua jari untuk memiringkan dan memutar kotanya.",
    score: "Skor",
    caption:
      "Dua belas lead contoh di akun uji. Nama usaha, angka dan titiknya karangan; peta dasar 3D-nya nyata (© OpenStreetMap, OpenFreeMap). Warna, ikon pin dan karakter clay untuk empat tipe customer adalah milik SalesPal sendiri: warna menurut jenis usaha, karakter begitu chat-nya menunjukkan tipe customer, cincin biru untuk lead yang layak dikejar hari ini. Di aplikasinya, ketukan juga memberi tombol Buka lead, Rute dan Chat.",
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
  const [view, setView] = useState<"potensi" | "lokasi">("potensi");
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
        <div role="group" aria-label={lang === "id" ? "Mode peta" : "Map view"} className="mt-2 inline-flex rounded-full bg-[var(--bg-subtle)] p-1">
          {(["potensi", "lokasi"] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`min-h-[34px] rounded-full px-4 text-[13px] font-medium transition-colors ${view === v ? "bg-[var(--bg)] text-fg shadow-sm" : "text-fg-muted"}`}
            >
              {t.views[v]}
            </button>
          ))}
        </div>
      </div>

      <div className="relative mt-3 overflow-hidden border-y border-border sm:rounded-xl sm:border">
        {view === "potensi" ? (
          <Potential leads={shown} selected={sel} onPick={setSel} lang={lang} />
        ) : open3d ? (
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
          {able && view === "lokasi" && (
            <button
              type="button"
              onClick={() => setOpen3d((o) => !o)}
              className="min-h-[40px] rounded-full border border-[#005eb0] px-4 text-[14px] font-medium text-[#005eb0] transition-colors hover:bg-[#005eb0] hover:text-white dark:border-[#8eaef0] dark:text-[#8eaef0]"
            >
              {open3d ? t.close : t.open}
            </button>
          )}
          {able === false && view === "lokasi" && <p className="text-[12px] text-fg-muted">{t.light}</p>}
          {open3d && view === "lokasi" && <p className="text-[12px] text-fg-muted">{t.hint}</p>}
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
      {lead.type ? (
        <span
          aria-hidden="true"
          className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl"
          style={{ background: `radial-gradient(circle at 50% 30%, color-mix(in srgb, ${TYPES[lead.type].color} 18%, #fff), color-mix(in srgb, ${TYPES[lead.type].color} 60%, #fff))` }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={typeSrc(lead.type)} alt="" width={48} height={48} className="absolute bottom-0 left-0 h-12 w-12 object-contain object-bottom" />
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-white"
          style={{ background: `linear-gradient(145deg, color-mix(in srgb, ${f.color} 72%, #fff), ${f.color})` }}
          dangerouslySetInnerHTML={{ __html: pinSvg(f.icon, 24) }}
        />
      )}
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
        {lead.type && (
          <p className="mt-1 text-[12px] leading-[1.5] text-fg-muted">
            <span className="text-fg">{t.type}: {TYPES[lead.type][lang]}.</span> {TYPES[lead.type].tip[lang]}
          </p>
        )}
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
      {order.map((l, i) => {
        const [x, y] = floor(l.lng, l.lat);
        const f = FAMILY[l.family];
        const hot = quadrantOf(l) === "kejar";
        const on = selected === l.name;
        const s = on ? 1.15 : 1;
        return (
          <g key={l.name} transform={`translate(${x} ${y})`} onClick={() => onPick(l.name)} className="cursor-pointer" role="button" aria-label={`${l.name}, ${f[lang]}${l.type ? `, ${TYPES[l.type][lang]}` : ""}, ${lang === "id" ? "skor" : "score"} ${l.score}`}>
            <ellipse cx="0" cy="0" rx="9" ry="3.5" fill="#000" opacity=".14" />
            <g transform={`scale(${s}) translate(0 -26)`}>
              <rect x="-6" y="10" width="12" height="12" rx="2" fill="#fff" transform="rotate(45 0 16)" />
              {hot && <circle cx="0" cy="0" r="20" fill="none" stroke="#005eb0" strokeWidth="2.5" />}
              {l.type ? (
                <>
                  <circle cx="0" cy="0" r="17" fill={`color-mix(in srgb, ${TYPES[l.type].color} 40%, #fff)`} stroke="#fff" strokeWidth="2.5" />
                  <clipPath id={`sp-face-${lang}-${i}`}><path d="M-15 -34H15V0A15 15 0 0 1 -15 0Z" /></clipPath>
                  <image href={typeSrc(l.type)} x="-21" y="-27" width="42" height="42" clipPath={`url(#sp-face-${lang}-${i})`} preserveAspectRatio="xMidYMax meet" />
                </>
              ) : (
                <>
                  <circle cx="0" cy="0" r="17" fill={f.color} stroke="#fff" strokeWidth="2.5" />
                  <g transform="translate(-10 -10)" color="#fff" dangerouslySetInnerHTML={{ __html: pinSvg(f.icon, 20) }} />
                </>
              )}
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

/** SalesPal's "Potensi" view: score across, deal value up, a soft glow
 *  under every lead and a shaded corner where the ones worth chasing sit.
 *  Lines and scale are the app's own: score 60, Rp 10 jt, axis to Rp 25 jt. */
function Potential({ leads, selected, onPick, lang }: { leads: DemoLead[]; selected: string | null; onPick: (n: string) => void; lang: Lang }) {
  const t = W[lang];
  const SCORE = 60, VALUE = 10;
  const top = Math.max(VALUE * 2.5, ...LEADS.map((l) => l.value));
  const y = (v: number) => Math.min(100, (v / top) * 100);
  const line = y(VALUE);
  const chase = leads.filter((l) => quadrantOf(l) === "kejar").sort((a, b) => b.score - a.score).slice(0, 2).map((l) => l.name);
  const axis = "absolute text-[11px] tabular-nums text-fg-muted whitespace-nowrap";
  return (
    <div className="relative h-[320px] w-full overflow-hidden bg-[var(--bg-subtle)] sm:h-[380px]">
      <p id={`sp-pot-${lang}`} className="sr-only">{t.potDesc}</p>
      <div role="group" aria-describedby={`sp-pot-${lang}`} className="absolute bottom-[40px] left-[64px] right-[24px] top-[28px]">
        {leads.map((l) => (
          <span
            key={`b${l.name}`}
            aria-hidden="true"
            className="pointer-events-none absolute h-[170px] w-[170px] rounded-full"
            style={{ left: `${l.score}%`, bottom: `${y(l.value)}%`, transform: "translate(-50%, 50%)", background: `radial-gradient(circle, ${quadrantOf(l) === "kejar" ? "rgba(0,94,176,0.20)" : "rgba(125,147,173,0.16)"} 0%, transparent 68%)` }}
          />
        ))}
        <div aria-hidden="true" className="absolute right-0 top-0 rounded-tr-xl bg-[rgba(0,94,176,0.07)]" style={{ left: `${SCORE}%`, bottom: `${line}%` }} />
        <div aria-hidden="true" className="absolute -bottom-[40px] -top-[28px] border-l border-dashed border-[var(--border-strong,#bbb)]" style={{ left: `${SCORE}%` }} />
        <div aria-hidden="true" className="absolute -left-[64px] -right-[24px] border-t border-dashed border-[var(--border-strong,#bbb)]" style={{ bottom: `${line}%` }} />
        <span className={`${axis} right-[calc(100%+8px)] top-0 -translate-y-1/2`}>{t.jt(top)}</span>
        <span className={`${axis} right-[calc(100%+8px)] translate-y-1/2`} style={{ bottom: `${line}%` }}>{t.jt(VALUE)}</span>
        <span className={`${axis} bottom-0 right-[calc(100%+8px)] translate-y-1/2`}>Rp 0</span>
        <span className={`${axis} top-[calc(100%+8px)] -translate-x-1/2`} style={{ left: `${SCORE}%` }}>{SCORE}</span>
        <span className={`${axis} right-0 top-[calc(100%+8px)]`}>{t.axisScore}</span>
        {leads.map((l) => {
          const on = selected === l.name;
          const hot = quadrantOf(l) === "kejar";
          return (
            <button
              key={l.name}
              type="button"
              aria-pressed={on}
              onClick={() => onPick(l.name)}
              aria-label={`${l.name}, ${lang === "id" ? "skor" : "score"} ${l.score}, ${t.jt(l.value)}, ${QUADRANT[quadrantOf(l)][lang]}`}
              className="absolute flex h-7 w-7 items-center justify-center"
              style={{ left: `${l.score}%`, bottom: `${y(l.value)}%`, transform: "translate(-50%, 50%)", zIndex: on ? 4 : 1 }}
            >
              <span
                className="block rounded-full transition-all duration-200 motion-reduce:transition-none"
                style={{
                  width: on ? 16 : 11,
                  height: on ? 16 : 11,
                  background: hot ? "#005eb0" : "#8d96a1",
                  boxShadow: on ? "0 0 0 3px #fff, 0 0 0 10px rgba(0,94,176,0.18), 0 2px 10px rgba(0,0,0,0.3)" : "0 0 0 2px #fff, 0 1px 4px rgba(0,0,0,0.28)",
                }}
              />
              {(chase.includes(l.name) || on) && (
                <span className="pointer-events-none absolute right-[22px] top-1/2 -translate-y-1/2 whitespace-nowrap text-[12px] font-medium text-fg [text-shadow:0_0_3px_var(--bg-subtle),0_0_6px_var(--bg-subtle)]">{l.name}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
