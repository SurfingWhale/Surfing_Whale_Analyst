// app/components/opener/StudyOpener.tsx
//
// The opening picture for a study page, looked up by its slug. Renders
// nothing for a study that has no picture yet. The credit line is written
// here, on the server, in both languages; the picture itself is the client
// component in ArticleOpener.tsx.
import { Tx } from "@/app/components/Lang";
import { openerFor } from "@/app/lib/openers";
import { UNKNOWN, type OpenerCredit } from "@/app/lib/openers/types";
import { ArticleOpener } from "./ArticleOpener";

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

export function StudyOpener({ slug }: { slug: string }) {
  const scene = openerFor(slug);
  if (!scene) return null;
  return (
    <ArticleOpener
      scene={scene}
      credit={<Tx en={<Line credits={scene.credits} lang="en" />} id={<Line credits={scene.credits} lang="id" />} />}
    />
  );
}
