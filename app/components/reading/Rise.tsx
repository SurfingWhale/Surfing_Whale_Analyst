"use client";
// app/components/reading/Rise.tsx
//
// A chart, picture or quote in a study rises into place the first time the
// reader scrolls to it, and a line chart draws its lines in (globals.css:
// [data-rise], .sw-draw). Nothing is ever hidden by the server: only a block
// still below the screen once the page is running is armed, so with no
// script, with reduced motion, or for whatever is already in view, the
// block is simply there. One IntersectionObserver per block, dropped as
// soon as it has fired.
import { useEffect, useRef, useState } from "react";

export function Rise({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"out" | "in" | undefined>(undefined);
  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (node.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    setState("out");
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        setState("in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} data-rise={state} className={className}>
      {children}
    </div>
  );
}
