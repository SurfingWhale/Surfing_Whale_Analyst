// scripts/build-gallery.mjs
//
// Lists the pictures each study keeps in public/work/<folder>/, so the phone
// front page can show a study's own charts side by side instead of one cover.
// Run before every build (package.json "build"), so a study whose charts are
// committed gets its gallery with no database column and no hand-typed list.
//
// Shared folders (sheets, stage, studies) hold pictures of several studies at
// once and are left out: a sibling there is another study's picture.
import { readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = join(process.cwd(), "public", "work");
const SHARED = new Set(["sheets", "stage", "studies", "maps", "fonts"]);
const PICTURE = /\.(png|jpe?g|webp)$/i;
const SKIP = /phone|thumb|logo|mark|poster|favicon|og-|^og\.|reel|robot/i;

const out = {};
for (const dir of readdirSync(root).sort()) {
  if (SHARED.has(dir)) continue;
  const full = join(root, dir);
  if (!statSync(full).isDirectory()) continue;
  const files = readdirSync(full)
    .filter((f) => PICTURE.test(f) && !SKIP.test(f))
    .sort();
  if (files.length) out[dir] = files;
}
// The app write-ups keep their own pictures one level down, in
// public/work/studies/<app>/. Listed as "studies/<app>". Their screens and
// diagrams come first, the home screen first of all; the typeset sheet-N
// cards (a number and a line) last.
const studies = join(root, "studies");
const rank = (f) => (/^home\./.test(f) ? 0 : /^sheet-/.test(f) ? 2 : 1);
for (const dir of readdirSync(studies).sort()) {
  const full = join(studies, dir);
  if (!statSync(full).isDirectory()) continue;
  const files = readdirSync(full)
    .filter((f) => PICTURE.test(f) && !SKIP.test(f))
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b));
  if (files.length) out[`studies/${dir}`] = files;
}
writeFileSync(
  join(process.cwd(), "app", "lib", "gallery.json"),
  JSON.stringify(out, null, 1) + "\n",
);
console.log(`gallery: ${Object.keys(out).length} folders`);
