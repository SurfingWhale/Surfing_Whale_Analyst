"use client";
// app/components/reading/SceneZoom.tsx
//
// The living isometric scenes are small on a phone: a stadium of 300 people
// in a 340px column. So the scene itself is a button. It lifts a little under
// the pointer, and a tap opens it full screen, where it can be pinched or
// wheeled up to 5x, dragged around once zoomed, double tapped to jump in and
// out, and stepped through with the same Back and Next as the page. It closes
// with the ✕, Escape, the phone's Back, or a swipe down when not zoomed.
//
// The scene is drawn twice (in the page and in the dialog) from one render
// function, so both always show the same step. The dialog is portalled to the
// body because <Rise> may leave a transform on an ancestor, and a transformed
// ancestor would trap position: fixed inside the article column.
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { Lang } from "@/app/lib/ui-text";

const WORDS = {
  id: {
    open: "Buka layar penuh",
    badge: "Ketuk untuk layar penuh",
    hint: "Cubit atau ketuk dua kali untuk zoom, geser ke bawah untuk tutup",
    hintWide: "Scroll atau ketuk dua kali untuk zoom, seret untuk geser",
    close: "Tutup",
    zin: "Perbesar",
    zout: "Perkecil",
    reset: "Ukuran awal",
  },
  en: {
    open: "Open full screen",
    badge: "Tap for full screen",
    hint: "Pinch or double tap to zoom, swipe down to close",
    hintWide: "Scroll or double click to zoom, drag to pan",
    close: "Close",
    zin: "Zoom in",
    zout: "Zoom out",
    reset: "Reset zoom",
  },
};

const MAX = 5;
type View = { s: number; x: number; y: number };

export function SceneZoom({
  title,
  alt,
  lang,
  aspect,
  still,
  scene,
  controls,
  onOpenChange,
}: {
  title: string;
  alt: string;
  lang: Lang;
  /** Width over height of the scene's viewBox. */
  aspect: number;
  /** Reduced motion: no lift, no eased zoom, SMIL paused in the dialog. */
  still: boolean;
  /** Draws the scene. Called once for the page and once for the dialog. */
  scene: (where: "page" | "dialog") => React.ReactNode;
  /** Legend, step text and buttons, shown under the scene in the dialog. */
  controls: React.ReactNode;
  onOpenChange?: (open: boolean) => void;
}) {
  const t = WORDS[lang];
  const [open, setOpen] = useState(false);
  const change = useRef(onOpenChange);
  change.current = onOpenChange;
  useEffect(() => { change.current?.(open); }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`${t.open}: ${alt}`}
        aria-haspopup="dialog"
        className="group relative block w-full overflow-hidden rounded-xl text-left cursor-zoom-in
                   focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-ink)]"
      >
        <div className={still ? "" : "transition-transform duration-500 ease-out group-hover:scale-[1.035] group-focus-visible:scale-[1.035]"}>
          {scene("page")}
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 text-[11px] text-white
                     sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100 transition-opacity"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M1 4.5V1h3.5M11 4.5V1H7.5M1 7.5V11h3.5M11 7.5V11H7.5" />
          </svg>
          {t.badge}
        </span>
      </button>
      {open && typeof document !== "undefined" &&
        createPortal(
          <Dialog title={title} alt={alt} lang={lang} aspect={aspect} still={still} controls={controls} onClose={() => setOpen(false)}>
            {scene("dialog")}
          </Dialog>,
          document.body
        )}
    </>
  );
}

function Dialog({
  title,
  alt,
  lang,
  aspect,
  still,
  controls,
  onClose,
  children,
}: {
  title: string;
  alt: string;
  lang: Lang;
  aspect: number;
  still: boolean;
  controls: React.ReactNode;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const t = WORDS[lang];
  const panel = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const exit = useRef<HTMLButtonElement>(null);
  const close = useRef(onClose);
  close.current = onClose;
  const popping = useRef(false);

  const [view, setView] = useState<View>({ s: 1, x: 0, y: 0 });
  const viewRef = useRef(view);
  viewRef.current = view;
  const [ease, setEase] = useState(false);
  const [drop, setDrop] = useState(0);
  const [touchy, setTouchy] = useState(false);

  // Back closes the scene instead of leaving the page (same pattern as the
  // photo viewer: only an entry we pushed is ever popped).
  useEffect(() => {
    history.pushState({ sceneZoom: true }, "");
    const onPop = () => { popping.current = true; close.current(); };
    window.addEventListener("popstate", onPop);
    return () => {
      window.removeEventListener("popstate", onPop);
      if (popping.current) popping.current = false;
      else if (history.state?.sceneZoom) history.back();
    };
  }, []);

  // Scroll lock, focus in and back out.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    exit.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    setTouchy(window.matchMedia("(pointer: coarse)").matches);
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  // Reduced motion: hold the scene's own SMIL still in here too.
  useEffect(() => {
    if (!still) return;
    content.current?.querySelectorAll("svg").forEach((s) => (s as SVGSVGElement).pauseAnimations?.());
  }, [still]);

  const bound = useCallback((v: View): View => {
    const el = content.current;
    const s = Math.min(MAX, Math.max(1, v.s));
    if (!el || s === 1) return { s, x: 0, y: 0 };
    const mx = ((s - 1) * el.offsetWidth) / 2;
    const my = ((s - 1) * el.offsetHeight) / 2;
    return { s, x: Math.max(-mx, Math.min(mx, v.x)), y: Math.max(-my, Math.min(my, v.y)) };
  }, []);

  // Zoom by a factor about a point given in client coordinates.
  const zoomAt = useCallback((factor: number, cx?: number, cy?: number, eased = false) => {
    const el = stage.current;
    const v = viewRef.current;
    let mx = 0, my = 0;
    if (el && cx !== undefined && cy !== undefined) {
      const r = el.getBoundingClientRect();
      mx = cx - (r.left + r.width / 2);
      my = cy - (r.top + r.height / 2);
    }
    const s = Math.min(MAX, Math.max(1, v.s * factor));
    const k = s / v.s;
    setEase(eased && !still);
    setView(bound({ s, x: mx - (mx - v.x) * k, y: my - (my - v.y) * k }));
  }, [bound, still]);

  // Keys: Escape, + and -, 0, and Tab kept inside.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { close.current(); return; }
      if (e.key === "+" || e.key === "=") { zoomAt(1.5, undefined, undefined, true); return; }
      if (e.key === "-" || e.key === "_") { zoomAt(1 / 1.5, undefined, undefined, true); return; }
      if (e.key === "0") { setEase(!still); setView({ s: 1, x: 0, y: 0 }); return; }
      if (e.key !== "Tab") return;
      const items = panel.current?.querySelectorAll<HTMLElement>('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])');
      if (!items || items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomAt, still]);

  // Wheel zoom needs a listener that may prevent the page's own scroll.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0018)), e.clientX, e.clientY);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // Pointers: two make a pinch, one pans when zoomed or swipes down to close
  // when not, two quick taps jump in or back out.
  const pts = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{ d0: number; m0: { x: number; y: number }; v0: View } | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const tap = useRef<{ t: number; x: number; y: number } | null>(null);
  const moved = useRef(0);

  const centre = () => {
    const r = stage.current!.getBoundingClientRect();
    return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 };
  };

  const onDown = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    setEase(false);
    if (pts.current.size === 1) { last.current = { x: e.clientX, y: e.clientY }; moved.current = 0; }
    if (pts.current.size === 2) {
      const [a, b] = [...pts.current.values()];
      const { cx, cy } = centre();
      gesture.current = {
        d0: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        m0: { x: (a.x + b.x) / 2 - cx, y: (a.y + b.y) / 2 - cy },
        v0: viewRef.current,
      };
      setDrop(0);
    }
  };

  const onMove = (e: React.PointerEvent) => {
    if (!pts.current.has(e.pointerId)) return;
    pts.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pts.current.size >= 2 && gesture.current) {
      const [a, b] = [...pts.current.values()];
      const { cx, cy } = centre();
      const g = gesture.current;
      const s = Math.min(MAX, Math.max(1, (g.v0.s * Math.hypot(a.x - b.x, a.y - b.y)) / g.d0));
      const m = { x: (a.x + b.x) / 2 - cx, y: (a.y + b.y) / 2 - cy };
      const k = s / g.v0.s;
      setView(bound({ s, x: m.x - (g.m0.x - g.v0.x) * k, y: m.y - (g.m0.y - g.v0.y) * k }));
      moved.current += 10;
      return;
    }
    const l = last.current;
    if (!l) return;
    const dx = e.clientX - l.x;
    const dy = e.clientY - l.y;
    last.current = { x: e.clientX, y: e.clientY };
    moved.current += Math.abs(dx) + Math.abs(dy);
    const v = viewRef.current;
    if (v.s > 1.01) setView(bound({ s: v.s, x: v.x + dx, y: v.y + dy }));
    else if (e.pointerType !== "mouse") setDrop((d) => Math.max(0, d + dy));
  };

  const onUp = (e: React.PointerEvent) => {
    pts.current.delete(e.pointerId);
    if (pts.current.size < 2) gesture.current = null;
    if (pts.current.size === 1) {
      const [p] = [...pts.current.values()];
      last.current = { x: p.x, y: p.y };
      return;
    }
    last.current = null;
    if (drop > 110) { close.current(); return; }
    setDrop(0);
    // Double tap (touch; a mouse gets onDoubleClick).
    if (e.pointerType !== "mouse" && moved.current < 12) {
      const now = Date.now();
      const p = tap.current;
      if (p && now - p.t < 320 && Math.hypot(p.x - e.clientX, p.y - e.clientY) < 30) {
        tap.current = null;
        toggle(e.clientX, e.clientY);
      } else tap.current = { t: now, x: e.clientX, y: e.clientY };
    }
  };

  const toggle = (cx: number, cy: number) => {
    const v = viewRef.current;
    if (v.s > 1.2) { setEase(!still); setView({ s: 1, x: 0, y: 0 }); }
    else zoomAt(2.6 / v.s, cx, cy, true);
  };

  const zoomed = view.s > 1.01;
  const pct = Math.round(view.s * 100);
  const fade = Math.max(0.35, 1 - drop / 400);

  return (
    <div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[100] flex flex-col text-white"
      style={{ background: `rgba(12,12,14,${0.94 * fade})` }}
    >
      <div className="flex items-start gap-3 px-4 pt-[max(12px,env(safe-area-inset-top))] pb-2" style={{ opacity: fade }}>
        <div className="min-w-0 flex-1">
          <p className="text-[15px] sm:text-[17px] font-medium leading-[1.3] text-balance">{title}</p>
          <p className="mt-1 text-[12px] text-white/60">{touchy ? t.hint : t.hintWide}</p>
        </div>
        <button
          ref={exit}
          type="button"
          onClick={() => close.current()}
          aria-label={t.close}
          className="shrink-0 grid h-11 w-11 place-items-center rounded-full border border-white/30 text-[18px] leading-none hover:bg-white/10"
        >
          ✕
        </button>
      </div>

      <div
        ref={stage}
        className={`relative flex-1 min-h-0 overflow-hidden flex items-center justify-center select-none [touch-action:none] ${zoomed ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        onDoubleClick={(e) => toggle(e.clientX, e.clientY)}
        role="img"
        aria-label={alt}
      >
        <div
          ref={content}
          className="rounded-xl overflow-hidden shadow-2xl"
          style={{
            width: `min(calc(100vw - 16px), calc((100dvh - 290px) * ${aspect}), 1100px)`,
            transform: `translate(${view.x}px, ${view.y + drop}px) scale(${view.s})`,
            transition: ease ? "transform .28s cubic-bezier(.22,.8,.2,1)" : "none",
            willChange: "transform",
          }}
        >
          {children}
        </div>
        <div className="absolute right-3 bottom-3 flex items-center gap-1 rounded-full bg-black/55 p-1 backdrop-blur-sm" onPointerDown={(e) => e.stopPropagation()}>
          <button type="button" onClick={() => zoomAt(1 / 1.5, undefined, undefined, true)} disabled={!zoomed} aria-label={t.zout}
            className="grid h-9 w-9 place-items-center rounded-full text-[20px] leading-none hover:bg-white/15 disabled:opacity-35">−</button>
          <button type="button" onClick={() => { setEase(!still); setView({ s: 1, x: 0, y: 0 }); }} disabled={!zoomed} aria-label={t.reset}
            className="min-w-[46px] h-9 rounded-full px-2 text-[12px] tabular-nums hover:bg-white/15 disabled:opacity-60">{pct}%</button>
          <button type="button" onClick={() => zoomAt(1.5, undefined, undefined, true)} disabled={view.s >= MAX} aria-label={t.zin}
            className="grid h-9 w-9 place-items-center rounded-full text-[20px] leading-none hover:bg-white/15 disabled:opacity-35">+</button>
        </div>
      </div>

      <div className="rounded-t-2xl bg-[var(--bg)] text-fg px-4 pt-3 pb-[max(14px,env(safe-area-inset-bottom))] sm:px-6" style={{ opacity: fade }}>
        <div className="mx-auto max-w-[720px]">{controls}</div>
      </div>
    </div>
  );
}
