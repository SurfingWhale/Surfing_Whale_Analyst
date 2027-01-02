// app/lib/shelf.ts
// The portfolio as the home page shows it: one list, read by both the index
// (DirectorySection) and the folder decks (ProjectSection), so a card set in
// the studio appears in both, in the same order, on the same shelf.
//
// It used to be two hand-typed arrays in two component files — which is why
// a project could only be added, moved between sections or given its own
// pictures by editing code. Now every card is a row in surfingwhale_projects,
// edited in /studio → Projects. The list below is only the fallback: what the
// page shows when the database cannot be reached, so a paused database costs
// the newest projects rather than the whole section.
import { TRACKS, TRACK_LABEL, byShelf, cardHref, listProjects, type ProjectMeta, type Sheet, type Track } from "./projects";
import FOLDERS from "./gallery.json";
import COVERS from "./covers.json";

export interface ShelfCard {
  href: string;
  title: string;
  /** One or two words for the index, where names sit on one line. */
  short?: string;
  /** Two digits: '26. */
  year: string;
  /** The line under the name: what kind of work it is. */
  method: string;
  track: Track;
  featured: boolean;
  sheets: Sheet[];
  backdrop?: string;
  mark?: string;
  /** Every picture the phone front page can show for this study, its own
   *  first: the sheets, then the other charts kept in the same folder under
   *  public/work/, then the backdrop. Up to five. Filled by withGallery. */
  gallery?: Sheet[];
  /** The drawn card that comes up in front (scripts/build-covers.mjs). */
  cover?: string;
  /** Up to three of its own pictures for the cards behind that one, in paint
   *  order: the main picture last. `whole` shows a wide picture uncropped. */
  inside?: FolderPicture[];
}

export interface FolderPicture extends Sheet {
  whole?: boolean;
}

const GALLERY_MAX = 5;

/** An app whose write-up has no sheets keeps its pictures in
 *  public/work/studies/<name>/; find that folder by the app's own name. */
function squash(t: string) {
  return t.toLowerCase().replace(/[^a-z0-9]/g, "");
}
function studiesFolder(c: ShelfCard): string | undefined {
  const names = [c.short, c.title.split(/[:—–]/)[0], c.href.split("/").pop()]
    .filter(Boolean)
    .map((t) => squash(t as string));
  const keys = Object.keys(FOLDERS).filter((k) => k.startsWith("studies/"));
  return keys.find((k) => {
    const f = squash(k.slice(8));
    return names.some((n) => n === f || (f.length > 4 && n.includes(f)));
  });
}

/** A study's pictures, in the order a reader should meet them. The folder
 *  list (gallery.json) is written by scripts/build-gallery.mjs at build time,
 *  so a study whose charts are committed shows them all with no new column. */
export function withGallery(c: ShelfCard): ShelfCard {
  const seen = new Set<string>();
  const out: Sheet[] = [];
  const add = (src: string | undefined, alt: string) => {
    if (!src || seen.has(src) || out.length >= GALLERY_MAX) return;
    seen.add(src);
    out.push({ src, alt });
  };
  const folder = c.sheets[0]?.src.match(/^\/work\/([^/]+)\/[^/]+$/)?.[1] ?? studiesFolder(c);
  const files = folder ? (FOLDERS as Record<string, string[]>)[folder] : undefined;
  // An app's own screens beat its typeset sheet cards, so they go first.
  const app = folder?.startsWith("studies/");
  if (!app) for (const sh of c.sheets) add(sh.src, sh.alt || c.title);
  for (const f of files ?? []) add(`/work/${folder}/${f}`, c.title);
  if (app) for (const sh of c.sheets) add(sh.src, sh.alt || c.title);
  add(c.backdrop, c.title);
  return { ...c, gallery: out };
}

/** Folders whose pictures cannot be found from the card itself. */
const PICTURES: Record<string, string[]> = {
  "kata-mungkin-tidak-punya-angka-yang-disepakati": ["rentang", "likely-probable", "realistic-possibility"].map(
    (f) => `/work/kata-peluang/${f}.png`
  ),
  "free-excel-lessons-in-bahasa-indonesia": [1, 3, 2].map((n) => `/work/excelsio/sheet-${n}.jpg`),
  // One long flow chart: its start, its decision and its public page.
  "tracker-doc": ["0 20 340 425", "330 300 340 425", "0 380 340 425"].map(
    (box) => `/work/tracker/approval-flow.svg#svgView(viewBox(${box.replace(/ /g, ",")}))`
  ),
};

const slugOf = (c: ShelfCard) => c.href.split("/").pop() ?? "";

/** Made for a folder: cropped to its shape already. */
const isSheet = (src: string) => /\/sheets?[-/]/.test(src);

/** What comes up out of the folder: the drawn card and the study's pictures. The
 *  studio's own pictures come first; where there are fewer than three, the
 *  study's other charts make up the number. */
export function withFolder(c: ShelfCard): ShelfCard {
  const slug = slugOf(c);
  // A stage picture is a blurred backdrop, a smudge at this size.
  const own = c.sheets.filter((p) => !p.src.startsWith("/work/stage/"));
  let inside: FolderPicture[] = own.slice(0, 3);
  if (inside.length < 3) {
    const more = (PICTURES[slug] ?? [])
      .map((src) => ({ src, alt: c.title }))
      .concat(
        (c.gallery ?? [])
          .filter((p) => !p.src.startsWith("/work/stage/"))
          .sort((a, b) => Number(isSheet(b.src)) - Number(isSheet(a.src)))
      );
    for (const p of more) {
      if (inside.length < 3 && !inside.some((q) => q.src === p.src)) inside.push(p);
    }
    // The study's main picture goes in front.
    inside.reverse();
  }
  inside = inside.map((p) => ({
    ...p,
    whole: !isSheet(p.src) && !p.src.includes("#svgView") && (c.track !== "apps" || own.length < 3),
  }));
  return {
    ...c,
    inside,
    cover: `/work/covers/${(COVERS as string[]).includes(slug) ? slug : `_${c.track}`}.svg`,
  };
}

const dress = (c: ShelfCard) => withFolder(withGallery(c));

export { TRACKS, TRACK_LABEL };

export function fromProject(p: ProjectMeta): ShelfCard {
  const short = (p.short || p.title.split(/\s[—–-]\s|:\s/)[0]).trim();
  const sheets = p.sheets.length ? p.sheets : p.cover ? [{ src: p.cover, alt: p.title }] : [];
  return {
    href: cardHref(p),
    title: p.title,
    short: short.length <= 24 ? short : undefined,
    year: p.date ? p.date.slice(2, 4) : "",
    method: p.method || p.kicker,
    track: p.track,
    featured: p.featured,
    sheets,
    backdrop: p.backdrop || sheets[0]?.src,
    mark: p.mark || undefined,
  };
}

const s = (src: string, alt: string): Sheet => ({ src, alt });

/** The cards as they stood before they moved to the database. */
export const FALLBACK: ShelfCard[] = [
  {
    href: "/work/finance-dashboard", title: "A ledger that behaves like a product", short: "Finance dashboard",
    year: "26", method: "Double-entry GL · reconciliation, prorate on working days, forecasting",
    track: "apps", featured: true, sheets: [], backdrop: "/work/stage/finance.jpg",
  },
  {
    href: "/work/dalrs", title: "Tahu siapa memegang setiap barang, setiap saat", short: "DALRS",
    year: "26", method: "Product · asset custody, hand-over with evidence, monthly reconciliation",
    track: "apps", featured: false,
    sheets: [
      s("/work/dalrs/app-dashboard.webp", "The DALRS dashboard."),
      s("/work/dalrs/app-movements.webp", "The hand-over screen."),
      s("/work/dalrs/app-reconciliation.webp", "A monthly reconciliation."),
    ],
  },
  {
    href: "/work/salespal", title: "The CRM opens with a form. This one opens with today.", short: "SalesPal",
    year: "26", method: "Product · a PWA that reads the WhatsApp chat instead of asking for it",
    track: "apps", featured: false,
    sheets: [
      s("/work/sheets/salespal-1.jpg", "SalesPal's home screen."),
      s("/work/sheets/salespal-2.jpg", "The potential score."),
      s("/work/sheets/salespal-3.jpg", "A customer profile built from a chat export."),
    ],
    backdrop: "/work/salespal/reel-poster-960.webp",
  },
  {
    href: "/work/tracker-doc", title: "TrackerDoc", short: "TrackerDoc",
    year: "26", method: "Internal tool · Sheets and Apps Script, an approval queue",
    track: "apps", featured: false,
    sheets: [s("/work/tracker/approval-flow.svg", "The document approval flow.")],
  },
  {
    href: "/work/padel", title: "Padel, and the moat nobody has dug", short: "Padel",
    year: "26", method: "Gap analysis · 140 courts against BPS population, 22 kelurahan",
    track: "data", featured: true, sheets: [],
  },
  {
    href: "/work/coffee-access", title: "15 minutes to coffee", short: "Tomoro",
    year: "25", method: "Isochrone · drive-time bands against where people live",
    track: "data", featured: false,
    sheets: [
      s("/work/sheets/coffee-1.jpg", "Drive-time bands over Jabodetabek."),
      s("/work/sheets/coffee-3.jpg", "Drive-time bands over Jabodetabek."),
      s("/work/sheets/coffee-2.jpg", "Drive-time bands over Jabodetabek."),
    ],
    backdrop: "/work/stage/coffee.jpg",
  },
  {
    href: "/work/crime-la", title: "Reading Los Angeles by its crime reports", short: "Crime LA",
    year: "23", method: "Early work · pandas, folium, EDA and prediction",
    track: "early", featured: false,
    sheets: [
      s("/work/sheets/crime-1.jpg", "Charts from the Los Angeles crime analysis."),
      s("/work/sheets/crime-3.jpg", "Charts from the Los Angeles crime analysis."),
      s("/work/sheets/crime-2.jpg", "Charts from the Los Angeles crime analysis."),
    ],
    backdrop: "/work/stage/crime.jpg",
  },
];

/**
 * The shelf. From the database when it answers with anything; the fallback
 * when it does not. Never a mix — a mix would show a card twice the moment
 * the hand-written pages are seeded as rows.
 */
export async function getShelf(): Promise<ShelfCard[]> {
  const rows = await listProjects();
  if (rows.length === 0) return FALLBACK.map(dress);
  return [...rows].sort(byShelf).map(fromProject).map(dress);
}

/** Cards grouped by track, in track order, empty tracks dropped. */
export function byTrack(cards: ShelfCard[]): { track: Track; label: string; cards: ShelfCard[] }[] {
  return TRACKS.map((track) => ({
    track,
    label: TRACK_LABEL[track],
    cards: cards.filter((c) => c.track === track).sort((a, b) => Number(b.featured) - Number(a.featured)),
  })).filter((g) => g.cards.length > 0);
}
