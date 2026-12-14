"use client";
// app/components/salespal/SalesPalGeo3D.tsx
//
// The 3D half of the SalesPal map demo, in its own chunk so MapLibre loads
// only when a reader opens it. It follows SalesPal's GeoMap: OpenFreeMap's
// liberty style tilted 55° and turned -17°, one HTML pin per lead (a round
// face with the business kind's icon on a short tail, the score in a badge,
// a blue ring for "Kejar sekarang"), names that hide when they would cover
// another, and the view easing to a tapped pin.
import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MlMap, Marker as MlMarker } from "maplibre-gl";
import type { Lang } from "@/app/lib/ui-text";
import { FAMILY, TYPES, pinSvg, quadrantOf, typeSrc, type DemoLead } from "./geoLeads";

const WORKER = "/vendor/maplibre-gl-worker-6.22.0.js";

const css = `
.spd-geo .maplibregl-canvas { outline: none; }
.spd-dark .maplibregl-canvas { filter: invert(1) hue-rotate(180deg) brightness(0.92) contrast(0.92); }
.spd-pin { position: relative; width: 44px; height: 50px; padding: 0; border: 0; background: none; cursor: pointer; display: block; font-family: inherit; }
.spd-pin-tail { position: absolute; left: 16px; top: 33px; width: 12px; height: 12px; border-radius: 2px; background: #fff; transform: rotate(45deg); box-shadow: 2px 2px 4px rgba(0,0,0,0.22); }
.spd-pin-face { position: absolute; left: 2px; top: 2px; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: #fff; background: linear-gradient(145deg, color-mix(in srgb, var(--cat) 72%, #fff), var(--cat)); box-shadow: 0 0 0 2.5px #fff, 0 6px 14px rgba(0,0,0,0.3); transform-origin: 50% 120%; transition: transform .18s cubic-bezier(.2,0,0,1); }
.spd-pin.typed .spd-pin-face { background: radial-gradient(circle at 50% 30%, color-mix(in srgb, var(--type) 18%, #fff), color-mix(in srgb, var(--type) 60%, #fff)); }
.spd-pin-face img { position: absolute; left: -5px; bottom: 0; width: 50px; height: 50px; object-fit: contain; object-position: bottom; clip-path: inset(0 5px 0 5px round 0 0 20px 20px); pointer-events: none; }
.spd-pin.hot .spd-pin-face { box-shadow: 0 0 0 2.5px #fff, 0 0 0 5px #005eb0, 0 6px 14px rgba(0,0,0,0.3); }
.spd-pin-score { position: absolute; right: -8px; top: -5px; min-width: 22px; height: 18px; padding: 0 5px; border-radius: 9px; display: flex; align-items: center; justify-content: center; font: 700 10px/1 system-ui, sans-serif; font-variant-numeric: tabular-nums; color: #14181d; background: #fff; box-shadow: 0 2px 5px rgba(0,0,0,0.25); }
.spd-pin.hot .spd-pin-score { color: #fff; background: #005eb0; }
.spd-pin-tag { position: absolute; left: 46px; top: 6px; display: grid; width: max-content; max-width: 132px; padding: 3px 9px 4px; border-radius: 10px; text-align: left; color: #14181d; background: rgba(255,255,255,0.94); box-shadow: 0 2px 8px rgba(0,0,0,0.18); pointer-events: none; }
.spd-pin-tag b, .spd-pin-tag small { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.spd-pin-tag b { font-size: 11px; font-weight: 700; }
.spd-pin-tag small { font-size: 10px; font-weight: 500; color: #4a525b; }
.spd-pin.off .spd-pin-tag { display: none; }
.spd-pin[aria-pressed="true"] { z-index: 3; }
.spd-pin[aria-pressed="true"] .spd-pin-face { transform: scale(1.15); box-shadow: 0 0 0 3px #005eb0, 0 8px 18px rgba(0,0,0,0.35); }
@media (prefers-reduced-motion: reduce) { .spd-pin-face { transition: none; } }
`;

function isDark() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  const m = bg.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) return false;
  return (parseInt(m[1], 16) + parseInt(m[2], 16) + parseInt(m[3], 16)) / 3 < 100;
}

/** Hide a name that would cover another name or pin, best leads first. */
function declutter(pins: HTMLElement[]) {
  pins.forEach((el) => el.classList.remove("off"));
  const rank = (el: HTMLElement) => (el.getAttribute("aria-pressed") === "true" ? 1e6 : 0) + Number(el.dataset.rank || 0);
  const faces = pins.map((el) => (el.querySelector(".spd-pin-face") as HTMLElement).getBoundingClientRect());
  const meets = (a: DOMRect, b: DOMRect) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
  const shown: DOMRect[] = [];
  for (const el of [...pins].sort((a, b) => rank(b) - rank(a))) {
    const r = el.querySelector(".spd-pin-tag")?.getBoundingClientRect();
    if (!r) continue;
    const chosen = el.getAttribute("aria-pressed") === "true";
    if (!chosen && (shown.some((s) => meets(r, s)) || faces.some((f, i) => pins[i] !== el && meets(r, f)))) el.classList.add("off");
    else shown.push(r);
  }
}

export default function SalesPalGeo3D({
  leads,
  selected,
  onPick,
  lang,
}: {
  leads: DemoLead[];
  selected: string | null;
  onPick: (name: string | null) => void;
  lang: Lang;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MlMap | null>(null);
  const ml = useRef<typeof import("maplibre-gl") | null>(null);
  const markers = useRef<MlMarker[]>([]);
  const pick = useRef(onPick);
  pick.current = onPick;

  useEffect(() => {
    let dead = false;
    (async () => {
      const lib = await import("maplibre-gl");
      if (dead || !box.current) return;
      lib.setWorkerUrl(new URL(WORKER, window.location.href).href);
      ml.current = lib;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isDark()) box.current.classList.add("spd-dark");
      const m = new lib.Map({
        container: box.current,
        style: "https://tiles.openfreemap.org/styles/liberty",
        center: [106.7283, -6.2792],
        zoom: 13.4,
        pitch: reduce ? 55 : 30,
        bearing: reduce ? -17 : 0,
        maxPitch: 70,
        cooperativeGestures: true,
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        maxTileCacheSize: 40,
        fadeDuration: 0,
        reduceMotion: reduce,
        attributionControl: { compact: true },
      });
      map.current = m;
      m.addControl(new lib.NavigationControl({ visualizePitch: true, showZoom: true }), "top-right");
      m.on("click", () => pick.current(null));
      m.on("moveend", () => declutter(markers.current.map((k) => k.getElement())));
      m.on("load", () => {
        if (dead) return;
        if (!reduce) m.easeTo({ pitch: 55, bearing: -17, zoom: 13.8, duration: 2200 });
        drawPins();
      });
    })();
    return () => {
      dead = true;
      markers.current.forEach((k) => k.remove());
      markers.current = [];
      map.current?.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function drawPins() {
    const m = map.current, lib = ml.current;
    if (!m || !lib) return;
    markers.current.forEach((k) => k.remove());
    markers.current = leads.map((l) => {
      const f = FAMILY[l.family];
      const hot = quadrantOf(l) === "kejar";
      const el = document.createElement("button");
      el.type = "button";
      el.className = `spd-pin${hot ? " hot" : ""}${l.type ? " typed" : ""}`;
      el.style.setProperty("--cat", f.color);
      if (l.type) el.style.setProperty("--type", TYPES[l.type].color);
      el.dataset.name = l.name;
      el.dataset.rank = String(l.score + (hot ? 1000 : 0));
      el.setAttribute("aria-label", `${l.name}, ${f[lang]}${l.type ? `, ${TYPES[l.type][lang]}` : ""}, ${lang === "id" ? "skor" : "score"} ${l.score}`);
      el.setAttribute("aria-pressed", String(l.name === selected));
      el.innerHTML =
        `<span class="spd-pin-tail" aria-hidden="true"></span>` +
        `<span class="spd-pin-face" aria-hidden="true">${l.type ? `<img src="${typeSrc(l.type)}" alt="" draggable="false">` : pinSvg(f.icon, 20)}</span>` +
        `<span class="spd-pin-score" aria-hidden="true">${l.score}</span>` +
        `<span class="spd-pin-tag" aria-hidden="true"><b></b><small></small></span>`;
      (el.querySelector(".spd-pin-tag b") as HTMLElement).textContent = l.name;
      (el.querySelector(".spd-pin-tag small") as HTMLElement).textContent = f[lang];
      el.addEventListener("click", (e) => { e.stopPropagation(); pick.current(l.name); });
      return new lib.Marker({ element: el, anchor: "bottom" }).setLngLat([l.lng, l.lat]).addTo(m);
    });
    requestAnimationFrame(() => declutter(markers.current.map((k) => k.getElement())));
  }

  // A new quadrant filter redraws the pins.
  useEffect(() => {
    if (map.current?.loaded()) drawPins();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leads]);

  // The tapped pin stands out and the map eases to it.
  useEffect(() => {
    markers.current.forEach((k) => {
      const el = k.getElement();
      el.setAttribute("aria-pressed", String(el.dataset.name === selected));
    });
    declutter(markers.current.map((k) => k.getElement()));
    const l = leads.find((x) => x.name === selected);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (l && map.current) map.current.easeTo({ center: [l.lng, l.lat], duration: reduce ? 0 : 450 });
  }, [selected, leads]);

  return (
    <div className="spd-geo relative h-[460px] w-full sm:h-[520px]">
      <style>{css}</style>
      <div ref={box} className="absolute inset-0" aria-label={lang === "id" ? "Peta 3D lead contoh SalesPal" : "SalesPal 3D map of sample leads"} />
    </div>
  );
}
