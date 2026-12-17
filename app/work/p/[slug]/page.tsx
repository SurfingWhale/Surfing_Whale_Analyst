// app/work/p/[slug]/page.tsx
//
// A case study written in /studio → Projects. It used to be a Notion row read
// through a four-part gate; now it is a row in surfingwhale_projects with one
// switch, published or not, and it is laid out like the hand-written studies:
// CaseHeader first, then the opening, then a numbered section per heading.
//
// The access gate still applies. With it on, a visitor who has not been
// approved gets the header and the opening section, and the rest stays on the
// server rather than being sent and hidden.
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { NextProject, ProjectHero } from "@/app/components/ProjectHero";
import { ProjectBody, sectionLinks, split } from "@/app/components/ProjectBody";
import { Summary } from "@/app/components/reading/Summary";
import { ReadingProgress } from "@/app/components/reading/ReadingProgress";
import { RelatedStudies, type RelatedCard } from "@/app/components/reading/RelatedStudies";
import { readingFor } from "@/app/lib/reading/extras";
import { READING_WORDS, datasetOf, firstSentence, keyPoints, readingMinutes } from "@/app/lib/reading/summary";
import { ReadBlock, ReadNav, ReadPage } from "@/app/components/Read";
import { ShareRow } from "@/app/components/ShareRow";
import { MadeBox } from "@/app/components/reading/MadeBox";
import { madeNote } from "@/app/lib/authoring";
import { AccessProvider } from "@/app/components/AccessGate";
import { ReadMoreGate } from "@/app/components/ReadMoreGate";
import { JsonLd, articleGraph, breadcrumbs } from "@/app/lib/schema";
import { SITE } from "@/app/lib/site";
import { gateEnabled, isReader } from "@/app/lib/accessSession";
import { SUPERSEDED, cardHref, getProject, isPublicData, listProjects, publicBlocks, readTranslations, type ProjectMeta } from "@/app/lib/projects";
import { Only } from "@/app/components/Lang";
import type { Lang } from "@/app/lib/ui-text";
import { guessWrittenLang } from "@/app/lib/projects";
import { WritingLangNote } from "@/app/components/WritingLangNote";
import { StudyOpener } from "@/app/components/opener/StudyOpener";
import { preparedTranslationFor, preparedVersionFor } from "@/app/lib/projectTranslations";

// Rendered per request. With the access gate on, what a visitor sees depends
// on their reader cookie, and a page cached at build or by revalidation
// cannot read one: Next refuses with DYNAMIC_SERVER_USAGE and the page fails
// with a server error. That stayed hidden while every published project
// pointed at a hand-written page (href) and redirected before the gate; the
// first studio-written study to publish without one hit it.
export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

/**
 * Where this address really lives, if not here. A project whose card still
 * points at a hand-written page (href) goes there — its words are being
 * rewritten in the studio and are not the published version yet. An old
 * Notion address goes to the page that replaced it, unless a published
 * project written here has taken the address over.
 */
function elsewhere(slug: string, project: Awaited<ReturnType<typeof getProject>>): string | null {
  if (project?.published && project.href) return project.href;
  if (project?.published) return null;
  return SUPERSEDED[slug] ?? null;
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  // A superseded address has no project of its own any more, so this would
  // otherwise title the redirect "Not found".
  const project = await getProject(slug, { published: true });
  const away = elsewhere(slug, project);
  if (away) return { alternates: { canonical: away } };
  if (!project || !project.published) return { title: "Not found — Surfing Whale" };

  // The claim is the page's own first sentence, so a link pasted into a chat
  // previews the answer rather than a slogan.
  const description = project.claim.slice(0, 200) || project.method || project.title;
  const preview = project.cover || "/og-surfing-whale.jpg";
  return {
    alternates: { canonical: `/work/p/${slug}` },
    title: `${project.title} — Surfing Whale`,
    description,
    openGraph: { title: project.title, description, type: "article", images: [{ url: preview, alt: project.title }] },
    twitter: { card: "summary_large_image", images: [preview] },
  };
}


export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  // These addresses belonged to Notion rows that have written-up pages now.
  // Links to them are in other people's chats; send them on, not to a 404.
  const project = await getProject(slug, { published: true });
  const away = elsewhere(slug, project);
  if (away) permanentRedirect(away);
  // A draft has an address but no business being readable by it.
  if (!project || !project.published) notFound();

  // A study on public data is open to everyone; the rest waits for a reader.
  // The Indonesian version is the same study, so it shares the gate.
  const locked = gateEnabled() && !isPublicData(project.made) && !(await isReader());
  const url = `${SITE}/work/p/${slug}`;
  // Its place on his shelves gives it its number, and the one after it is
  // where the page ends — the order he set in the studio, not the date.
  const shelf = await listProjects();
  const at = shelf.findIndex((p) => p.slug === slug);
  const next = shelf.length > 1 && at >= 0 ? shelf[(at + 1) % shelf.length] : null;
  const nextId = next ? (await readTranslations(next.slug)).translations.id ?? preparedTranslationFor(next, "id") : undefined;
  // A next study written in Indonesian has its English title in the repo.
  const nextEn = next && guessWrittenLang([next.title, next.claim]) === "id" ? preparedTranslationFor(next, "en") : undefined;

  // Three more studies for the end of the page: the same kind of work first,
  // in shelf order after this one, never this one or the next (which has its
  // own band). Each in the language of the copy it ends.
  const others = at >= 0 ? [...shelf.slice(at + 1), ...shelf.slice(0, at)] : shelf;
  const related = [
    ...others.filter((p) => p.track === project.track),
    ...others.filter((p) => p.track !== project.track),
  ].filter((p) => p.slug !== slug && p.slug !== next?.slug).slice(0, 3);
  const relatedIn = async (lang: Lang): Promise<RelatedCard[]> =>
    Promise.all(related.map(async (p: ProjectMeta) => {
      const written = guessWrittenLang([p.title, p.claim]);
      const t = written === lang ? undefined
        : lang === "id" ? (await readTranslations(p.slug)).translations.id ?? preparedTranslationFor(p, "id")
        : preparedTranslationFor(p, "en");
      const claim = t?.claim || (written === lang ? p.claim : "");
      return {
        href: cardHref(p),
        title: t?.title || p.title,
        line: claim.split(/(?<=[.!?])\s/)[0] ?? "",
        image: p.backdrop || p.sheets[0]?.src || p.cover || undefined,
      };
    }));

  // The study in each language it is written in. Pictures, links and the
  // mark are the study's own and the same in both; the words are not.
  // Written in Indonesian first (the way new studies are), an Indonesian
  // "translation" means nothing and the study is its own Indonesian version.
  const base = guessWrittenLang([project.title, project.claim, ...project.blocks.map((b) => ("text" in b && typeof b.text === "string" ? b.text : ""))]);
  // The other language: a translation saved in the studio, else one written
  // by hand in the repo (projectTranslations.ts). Never a machine's: Fauzy
  // found those unreadable, so a study with neither stays in its own words.
  const other: Lang = base === "en" ? "id" : "en";
  const id = (base === "en" ? project.translations.id : undefined) ?? preparedVersionFor(project, other);
  const versions: { lang: Lang; title: string; kicker: string; claim: string; facts: string[]; made: typeof project.made; blocks: typeof project.blocks }[] = [
    { lang: base, title: project.title, kicker: project.kicker, claim: project.claim, facts: project.facts, made: project.made, blocks: project.blocks },
    ...(id ? [{ lang: other, title: id.title || project.title, kicker: id.kicker, claim: id.claim, facts: id.facts, made: id.made, blocks: id.blocks }] : []),
  ];

  const relatedCards = Object.fromEntries(
    await Promise.all(versions.map(async (v) => [v.lang, await relatedIn(v.lang)] as const))
  ) as Partial<Record<Lang, RelatedCard[]>>;

  const study = (v: (typeof versions)[number]) => {
    const parts = split(publicBlocks(v.blocks));
    // Locked: the opening — or, with no opening, the first numbered section.
    const shown = locked ? parts.slice(0, 1) : parts;
    const withheld = locked && parts.length > shown.length;
    // The reading aids: a summary from the study's own section titles (or
    // the one written for it), its sections to jump to, and any showcase
    // extras written for this copy (app/lib/reading/extras.ts).
    const extras = readingFor(slug, v.lang);
    const anchor = `${v.lang}-bagian`;
    const links = sectionLinks(shown, anchor);
    const allTitles = sectionLinks(parts, anchor).map((l) => l.title);
    return (
      <>
        <ReadingProgress lang={v.lang} sections={links} />
        <ProjectHero
          number={at >= 0 ? at + 1 : 1}
          title={v.title}
          kicker={v.kicker}
          claim={v.claim}
          facts={v.facts}
          made={v.made}
          link={project.link}
          mark={project.mark || undefined}
          lang={v.lang}
        />

        <Summary
          lang={v.lang}
          minutes={readingMinutes(publicBlocks(v.blocks))}
          claim={extras?.summary?.claim || firstSentence(v.claim) || undefined}
          dataset={datasetOf(v.made) || undefined}
          points={extras?.summary?.points ?? keyPoints(allTitles)}
          sections={links}
        />

        {shown.length === 0 ? (
          <ReadBlock text>
            <p className="text-fg-muted">{v.lang === "id" ? "Belum ada tulisan untuk yang satu ini." : "Nothing written up for this one yet."}</p>
          </ReadBlock>
        ) : (
          <ProjectBody
            parts={shown}
            lang={id ? v.lang : undefined}
            anchor={anchor}
            // "How sure I am" sums up the findings, so it waits for the full study.
            extras={extras ? { ...extras, lang: v.lang, ...(withheld ? { sure: undefined } : {}) } : undefined}
          />
        )}

        {!withheld && shown.length > 0 && (
          // Counted from the study's own blocks, whichever language this is.
          <MadeBox note={madeNote(project.blocks, project.authoring, v.lang)} code={project.track === "data" ? v.lang : undefined} />
        )}

        {withheld && (
          <ReadBlock>
            <AccessProvider>
              <ReadMoreGate reason="Project" />
            </AccessProvider>
          </ReadBlock>
        )}

        <RelatedStudies heading={READING_WORDS[v.lang].related} cards={relatedCards[v.lang] ?? []} />

        {next && (
          <NextProject
            href={cardHref(next)}
            title={v.lang === "id" && nextId?.title ? nextId.title : v.lang === "en" && nextEn?.title ? nextEn.title : next.title}
            image={next.backdrop || next.sheets[0]?.src || next.cover || undefined}
          />
        )}
      </>
    );
  };

  return (
    <ReadPage>
      <JsonLd
        data={articleGraph({
          headline: project.title,
          description: project.claim || undefined,
          url,
          image: project.cover || undefined,
          datePublished: project.date || undefined,
        })}
      />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/" }, { name: project.title, path: `/work/p/${slug}` }])} />
      <ReadNav share={{ url, title: project.title }} />

      <WritingLangNote written={versions.map((v) => v.lang)} />

      <article className="py-16">
        <StudyOpener slug={slug} />
        {versions.length === 1
          ? study(versions[0])
          : versions.map((v) => <Only key={v.lang} lang={v.lang}>{study(v)}</Only>)}

        <ShareRow url={url} title={project.title} />
      </article>
    </ReadPage>
  );
}
