// app/components/HelloSticker.tsx
//
// A small die-cut sticker in the bottom-right corner: the whale tail with a
// "hello!" tag stuck on it, tilted, like something pressed onto the page by
// hand. Tapping it takes the reader down to the guest notes and opens the
// write-a-note card there. It does not replace that card or the floating
// VisitorCard; it only points at them.
//
// When it shows:
//  - only once the reader has scrolled past the greeting to the name, so the
//    first screen stays the greeting alone;
//  - not while the guest notes (or anything after them) are on screen — the
//    real card is right there, and a sticker pointing at it is noise;
//  - not while the VisitorCard is up, since both live in this corner;
//  - not again in this tab once it has been closed or tapped.
//
// Under reduced motion it fades in and out and nothing loops.
"use client";

import { useEffect, useState } from "react";
import { TailMark } from "./TailMark";

const KEY = "sw-hello-sticker";

/** Fired on window; GuestNotesSection opens its card when it hears it. */
export const OPEN_GUEST_BOOK = "sw:open-guest-book";
/** Fired on window by VisitorCard with detail { up: boolean }. */
export const VISITOR_CARD_EVENT = "sw:visitor-card";

function dismissedThisVisit(): boolean {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

function rememberDismissal() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {}
}

function reducedMotion(): boolean {
  return typeof window !== "undefined" &&
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches === true;
}

export function HelloSticker() {
  // Starts dismissed so nothing flashes before sessionStorage is read.
  const [dismissed, setDismissed] = useState(true);
  const [reached, setReached] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [cardUp, setCardUp] = useState(false);

  useEffect(() => {
    setDismissed(dismissedThisVisit());
    setCardUp(!!document.querySelector(".visitor-card"));
    const onCard = (e: Event) => setCardUp(!!(e as CustomEvent<{ up: boolean }>).detail?.up);
    window.addEventListener(VISITOR_CARD_EVENT, onCard);
    return () => window.removeEventListener(VISITOR_CARD_EVENT, onCard);
  }, []);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const vh = window.innerHeight;
      const name =
        document.querySelector(".hero-card-name") ?? document.getElementById("hero");
      // Past the greeting: the name has come up into the lower part of the
      // screen (or is already above it).
      setReached(!!name && name.getBoundingClientRect().top < vh * 0.8);
      const notes = document.getElementById("guest-notes");
      setBlocked(!!notes && notes.getBoundingClientRect().top < vh);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const close = () => {
    rememberDismissal();
    setDismissed(true);
  };

  const go = () => {
    rememberDismissal();
    setDismissed(true);
    const section = document.getElementById("guest-notes");
    if (!section) return;

    let fired = false;
    const open = () => {
      if (fired) return;
      fired = true;
      window.dispatchEvent(new CustomEvent(OPEN_GUEST_BOOK));
    };

    const reduce = reducedMotion();
    const alreadyThere = Math.abs(section.getBoundingClientRect().top) < 48;
    section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    if (reduce || alreadyThere) {
      open();
      return;
    }
    // Open the card once the page has arrived, so the reader sees where the
    // guest book lives before it expands. The card locks page scroll, so
    // opening it mid-scroll would strand them halfway down.
    if ("onscrollend" in window) {
      window.addEventListener("scrollend", open, { once: true });
      setTimeout(open, 2400);
    } else {
      setTimeout(open, 1100);
    }
  };

  const show = !dismissed && reached && !blocked && !cardUp;

  return (
    <div className="hello-sticker" data-show={show ? "true" : "false"} aria-hidden={!show}>
      <button
        type="button"
        onClick={go}
        tabIndex={show ? 0 : -1}
        aria-label="Say hello: open the guest book"
        className="hello-sticker-hit"
      >
        <span className="hello-sticker-tail" aria-hidden="true">
          {/* The header's stop-motion tail: still most of the time, a flick
              every few seconds, plain logo under reduced motion. */}
          <TailMark className="hello-sticker-mark" />
        </span>
        <svg className="hello-sticker-spray" viewBox="0 0 24 30" aria-hidden="true">
          <path d="M14 3c-4 3 4 5 0 8s4 5 0 8" />
          <path d="M6 10c-3 2 3 4 0 6s3 4 0 6" />
        </svg>
        <span className="hello-sticker-tag" aria-hidden="true">hello!</span>
      </button>
      <button
        type="button"
        onClick={close}
        tabIndex={show ? 0 : -1}
        aria-label="Close the hello sticker"
        className="hello-sticker-x"
      >
        <svg viewBox="0 0 14 14" aria-hidden="true" fill="none">
          <path d="M4 4l6 6M10 4l-6 6" />
        </svg>
      </button>
    </div>
  );
}
