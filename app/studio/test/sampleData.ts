// app/studio/test/sampleData.ts
// Made-up content for the studio's test mode (./testMode.ts). Never read by
// the live site: this file is only loaded when the test build asks for it.
//
// Each sample is there to show one part of the studio, so a check at phone
// width can open every screen without a sign-in or a database:
//   - "The marathon boom": a draft with the gate shut. Empty tension frame,
//     an unlocked guess, Claude's material still locked, blocks from both
//     hands (some unread), a table, and a chart with "draw the line first".
//   - "Staying aboard the Titanic": live, guess locked, what the data showed
//     filled in, chart code linked, Claude's material open with "Start from
//     the whole version", and an old Role row with "Use the honest line".
//   - The rest fill the list so search, shelves and paging can be seen.
import type { Block } from "@/app/lib/writing";
import type { ProjectMeta } from "@/app/lib/projects";
import type { Authoring } from "@/app/lib/authoring";

type SampleProject = ProjectMeta & {
  blocks: Block[];
  translations: Record<string, unknown>;
  authoring: Authoring;
};

const none: Authoring = {
  unknown: "", belief: "", disprove: "", did: "", claude: "",
  guess: "", guessAt: "", guessBefore: "", found: "", code: "",
};

const meta = (p: Partial<ProjectMeta> & Pick<ProjectMeta, "slug" | "title" | "short">): ProjectMeta => ({
  id: `test-${p.slug}`,
  kicker: "", claim: "", method: "", track: "data", featured: false, sort: 0,
  href: "", sheets: [], mark: "", backdrop: "", facts: [], made: [], link: "",
  cover: "", date: "2026-12-10", published: false, words: 0,
  ...p,
});

const marathon: SampleProject = {
  ...meta({
    slug: "the-marathon-boom",
    short: "The marathon boom",
    title: "More people finish marathons, and they finish slower",
    kicker: "Data · Dec 2026",
    claim: "Finishers in New York doubled after 2000 while the average time went up by about twenty minutes.",
    method: "Finish times · NYC and London results, 1990–2024",
    facts: ["Public data study", "1990–2024", "Python · pandas"],
    made: [
      { label: "Data", value: "NYRR results archive, London Marathon results" },
      { label: "Tools", value: "Python, pandas, matplotlib" },
    ],
    words: 214,
  }),
  blocks: [
    { kind: "heading", text: "Why are finish times getting slower?", by: "me" },
    { kind: "paragraph", by: "me", text: "I started running in 2024 and noticed that the people around me at the back of the race were not trying to win. They wanted to finish. That made me wonder whether the race itself had changed." },
    { kind: "paragraph", by: "claude", checked: false, text: "In 1990 about 23,000 people finished the New York City Marathon. In 2024 it was more than 55,000, the biggest field of any marathon so far. Over the same years the average finishing time rose from about 4 hours 6 minutes to about 4 hours 28 minutes." },
    {
      kind: "image", by: "claude", checked: false,
      url: "/work/marathon/nyc-boom.png", width: 1600, height: 1280,
      text: "Line chart of New York City Marathon finishers per year, 1990 to 2024.",
      caption: "Finishers more than doubled, with a gap in 2012 and 2020 when the race did not run.",
      draw: {
        question: "How many people finished the New York marathon each year after 2000? Draw the rest of the line.",
        data: "1990 23774\n1995 26754\n2000 29327\n2005 36894\n2010 44829\n2015 49461\n2019 53508\n2024 55646",
        until: 2000,
        unit: "num0",
        label: "Finishers per year",
        explain: "It almost doubled: from 29,327 in 2000 to 55,646 in 2024.",
      },
    },
    { kind: "paragraph", by: "edited", text: "The slower average is not because runners got worse. More of the field is now people running their first marathon, who aim to finish rather than to race." },
    { kind: "table", by: "claude", checked: true, text: "Year | Finishers | Average time\n1990 | 23,774 | 4:06\n2010 | 44,829 | 4:23\n2024 | 55,646 | 4:28" },
    { kind: "quote", by: "me", text: "Which is maybe the point. We count hours, output, medals and start-ups very carefully. The tiredness that comes with them, we mostly do not count at all.", band: { size: "m" } },
    {
      kind: "parallax", by: "me", url: "/work/openers/hine/bg.webp", width: 692, height: 992,
      text: "A mechanic tightening a bolt on a steam pump in a power station, around 1921.",
      card: {
        cut: { url: "/work/openers/hine/cut.webp", width: 959, height: 1039 },
        shape: "sun", palette: "blue", side: "left", tag: "1921",
        credit: { author: "Lewis Hine", year: "1921", license: "Public domain", source: "https://commons.wikimedia.org/wiki/File:Mechanic_at_Steam_Pump_in_Electric_Power_House,_circa_1921.jpg", via: "Wikimedia Commons" },
      },
    },
    { kind: "quote", text: "Finishing is the goal now, not the clock." },
    { kind: "image", by: "me", url: "/work/marathon/four-hour-wall.png", width: 1800, height: 960, text: "Histogram of finishing times with a spike just under four hours.", caption: "A wall of finishers just under 4:00." },
    { kind: "paragraph", text: "This paragraph was saved before the studio started recording who wrote each block, so it waits for a read too." },
  ],
  translations: {},
  authoring: { ...none },
};

const titanic: SampleProject = {
  ...meta({
    slug: "titanic-staying-aboard",
    short: "Staying aboard the Titanic",
    title: "Titanic left 467 lifeboat seats empty. Why did people stay aboard?",
    kicker: "Data · Dec 2026",
    claim: "The ship was short of lifeboats, yet 467 seats went unused, most in the first hour, when even the officers did not know it was an emergency.",
    method: "Inquiry records · British and US inquiries, 1912",
    facts: ["Public data study", "1912 inquiry records", "An open question"],
    made: [
      { label: "Role", value: "Question, calculation, charts and writing" },
      { label: "Data", value: "British Wreck Commissioner's Inquiry (1912), US Senate inquiry testimony" },
      { label: "Tools", value: "Python, pandas, matplotlib" },
    ],
    published: true,
    featured: true,
    date: "2026-12-14",
    words: 120,
  }),
  blocks: [
    { kind: "heading", text: "The question: why did people turn down a seat?", by: "me" },
    { kind: "paragraph", by: "me", text: "Picture the boat deck just before one in the morning. The ship is big, bright and hardly tilting, and a crew member asks you to climb into a small wooden boat above a black, freezing sea." },
    { kind: "image", by: "edited", url: "/work/titanic/fare-effect-shrinks.png", width: 1800, height: 760, text: "Chart of survival by fare band.", caption: "The fare gap shrinks once you account for where people were on the ship." },
    { kind: "paragraph", by: "edited", text: "The British inquiry counted 2,201 people on board and 1,178 seats in twenty boats. Only 711 people survived, so 467 seats were never filled." },
  ],
  translations: {
    id: {
      title: "Titanic menyisakan 467 kursi sekoci kosong",
      kicker: "Data · Des 2026",
      claim: "Kapalnya kekurangan sekoci, tapi 467 kursi tetap kosong.",
      method: "",
      facts: [],
      made: [{ label: "Peran", value: "Pertanyaan, hitungan, grafik dan tulisan" }],
      blocks: [{ kind: "paragraph", text: "Bayangkan dek sekoci Titanic, sedikit sebelum jam satu pagi." }],
    },
  },
  authoring: {
    ...none,
    unknown: "Why did people refuse a seat that could save them?",
    belief: "People froze because they had already paid for the ship and trusted it.",
    disprove: "Boat-by-boat counts showing the empty seats were in the first hour, before anyone knew.",
    did: "I chose the question, read the inquiry tables and wrote the final claim.",
    claude: "Claude pulled the numbers, wrote the chart code and a first draft.",
    guess: "I think most empty seats were in the last boats, when people panicked and the crew lowered them in a rush without filling them properly.",
    guessAt: "2026-12-15T03:10:00Z",
    guessBefore: "1",
    found: "I was wrong about the timing. Most empty seats were in the first hour, when the ship still looked safe.",
    code: "studies/titanic",
  },
};

const more: ProjectMeta[] = [
  meta({ slug: "korea-missing-babies", short: "Korea’s missing babies", title: "South Korea's birth rate fell below one", kicker: "Data · Dec 2026", track: "data", published: true, date: "2026-12-12", words: 1800 }),
  meta({ slug: "the-commute", short: "The commute", title: "Where Jabodetabek's commute time goes", kicker: "Data · Dec 2026", track: "data", published: false, date: "2026-12-11", words: 950 }),
  meta({ slug: "the-motorbike", short: "The motorbike", title: "Why Indonesia rides motorbikes", kicker: "Data · Dec 2026", track: "data", published: true, date: "2026-12-09", words: 2100 }),
  meta({ slug: "craftleadtree", short: "CraftLeadTree", title: "A small studio's whole week, on one screen", kicker: "Product · Nov–Dec 2026", track: "apps", published: true, date: "2026-12-01", words: 1200 }),
  meta({ slug: "excelsio", short: "Excelsio", title: "Free Excel lessons in Bahasa Indonesia", kicker: "Product · Jun–Aug 2026", track: "apps", published: true, date: "2026-08-20", words: 900 }),
  meta({ slug: "first-dashboard", short: "First dashboard", title: "My first Power BI dashboard", kicker: "Early work · 2024", track: "early", published: true, date: "2024-05-02", words: 400 }),
];

// A live study saved before origins were recorded, with Claude's version
// waiting behind the guess: the case he met on Korea and Titanic (17 Dec 2026).
const cornerShop: SampleProject = {
  ...meta({
    slug: "corner-shop", short: "The corner shop", title: "The warung still beats the minimarket on one thing",
    kicker: "Data · Nov 2026", track: "data", published: true, date: "2026-11-28", words: 160,
    claim: "Minimarkets won on price and range, but the warung still wins on distance.",
  }),
  blocks: [
    { kind: "heading", text: "The number that surprised me" },
    { kind: "paragraph", text: "Indonesia has more than 40,000 minimarkets, most of them opened in the last fifteen years. You would expect the small family shop on the corner to be gone by now." },
    { kind: "paragraph", text: "It is not. In the households I looked at, the warung is still the shop people walk to most often, even when a minimarket is closer to the main road." },
    { kind: "heading", text: "Distance beats price" },
    { kind: "paragraph", text: "The minimarket is cheaper for a full basket. The warung is cheaper for one egg, one sachet of coffee and a bit of credit until payday." },
  ],
  translations: {},
  authoring: { ...none },
};

export const PROJECTS: SampleProject[] = [
  marathon,
  titanic,
  cornerShop,
  ...more.map((m) => ({ ...m, blocks: [{ kind: "paragraph", by: "me", text: m.title } as Block], translations: {}, authoring: { ...none } })),
];

export const POSTS = [
  { id: "test-post-1", slug: "why-i-run", title: "Why I started running at 26", standfirst: "A short note, not a study.", date: "2026-12-05", published: true, cover: "", words: 340,
    blocks: [{ kind: "paragraph", text: "It began with a bet with a friend." }] },
  { id: "test-post-2", slug: "notes-on-bonsai", title: "Notes on pruning a waru bonsai", standfirst: "", date: "2026-12-02", published: false, cover: "", words: 120,
    blocks: [{ kind: "paragraph", text: "Cut back to two leaves after the new shoots harden." }] },
];

export const ESSAYS = [
  { id: "test-essay-1", slug: "cilincing", title: "Cilincing at dawn", subtitle: "Nine frames", date: "2026-11-20", published: true, cover: "", count: 0, blocks: [] },
];

export const NOTES = [
  { id: "test-note-1", name: "Rina", message: "Loved the marathon piece. Will you do one on Jakarta Marathon?", date: "2026-12-16", email: "rina@example.com", approved: false },
  { id: "test-note-2", name: "Budi", message: "The Titanic charts are really clear.", date: "2026-12-14", email: "", approved: true },
];

export const ACCESS = [
  { id: "test-req-1", email: "recruiter@example.com", name: "Sample Recruiter", message: "I'd like to see your CV for a data analyst role.", reason: "CV", token: "test", approved: false, date: "2026-12-16" },
];

export const COPY_FIELDS = [
  { key: "hero.analyst.kicker", group: "First screen — Data", label: "Kicker", hint: "Under your name", default: "Data Analyst · Accounting background", max: 80 },
  { key: "hero.analyst.tagline", group: "First screen — Data", label: "Tagline", hint: "The one sentence beside your name", default: "I like building things that tell a story rather than report a number.", max: 160 },
  { key: "hero.analyst.bio", group: "First screen — Data", label: "How you work", long: true, default: "Most of it starts as a question.", max: 500 },
];

export const PHOTOS = [
  { publicId: "test/frame-1", url: "/work/marathon/races-and-runners.png", width: 1600, height: 1000, takenAt: "2026-11-01", alt: "", category: "everyday", published: true },
  { publicId: "test/frame-2", url: "/work/marathon/who-runs-now.png", width: 1600, height: 1000, takenAt: "2026-11-02", alt: "Runners", category: "portraits", published: false },
];

export const DRAFTS = [
  { slug: "the-commute", title: "Where Jabodetabek's commute time goes", state: "empty" },
];
