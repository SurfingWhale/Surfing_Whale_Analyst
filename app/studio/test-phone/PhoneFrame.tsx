// app/studio/test-phone/PhoneFrame.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { testModeOn } from "../test/gate";

type Wide = { what: string; right: number };

/** Elements in the studio that reach past the phone's right edge, outside
 *  a row that is meant to scroll sideways. The frame and the studio share
 *  an origin, so the frame can read the studio's page. */
function sticksOut(doc: Document): Wide[] {
  const edge = doc.documentElement.clientWidth;
  const found: { el: HTMLElement; w: Wide }[] = [];
  doc.querySelectorAll<HTMLElement>("body *").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.right <= edge + 1) return;
    for (let p = el.parentElement; p && p !== doc.body; p = p.parentElement) {
      const x = getComputedStyle(p).overflowX;
      if (x === "auto" || x === "scroll" || x === "hidden") return;
    }
    const name = el.getAttribute("aria-label") || el.textContent?.trim().slice(0, 50) || "";
    found.push({ el, w: { what: `${el.tagName.toLowerCase()}.${el.className.toString().slice(0, 60)} · ${name}`, right: Math.round(r.right) } });
  });
  // Keep the innermost: a parent is left out when a child of it is listed.
  return found
    .filter((f) => !found.some((g) => g !== f && f.el.contains(g.el)))
    .slice(0, 30)
    .map((f) => f.w);
}

/** The studio at 390 by 844, an iPhone's screen, inside a computer's page.
 *  ?tall makes the frame as tall as the studio, for a whole-page picture. */
export function PhoneFrame() {
  const [on, setOn] = useState<boolean | null>(null);
  const [tall, setTall] = useState(false);
  const [wide, setWide] = useState<Wide[] | null>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    setOn(testModeOn());
    setTall(new URLSearchParams(window.location.search).has("tall"));
  }, []);

  useEffect(() => {
    if (!tall) return;
    const id = window.setInterval(() => {
      const f = frame.current;
      const body = f?.contentDocument?.body;
      if (f && body) f.height = String(Math.max(844, body.scrollHeight));
    }, 500);
    return () => window.clearInterval(id);
  }, [tall]);

  if (on === null) return null;
  if (!on) {
    return (
      <main className="min-h-screen grid place-items-center p-6 text-[13px] text-fg-muted">
        Test mode is not on for this address. Add ?test to the address on a preview, or start a local build with
        STUDIO_TEST=1.
      </main>
    );
  }
  const check = () => {
    const doc = frame.current?.contentDocument;
    if (doc) setWide(sticksOut(doc));
  };
  return (
    <main className="min-h-screen bg-bg-muted flex flex-col items-center gap-4 p-6">
      <div className="flex items-center gap-3 text-[13px]">
        <button type="button" onClick={check} className="h-9 px-3 rounded-lg border border-border bg-bg">
          Find what sticks out
        </button>
        {wide && (
          <span role="status" className="text-fg-body">
            {wide.length ? `${wide.length} past the edge` : "Nothing past the edge"}
          </span>
        )}
      </div>
      {wide && wide.length > 0 && (
        <ul className="max-w-[760px] text-[12px] font-mono text-fg-body space-y-1 break-all">
          {wide.map((w, i) => (
            <li key={i}>
              {w.right}px · {w.what}
            </li>
          ))}
        </ul>
      )}
      <iframe
        ref={frame}
        src="/studio?test"
        title="Studio at phone width"
        width={390}
        height={844}
        className="rounded-[28px] border border-border bg-bg shadow-sm"
      />
    </main>
  );
}
