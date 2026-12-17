// app/lib/authoring.ts
// Who wrote what, and the checks that come before publishing (PRD, 17 Dec
// 2026, phase 1 "Kamu memegang pena"). Shared by the studio, which shows it
// while writing, the project route, which refuses a first publish that skips
// it, and the article page, which sums it up in "How this article was made".
//
// Nothing here needs a new column. A block carries its own origin (Block.by)
// inside `blocks`, and the article's notes ride in the `translations` jsonb
// under the key "authoring", next to the Indonesian version ("id"). That
// column is keyed by purpose already, and keeping the notes there means the
// studio works on a database that has not run any new SQL.
import type { Block } from "./writing";

export type Origin = NonNullable<Block["by"]>;

/** The author's own notes on one article. */
export interface Authoring {
  /** W2, the "investigate tension" frame. All three are needed to publish. */
  unknown: string;
  belief: string;
  disprove: string;
  /** A3, in the author's words: what I did, and what Claude helped with. */
  did: string;
  claude: string;
  /** W5, "guess first" (17 Dec 2026). Two or three sentences in the author's
   *  own words on what the data will show, locked before Claude's draft is
   *  opened. Readers see it in the box, next to what the data showed. */
  guess: string;
  /** When the guess was locked (ISO time), and "1" if no block from Claude's
   *  draft was in the study at that moment. Both empty until it is locked. */
  guessAt: string;
  guessBefore: string;
  /** What the data showed, and where the guess was off. Shown under the guess. */
  found: string;
  /** Where this study's chart code sits on the surfing-whale-data branch,
   *  like "studies/titanic". Empty: the box links to the whole branch. */
  code: string;
}

/** The split of the work, said the same way in the studio, the writing guide
 *  and the box (17 Dec 2026). The author keeps the parts that build judgement
 *  and that they must answer for; Claude takes the parts that are labour. */
export const ROLES = {
  me: [
    "Choose the question",
    "Find the tension that makes you curious",
    "Write your guess before reading Claude's draft",
    "Judge whether the data makes sense",
    "Write the final claim, in your words",
  ],
  claude: [
    "Pull and clean the data",
    "Write the chart code",
    "Write a first draft",
    "Check the numbers and the sources",
  ],
} as const;

/** A guess worth locking: two or three sentences, so about 15 words. */
export const GUESS_MIN_WORDS = 15;
export const wordCount = (s: string) => s.trim().split(/\s+/).filter(Boolean).length;
export const guessLocked = (a: Authoring) => Boolean(a.guess.trim() && a.guessAt);

// The chart scripts live on their own branch of the site's repository
// (17 Dec 2026, Fauzy's pick over a separate repo).
export const CODE_BRANCH = "https://github.com/SurfingWhale/Surfing_Whale_Analyst/tree/surfing-whale-data";
/** One study's folder (or file) on the branch. GitHub sends a file's /tree/
 *  address on to its /blob/ page, so one form serves both. */
export const codeUrl = (path: string) => `${CODE_BRANCH}/${path.split("/").map(encodeURIComponent).join("/")}`;

/** A path on the chart-code branch: letters, digits, dots, dashes, slashes. */
export const cleanCodePath = (v: string) => {
  const s = v.trim().replace(/^\/+|\/+$/g, "");
  return /^[\w.-]+(\/[\w.-]+)*$/.test(s) && !s.split("/").includes("..") ? s.slice(0, 200) : "";
};

export const FRAME: { key: "unknown" | "belief" | "disprove"; label: string; hint: string }[] = [
  { key: "unknown", label: "What I don't understand yet", hint: "The question that started this, before any answer" },
  { key: "belief", label: "What people usually believe", hint: "The common view the data will test" },
  { key: "disprove", label: "What data could prove me wrong", hint: "The number or source that would change the answer" },
];

export const emptyAuthoring = (): Authoring => ({
  unknown: "", belief: "", disprove: "", did: "", claude: "",
  guess: "", guessAt: "", guessBefore: "", found: "", code: "",
});

const text = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

export function authoringOf(v: unknown): Authoring {
  if (!v || typeof v !== "object") return emptyAuthoring();
  const o = v as Record<string, unknown>;
  return {
    unknown: text(o.unknown, 600),
    belief: text(o.belief, 600),
    disprove: text(o.disprove, 600),
    did: text(o.did, 600),
    claude: text(o.claude, 600),
    guess: text(o.guess, 800),
    guessAt: /^\d{4}-\d{2}-\d{2}T[\d:.]+Z$/.test(text(o.guessAt, 40)) ? text(o.guessAt, 40) : "",
    guessBefore: o.guessBefore === "1" ? "1" : "",
    found: text(o.found, 800),
    code: cleanCodePath(text(o.code, 200)),
  };
}

export const hasAuthoring = (a: Authoring) => Object.values(a).some((x) => x.trim());

/** True while the study holds a block that came from Claude's draft. */
export const hasClaudeBlocks = (blocks: Block[]) => blocks.some((b) => holds(b) && (b.by === "claude" || b.by === "edited"));

/** Blocks that hold something: a divider holds nothing, a figure its picture. */
export const holds = (b: Block) =>
  b.kind === "divider" ? false : b.kind === "image" || b.kind === "embed" || b.kind === "parallax" ? Boolean(b.url) : Boolean(b.text.trim());

/** A Claude draft, or a block saved before origins were recorded, that nobody
 *  has changed or marked as read. Publishing waits on these (A2). */
export const needsCheck = (b: Block) => holds(b) && b.by !== "me" && b.by !== "edited" && !b.checked;

/** What a hand edit makes of a block's origin. */
export const touched = (by: Block["by"]): Origin => (by === "me" ? "me" : "edited");

/** Two blocks joined into one. */
export const joined = (a: Block["by"], b: Block["by"]): Block["by"] =>
  a === b ? a : a === "me" && !b ? "me" : "edited";

const frameOk = (s: string) => s.trim().split(/\s+/).filter(Boolean).length >= 3;

export interface Gate {
  /** Frame questions still empty, by label. */
  frame: string[];
  /** The guess-first steps still missing, by label (W5). */
  own: string[];
  /** Block indexes still waiting on a read. */
  unchecked: number[];
}

export function publishGate(blocks: Block[], a: Authoring): Gate {
  return {
    frame: FRAME.filter((f) => !frameOk(a[f.key])).map((f) => f.label),
    own: [
      ...(guessLocked(a) ? [] : ["Your guess (written and locked)"]),
      ...(frameOk(a.found) ? [] : ["What the data showed"]),
    ],
    unchecked: blocks.flatMap((b, i) => (needsCheck(b) ? [i] : [])),
  };
}

export const gateOpen = (g: Gate) => !g.frame.length && !g.own.length && !g.unchecked.length;

/** The gate as one sentence, for a refusal. */
export function gateMessage(g: Gate): string {
  const parts: string[] = [];
  if (g.frame.length) parts.push(`answer ${g.frame.map((f) => `"${f}"`).join(", ")}`);
  if (g.own.length) parts.push(`fill in ${g.own.map((f) => `"${f}"`).join(" and ")}`);
  if (g.unchecked.length) {
    const n = g.unchecked.length;
    parts.push(`read and check ${n} block${n === 1 ? "" : "s"} from Claude's draft (first: block ${g.unchecked[0] + 1})`);
  }
  return parts.length ? `Before this goes live, ${parts.join(" and ")}.` : "";
}

const wordsIn = (b: Block) =>
  b.kind === "divider" || b.kind === "image" || b.kind === "embed" ? 0 : b.text.trim().split(/\s+/).filter(Boolean).length;

export interface Shares {
  total: number;
  me: number;
  edited: number;
  claude: number;
  /** Saved before origins were recorded. */
  unknown: number;
}

/** Words by who wrote them. */
export function shares(blocks: Block[]): Shares {
  const s: Shares = { total: 0, me: 0, edited: 0, claude: 0, unknown: 0 };
  for (const b of blocks) {
    const n = wordsIn(b);
    s.total += n;
    if (b.by === "me") s.me += n;
    else if (b.by === "edited") s.edited += n;
    else if (b.by === "claude") s.claude += n;
    else s.unknown += n;
  }
  return s;
}

/** Whole percentages that add up to 100. */
export function percents(s: Shares): { me: number; edited: number; claude: number; unknown: number } {
  const keys = ["me", "edited", "claude", "unknown"] as const;
  if (!s.total) return { me: 0, edited: 0, claude: 0, unknown: 0 };
  const raw = keys.map((k) => (s[k] / s.total) * 100);
  const out = raw.map(Math.floor);
  let left = 100 - out.reduce((a, b) => a + b, 0);
  raw
    .map((r, i) => [r - Math.floor(r), i] as const)
    .sort((a, b) => b[0] - a[0])
    .forEach(([, i]) => { if (left > 0 && s[keys[i]] > 0) { out[i] += 1; left -= 1; } });
  return { me: out[0], edited: out[1], claude: out[2], unknown: out[3] };
}

// ---------------------------------------------------------------------------
// W1: the writing guide (guides/aturan-menulis-studi.md) as checks. Each
// finding points at the block and the sentence it is about. These are hints;
// none of them stops a publish.

export interface Finding {
  block: number;
  rule: string;
  note: string;
  excerpt: string;
}

const PROSE = new Set(["paragraph", "quote", "bullet", "number", "subheading", "heading"]);

const sentences = (t: string) =>
  t.replace(/\s+/g, " ").split(/(?<=[.!?])\s+(?=[A-Z0-9"“(])/).map((s) => s.trim()).filter(Boolean);

const cut = (s: string, n = 90) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}…` : s);

const CHAT = /\b(yg|dgn|krn|bgt|tdk|aja|sih|dong|kok|gw|gue|lo|lu|gak|nggak|udah|emang)\b/i;

const LABELS = [
  "sunk cost", "status quo bias", "normalcy bias", "loss aversion", "confirmation bias", "bystander effect",
  "cognitive dissonance", "dunning-kruger", "herd mentality", "survivorship bias", "anchoring", "optimism bias",
  "present bias", "hyperbolic discounting", "learned helplessness", "groupthink", "decision fatigue",
  "impostor syndrome", "fomo", "availability bias", "hedonic treadmill",
];
const DEFINES = /\b(artinya|yaitu|yakni|adalah|berarti|maksudnya|didefinisikan|means|meaning|is when|refers to|defined as|definition|definisi)\b/i;

const LESSON =
  /\b(pelajaran( hidup)?|lesson|kita semua|we all|remember that|ingatlah|jangan pernah|never forget|in life|dalam hidup|the moral|moralnya|takeaway|ambil hikmah|hikmahnya)\b/i;

// A number with nothing after it that says what it counts. Years, money and
// percentages are fine; so is a number followed by a word, which is usually
// the unit ("14 courts", "98,0 TWh").
const BARE = /(?<![\w$€£¥.,/:#-])(?:Rp\s?)?(\d{2,}(?:[.,]\d+)*)(?=\s*(?:[.;:)]\s|[.;:)]?$|,\s|\s(?:and|or|to|dan|atau|ke|hingga|sampai|menjadi|jadi)\b))/g;
const isYear = (n: string) => /^\d{4}$/.test(n) && +n >= 1800 && +n <= 2100;

const COUNTED = /\b(of|from|out of|dari|n\s?=|orang|kasus|responden|ulasan|reviews?|people|cases|respondents|samples?|sampel)\b/i;

export function lint(blocks: Block[]): Finding[] {
  const out: Finding[] = [];
  const defined = new Set<string>();
  blocks.forEach((b, i) => {
    // PRD V5: a chart's alt text carries its numbers, for a reader who
    // cannot see the picture (guides/aturan-menulis-studi.md).
    if (b.kind === "image" && b.url) {
      const alt = b.text.trim();
      if (!alt) out.push({ block: i, rule: "Picture without alt text", note: "Say what the picture shows, with its main numbers, for readers who cannot see it.", excerpt: b.caption ? cut(b.caption) : cut(b.url) });
      else if (/\.png(\?|$)/i.test(b.url) && !/\d/.test(alt)) out.push({ block: i, rule: "Chart alt text without numbers", note: "Put the chart's main figures in its alt text, not only what it is about.", excerpt: cut(alt) });
      return;
    }
    if (!PROSE.has(b.kind) || !b.text.trim()) return;
    for (const s of sentences(b.text)) {
      const words = s.split(/\s+/).filter(Boolean).length;
      if (words > 25 && b.kind !== "heading" && b.kind !== "subheading") {
        out.push({ block: i, rule: "Long sentence", note: `${words} words. Try two sentences, one idea each (under 25).`, excerpt: cut(s) });
      }
      const chat = s.match(CHAT);
      if (chat) {
        out.push({ block: i, rule: "Chat word", note: `"${chat[1]}" is chat shorthand. Write the full word so it reads and translates cleanly.`, excerpt: cut(s) });
      }
      for (const m of s.matchAll(BARE)) {
        if (isYear(m[1]) || m[0].startsWith("Rp")) continue;
        out.push({ block: i, rule: "Number without a unit", note: `What does ${m[1]} count? Add the unit or the year next to it.`, excerpt: cut(s) });
        break;
      }
      const pct = s.match(/\d+(?:[.,]\d+)?\s?%/g);
      if (pct && pct.length === 1 && !COUNTED.test(s) && !/\d/.test(s.replace(pct[0], ""))) {
        out.push({ block: i, rule: "Percent without a count", note: `If ${pct[0]} comes from fewer than 30 cases, say how many in this sentence.`, excerpt: cut(s) });
      }
      const low = s.toLowerCase();
      for (const label of LABELS) {
        if (!low.includes(label) || defined.has(label)) continue;
        if (DEFINES.test(b.text)) { defined.add(label); continue; }
        out.push({ block: i, rule: "Label without a definition", note: `"${label}" needs its definition, and a line on how well the evidence fits it.`, excerpt: cut(s) });
        defined.add(label);
      }
    }
  });
  // Footnote marks that point past the last footnote (PRD E5).
  const notes = blocks.filter((b) => b.kind === "footnote" && b.text.trim()).length;
  blocks.forEach((b, i) => {
    for (const m of b.text.matchAll(/\[\^(\d{1,2})\]/g)) {
      if (Number(m[1]) > notes) {
        out.push({ block: i, rule: "Footnote with no note", note: `[^${m[1]}] points to footnote ${m[1]}, but the study has ${notes}. Add a Footnote block.`, excerpt: cut(b.text) });
        break;
      }
    }
    if (b.kind === "chart" && b.text.trim() && !b.caption?.trim()) {
      out.push({ block: i, rule: "Chart without its point", note: "Write what the chart shows as a sentence, as its title.", excerpt: cut(b.text.split("\n")[0]) });
    }
  });
  // The ending: the last two prose blocks.
  const last = blocks.map((b, i) => [b, i] as const).filter(([b]) => PROSE.has(b.kind) && b.kind !== "heading" && b.text.trim()).slice(-2);
  for (const [b, i] of last) {
    const m = b.text.match(LESSON);
    if (m) {
      out.push({ block: i, rule: "Life-lesson ending", note: "Endings that hand out a lesson read as made up. Close on what you think is true and what is still unsure.", excerpt: cut(sentences(b.text).find((s) => LESSON.test(s)) ?? b.text) });
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// A3: the box at the end of every article.

export interface MadeNote {
  heading: string;
  lead: string;
  did?: { label: string; text: string };
  claude?: { label: string; text: string };
  /** The author's guess and what the data showed, side by side (W5). */
  guess?: { label: string; text: string };
  found?: { label: string; text: string };
  /** This study's folder on the chart-code branch. */
  code?: string;
}

const pctList = (parts: string[], and: string) =>
  parts.length <= 1 ? parts.join("") : `${parts.slice(0, -1).join(", ")} ${and} ${parts[parts.length - 1]}`;

export function madeNote(blocks: Block[], a: Authoring, lang: "en" | "id"): MadeNote {
  const s = shares(blocks);
  const p = percents(s);
  const id = lang === "id";
  const heading = id ? "Cara artikel ini dibuat" : "How this article was made";
  // Only say "read and checked" when every one of them was.
  const allRead = blocks.every((b) => b.by !== "claude" || b.checked);
  let lead: string;
  if (!s.total || s.unknown === s.total) {
    lead = id
      ? "Studi ini saya kerjakan bersama Claude, asisten AI dari Anthropic. Saya memilih pertanyaannya, lalu memeriksa dan menerbitkan hasilnya. Claude membantu hitungan, grafik dan draf pertama. Artikel ini terbit sebelum situs mencatat siapa menulis tiap paragraf, jadi belum ada angka pembagiannya."
      : "I made this study with Claude, an AI assistant from Anthropic. I chose the question, then checked and published the result. Claude helped with the calculations, the charts and the first draft. It went live before the site recorded who wrote each paragraph, so there is no exact split for it.";
  } else {
    const parts = id
      ? [
          p.me ? `${p.me}% saya tulis sendiri` : "",
          p.edited ? `${p.edited}% berawal dari draf Claude lalu saya tulis ulang` : "",
          p.claude ? `${p.claude}% adalah draf Claude${allRead ? " yang sudah saya baca dan cek" : ""}` : "",
          p.unknown ? `${p.unknown}% ditulis sebelum situs mencatat siapa menulis apa` : "",
        ].filter(Boolean)
      : [
          p.me ? `${p.me}% I wrote myself` : "",
          p.edited ? `${p.edited}% began as Claude's draft and I rewrote them` : "",
          p.claude ? `${p.claude}% are Claude's draft${allRead ? ", which I read and checked" : ""}` : "",
          p.unknown ? `${p.unknown}% were written before the site recorded who wrote what` : "",
        ].filter(Boolean);
    const total = s.total.toLocaleString(id ? "id-ID" : "en-US");
    lead = id
      ? `Dari ${total} kata di artikel ini, ${pctList(parts, "dan")}. Claude adalah asisten AI dari Anthropic.`
      : `Of the ${total} words in this article, ${pctList(parts, "and")}. Claude is an AI assistant from Anthropic.`;
  }
  return {
    heading,
    lead,
    ...(a.did.trim() ? { did: { label: id ? "Yang saya kerjakan" : "What I did", text: a.did.trim() } } : {}),
    ...(a.claude.trim() ? { claude: { label: id ? "Yang dibantu Claude" : "What Claude helped with", text: a.claude.trim() } } : {}),
    // Say when the guess was written only as far as the studio saw it: before
    // any of Claude's draft was in the study, or later.
    ...(guessLocked(a)
      ? {
          guess: {
            label: a.guessBefore === "1"
              ? id ? "Tebakan saya, ditulis sebelum membaca draf Claude" : "My guess, written before I read Claude's draft"
              : id ? "Tebakan saya, ditulis setelah analisis dimulai" : "My guess, written after the analysis had started",
            text: a.guess.trim(),
          },
        }
      : {}),
    ...(a.found.trim() ? { found: { label: id ? "Yang ternyata ditunjukkan data" : "What the data showed", text: a.found.trim() } } : {}),
    ...(a.code ? { code: a.code } : {}),
  };
}

/** The box on a hand-written page (app/work/<name>), which has no blocks to
 *  count. A study says what a study says; an app page says how it was built. */
export function legacyNote(kind: "study" | "app", lang: "en" | "id"): MadeNote {
  if (kind === "study") return madeNote([], emptyAuthoring(), lang);
  const id = lang === "id";
  return {
    heading: id ? "Cara artikel ini dibuat" : "How this article was made",
    lead: id
      ? "Aplikasi ini saya bangun berpasangan dengan Claude Code, asisten AI dari Anthropic untuk menulis kode. Produk, desain dan keputusannya dari saya. Claude menulis sebagian besar kodenya dan ikut menulis halaman ini. Halaman ini terbit sebelum situs mencatat siapa menulis tiap paragraf, jadi belum ada angka pembagiannya."
      : "I built this app with Claude Code, Anthropic's AI coding assistant, working as a pair. The product, the design and the decisions are mine. Claude wrote much of the code and helped write this page. It went live before the site recorded who wrote each paragraph, so there is no exact split for it.",
  };
}

// ── The Role line (PRD A4) ───────────────────────────────────────────
// Older studies said "…charts and writing" in the Role row, as if every
// word were the author's. These are the honest lines, and a test for the
// old ones, so the editor can offer the swap on articles already live.
export const HONEST_ROLE = {
  en: "Chosen, checked and published by me; calculations, charts and first draft made with Claude",
  id: "Saya memilih, memeriksa dan menerbitkan; hitungan, grafik dan draf pertama dikerjakan bersama Claude",
} as const;
export const roleLang = (label: string): "en" | "id" | null =>
  /^role$/i.test(label.trim()) ? "en" : /^peran$/i.test(label.trim()) ? "id" : null;
export const oldRole = (row: { label: string; value: string }): boolean =>
  roleLang(row.label) !== null && /(writing|tulisan)\s*\.?$/i.test(row.value.trim());
