// app/components/opener/StudyOpener.tsx
//
// The opening picture for a study page, looked up by its slug. Renders
// nothing for a study that has no picture of its own subject.
//
// PRD V3 (17 Dec 2026): one still photograph with its credit, nothing that
// moves. The layered, scrolling version (ArticleOpener.tsx) is kept in the
// repo but no page uses it.
import { Tx } from "@/app/components/Lang";
import { openerFor } from "@/app/lib/openers";
import { UNKNOWN, type OpenerCredit } from "@/app/lib/openers/types";

function licence(l: string, lang: "en" | "id"): string {
  if (lang === "id" && /^public domain$/i.test(l)) return "domain publik";
  return /^public domain$/i.test(l) ? "public domain" : l;
}

function who(author: string, lang: "en" | "id"): string {
  if (author === UNKNOWN) return lang === "id" ? "fotografer tak dikenal" : "unknown photographer";
  return author;
}

function Line({ credits, lang }: { credits: OpenerCredit[]; lang: "en" | "id" }) {
  const lead = lang === "id" ? "Foto" : credits.length > 1 ? "Photos" : "Photo";
  return (
    <>
      {lead}:{" "}
      {credits.map((c, i) => (
        <span key={c.source}>
          {i > 0 && "; "}
          <a href={c.source} target="_blank" rel="noopener noreferrer">
            {who(c.author, lang)}
            {c.year ? `, ${c.year}` : ""}
          </a>{" "}
          ({licence(c.license, lang)})
        </span>
      ))}
      {lang === "id" ? ", lewat Wikimedia Commons." : ", via Wikimedia Commons."}
    </>
  );
}

/** Pixel size of each bg.webp, so the box is reserved before it loads. */
const SIZE: Record<string, [number, number]> = {
  "titanic-collapsible": [1330, 903], dorando: [880, 756], dickkerr: [916, 546],
  menchik: [1188, 952], coffee: [1172, 859],
};

export function StudyOpener({ slug }: { slug: string }) {
  const scene = openerFor(slug);
  if (!scene) return null;
  const key = scene.bg ?? scene.cut.key;
  const file = scene.bg ? "bg.webp" : "cut.webp";
  const [w, h] = scene.bg ? SIZE[key] ?? [1200, 860] : [scene.cut.w, scene.cut.h];
  return (
    <figure className="frame mb-12">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/work/openers/${key}/${file}`}
        alt={scene.alt.en}
        width={w}
        height={h}
        decoding="async"
        fetchPriority="high"
        className="block w-full h-auto max-h-[70svh] object-cover rounded-md border border-border bg-bg-muted"
        style={scene.bgPos ? { objectPosition: scene.bgPos } : undefined}
      />
      <figcaption className="mt-2 text-[12px] leading-[1.6] text-fg-muted">
        <Tx en={<Line credits={scene.credits} lang="en" />} id={<Line credits={scene.credits} lang="id" />} />
      </figcaption>
    </figure>
  );
}
