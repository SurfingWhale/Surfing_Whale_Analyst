"use client";
// app/components/reading/StoryMap3D.tsx
//
// The 3D map behind StoryMap's "open the 3D map" button, in its own chunk:
// MapLibre and its stylesheet load only when a reader opens it, and
// map.remove() hands the WebGL context back the moment it closes.
//
// Each point is a round column on a light basemap (OpenFreeMap, no key).
// Every mode's height and colour ride on the features as properties, so a
// chip or a year only swaps which property the paint reads, and MapLibre
// animates the columns between them.
import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import type { Map as MlMap } from "maplibre-gl";
import type { Lang } from "@/app/lib/ui-text";
import type { StoryMapData } from "@/app/lib/reading/viz/storymaps/types";
import type { Look } from "./StoryMap";

/** Same version as package.json pins; served as a plain file from public/vendor. */
const WORKER = "/vendor/maplibre-gl-worker-6.22.0.js";

function isDark() {
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();
  const m = bg.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  if (!m) return false;
  return (parseInt(m[1], 16) + parseInt(m[2], 16) + parseInt(m[3], 16)) / 3 < 100;
}

/** A 16-sided ring around a point, `r` degrees across (wider in longitude
 *  away from the equator, so it stays round on the map). */
function ring(lon: number, lat: number, r: number) {
  const kx = 1 / Math.cos((lat * Math.PI) / 180);
  const pts: [number, number][] = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    pts.push([lon + Math.cos(a) * r * kx, lat + Math.sin(a) * r]);
  }
  return pts;
}

function features(data: StoryMapData, look: Look, col: [number, number]) {
  const [r, maxH] = col;
  return {
    type: "FeatureCollection" as const,
    features: data.points.map((p, i) => ({
      type: "Feature" as const,
      id: i,
      properties: {
        i,
        h: look.values[i] == null ? 0 : Math.max(maxH * 0.02, look.strength[i] ** 2 * maxH),
        c: look.values[i] == null ? "#9b978f" : look.colors[i],
      },
      geometry: { type: "Polygon" as const, coordinates: [ring(p[1], p[2], r)] },
    })),
  };
}

export default function StoryMap3D({
  data,
  look,
  col,
  lang,
  label,
  onPick,
  pickText,
}: {
  data: StoryMapData;
  look: Look;
  col: [number, number];
  lang: Lang;
  label: string;
  onPick: (i: number | null) => void;
  pickText: (i: number) => string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<MlMap | null>(null);
  const ready = useRef(false);
  const lookRef = useRef(look);
  lookRef.current = look;
  const textRef = useRef(pickText);
  textRef.current = pickText;

  useEffect(() => {
    let dead = false;
    (async () => {
      const ml = await import("maplibre-gl");
      if (dead || !box.current) return;
      ml.setWorkerUrl(new URL(WORKER, window.location.href).href);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const [w, s, e, n] = data.bounds;
      const m = new ml.Map({
        container: box.current,
        style: `https://tiles.openfreemap.org/styles/${isDark() ? "dark" : "positron"}`,
        bounds: [[w, s], [e, n]],
        fitBoundsOptions: { padding: 12 },
        pitch: reduce ? 50 : 0,
        bearing: reduce ? -12 : 0,
        maxPitch: 70,
        cooperativeGestures: true,
        pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        maxTileCacheSize: 40,
        fadeDuration: 0,
        reduceMotion: reduce,
        attributionControl: { compact: true },
        renderWorldCopies: false,
      });
      map.current = m;
      m.addControl(new ml.NavigationControl({ visualizePitch: true, showZoom: true }), "top-right");

      m.on("load", () => {
        if (dead) return;
        m.addSource("cols", { type: "geojson", data: features(data, lookRef.current, col) });
        m.addLayer({
          id: "cols",
          type: "fill-extrusion",
          source: "cols",
          paint: {
            "fill-extrusion-color": ["get", "c"],
            "fill-extrusion-height": ["get", "h"],
            "fill-extrusion-base": 0,
            "fill-extrusion-opacity": 0.9,
          },
        });
        ready.current = true;
        if (!reduce) m.easeTo({ pitch: 50, bearing: -12, duration: 2000 });
      });

      m.on("click", "cols", (ev) => {
        const i = Number(ev.features?.[0]?.properties?.i);
        if (!Number.isFinite(i)) return;
        onPick(i);
        new ml.Popup({ closeButton: false, offset: 8, maxWidth: "260px" }).setLngLat(ev.lngLat).setText(textRef.current(i)).addTo(m);
      });
      m.on("mouseenter", "cols", () => { m.getCanvas().style.cursor = "pointer"; });
      m.on("mouseleave", "cols", () => { m.getCanvas().style.cursor = ""; });
    })();
    return () => {
      dead = true;
      ready.current = false;
      map.current?.remove();
      map.current = null;
    };
    // The map is built once per dataset; a new mode only refreshes the columns.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  useEffect(() => {
    const m = map.current;
    if (!m || !ready.current) return;
    const src = m.getSource("cols") as { setData?: (d: unknown) => void } | undefined;
    src?.setData?.(features(data, look, col));
  }, [data, look, col]);

  return (
    <div
      ref={box}
      className="h-[440px] w-full overflow-hidden rounded-xl border border-border sm:h-[520px]"
      aria-label={`${lang === "id" ? "Peta 3D" : "3D map"}: ${label}`}
    />
  );
}
