// app/work/page.tsx
//
// Every study and app on one page, to look for something (PRD N3, 17 Dec
// 2026): a search box, the topic chips, and the work grouped by topic rather
// than one long list. The home page keeps its own index; this is the page a
// recruiter or a returning reader can land on and search.
import type { Metadata } from "next";
import { getShelf } from "@/app/lib/shelf";
import { claimsBySlug } from "@/app/lib/workIndex";
import { ReadNav, ReadPage } from "@/app/components/Read";
import { WorkBrowse, type BrowseCard } from "@/app/components/WorkBrowse";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "All work — Surfing Whale",
  description: "Every data study and app by Fauzy, searchable and grouped by topic.",
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const shelf = await getShelf();
  const claims = await claimsBySlug();
  const cards: BrowseCard[] = shelf.map((c) => ({
    href: c.href,
    title: c.title,
    method: c.method,
    year: c.year,
    app: c.track === "apps",
    image: c.backdrop || c.sheets[0]?.src,
    line: claims[c.href] ?? "",
  }));
  return (
    <ReadPage>
      <ReadNav />
      <WorkBrowse cards={cards} />
    </ReadPage>
  );
}
