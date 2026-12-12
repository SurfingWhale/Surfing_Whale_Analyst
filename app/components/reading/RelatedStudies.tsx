// app/components/reading/RelatedStudies.tsx
// Three more studies at the end of one, so a reader who got to the bottom
// has somewhere to go that is not the back button. Pictures are small
// copies (thumb), loaded lazily: this sits at the very end of a long page.
import Link from "next/link";
import { thumb } from "@/app/lib/thumb";

export interface RelatedCard {
  href: string;
  title: string;
  line: string;
  image?: string;
}

export function RelatedStudies({ heading, cards }: { heading: string; cards: RelatedCard[] }) {
  if (cards.length === 0) return null;
  return (
    <section className="frame mt-20 pt-10 border-t border-border">
      <h2 className="text-[22px] sm:text-[28px] font-medium tracking-[-0.035em] leading-[1.1] text-fg">{heading}</h2>
      <ul className="mt-6 grid gap-5 sm:grid-cols-3">
        {cards.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="group grid grid-cols-[96px_1fr] sm:grid-cols-1 gap-4 no-underline">
              <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-bg-muted">
                {c.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={thumb(c.image, 384)}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div>
                <p className="text-[15px] sm:text-[17px] font-medium leading-[1.3] tracking-[-0.015em] text-fg text-balance group-hover:underline underline-offset-[3px] decoration-border-strong">
                  {c.title}
                </p>
                {c.line && <p className="mt-1.5 text-[12px] leading-[1.5] text-fg-muted line-clamp-2">{c.line}</p>}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
