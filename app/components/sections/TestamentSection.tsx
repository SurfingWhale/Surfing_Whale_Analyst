// app/components/sections/TestamentSection.tsx
// One line of the testament and the way in. Outside both halves of the home
// page on purpose: it is about the photographs and the data work alike, so it
// shows whichever half the reader is in.
import Link from "next/link";
import { SectionLabel } from "@/app/components/SectionLabel";
import { TESTAMENT } from "@/app/data/testament";
import { InkText } from "@/app/components/InkText";

export function TestamentSection({ note = "Why this site exists.", pull = TESTAMENT.pull }: { note?: string; pull?: string }) {
  return (
    // On the index stage's dark, edge to edge: one line said large is the
    // moment the ark reference spends the whole width on, and this is the one
    // place on the home page that is exactly that.
    <section data-spot id="testament" className="band-dark w-full py-24 sm:py-32">
      <div data-reveal className="frame frame-split">
        <SectionLabel note={note}>Testament</SectionLabel>

        {/* The same size and measure as the hero's sentence: the other place
            on the page where one line is asked to carry the whole thing. */}
        <blockquote className="text-[30px] sm:text-[44px] min-[66rem]:text-[60px] font-medium leading-[1.06] tracking-[-0.04em] text-fg max-w-[16ch] text-balance">
          <InkText as="span" text={pull} />
        </blockquote>

        <p className="mt-10">
          <Link
            href="/testament"
            className="group inline-flex items-center gap-2 h-12 px-5 rounded-full bg-[var(--stage-accent)] text-[#101418] text-[13px] font-medium active:scale-[0.97] transition-transform duration-150"
          >
            Read the testament
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
