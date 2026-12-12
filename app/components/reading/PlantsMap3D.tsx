"use client";
// app/components/reading/PlantsMap3D.tsx
//
// The 3D map behind PlantsViz's "open the 3D map" button. This file is its
// own chunk: MapLibre and its stylesheet load only when a reader opens it,
// and map.remove() hands the WebGL context back the moment it closes, so a
// phone never carries a map it is not showing.
//
// Each plant is a square column on a light basemap (OpenFreeMap, no key):
// height by capacity, colour by fuel. The 13 plants whose coordinates the
// study could not trust are left out, as in the drawing.
import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MlMap } from "maplibre-gl";
import type { Lang } from "@/app/lib/ui-text";
import { PLANTS } from "@/app/lib/reading/viz/plants";
import { fmt } from "@/app/lib/reading/format";
import { FUEL_COLOR, WORDS, inFilter, type Filter } from "./PlantsViz";

/** Same version as package.json pins; copied to public/vendor so the
 *  worker is served as a plain file rather than through the bundler. */
const WORKER = "/vendor/maplibre-gl-worker-6.22.0.js";
const MAX_MW = Math.max(...PLANTS.map((p) => p[2]));

function columns() {
  return {
    type: "FeatureCollection" as const,
    features: PLANTS.filter((p) => !p[6]).map((p, i) => {
      // Footprint grows with the square root of capacity, so a big plant
      // is wider as well as taller, but small ones stay visible.
      const d = 0.05 + 0.12 * Math.sqrt(p[2] / MAX_MW);
      const [lat, lon] = [p[3], p[4]];
      return {
        type: "Feature" as const,
        id: i,
        properties: { name: p[0], fuel: p[1], mw: p[2], year: p[5] ?? 0, color: FUEL_COLOR[p[1]], h: p[2] * 90 },
        geometry: {
          type: "Polygon" as const,
          coordinates: [[[lon - d, lat - d], [lon + d, lat - d], [lon + d, lat + d], [lon - d, lat + d], [lon - d, lat - d]]],
        },
      };
    }),
  };
}

function fuelFilter(filter: Filter) {
  if (filter === "all") return null;
  const fuels = (["coal", "gas", "hydro", "geo", "oil"] as const).filter((f) => inFilter(f, filter));
  return ["in", ["get", "fuel"], ["literal", fuels]];
}

function isDark() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  const m = bg.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) return false;
  return (parseInt(m[1], 16) + parseInt(m[2], 16) + parseInt(m[3], 16)) / 3 < 100;
}

export default function PlantsMap3D({
  filter,
  lang,
  onPick,
}: {
  filter: Filter;
  lang: Lang;
  onPick: (p: (typeof PLANTS)[number] | null) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MlMap | null>(null);
  const ready = useRef(false);
  const filterRef = useRef(filter);
  filterRef.current = filter;

  useEffect(() => {
    let dead = false;
    (async () => {
      const ml = await import("maplibre-gl");
      if (dead || !box.current) return;
      ml.setWorkerUrl(new URL(WORKER, window.location.href).href);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const m = new ml.Map({
        container: box.current,
        style: `https://tiles.openfreemap.org/styles/${isDark() ? "dark" : "positron"}`,
        bounds: [[95.5, -10.8], [141, 6]],
        fitBoundsOptions: { padding: 12 },
        pitch: reduce ? 52 : 0,
        bearing: reduce ? -14 : 0,
        maxPitch: 70,
        cooperativeGestures: true,
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        maxTileCacheSize: 40,
        fadeDuration: 0,
        reduceMotion: reduce,
        attributionControl: { compact: true },
      });
      map.current = m;
      m.addControl(new ml.NavigationControl({ visualizePitch: true, showZoom: true }), "top-right");

      m.on("load", () => {
        if (dead) return;
        m.addSource("plants", { type: "geojson", data: columns() });
        m.addLayer({
          id: "plants",
          type: "fill-extrusion",
          source: "plants",
          paint: {
            "fill-extrusion-color": ["get", "color"],
            "fill-extrusion-height": ["get", "h"],
            "fill-extrusion-base": 0,
            "fill-extrusion-opacity": 0.92,
          },
        });
        const f = fuelFilter(filterRef.current);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        if (f) m.setFilter("plants", f as any);
        ready.current = true;
        if (!reduce) m.easeTo({ pitch: 55, bearing: -16, duration: 2200 });
      });

      m.on("click", "plants", (e) => {
        const props = e.features?.[0]?.properties as { name: string } | undefined;
        const p = props ? PLANTS.find((q) => q[0] === props.name) ?? null : null;
        onPick(p);
        if (p) {
          new ml.Popup({ closeButton: false, offset: 8 })
            .setLngLat(e.lngLat)
            .setText(`${p[0]} · ${WORDS[lang].fuel[p[1]]} · ${fmt(p[2], "mw", lang)} MW`)
            .addTo(m);
        }
      });
      m.on("mouseenter", "plants", () => { m.getCanvas().style.cursor = "pointer"; });
      m.on("mouseleave", "plants", () => { m.getCanvas().style.cursor = ""; });
    })();
    return () => {
      dead = true;
      ready.current = false;
      map.current?.remove();
      map.current = null;
    };
    // The map is built once; the filter is applied by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    const m = map.current;
    if (!m || !ready.current) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    m.setFilter("plants", fuelFilter(filter) as any);
  }, [filter]);

  return (
    <div
      ref={box}
      className="h-[440px] sm:h-[520px] w-full overflow-hidden rounded-xl border border-border"
      aria-label={lang === "id" ? "Peta 3D pembangkit listrik Indonesia" : "3D map of Indonesia's power plants"}
    />
  );
}
