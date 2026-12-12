"use client";
// app/components/reading/CountUp.tsx
//
// A big number that counts up from zero the first time it scrolls into
// view. The server renders the final value, so without JavaScript, for a
// screen reader, or when the reader asks for less motion, it is simply the
// number. Separators stay where the written value has them ("36.580",
// "58,5%", "1,291"), so it works in both languages without knowing which.
import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";

const NUM = /\d[\d.,]*\d|\d/;

/** The digits of the first number in `value`, and where its separators sit
 *  counted from the right (e.g. "36.580" → 36580, [[3, "."]]). */
function parse(value: string) {
  const m = value.match(NUM);
  if (!m || m.index === undefined) return null;
  const raw = m[0];
  const digits = raw.replace(/[^\d]/g, "");
  if (digits.length > 12) return null;
  // A bare year ("2010") is a label, not a quantity: leave it still.
  if (raw === digits && digits.length === 4 && +digits >= 1800 && +digits <= 2100) return null;
  const seps: [number, string][] = [];
  let fromRight = 0;
  for (let i = raw.length - 1; i >= 0; i--) {
    if (/\d/.test(raw[i])) fromRight++;
    else seps.push([fromRight, raw[i]]);
  }
  return { before: value.slice(0, m.index), after: value.slice(m.index + raw.length), target: Number(digits), seps };
}

function write(n: number, seps: [number, string][]) {
  // A decimal comma or point needs a leading zero ("0,5"); a thousands
  // separator does not, so keep only separators with a digit on their left.
  const decimal = seps.find(([k]) => k < 3);
  let d = String(Math.round(n));
  if (decimal && d.length <= decimal[0]) d = d.padStart(decimal[0] + 1, "0");
  let out = "";
  let fromRight = 0;
  for (let i = d.length - 1; i >= 0; i--) {
    out = d[i] + out;
    fromRight++;
    const sep = seps.find(([k]) => k === fromRight);
    if (sep && i > 0) out = sep[1] + out;
  }
  return out;
}

export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const p = parse(value);
    if (!el || !p || reduce || p.target === 0) return;
    // Already on screen when the page opened: leave it as it is.
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return;
    setShown(p.before + write(0, p.seps) + p.after);
    let stop: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        const c = animate(0, p.target, {
          duration: 1.1,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: (v) => setShown(p.before + write(v, p.seps) + p.after),
          onComplete: () => setShown(value),
        });
        stop = () => c.stop();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop?.();
      setShown(value);
    };
  }, [value, reduce]);

  return (
    <p ref={ref} className={className} aria-label={value}>
      <span aria-hidden="true">{shown}</span>
    </p>
  );
}
