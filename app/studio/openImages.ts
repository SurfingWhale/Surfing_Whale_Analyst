// app/studio/openImages.ts
//
// Free-to-use archive photos for the parallax card (17 Dec 2026), searched
// from the browser: Wikimedia Commons, and Openverse, which gathers the open
// collections of the Smithsonian, the Met, Flickr Commons (the Library of
// Congress and other archives) and more. Only public domain, CC0, CC BY and
// CC BY-SA come back; anything marked non-commercial, no-derivatives or
// non-free is dropped here and again by the save route (cards.ts).
//
// Both services answer the browser directly (they allow any origin), so
// nothing goes through the site's server until a photo is picked; then it is
// copied into the site's own storage, so the page never depends on an
// archive staying up.
import type { CardCredit } from "@/app/lib/writing";
import { openLicense } from "@/app/lib/reading/cards";
import { downscale } from "@/app/darkroom/downscale";

export interface OpenImage {
  key: string;
  title: string;
  /** A small picture for the results grid. */
  thumb: string;
  /** Where the full picture can be copied from, best first. */
  full: string[];
  width: number;
  height: number;
  credit: CardCredit;
}

const strip = (html: unknown) =>
  String(html ?? "").replace(/<[^>]*>/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/\s+/g, " ").trim();

// Commons often repeats the artist ("Unknown author Unknown author"); keep one copy.
const authorOf = (html: unknown) => {
  const a = strip(html).replace(/^(.+?)\s+\1$/, "$1").slice(0, 120);
  return !a || /^unknown( author| photographer| artist)?$/i.test(a) ? "Unknown" : a;
};

const yearOf = (raw: unknown) => strip(raw).match(/\b(1[5-9]\d\d|20[0-2]\d)\b/)?.[1] ?? "";

type CommonsInfo = {
  url: string;
  thumburl?: string;
  width: number;
  height: number;
  descriptionurl: string;
  mime: string;
  extmetadata?: Record<string, { value?: unknown }>;
};

async function commons(q: string): Promise<OpenImage[]> {
  const u = new URL("https://commons.wikimedia.org/w/api.php");
  Object.entries({
    action: "query", format: "json", origin: "*", generator: "search",
    gsrsearch: `${q} filetype:bitmap`, gsrnamespace: "6", gsrlimit: "24",
    prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "1280",
    iiextmetadatafilter: "LicenseShortName|License|Artist|DateTimeOriginal|ObjectName|NonFree",
  }).forEach(([k, v]) => u.searchParams.set(k, v));
  const res = await fetch(u);
  if (!res.ok) throw new Error(`Commons ${res.status}`);
  const data = (await res.json()) as { query?: { pages?: Record<string, { title: string; index?: number; imageinfo?: CommonsInfo[] }> } };
  const pages = Object.values(data.query?.pages ?? {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
  const out: OpenImage[] = [];
  for (const p of pages) {
    const ii = p.imageinfo?.[0];
    if (!ii || !/^image\/(jpeg|png|webp|tiff|gif)$/.test(ii.mime)) continue;
    const m = ii.extmetadata ?? {};
    if (m.NonFree?.value && String(m.NonFree.value) !== "false") continue;
    const license = openLicense(m.LicenseShortName?.value) || openLicense(m.License?.value);
    if (!license) continue;
    const thumb = ii.thumburl ? ii.thumburl.replace(/\/1280px-/, "/330px-") : ii.url;
    out.push({
      key: `c:${p.title}`,
      title: strip(m.ObjectName?.value) || p.title.replace(/^File:/, "").replace(/\.[a-z]+$/i, ""),
      thumb,
      full: ii.thumburl ? [ii.thumburl, ii.url] : [ii.url],
      width: ii.width,
      height: ii.height,
      credit: {
        author: authorOf(m.Artist?.value),
        year: yearOf(m.DateTimeOriginal?.value),
        license,
        source: ii.descriptionurl,
        via: "Wikimedia Commons",
      },
    });
  }
  return out;
}

type OvImage = {
  id: string;
  title?: string;
  url: string;
  thumbnail?: string;
  creator?: string;
  license: string;
  license_version?: string;
  foreign_landing_url?: string;
  source?: string;
  provider?: string;
  width?: number;
  height?: number;
};

/** "smithsonian_national_museum_of_american_history" → "Smithsonian National Museum Of American History". */
const nice = (s = "") => s.replace(/[_-]+/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()).trim();

async function openverse(q: string): Promise<OpenImage[]> {
  const u = new URL("https://api.openverse.org/v1/images/");
  u.searchParams.set("q", q);
  u.searchParams.set("license", "cc0,pdm,by,by-sa");
  u.searchParams.set("page_size", "20");
  u.searchParams.set("mature", "false");
  const res = await fetch(u);
  if (!res.ok) throw new Error(`Openverse ${res.status}`);
  const data = (await res.json()) as { results?: OvImage[] };
  const out: OpenImage[] = [];
  for (const r of data.results ?? []) {
    // Commons results come from Commons itself, with their dates.
    if (r.provider === "wikimedia" || r.source === "wikimedia") continue;
    const raw = r.license === "cc0" ? "CC0" : r.license === "pdm" ? "Public domain" : `CC ${r.license} ${r.license_version ?? ""}`;
    const license = openLicense(raw);
    const source = r.foreign_landing_url ?? "";
    if (!license || !/^https:\/\//.test(source)) continue;
    const api = `https://api.openverse.org/v1/images/${r.id}/thumb/`;
    out.push({
      key: `o:${r.id}`,
      title: strip(r.title) || "Untitled",
      thumb: r.thumbnail ?? api,
      full: [`${api}?full_size=true`, r.url, r.thumbnail ?? api],
      width: r.width ?? 0,
      height: r.height ?? 0,
      credit: {
        author: strip(r.creator).slice(0, 120) || "Unknown",
        license,
        source,
        via: `Openverse (${nice(r.source || r.provider)})`,
      },
    });
  }
  return out;
}

/** Both archives at once; one failing still returns the other's photos. */
export async function searchOpenImages(q: string): Promise<{ images: OpenImage[]; failed: string[] }> {
  const query = q.trim();
  if (!query) return { images: [], failed: [] };
  const [c, o] = await Promise.allSettled([commons(query), openverse(query)]);
  const failed = [
    ...(c.status === "rejected" ? ["Wikimedia Commons"] : []),
    ...(o.status === "rejected" ? ["Openverse"] : []),
  ];
  const a = c.status === "fulfilled" ? c.value : [];
  const b = o.status === "fulfilled" ? o.value : [];
  // Interleaved, so neither archive buries the other.
  const images: OpenImage[] = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i]) images.push(a[i]);
    if (b[i]) images.push(b[i]);
  }
  return { images, failed };
}

/** The first of the addresses that lets the browser copy the picture. */
async function fetchImage(urls: string[]): Promise<File> {
  for (const url of urls) {
    try {
      const res = await fetch(url, { mode: "cors", credentials: "omit" });
      if (!res.ok) continue;
      const blob = await res.blob();
      if (!blob.type.startsWith("image/") || blob.size < 2000) continue;
      return new File([blob], "archive-photo", { type: blob.type });
    } catch {
      // The archive would not share it with the browser; try the next.
    }
  }
  throw new Error("That archive would not let the browser copy this photo. Try another one.");
}

export interface CardImage {
  url: string;
  width: number;
  height: number;
}

/** Compress and store a card picture in the site's own storage. */
export async function sendCardImage(file: File, keepAlpha = false): Promise<CardImage> {
  const small = await downscale(file, 2000, { keepAlpha });
  const body = new FormData();
  body.append("file", small.file);
  body.append("width", String(small.width));
  body.append("height", String(small.height));
  const res = await fetch("/api/studio/card-image", { method: "POST", body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.url) throw new Error(data.error ?? `Upload failed (HTTP ${res.status}).`);
  return { url: data.url, width: small.width, height: small.height };
}

/** A picked archive photo, copied into the site's storage. */
export async function takeOpenImage(img: OpenImage): Promise<CardImage> {
  return sendCardImage(await fetchImage(img.full));
}
