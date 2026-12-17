// app/components/TailMark.tsx
//
// The whale-tail logo, moving. Two uses:
//
//   <TailMark />          the homepage header: the still logo, which every few
//                         seconds flicks, sinks and comes back up (tail-wave).
//   <TailMark loop />     the loading state: the same motion with no rest.
//
// The frames are one strip, public/logo-tail-frames.webp, cut from the stamp
// itself (scripts/brand/tail-frames.py); globals.css, "The tail in motion",
// steps through it. The header starts as the plain logo and only switches to
// the strip once the strip has loaded, so the logo never blinks out while the
// file is on its way, and a visitor who asked for less motion never downloads
// it at all. The loader uses the strip straight away: it is only on screen
// while a page is being fetched, and the homepage has usually cached it.
"use client";

import { useEffect, useState } from "react";

export const TAIL_FRAMES = "/logo-tail-frames.webp";

export function TailMark({ className = "", loop = false }: { className?: string; loop?: boolean }) {
  const [ready, setReady] = useState(loop);

  useEffect(() => {
    if (loop) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let live = true;
    const img = new Image();
    img.src = TAIL_FRAMES;
    img.decode().then(() => live && setReady(true), () => {});
    return () => {
      live = false;
    };
  }, [loop]);

  return (
    <span aria-hidden="true" className={`tail-mark ${className}`}>
      <span className="tail-mark-ink" data-moving={ready ? (loop ? "loop" : "") : undefined} />
    </span>
  );
}
