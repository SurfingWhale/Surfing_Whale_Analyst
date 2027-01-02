// app/lib/substack.ts
// Fauzy's Substack, read from the publication's public RSS feed so a new post
// shows up as a card on /writing by itself. Nothing is stored here: the cards
// link out, and if the feed is slow, broken or not set the list is empty and
// the page carries on without it.

/** The publication's address, e.g. "https://name.substack.com" (a custom
 *  domain works too). Empty means no Substack section anywhere. The
 *  environment variable is for trying another feed locally. */
const SUBSTACK = process.env.SUBSTACK_URL ?? "https://fauzy409960.substack.com";

export interface SubstackPost {
  url: string;
  title: string;
  excerpt: string;
  /** ISO date, or "" when the feed's date cannot be read. */
  date: string;
  /** "" when the post has no cover. Only hosts in IMAGE_HOSTS. */
  image: string;
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

function decode(text: string): string {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name: string) => {
    if (name[0] !== "#") return ENTITIES[name.toLowerCase()] ?? whole;
    const code = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : whole;
  });
}

function field(item: string, tag: string): string {
  const raw = item.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`))?.[1] ?? "";
  const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  return decode(cdata ? cdata[1] : raw).replace(/\s+/g, " ").trim();
}

/** Where covers may come from: Substack's own host, and Unsplash, which its
 *  editor offers. Each needs its line in next.config.ts too. */
const IMAGE_HOSTS = ["substackcdn.com", "images.unsplash.com"];

/** The original file behind a Substack image address, whatever size was asked. */
const original = (url: string) => url.slice(url.lastIndexOf("/") + 1);

function httpsUrl(value: string, hosts?: string[]): string {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && (!hosts || hosts.includes(url.hostname)) ? url.href : "";
  } catch {
    return "";
  }
}

export function parseFeed(xml: string): SubstackPost[] {
  // A post without a cover is sent with the publication's logo instead. The
  // same logo on card after card says nothing, so those cards go without.
  const logo = original(field(xml.split("<item>")[0].match(/<image>[\s\S]*?<\/image>/)?.[0] ?? "", "url"));
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].flatMap(([, whole]) => {
    // The full article sits in content:encoded and may quote any tag at all.
    const item = whole.replace(/<content:encoded>[\s\S]*?<\/content:encoded>/g, "");
    const url = httpsUrl(field(item, "link"));
    const title = field(item, "title");
    if (!url || !title) return [];
    const image = httpsUrl(decode(item.match(/<enclosure[^>]*\surl="([^"]+)"/)?.[1] ?? ""), IMAGE_HOSTS);
    const when = new Date(field(item, "pubDate"));
    return [{
      url,
      title,
      excerpt: field(item, "description"),
      date: Number.isNaN(when.getTime()) ? "" : when.toISOString(),
      image: logo && original(image) === logo ? "" : image,
    }];
  });
}

/** Newest first, as the feed has them (Substack sends the latest twenty). */
export async function listSubstack(): Promise<SubstackPost[]> {
  const home = httpsUrl(SUBSTACK);
  if (!home) return [];
  try {
    const res = await fetch(new URL("/feed", home), {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) throw new Error(`feed answered ${res.status}`);
    return parseFeed(await res.text());
  } catch (err) {
    console.error("Substack feed failed:", err instanceof Error ? err.message : err);
    return [];
  }
}
