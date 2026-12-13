"use client";
// app/components/reading/StoryMap.tsx
//
// A study's map, in two weights. First a flat drawing: the land as one
// outline, the places as dots sized and coloured by the number, a small
// hand-drawn illustration beside the title, and chips or a year slider that
// change what the dots say. It is a few kilobytes of SVG, so a phone pays
// almost nothing and it works without WebGL. Then, on a tap, a tilted 3D
// map (MapLibre, loaded only at that moment and freed on close) with the
// same numbers standing up as columns. Devices short on memory or data, or
// without WebGL, keep the drawing.
import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/app/lib/ui-text";
import type { StoryMapId, StoryMapViz } from "@/app/lib/reading/types";
import type { StoryMapData, StoryPoint } from "@/app/lib/reading/viz/storymaps/types";
import { INK } from "@/app/lib/reading/format";
import { useWidth } from "./chartKit";
import { StoryMapArt } from "./StoryMapArt";

const Map3D = lazy(() => import("./StoryMap3D"));

const LOAD: Record<StoryMapId, () => Promise<{ default: StoryMapData }>> = {
  hospital: () => import("@/app/lib/reading/viz/storymaps/hospital"),
  green: () => import("@/app/lib/reading/viz/storymaps/green"),
  bluezone: () => import("@/app/lib/reading/viz/storymaps/bluezone"),
  cappuccino: () => import("@/app/lib/reading/viz/storymaps/cappuccino"),
  measles: () => import("@/app/lib/reading/viz/storymaps/measles"),
};

type Unit = "pct" | "people" | "gbp" | "minutes" | "years" | "count" | "rate";
type L2 = { id: string; en: string };

/** One way of reading the map: a chip (or a year on the slider). */
interface Mode {
  label: L2;
  /** Which value of each point this mode shows. */
  idx: number;
  unit: Unit;
  color: string;
  /** Colour for values below zero, when the mode can go negative. */
  below?: string;
  /** Said under the map while this mode is on. {v} etc. are not filled in:
   *  every number here is the study's own. */
  note: L2;
}

interface Config {
  modes: Mode[];
  /** A slider over these labels instead of chips. */
  slider?: boolean;
  /** Points named on the drawing. */
  named: string[];
  /** Dot radius in screen pixels for a value at the top of the scale. */
  maxR: number;
  /** Dot size: by the value itself, or by a fixed extra (population). */
  sizeBy?: (p: StoryPoint) => number;
  /** Footprint of a 3D column in degrees, and the tallest column in metres. */
  col: [number, number];
  /** What a tap says about a point. */
  pick: (p: StoryPoint, lang: Lang, mode: number) => string;
}

// ── Numbers, written the way each language writes them.
const loc = (lang: Lang) => (lang === "id" ? "id-ID" : "en-GB");
const num = (v: number, lang: Lang, d = 0) =>
  new Intl.NumberFormat(loc(lang), { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
export function say(v: number, unit: Unit, lang: Lang): string {
  const id = lang === "id";
  switch (unit) {
    case "pct": return `${num(v, lang, v < 10 ? 1 : 0)}%`;
    case "people": return `${num(v, lang)} ${id ? "tetangga" : "neighbours"}`;
    case "gbp": return id ? `${num(v, lang, 2)} pound` : `£${num(v, lang, 2)}`;
    case "minutes": return `${num(v, lang)} ${id ? "menit" : "min"}`;
    case "years": return `${v > 0 ? "+" : ""}${num(v, lang, 1)} ${id ? "tahun" : "years"}`;
    case "count": return `${num(v, lang)} ${id ? "orang" : v === 1 ? "person" : "people"}`;
    case "rate": return `${num(v, lang, v < 10 ? 1 : 0)} ${id ? "per 1 juta" : "per million"}`;
  }
}

// Country names in the study's words, for the points that carry an ISO
// code or an English name. Anything not listed shows as written in the data.
const COUNTRY: Record<string, L2> = {
  IDN: { id: "Indonesia", en: "Indonesia" }, PHL: { id: "Filipina", en: "Philippines" }, VNM: { id: "Vietnam", en: "Vietnam" },
  MYS: { id: "Malaysia", en: "Malaysia" }, THA: { id: "Thailand", en: "Thailand" }, CHL: { id: "Chili", en: "Chile" },
  ESP: { id: "Spanyol", en: "Spain" }, CRI: { id: "Kosta Rika", en: "Costa Rica" }, GRC: { id: "Yunani", en: "Greece" },
  KOR: { id: "Korea Selatan", en: "South Korea" }, ITA: { id: "Italia", en: "Italy" }, JPN: { id: "Jepang", en: "Japan" },
  USA: { id: "Amerika Serikat", en: "United States" }, FRA: { id: "Prancis", en: "France" }, GBR: { id: "Inggris", en: "United Kingdom" },
  BRA: { id: "Brasil", en: "Brazil" }, CHN: { id: "Tiongkok", en: "China" },
  Australia: { id: "Australia", en: "Australia" }, Italy: { id: "Italia", en: "Italy" }, Switzerland: { id: "Swiss", en: "Switzerland" },
  UK: { id: "Inggris", en: "UK" }, USA_: { id: "Amerika Serikat", en: "US" }, Japan: { id: "Jepang", en: "Japan" },
  China: { id: "Tiongkok", en: "China" }, Malaysia: { id: "Malaysia", en: "Malaysia" }, Indonesia: { id: "Indonesia", en: "Indonesia" },
  Philippines: { id: "Filipina", en: "Philippines" }, Vietnam: { id: "Vietnam", en: "Vietnam" }, India: { id: "India", en: "India" },
  Germany: { id: "Jerman", en: "Germany" }, Netherlands: { id: "Belanda", en: "Netherlands" }, France: { id: "Prancis", en: "France" },
  Spain: { id: "Spanyol", en: "Spain" }, Greece: { id: "Yunani", en: "Greece" }, Turkey: { id: "Turki", en: "Turkey" },
  Mexico: { id: "Meksiko", en: "Mexico" }, Brazil: { id: "Brasil", en: "Brazil" }, Argentina: { id: "Argentina", en: "Argentina" },
  Russia: { id: "Rusia", en: "Russia" }, Singapore: { id: "Singapura", en: "Singapore" }, "South Africa": { id: "Afrika Selatan", en: "South Africa" },
  "New Zealand": { id: "Selandia Baru", en: "New Zealand" }, Norway: { id: "Norwegia", en: "Norway" }, Sweden: { id: "Swedia", en: "Sweden" },
  Denmark: { id: "Denmark", en: "Denmark" }, Belgium: { id: "Belgia", en: "Belgium" }, Ireland: { id: "Irlandia", en: "Ireland" },
  Canada: { id: "Kanada", en: "Canada" }, Finland: { id: "Finlandia", en: "Finland" }, Austria: { id: "Austria", en: "Austria" },
  Croatia: { id: "Kroasia", en: "Croatia" }, Poland: { id: "Polandia", en: "Poland" }, Portugal: { id: "Portugal", en: "Portugal" },
  Hungary: { id: "Hungaria", en: "Hungary" }, Czechia: { id: "Ceko", en: "Czechia" }, Colombia: { id: "Kolombia", en: "Colombia" },
};
export const nameOf = (n: string, lang: Lang) => (n === "USA" ? COUNTRY.USA_ : COUNTRY[n])?.[lang] ?? n;

const val = (p: StoryPoint, i: number) => p[3][i] ?? null;

const CONFIG: Record<StoryMapId, Config> = {
  hospital: {
    modes: [
      {
        label: { id: "Dekat rumah sakit", en: "Near a hospital" }, idx: 0, unit: "pct", color: INK.point,
        note: {
          id: "Dari sini Palembang terlihat bagus: separuh warganya tinggal paling jauh 1 km dari rumah sakit. Bandung dan Yogyakarta sama-sama 40%.",
          en: "From here Palembang looks fine: half its people live within 1 km of a hospital. Bandung and Yogyakarta are both at 40%.",
        },
      },
      {
        label: { id: "Tetangga per rumah sakit", en: "Neighbours per hospital" }, idx: 1, unit: "people", color: INK.second,
        note: {
          id: "Sekarang petanya terbalik. Setiap rumah sakit di Palembang dikelilingi sekitar 29.000 tetangga, di Bandung 26.900, di Yogyakarta hanya 7.800. Median semua kota Indonesia di data sekitar 12.700.",
          en: "Now the map flips. Each hospital in Palembang has about 29,000 neighbours, Bandung 26,900, Yogyakarta only 7,800. The median for all Indonesian cities in the data is about 12,700.",
        },
      },
    ],
    named: ["Jakarta", "Palembang", "Bandung", "Yogyakarta", "Makassar", "Tasikmalaya", "Medan", "Denpasar", "Surabaya"],
    maxR: 13,
    sizeBy: (p) => Math.sqrt(Number(p[5])),
    col: [0.16, 420000],
    pick: (p, lang) => {
      const id = lang === "id";
      return `${p[0]} · ${say(val(p, 0) ?? 0, "pct", lang)} ${id ? "warga dalam 1 km dari rumah sakit" : "within 1 km of a hospital"} · ${num(val(p, 1) ?? 0, lang)} ${id ? "tetangga per rumah sakit" : "neighbours per hospital"} · ${num(Number(p[4]), lang)} ${id ? "rumah sakit" : "hospitals"}`;
    },
  },
  green: {
    slider: true,
    modes: [1990, 2000, 2010, 2020].map((y, i) => ({
      label: { id: String(y), en: String(y) }, idx: i, unit: "pct" as Unit, color: INK.green,
      note: [
        { id: "1990: separuh kota-kota ini masih hijau. Median 15 kota sekitar 35%, Pekalongan dan Cirebon di atas 50%.", en: "1990: many of these cities were still green. The median of the 15 was about 35%, and Pekalongan and Cirebon were above 50%." },
        { id: "2000: lingkarannya mulai mengecil, tetapi pelan.", en: "2000: the circles start to shrink, slowly." },
        { id: "2010: penyusutan makin cepat, terutama di kota-kota pantai utara Jawa.", en: "2010: the shrinking speeds up, most of all on Java's north coast." },
        { id: "2020: median tinggal sekitar 19%. Cirebon turun dari 51% ke 15%. Hanya Pemalang yang hampir tidak berubah, karena dari awal memang sudah rendah.", en: "2020: the median is down to about 19%. Cirebon fell from 51% to 15%. Only Pemalang barely moved, because it started low." },
      ][i],
    })),
    named: ["Cirebon", "Pekalongan", "Semarang", "Medan", "Kendari", "Ambon", "Banda Aceh", "Banjarmasin"],
    maxR: 22,
    col: [0.22, 380000],
    pick: (p, lang) => `${p[0]} · ${[1990, 2000, 2010, 2020].map((y, i) => `${y} ${say(val(p, i) ?? 0, "pct", lang)}`).join(" · ")}`,
  },
  bluezone: {
    modes: [
      {
        label: { id: "Umur di atas perkiraan", en: "Years above expected" }, idx: 0, unit: "years", color: INK.point, below: INK.second,
        note: {
          id: "Negara zona biru hidup sekitar 3 tahun lebih lama dari perkiraan pendapatannya. Chili, Spanyol dan Korea Selatan juga, tanpa zona biru.",
          en: "Blue zone countries live about 3 years longer than their income predicts. So do Chile, Spain and South Korea, with no blue zone.",
        },
      },
      {
        label: { id: "Di daftar 200 tertua", en: "On the list of 200 oldest" }, idx: 1, unit: "count", color: INK.second,
        note: {
          id: "Jepang punya 46 orang di daftar manusia tertua yang terverifikasi. Yunani dan Kosta Rika, rumah Ikaria dan Nicoya, tidak punya satu pun.",
          en: "Japan has 46 people on the verified list of the oldest. Greece and Costa Rica, home to Ikaria and Nicoya, have none.",
        },
      },
    ],
    named: ["JPN", "ITA", "GRC", "CRI", "USA", "CHL", "ESP", "KOR", "IDN", "FRA"],
    maxR: 20,
    col: [1.6, 1400000],
    pick: (p, lang) => {
      const id = lang === "id";
      const r = val(p, 0), o = val(p, 1);
      return [
        nameOf(p[0], lang),
        r != null ? `${say(r, "years", lang)} ${id ? "dari perkiraan pendapatan (2019)" : "against income (2019)"}` : null,
        o != null ? `${say(o, "count", lang)} ${id ? "di daftar 200 tertua" : "on the list of 200 oldest"}` : null,
      ].filter(Boolean).join(" · ");
    },
  },
  cappuccino: {
    modes: [
      {
        label: { id: "Harga untuk turis", en: "Price for a tourist" }, idx: 0, unit: "gbp", color: INK.point,
        note: {
          id: "Dihitung dalam pound, cappuccino Indonesia paling murah: sekitar 1,2 pound. Swiss sekitar 5,2 pound.",
          en: "Counted in pounds, Indonesia's cappuccino is the cheapest: about £1.20. Switzerland is about £5.20.",
        },
      },
      {
        label: { id: "Menit kerja barista", en: "Barista's minutes of work" }, idx: 1, unit: "minutes", color: INK.second,
        note: {
          id: "Dihitung dalam jam kerja barista, petanya terbalik. Barista Indonesia bekerja sekitar 78 menit untuk satu gelas. Barista Australia cukup 10 menit.",
          en: "Counted in a barista's working time, the map flips. An Indonesian barista works about 78 minutes for one cup. An Australian barista needs 10.",
        },
      },
    ],
    named: ["Indonesia", "Australia", "Switzerland", "Italy", "India", "Vietnam", "Japan", "USA", "Philippines", "Brazil"],
    maxR: 18,
    col: [1.5, 1400000],
    pick: (p, lang) => {
      const id = lang === "id";
      return `${nameOf(p[0], lang)} · ${say(val(p, 0) ?? 0, "gbp", lang)} ${id ? "per gelas" : "a cup"} · ${say(val(p, 1) ?? 0, "minutes", lang)} ${id ? "kerja barista" : "of a barista's work"} · ${num(Number(p[4]), lang)} ${id ? "kafe" : "cafés"}`;
    },
  },
  measles: {
    slider: true,
    modes: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024].map((y, i) => ({
      label: { id: String(y), en: String(y) }, idx: i, unit: "rate" as Unit, color: INK.second,
      note: (({
        2019: { id: "2019: Filipina sedang dilanda wabah besar. Indonesia mencatat 1.822 kasus.", en: "2019: the Philippines is in a big outbreak. Indonesia records 1,822 cases." },
        2020: { id: "2020: pembatasan sosial dimulai. Kasus turun di mana-mana, begitu juga imunisasi.", en: "2020: lockdowns begin. Cases fall everywhere, and so does vaccination." },
        2021: { id: "2021: seluruh kawasan hampir sepi. Indonesia hanya mencatat 290 kasus. Cakupan dosis pertama Indonesia turun dari 88% (2019) ke 72%.", en: "2021: the whole region is nearly quiet. Indonesia records only 290 cases. Its first-dose coverage fell from 88% in 2019 to 72%." },
        2022: { id: "2022: Indonesia kambuh lebih dulu, dengan 5.362 kasus.", en: "2022: Indonesia comes back first, with 5,362 cases." },
        2023: { id: "2023: puncak Indonesia, 19.879 kasus, terbanyak dalam satu dekade.", en: "2023: Indonesia's peak, 19,879 cases, the most in a decade." },
        2024: { id: "2024: Malaysia dan Thailand, yang cakupannya hampir tidak turun, juga melonjak: 107 dan 114 kasus per 1 juta penduduk.", en: "2024: Malaysia and Thailand, whose coverage barely fell, also jump: 107 and 114 cases per million." },
      } as Record<number, L2>)[y] ?? { id: `${y}: geser tahunnya untuk melihat campak datang dan pergi.`, en: `${y}: move the year to watch measles come and go.` }),
    })),
    named: ["IDN", "PHL", "VNM", "MYS", "THA"],
    maxR: 26,
    col: [1.1, 900000],
    pick: (p, lang, m) => {
      const id = lang === "id";
      const counts = p[4] as number[];
      return `${nameOf(p[0], lang)} · ${2015 + m} · ${say(val(p, m) ?? 0, "rate", lang)} ${id ? "penduduk" : "people"} · ${num(counts[m], lang)} ${id ? "kasus" : "cases"}`;
    },
  },
};

const WORDS = {
  en: {
    tap: "Tap a dot for its numbers.",
    open: "Open the 3D map",
    close: "Back to the drawing",
    loading: "Loading the map…",
    light: "The 3D map needs more memory or data than this device offers, so the drawing stays.",
    hint: "Drag with two fingers to tilt and turn. Tap a column for its numbers.",
    play: "Play the years",
    stop: "Stop",
    year: "Year",
    choose: "Choose what the map shows",
    noValue: "no number in the study",
  },
  id: {
    tap: "Ketuk sebuah titik untuk melihat angkanya.",
    open: "Buka peta 3D",
    close: "Kembali ke gambar",
    loading: "Memuat peta…",
    light: "Peta 3D butuh memori atau kuota lebih dari yang dimiliki perangkat ini, jadi gambarnya tetap seperti di atas.",
    hint: "Geser dengan dua jari untuk memiringkan dan memutar. Ketuk kolom untuk melihat angkanya.",
    play: "Putar tahunnya",
    stop: "Berhenti",
    year: "Tahun",
    choose: "Pilih yang ditampilkan peta",
    noValue: "tidak ada angka di studi",
  },
};

/** Whether this device can carry a WebGL map without trouble. */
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

const still = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Everything the drawing and the 3D map share: per point, this mode's
 *  value, its colour and how strong (0 to 1). */
export interface Look {
  values: (number | null)[];
  colors: string[];
  strength: number[];
}

export function lookFor(data: StoryMapData, cfg: Config, mode: number): Look {
  const m = cfg.modes[mode];
  const values = data.points.map((p) => val(p, m.idx));
  // One scale for all modes of a slider, so the years compare; each chip has its own.
  const pool = cfg.slider ? data.points.flatMap((p) => p[3]) : values;
  const max = Math.max(...pool.map((v) => Math.abs(v ?? 0)), 1e-9);
  const strength = values.map((v) => (v == null ? 0 : Math.sqrt(Math.abs(v) / max)));
  const colors = values.map((v) => (v != null && v < 0 && m.below ? m.below : m.color));
  return { values, colors, strength };
}

export function StoryMap({ spec, lang }: { spec: StoryMapViz; lang: Lang }) {
  const t = WORDS[lang];
  const cfg = CONFIG[spec.map];
  const [data, setData] = useState<StoryMapData | null>(null);
  const [mode, setMode] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [open3d, setOpen3d] = useState(false);
  const [able, setAble] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [ref, w] = useWidth<HTMLDivElement>(640);

  useEffect(() => {
    let live = true;
    LOAD[spec.map]().then((m) => live && setData(m.default));
    setAble(canMap());
    return () => { live = false; };
  }, [spec.map]);

  // The year slider can play itself, a year every 1.1 s, once through.
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setMode((m) => {
        if (m >= cfg.modes.length - 1) { setPlaying(false); return m; }
        return m + 1;
      });
    }, 1100);
    return () => clearInterval(id);
  }, [playing, cfg.modes.length]);

  const look = useMemo(() => (data ? lookFor(data, cfg, mode) : null), [data, cfg, mode]);
  const k = data ? w / data.w : 1; // screen pixels per drawing unit
  const sizes = useMemo(() => {
    if (!data || !cfg.sizeBy) return null;
    const s = data.points.map(cfg.sizeBy);
    const max = Math.max(...s);
    return s.map((v) => v / max);
  }, [data, cfg]);

  const m = cfg.modes[mode];
  // Dots shrink a little on a narrow phone so the islands are not buried.
  const rs = Math.max(0.6, Math.min(1, w / 640));
  const radius = (i: number) => {
    const v = look?.values[i];
    if (v == null) return 2.5 / k;
    const s = sizes ? Math.sqrt(sizes[i]) : look!.strength[i];
    return Math.max(3, cfg.maxR * rs * s) / k;
  };
  const labels = data && look ? placeLabels(data, cfg, look, picked, radius, k, lang, m.unit) : [];
  const motion = still() ? "none" : "r 500ms cubic-bezier(0.16,1,0.3,1), fill 400ms ease, opacity 300ms ease";

  return (
    <figure className="my-10">
      <div className="mb-3 flex items-start gap-3 sm:gap-4">
        <div className="w-[96px] sm:w-[128px] shrink-0 aspect-[16/10]">
          <StoryMapArt id={spec.map} />
        </div>
        <h3 className="text-[17px] sm:text-[19px] leading-[1.3] font-medium tracking-[-0.015em] text-fg text-balance">{spec.title}</h3>
      </div>

      {cfg.slider ? (
        <div className="mb-3 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (playing) { setPlaying(false); return; }
              if (still()) { setMode(cfg.modes.length - 1); return; }
              if (mode >= cfg.modes.length - 1) setMode(0);
              setPicked(null);
              setPlaying(true);
            }}
            className="min-h-[36px] shrink-0 rounded-full border border-[var(--brand-ink)] px-3 text-[13px] font-medium text-[var(--brand-ink)]"
          >
            {playing ? t.stop : t.play}
          </button>
          <label className="flex flex-1 items-center gap-3">
            <span className="sr-only">{t.year}</span>
            <input
              type="range"
              min={0}
              max={cfg.modes.length - 1}
              step={1}
              value={mode}
              onChange={(e) => { setMode(Number(e.target.value)); setPlaying(false); }}
              className="w-full accent-[var(--brand-ink)]"
              aria-valuetext={m.label[lang]}
            />
            <span className="w-[44px] text-right text-[17px] font-medium tabular-nums text-fg">{m.label[lang]}</span>
          </label>
        </div>
      ) : (
        <div role="group" aria-label={t.choose} className="mb-3 flex flex-wrap gap-1.5">
          {cfg.modes.map((c, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setMode(i)}
              aria-pressed={mode === i}
              className={`min-h-[36px] rounded-full border px-3 text-[13px] transition-colors ${
                mode === i ? "border-[var(--brand-ink)] bg-[var(--brand-ink)] text-white" : "border-border text-fg hover:border-border-strong"
              }`}
            >
              {c.label[lang]}
            </button>
          ))}
        </div>
      )}

      <div ref={ref} className="relative">
        {open3d && data && look ? (
          <Suspense fallback={<div className="flex h-[440px] items-center justify-center rounded-xl border border-border text-[13px] text-fg-muted">{t.loading}</div>}>
            <Map3D
              data={data}
              look={look}
              col={cfg.col}
              lang={lang}
              label={spec.title}
              onPick={(i) => setPicked(i)}
              pickText={(i) => cfg.pick(data.points[i], lang, mode)}
            />
          </Suspense>
        ) : data && look ? (
          <svg viewBox={`0 0 ${data.w} ${data.h}`} role="img" aria-label={spec.alt} className="block h-auto w-full select-none">
            <rect x={0} y={0} width={data.w} height={data.h} rx={12 / k} fill="var(--bg-subtle)" />
            <path d={data.land} fill="var(--fg)" opacity={0.09} />
            {data.shapes &&
              data.points.map((p, i) => {
                const d = data.shapes?.[p[0]];
                if (!d) return null;
                return (
                  <path
                    key={`s${p[0]}`}
                    d={d}
                    fill={look.colors[i]}
                    opacity={0.12 + 0.75 * look.strength[i]}
                    style={{ transition: motion }}
                    onClick={() => setPicked(i)}
                    className="cursor-pointer"
                  />
                );
              })}
            {data.marks?.map(([name, lon, lat]) => {
              const [x, y] = xy(data, lon, lat);
              return (
                <g key={name}>
                  <path
                    d={`M${x - 7 / k} ${y}q${3.5 / k} ${-5 / k} ${7 / k} 0t${7 / k} 0`}
                    fill="none"
                    stroke={INK.point}
                    strokeWidth={2.2 / k}
                    strokeLinecap="round"
                  />
                  <circle cx={x} cy={y} r={3 / k} fill={INK.point} />
                  <text
                    x={x}
                    y={y + 15 / k}
                    textAnchor="middle"
                    fontSize={10.5 / k}
                    fontStyle="italic"
                    className="fill-[var(--fg-muted)]"
                    paintOrder="stroke"
                    stroke="var(--bg-subtle)"
                    strokeWidth={3 / k}
                  >
                    {name}
                  </text>
                </g>
              );
            })}
            {/* Biggest first, so small dots are drawn on top and stay tappable. */}
            {data.points
              .map((p, i) => ({ p, i }))
              .sort((a, b) => (sizes ? sizes[b.i] - sizes[a.i] : look.strength[b.i] - look.strength[a.i]))
              .map(({ p, i }) => {
                const [x, y] = xy(data, p[1], p[2]);
                const v = look.values[i];
                const r = radius(i);
                const on = picked === i;
                return (
                  <g key={p[0] + i} onClick={() => setPicked(i)} className="cursor-pointer">
                    <circle
                      cx={x}
                      cy={y}
                      r={r}
                      fill={v == null ? "var(--fg-muted)" : look.colors[i]}
                      opacity={v == null ? 0.35 : sizes ? 0.25 + 0.7 * look.strength[i] : 0.82}
                      stroke={on ? "var(--fg)" : "var(--bg)"}
                      strokeWidth={(on ? 2 : 1) / k}
                      style={{ transition: motion }}
                    />
                    <circle cx={x} cy={y} r={Math.max(r, 11 / k)} fill="transparent" />
                  </g>
                );
              })}
            {labels.map((l) => (
              <text
                key={`t${l.i}`}
                x={l.x}
                y={l.y}
                textAnchor="middle"
                fontSize={11.5 / k}
                fontWeight={picked === l.i ? 600 : 500}
                className="pointer-events-none fill-[var(--fg)]"
                paintOrder="stroke"
                stroke="var(--bg-subtle)"
                strokeWidth={3.5 / k}
              >
                {l.name}
                {l.value && <tspan className="fill-[var(--fg-muted)]" fontWeight={400}> {l.value}</tspan>}
              </text>
            ))}
          </svg>
        ) : (
          <div className="flex aspect-[2/1] items-center justify-center rounded-xl bg-[var(--bg-subtle)] text-[13px] text-fg-muted">{t.loading}</div>
        )}
      </div>

      <p className="mt-3 text-[15px] leading-[1.55] text-fg" aria-live="polite">{m.note[lang]}</p>
      <p className="mt-1.5 min-h-[20px] text-[13px] text-fg-muted tabular-nums" aria-live="polite">
        {picked != null && data ? cfg.pick(data.points[picked], lang, mode) : t.tap}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {able && data && (
          <button
            type="button"
            onClick={() => { setOpen3d((o) => !o); setPicked(null); }}
            className="min-h-[40px] rounded-full border border-[var(--brand-ink)] px-4 text-[14px] font-medium text-[var(--brand-ink)] transition-colors hover:bg-[var(--brand-ink)] hover:text-white"
          >
            {open3d ? t.close : t.open}
          </button>
        )}
        {able === false && <p className="text-[12px] text-fg-muted">{t.light}</p>}
        {open3d && <p className="text-[12px] text-fg-muted">{t.hint}</p>}
      </div>

      <figcaption className="mt-3 text-[13px] leading-[1.6] text-fg-muted sm:text-[12px]">{spec.caption}</figcaption>
    </figure>
  );
}

/** Names on the drawing, in the order the config lists them (the tapped
 *  point first), skipping any that would sit on a name already placed. */
function placeLabels(
  data: StoryMapData,
  cfg: Config,
  look: Look,
  picked: number | null,
  radius: (i: number) => number,
  k: number,
  lang: Lang,
  unit: Unit,
) {
  const order: number[] = [];
  if (picked != null) order.push(picked);
  for (const n of cfg.named) {
    const i = data.points.findIndex((p) => p[0] === n);
    if (i >= 0 && i !== picked) order.push(i);
  }
  const boxes: [number, number, number, number][] = [];
  const out: { i: number; x: number; y: number; name: string; value: string }[] = [];
  const short = /^[A-Z]{3}$/;
  for (const i of order) {
    const p = data.points[i];
    const [x, cy] = xy(data, p[1], p[2]);
    const y = cy - radius(i) - 4 / k;
    const v = look.values[i];
    const name = short.test(p[0]) || data.id === "cappuccino" ? nameOf(p[0], lang) : p[0];
    // The unit is in the chip, so the label carries the bare number.
    const value = v == null ? "" : say(v, unit, lang).replace(/ (tetangga|neighbours|orang|people|person|per 1 juta|per million|menit|min|tahun|years|pound)$/, "");
    const wpx = (name.length + value.length + 1) * 6.4 + 6;
    const box: [number, number, number, number] = [x - wpx / 2 / k, y - 13 / k, x + wpx / 2 / k, y + 2 / k];
    if (i !== picked && boxes.some((b) => b[0] < box[2] && b[2] > box[0] && b[1] < box[3] && b[3] > box[1])) continue;
    boxes.push(box);
    out.push({ i, x, y, name, value });
  }
  return out;
}

function xy(d: StoryMapData, lon: number, lat: number): [number, number] {
  const [w, s, e, n] = d.bounds;
  return [((lon - w) / (e - w)) * d.w, ((n - lat) / (n - s)) * d.h];
}
