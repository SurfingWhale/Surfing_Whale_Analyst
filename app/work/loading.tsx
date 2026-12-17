// app/work/loading.tsx
//
// What shows while a project page is being fetched: the whale-tail logo going
// through its stop-motion loop (TailMark loop), on the page's own paper. The
// studio-written studies under /work/p are rendered per request, so this is
// on screen for as long as that takes; the hand-written ones are usually
// prefetched and skip it. Screen readers get one word, not the drawing.
import { TailMark } from "@/app/components/TailMark";

export default function Loading() {
  return (
    <main className="min-h-[100svh] bg-bg flex items-center justify-center" role="status">
      <TailMark loop className="h-16 sm:h-20 text-[var(--brand-ink)]" />
      <span className="sr-only">Loading</span>
    </main>
  );
}
