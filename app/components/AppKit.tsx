// app/components/AppKit.tsx
//
// The icons and drawings of one of the apps, shown on its case study. They
// are not screenshots: app/lib/appKits/*.ts holds the SVG each app's own
// component renders (generated from its repository), so they stay sharp at
// any size and weigh a few kilobytes. Server-rendered, no script.
//
// A page carries both languages (<Only>), so the same SVG can sit in the
// document twice. Ids inside an SVG (gradients, clip paths) get the language
// as a suffix, so the visible copy never points at the hidden one.
import type { Lang } from "@/app/lib/ui-text";
import type { KitIcon } from "@/app/lib/appKits/types";

const scope = (svg: string, ns: string) =>
  svg.replace(/id="([^"]+)"/g, `id="$1-${ns}"`).replace(/url\(#([^)]+)\)/g, `url(#$1-${ns})`);

/** How a set is drawn: on the app's own light surface, or in the page's ink. */
type Tone = "paper" | "ink";

export function KitArt({ svg, lang, className = "", label }: { svg: string; lang: Lang; className?: string; label?: string }) {
  return (
    <span
      className={`block [&>svg]:block [&>svg]:h-full [&>svg]:w-full ${className}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      dangerouslySetInnerHTML={{ __html: scope(svg, `${lang}k`) }}
    />
  );
}

export function KitGrid({ icons, lang, tone = "ink", size = "md", cols, className = "" }: { icons: KitIcon[]; lang: Lang; tone?: Tone; size?: "md" | "lg"; cols?: string; className?: string }) {
  const box = size === "lg" ? "h-14 w-14" : "h-10 w-10";
  return (
    <ul className={`grid gap-2 ${cols ?? (size === "lg" ? "grid-cols-3 sm:grid-cols-5" : "grid-cols-4 sm:grid-cols-6")} ${className}`}>
      {icons.map((ic) => (
        <li
          key={ic.key}
          className={`kit-tile flex flex-col items-center gap-2 rounded-2xl px-1 py-3 text-center ${
            tone === "paper" ? "bg-white text-[#0A2A3B] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]" : "bg-[var(--bg-subtle)] text-fg"
          }`}
        >
          <KitArt svg={ic.svg} lang={lang} className={box} />
          <span className={`text-[11px] leading-[1.3] ${tone === "paper" ? "text-[#3b4a52]" : "text-fg-muted"}`}>{ic.label[lang]}</span>
        </li>
      ))}
    </ul>
  );
}

/** A titled block: a short lede, the drawings, and where they came from. */
export function AppKit({ title, lede, source, children }: { title: string; lede?: string; source: string; children: React.ReactNode }) {
  return (
    <figure className="my-8">
      <style>{`
        .kit-tile { transition: transform .18s cubic-bezier(.2,0,0,1); }
        @media (hover: hover) { .kit-tile:hover { transform: translateY(-2px); } }
        @media (prefers-reduced-motion: reduce) { .kit-tile { transition: none; } .kit-tile:hover { transform: none; } }
      `}</style>
      <h3 className="text-[17px] font-medium leading-[1.3] text-fg">{title}</h3>
      {lede && <p className="mt-1 text-[14px] leading-[1.55] text-fg-muted">{lede}</p>}
      <div className="mt-4 space-y-4">{children}</div>
      <figcaption className="mt-3 text-[11px] leading-[1.7] text-fg-muted">{source}</figcaption>
    </figure>
  );
}
