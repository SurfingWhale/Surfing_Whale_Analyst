// app/studio/Studio.tsx
// One door, five rooms. Every room shares one Google sign-in, one cookie and
// one shell — two ways in for one person is two ways in to lose.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Editor as DarkroomEditor } from "@/app/darkroom/Composer";
import { SignIn } from "./SignIn";
import { signOutOfFirebase } from "./firebase";
import { Writer } from "./Writer";
import { ProjectWriter } from "./ProjectWriter";
import { CopyEditor } from "./CopyEditor";
import { Notes } from "./Notes";
import { Access } from "./Access";
import { Photos } from "./Photos";
import { ROOMS, ROOM_ORDER, type Room } from "./ui";

// Rooms that hold work in progress — a half-written post, an essay being
// arranged, a batch still uploading — stay mounted once opened, so stepping
// out to approve a note does not throw the work away. Notes and Access hold
// nothing of the owner's, so they load fresh each time they are opened.
const KEPT: Room[] = ["write", "projects", "copy", "darkroom", "photos"];

export function Studio({ start = "write" }: { start?: Room }) {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [ready, setReady] = useState(false);
  const [notion, setNotion] = useState(true);
  const [storage, setStorage] = useState(true);
  const [room, setRoom] = useState<Room>(start);
  const [opened, setOpened] = useState<Room[]>([start]);
  const [menu, setMenu] = useState(false);

  // Test mode (./test/testMode.ts) answers the studio's calls with sample
  // content. The flag is "" in every hosted build, so this branch and its
  // import are dropped from the live bundle.
  const [test, setTest] = useState(false);

  useEffect(() => {
    const ready: Promise<boolean> =
      process.env.STUDIO_TEST
        ? import("./test/testMode").then((m) => m.installTestMode())
        : Promise.resolve(false);
    ready
      .then((on) => {
        setTest(on);
        return fetch("/api/darkroom/session");
      })
      .then((r) => r.json())
      .then((d) => {
        setUnlocked(Boolean(d.unlocked));
        setReady(Boolean(d.configured));
        setNotion(Boolean(d.notion));
        setStorage(Boolean(d.storage));
      })
      .catch(() => setUnlocked(false));
  }, []);

  // Both halves: the studio's cookie, and the Google session on this device —
  // otherwise the door would open itself again on the next visit.
  const signOut = async () => {
    await fetch("/api/darkroom/session", { method: "DELETE" }).catch(() => {});
    await signOutOfFirebase().catch(() => {});
    setUnlocked(false);
  };

  // Escape closes the phone menu.
  useEffect(() => {
    if (!menu) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setMenu(false); };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [menu]);

  const go = (r: Room) => {
    setRoom(r);
    window.scrollTo({ top: 0 });
    setOpened((o) => (o.includes(r) ? o : [...o, r]));
  };

  if (unlocked === null) {
    return (
      <Door>
        <p className="text-[13px] leading-[2] text-fg-muted">Checking…</p>
      </Door>
    );
  }
  if (!unlocked) {
    return (
      <Door>
        <SignIn configured={ready} notion={notion} storage={storage} onIn={() => setUnlocked(true)} />
      </Door>
    );
  }

  const kept = (r: Room) => KEPT.includes(r) && opened.includes(r);

  return (
    <main className="min-h-screen bg-bg text-fg">
      {/* One quiet bar (17 Dec 2026): the rooms sit in it, so the writing
          starts right under it. On a computer the rooms are plain words in
          the bar; on a phone they fold into one menu with the site link and
          Sign out, so the bar holds the room's name and nothing else. */}
      <header className="sticky top-0 z-30 bg-bg border-b border-border">
        <div className="mx-auto max-w-[1080px] px-6 h-12 flex items-center gap-3">
          <h1 className="text-[13px] leading-[1.5] font-medium text-fg flex items-center gap-2 shrink-0">
            <span className="hidden lg:inline">Studio</span>
            <button
              type="button"
              onClick={() => setMenu((m) => !m)}
              aria-expanded={menu}
              aria-controls="studio-menu"
              className="lg:hidden -ml-3 h-11 px-3 inline-flex items-center gap-2 rounded-lg hover:bg-bg-muted transition-colors duration-200"
            >
              <svg viewBox="0 0 16 16" className="w-4 h-4 stroke-current stroke-[1.5] [stroke-linecap:round]" fill="none" aria-hidden="true">
                {menu ? <path d="M4 4l8 8M12 4l-8 8" /> : <path d="M2.5 4.5h11M2.5 8h11M2.5 11.5h11" />}
              </svg>
              <span>Studio <span className="text-fg-muted font-normal">· {ROOMS[room].label}</span></span>
            </button>
            {process.env.STUDIO_TEST && test && (
              <span className="px-2 py-0.5 rounded-md bg-bg-muted text-[11px] font-medium text-fg-body whitespace-nowrap"
                title="Sample content in this tab only. Nothing is saved to the site.">
                Test<span className="hidden sm:inline"> mode · nothing saved</span>
              </span>
            )}
          </h1>
          <nav aria-label="Rooms" className="hidden lg:block min-w-0 ml-4">
            <ul className="flex items-center gap-1">
              {ROOM_ORDER.map((r) => (
                <li key={r}>
                  <button
                    type="button"
                    onClick={() => go(r)}
                    aria-current={room === r ? "page" : undefined}
                    className={`relative h-12 px-2.5 text-[13px] whitespace-nowrap transition-colors duration-200 after:absolute after:inset-x-2.5 after:bottom-0 after:h-px after:transition-colors ${
                      room === r ? "text-fg font-medium after:bg-fg" : "text-fg-muted hover:text-fg after:bg-transparent"
                    }`}
                  >
                    {ROOMS[r].label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden lg:flex items-center -mr-3 ml-auto shrink-0 whitespace-nowrap">
            <Link
              href="/"
              target="_blank"
              rel="noopener"
              className="h-11 px-3 inline-flex items-center rounded-lg text-[13px] text-fg-muted hover:text-fg transition-colors duration-200"
            >
              View site <span aria-hidden="true" className="ml-1">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </Link>
            <button
              type="button"
              onClick={signOut}
              className="h-11 px-3 inline-flex items-center rounded-lg text-[13px] text-fg-muted hover:text-fg transition-colors duration-200"
            >
              Sign out
            </button>
          </div>
        </div>
        {menu && (
          <>
            <button type="button" aria-label="Close the menu" onClick={() => setMenu(false)}
              className="lg:hidden fixed inset-0 top-12 z-0 bg-black/20 cursor-default" />
            <div id="studio-menu" className="lg:hidden absolute inset-x-0 top-full z-10 border-b border-border bg-bg shadow-[0_12px_24px_-16px_rgba(0,0,0,0.35)]">
              <nav aria-label="Rooms" className="mx-auto max-w-[1080px] px-3 py-2">
                <ul className="grid grid-cols-2 gap-1">
                  {ROOM_ORDER.map((r) => (
                    <li key={r}>
                      <button
                        type="button"
                        onClick={() => { go(r); setMenu(false); }}
                        aria-current={room === r ? "page" : undefined}
                        className={`w-full min-h-12 px-3 rounded-lg text-left text-[15px] transition-colors duration-200 ${
                          room === r ? "bg-bg-muted text-fg font-medium" : "text-fg-body hover:bg-bg-subtle"
                        }`}
                      >
                        {ROOMS[r].label}
                      </button>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 pt-2 border-t border-border flex items-center justify-between">
                  <Link href="/" target="_blank" rel="noopener"
                    className="min-h-11 px-3 inline-flex items-center text-[14px] text-fg-body hover:text-fg">
                    View site <span aria-hidden="true" className="ml-1">↗</span>
                  </Link>
                  <button type="button" onClick={signOut}
                    className="min-h-11 px-3 inline-flex items-center text-[14px] text-fg-body hover:text-fg">
                    Sign out
                  </button>
                </div>
              </nav>
            </div>
          </>
        )}
      </header>

      {/* No bottom padding here: the editors end on their action bar, which
          has to sit on the bottom edge once the page is scrolled to its end.
          The rooms without one pad themselves. */}
      <div className="mx-auto max-w-[1080px] px-6">
        <div className="pt-5 lg:pt-8">
          {kept("write") && (
            <div hidden={room !== "write"}>
              <Writer />
            </div>
          )}
          {kept("projects") && (
            <div hidden={room !== "projects"}>
              <ProjectWriter />
            </div>
          )}
          {kept("copy") && (
            <div hidden={room !== "copy"} className="pb-16">
              <CopyEditor />
            </div>
          )}
          {kept("darkroom") && (
            <div hidden={room !== "darkroom"}>
              <DarkroomEditor />
            </div>
          )}
          {kept("photos") && (
            <div hidden={room !== "photos"} className="pb-16">
              <Photos />
            </div>
          )}
          {room === "notes" && (
            <div className="pb-16">
              <Notes />
            </div>
          )}
          {room === "access" && (
            <div className="pb-16">
              <Access />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

/**
 * The narrow column the sign-in sits in, before there is a studio to show.
 *
 * It carries a way home. Checking and signed out were dead ends: on a phone
 * opened from the home screen there is no browser chrome to fall back on, so
 * someone who triggered the entry gesture by accident was stuck on a sign-in
 * screen with nothing to press. Same tab, not a new one — there is no work
 * here to protect.
 */
function Door({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-bg text-fg">
      <header className="sticky top-0 z-20 bg-bg border-b border-border">
        <div className="mx-auto max-w-[1080px] px-6 h-12 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="group -ml-3 h-11 px-3 inline-flex items-center gap-2 rounded-lg text-[13px] font-medium tracking-[-0.02em] whitespace-nowrap text-fg-body hover:text-fg transition-colors duration-200"
          >
            <svg
              viewBox="0 0 12 12"
              aria-hidden="true"
              className="w-3 h-3 fill-none stroke-current stroke-[1.6] [stroke-linecap:round] [stroke-linejoin:round] transition-transform duration-200 group-hover:-translate-x-0.5"
            >
              <path d="M10 6H2M5.5 2.5L2 6l3.5 3.5" />
            </svg>
            Surfing Whale
          </Link>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-fg-label">
            Studio
          </span>
        </div>
      </header>
      <div className="container mx-auto px-6 py-12 max-w-[420px]">
        <h1 className="sr-only">Studio</h1>
        {children}
      </div>
    </main>
  );
}
