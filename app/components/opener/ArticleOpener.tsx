// app/components/opener/ArticleOpener.tsx
//
// The moving opening picture of a study (app/lib/openers). Three layers move
// at three speeds as the page scrolls: the tinted photo slowest, the shape in
// the middle, the paper clipping fastest, so the clipping seems to lift off
// the page. On a computer the layers also lean a little toward the mouse.
//
// Light by design, because heavier pictures have crashed iPhones on this
// site: two small WebP files, transforms only, and no motion at all where the
// reader asked for reduced motion, the device is short of memory or the
// connection is on data saver. The server renders the still picture, so the
// page looks the same before and without JavaScript.
"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { useLang } from "@/app/components/useLang";
import { PALETTES, type OpenerScene } from "@/app/lib/openers/types";
import s from "./Opener.module.css";

const DIR = "/work/openers";

/** Whether this device should get the moving version. */
export function canMove(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 2) return false;
  return true;
}

export function Shape({ kind, color }: { kind: OpenerScene["shape"]; color: string }) {
  switch (kind) {
    case "sun":
      return (
        <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
          <circle cx="100" cy="100" r="62" fill={color} />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return <line key={i} x1={100 + Math.cos(a) * 72} y1={100 + Math.sin(a) * 72} x2={100 + Math.cos(a) * 96} y2={100 + Math.sin(a) * 96} stroke={color} strokeWidth="7" strokeLinecap="round" />;
          })}
        </svg>
      );
    case "bars":
      return (
        <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" preserveAspectRatio="none">
          {[0.38, 0.62, 0.5, 0.86, 0.7].map((h, i) => (
            <rect key={i} x={8 + i * 38} y={200 - h * 200} width="28" height={h * 200} fill={color} />
          ))}
        </svg>
      );
    case "stripe":
      return (
        <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" preserveAspectRatio="none">
          <path d="M0 70 L200 40 L200 120 L0 150 Z" fill={color} />
        </svg>
      );
    case "arch":
      return (
        <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true" preserveAspectRatio="none">
          <path d="M20 200 V100 A80 80 0 0 1 180 100 V200 Z" fill={color} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 200 200" width="100%" height="100%" aria-hidden="true">
          <circle cx="100" cy="100" r="96" fill={color} />
        </svg>
      );
  }
}

/** Where the shape sits: behind the clipping, a little off centre. */
export function shapeBox(side: OpenerScene["side"], kind: OpenerScene["shape"]): React.CSSProperties {
  const wide = kind === "stripe";
  const size = wide ? { width: "120%", height: "60%" } : kind === "arch" ? { width: "min(62%, 480px)", height: "82%" } : { width: "min(74vw, 520px)", aspectRatio: "1" };
  if (wide) return { ...size, left: "-10%", top: "22%" };
  const bottom = kind === "arch" ? { bottom: "0" } : { top: "8%" };
  if (side === "left") return { ...size, ...bottom, left: "6%" };
  if (side === "right") return { ...size, ...bottom, right: "6%" };
  return { ...size, ...bottom, left: "50%", marginLeft: kind === "arch" ? "max(-31%, -240px)" : "min(-37vw, -260px)" };
}

/** The paper fades toward the clipping, so the photo reads on the far side. */
export function fadeFor(side: OpenerScene["side"], paper: string): string {
  if (side === "left") return `linear-gradient(90deg, ${paper} 0%, ${paper}00 55%)`;
  if (side === "right") return `linear-gradient(270deg, ${paper} 0%, ${paper}00 55%)`;
  return `linear-gradient(0deg, ${paper}cc 0%, ${paper}00 45%)`;
}

export function ArticleOpener({ scene, credit }: { scene: OpenerScene; credit: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [moving, setMoving] = useState(false);
  const p = PALETTES[scene.palette];

  useEffect(() => setMoving(canMove()), []);

  // 0 while the picture fills the top of the window, 1 once it has scrolled away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const zero = useMotionValue(0);
  const prog = moving ? scrollYProgress : zero;
  const photoY = useTransform(prog, [0, 1], ["0%", "16%"]);
  const shapeY = useTransform(prog, [0, 1], ["0%", "-6%"]);
  const cutY = useTransform(prog, [0, 1], ["0%", "-22%"]);
  const cut2Y = useTransform(prog, [0, 1], ["0%", "-34%"]);
  const cutRot = useTransform(prog, [0, 1], [0, scene.side === "right" ? 3 : -3]);
  const tagY = useTransform(prog, [0, 1], ["0%", "-140%"]);

  // The lean toward the mouse, only where there is a mouse. It sits on its
  // own wrapper inside each scrolling layer, so the two never fight over y.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const photoX = useTransform(sx, (v) => v * -10);
  const photoLy = useTransform(sy, (v) => v * -6);
  const shapeX = useTransform(sx, (v) => v * 8);
  const shapeLy = useTransform(sy, (v) => v * 5);
  const cutX = useTransform(sx, (v) => v * 18);
  const cutLy = useTransform(sy, (v) => v * 8);
  const cut2X = useTransform(sx, (v) => v * 26);
  const cut2Ly = useTransform(sy, (v) => v * 12);
  const lang = useLang();

  useEffect(() => {
    if (!moving) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
      my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
    };
    const onLeave = () => { mx.set(0); my.set(0); };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [moving, mx, my]);

  const side = scene.side;
  const other = side === "left" ? "right" : "left";
  const vars = { "--o-paper": p.paper, "--o-ink": p.ink } as React.CSSProperties;

  return (
    <figure className={s.wrap} style={vars}>
      <div ref={ref} className={s.stage}>
        {scene.bg && (<motion.div className={s.layer} style={{ y: photoY }}>
          <motion.div className={s.layer} style={{ x: photoX, y: photoLy }}>
          <div className={`${s.layer} ${moving ? s.arrivePhoto : ""}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${DIR}/${scene.bg}/bg.webp`} alt="" aria-hidden="true" className={s.photo}
              style={scene.bgPos ? { objectPosition: scene.bgPos } : undefined} decoding="async" fetchPriority="high" />
          </div>
          </motion.div>
        </motion.div>)}
        <div className={s.inkLift} />
        <div className={s.dots} />
        <div className={s.fade} style={{ background: fadeFor(side, p.paper) }} />

        <motion.div className={s.shape} style={{ ...shapeBox(side, scene.shape), y: shapeY }}>
          <motion.div style={{ x: shapeX, y: shapeLy, width: "100%", height: "100%" }}>
            <div className={moving ? s.arriveShape : ""} style={{ width: "100%", height: "100%" }}>
              <Shape kind={scene.shape} color={p.accent} />
            </div>
          </motion.div>
        </motion.div>

        {scene.cut2 && (
          <motion.div className={`${s.cut2} ${s[other]}`} style={{ y: cut2Y, aspectRatio: `${scene.cut2.w} / ${scene.cut2.h}` }}>
            <motion.div style={{ x: cut2X, y: cut2Ly, height: "100%" }}>
            <div className={moving ? s.arrive2 : ""} style={{ height: "100%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`${DIR}/${scene.cut2.key}/cut.webp`} alt="" aria-hidden="true" width={scene.cut2.w} height={scene.cut2.h} decoding="async" />
            </div>
            </motion.div>
          </motion.div>
        )}

        <motion.div className={`${s.cut} ${s[side]}`} style={{ y: cutY, rotate: cutRot, aspectRatio: `${scene.cut.w} / ${scene.cut.h}`, transformOrigin: "50% 100%", ...(scene.cut.w / scene.cut.h < 0.4 ? { [side]: "14%" } : {}) }}>
          <motion.div style={{ x: cutX, y: cutLy, height: "100%" }}>
          <div className={moving ? s.arrive : ""} style={{ height: "100%" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${DIR}/${scene.cut.key}/cut.webp`} alt={scene.alt[lang]} width={scene.cut.w} height={scene.cut.h} decoding="async" fetchPriority="high" />
          </div>
          </motion.div>
        </motion.div>

        {scene.tag && (
          <motion.p className={`${s.tag} font-mono`} aria-hidden="true" style={{ y: tagY, [other]: "6%" }}>
            {scene.tag}
          </motion.p>
        )}

        <svg className={s.tear} viewBox="0 0 400 18" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" d="M0 18 V9 L14 6 L27 11 L41 7 L58 12 L72 5 L90 10 L104 8 L121 13 L137 6 L152 10 L170 7 L186 12 L203 5 L219 9 L236 7 L250 12 L268 6 L284 10 L300 8 L317 13 L333 6 L349 11 L366 7 L383 10 L400 6 V18 Z" />
        </svg>
      </div>
      <figcaption className={`${s.credit} font-mono`}>{credit}</figcaption>
    </figure>
  );
}
