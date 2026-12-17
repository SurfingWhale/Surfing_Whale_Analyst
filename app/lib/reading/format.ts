// app/lib/reading/format.ts
// Numbers in the interactive charts, written the way the study's language
// writes them: 371,5 TWh and Rp 250.025 in Indonesian, 371.5 TWh and
// Rp 250,025 in English.
import type { Lang } from "../ui-text";
import type { Unit } from "./types";

const locale = (lang: Lang) => (lang === "id" ? "id-ID" : "en-GB");

const num = (v: number, lang: Lang, digits = 0) =>
  new Intl.NumberFormat(locale(lang), { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(v);

export function fmt(v: number, unit: Unit, lang: Lang): string {
  switch (unit) {
    case "rupiah":
      return `Rp ${num(Math.round(v), lang)}`;
    case "minutes": {
      const m = Math.round(v);
      const h = Math.floor(m / 60);
      const r = String(m % 60).padStart(2, "0");
      return lang === "id" ? `${h} j ${r} m` : `${h}h ${r}m`;
    }
    case "tfr":
      return num(v, lang, 2);
    case "twh":
      return `${num(v, lang, 1)} TWh`;
    case "pct":
      return `${num(v, lang, 1)}%`;
    case "pct0":
      return `${num(v, lang)}%`;
    case "years":
      return `${num(v, lang, 1)} ${lang === "id" ? "tahun" : "years"}`;
    case "times":
      return lang === "id" ? `${num(v, lang, 1)} kali` : `${num(v, lang, 1)}×`;
    case "usd":
      return `US$ ${num(v, lang)}`;
    case "mt":
      return `${num(v, lang)} ${lang === "id" ? "juta ton" : "million tonnes"}`;
    case "dec1":
      return num(v, lang, 1);
    case "mw":
      return `${num(v, lang)} MW`;
    case "kwh":
      return `${num(v, lang)} kWh`;
    case "gkwh":
      return `${num(v, lang)} g/kWh`;
    case "yr":
      return String(Math.round(v));
    case "age":
      return lang === "id" ? `${Math.round(v)} tahun` : `${Math.round(v)} years old`;
    case "hours":
      return `${num(v, lang)} ${lang === "id" ? "jam" : "hours"}`;
    case "num0":
      return num(v, lang);
    default:
      return num(v, lang);
  }
}

/** A shorter label for an axis tick. */
export function tick(v: number, unit: Unit, lang: Lang): string {
  if (unit === "rupiah") return v >= 1_000_000
    ? `${num(v / 1_000_000, lang, v % 1_000_000 ? 1 : 0)}${lang === "id" ? " jt" : "m"}`
    : `${num(v / 1000, lang)}${lang === "id" ? " rb" : "k"}`;
  if (unit === "minutes") return fmt(v, unit, lang);
  if (unit === "twh") return num(v, lang);
  if (unit === "tfr") return num(v, lang, 1);
  if (unit === "mt") return num(v, lang);
  if (unit === "years" || unit === "times" || unit === "dec1" || unit === "mw" || unit === "kwh" || unit === "gkwh") return num(v, lang);
  return fmt(v, unit, lang);
}

/** The difference between a guess and the answer, in the same unit. */
export function gap(a: number, b: number, unit: Unit, lang: Lang): string {
  const d = Math.abs(a - b);
  if (unit === "minutes") return lang === "id" ? `${num(Math.round(d), lang)} menit` : `${num(Math.round(d), lang)} minutes`;
  return fmt(d, unit, lang);
}

/** The site's chart colours: the brand blue for the point, warm greys for the rest. */
export const INK = {
  point: "#2154a4",
  second: "#c2683a",
  green: "#3f8a63",
  grey: "#b9b5ad",
  greyDark: "#8d8a83",
};

/** Nice round ticks between lo and hi. */
export function niceTicks(lo: number, hi: number, count = 4): number[] {
  const span = hi - lo || 1;
  const raw = span / count;
  const pow = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map((m) => m * pow).find((s) => s >= raw) ?? raw;
  const out: number[] = [];
  for (let v = Math.ceil(lo / step) * step; v <= hi + 1e-9; v += step) out.push(Number(v.toFixed(6)));
  return out;
}
