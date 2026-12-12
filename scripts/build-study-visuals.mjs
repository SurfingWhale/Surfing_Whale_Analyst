// scripts/build-study-visuals.mjs
// Draws the diagrams and charts used in the studio-written case studies and
// writes them to public/work/studies/<project>/ as WebP (body figures) and
// 640×800 JPEG folder sheets. Every number here comes from the project's own
// repository; the comment next to each figure says where.
//
//   node scripts/build-study-visuals.mjs
//
// Screenshots (home.webp) are taken from the live sites and are not redrawn here.
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const OUT = "public/work/studies";
const C = {
  ink: "#111111", body: "#55534e", muted: "#8a8780", line: "#d9d6cf", paper: "#fbfaf8", card: "#ffffff",
  blue: "#2154a4", blueSoft: "#e4ebf6", green: "#2f7d5b", greenSoft: "#dcebe3",
  amber: "#a8650f", amberSoft: "#f5e7cf", red: "#b3412e", redSoft: "#f5dfd9", grey: "#efeeea",
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function T(x, y, s, o = {}) {
  const { size = 18, weight = 400, fill = C.ink, anchor = "start", lh = 1.35, mono = false, ls = 0 } = o;
  const lines = Array.isArray(s) ? s : [s];
  const fam = mono ? "DejaVu Sans Mono, monospace" : "Inter, sans-serif";
  return lines.map((l, i) => `<text x="${x}" y="${y + i * size * lh}" font-family="${fam}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" letter-spacing="${ls}">${esc(l)}</text>`).join("");
}
const R = (x, y, w, h, o = {}) => {
  const { fill = C.card, stroke = C.line, r = 12, dash = "", sw = 1.5 } = o;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`;
};
const A = (x1, y1, x2, y2, o = {}) => {
  const { stroke = C.muted, dash = "" } = o;
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="2" ${dash ? `stroke-dasharray="${dash}"` : ""} marker-end="url(#ah)"/>`;
};
const P = (d, o = {}) => `<path d="${d}" fill="none" stroke="${o.stroke || C.muted}" stroke-width="2" ${o.dash ? `stroke-dasharray="${o.dash}"` : ""} marker-end="url(#ah)"/>`;
const pill = (x, y, s, fill, color, size = 14) => {
  const w = s.length * size * 0.6 + 22;
  return R(x, y - size - 6, w, size + 14, { fill, stroke: "none", r: (size + 14) / 2 }) + T(x + 11, y + 1, s, { size, weight: 600, fill: color });
};

function frame(w, h, kicker, title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.muted}"/></marker></defs>
<rect width="${w}" height="${h}" fill="${C.paper}"/>
${T(56, 64, kicker.toUpperCase(), { size: 14, weight: 600, fill: C.muted, ls: 1.6 })}
${T(56, 102, title, { size: 30, weight: 650, fill: C.ink })}
${body}
</svg>`;
}

async function emit(dir, name, svg, sheet = false) {
  mkdirSync(`${OUT}/${dir}`, { recursive: true });
  const png = await sharp(Buffer.from(svg), { density: 144 }).png().toBuffer();
  await sharp(png).webp({ quality: 90 }).toFile(`${OUT}/${dir}/${name}.webp`);
  const m = await sharp(png).metadata();
  console.log(`${dir}/${name}.webp`, m.width, m.height);
  return png;
}

/** A 640×800 folder sheet: the picture fitted to the width at the top, paper below. */
async function sheet(dir, name, src) {
  const m = await sharp(src).metadata();
  let img;
  if (m.width / m.height > 0.9) {
    // Landscape: fit to the width, top-aligned on paper, so nothing is cut off.
    const fit = await sharp(src).resize(640).toBuffer();
    img = await sharp({ create: { width: 640, height: 800, channels: 3, background: C.paper } })
      .composite([{ input: fit, top: 0, left: 0 }]).jpeg({ quality: 86 }).toBuffer();
  } else {
    img = await sharp(src).resize(640, 800, { fit: "cover", position: "top" }).jpeg({ quality: 86 }).toBuffer();
  }
  await sharp(img).toFile(`${OUT}/${dir}/${name}.jpg`);
  console.log(`${dir}/${name}.jpg`);
}

/** A folder sheet cut from a screenshot: a 4:5 region, scaled to 640×800. */
async function crop(dir, name, src, left, top, width) {
  const img = await sharp(src).extract({ left, top, width, height: Math.round(width * 1.25) }).resize(640, 800).jpeg({ quality: 86 }).toBuffer();
  await sharp(img).toFile(`${OUT}/${dir}/${name}.jpg`);
  console.log(`${dir}/${name}.jpg`);
}
const cardPng = async (...a) => sharp(Buffer.from(card(...a)), { density: 72 }).png().toBuffer();

/** A portrait card for a folder sheet: a big figure and a few lines. */
function card(kicker, big, lines, accent = C.blue) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="800" viewBox="0 0 640 800">
<rect width="640" height="800" fill="${C.paper}"/>
${T(48, 80, kicker.toUpperCase(), { size: 18, weight: 600, fill: C.muted, ls: 2 })}
${T(44, 260, big, { size: 150, weight: 700, fill: accent, ls: -4 })}
${T(48, 340, lines, { size: 30, weight: 500, fill: C.ink, lh: 1.3 })}
</svg>`;
}

/** Commits per ISO week, first to last, empty weeks kept. Counts from `git log`. */
function rhythm(kicker, title, weeks, note) {
  const W = 1200, H = 460, x0 = 80, y0 = 380, ch = 220;
  const max = Math.max(...weeks.map((w) => w[1]));
  const bw = (W - x0 - 60) / weeks.length;
  let bars = "";
  weeks.forEach(([label, n, show], i) => {
    const h = n ? Math.max(4, (n / max) * ch) : 0;
    const x = x0 + i * bw + 4;
    bars += n ? `<rect x="${x}" y="${y0 - h}" width="${bw - 8}" height="${h}" rx="4" fill="${C.blue}"/>` : `<rect x="${x}" y="${y0 - 3}" width="${bw - 8}" height="3" rx="1.5" fill="${C.line}"/>`;
    if (n) bars += T(x + (bw - 8) / 2, y0 - h - 10, String(n), { size: 15, weight: 600, anchor: "middle" });
    if (show) bars += T(x + (bw - 8) / 2, y0 + 30, label, { size: 14, fill: C.muted, anchor: "middle" });
  });
  return frame(W, H, kicker, title, `<line x1="${x0}" y1="${y0}" x2="${W - 56}" y2="${y0}" stroke="${C.line}" stroke-width="1.5"/>${bars}${T(56, 440, note, { size: 15, fill: C.body })}`);
}

// ── CraftLeadTree ────────────────────────────────────────────────────────
// docs/PRD.md (modules, goals, audit table); src/lib/parseEntry.js (real output below).
async function craftleadtree() {
  const d = "craftleadtree";
  const mods = [
    ["Home", "What is due today, what is waiting"],
    ["Work", "Cards: log time, re-estimate, complete"],
    ["Projects", "Progress and an owner on every card"],
    ["Planning", "This week's capacity vs hours left"],
    ["Content", "Each piece from idea to release"],
    ["Clients", "Read from the work, not a second list"],
  ];
  let b = "";
  mods.forEach(([t, s], i) => {
    const x = 56 + (i % 3) * 368, y = 150 + Math.floor(i / 3) * 150;
    b += R(x, y, 344, 124) + T(x + 24, y + 48, t, { size: 24, weight: 650 }) + T(x + 24, y + 86, s, { size: 17, fill: C.body });
  });
  b += T(56, 470, "Desktop keeps a sidebar; a phone gets a bottom bar and no drawer. Goal from the PRD: new work in two taps or fewer.", { size: 16, fill: C.body });
  const screens = await emit(d, "modules", frame(1200, 500, "CraftLeadTree · the app", "Six screens, one question each", b));

  // Paste-to-fill. Input on the left; right side is parseEntry()'s actual output for it.
  const input = ["Judul: Foto menu musim hujan", "Tenggat: 5 Desember 2026", "Estimasi: 2,5 jam"];
  let p = R(56, 150, 470, 230, { fill: C.card });
  p += T(80, 186, "PASTED", { size: 13, weight: 600, fill: C.muted, ls: 1.4 });
  p += T(80, 232, input, { size: 19, mono: true, lh: 1.7 });
  p += A(540, 265, 650, 265);
  p += T(595, 300, ["in the browser:", "no network, no AI"], { size: 14, fill: C.muted, anchor: "middle" });
  p += R(664, 150, 480, 230, { fill: C.card });
  p += T(688, 186, "NEW ITEM FORM, FILLED", { size: 13, weight: 600, fill: C.muted, ls: 1.4 });
  const rows = [["Title", "Foto menu musim hujan"], ["Due", "2026-12-05"], ["Effort", "2.5 h"], ["Kind", "Work"]];
  rows.forEach(([k, v], i) => { p += T(688, 232 + i * 38, k, { size: 17, fill: C.body }) + T(800, 232 + i * 38, v, { size: 17, weight: 600 }); });
  p += T(56, 430, "Keys work in English or Indonesian, dates like “5 Desember 2026”, effort like “2,5 jam”. You check the form before saving.", { size: 16, fill: C.body });
  const paste = await emit(d, "paste-to-fill", frame(1200, 470, "CraftLeadTree · paste to fill", "Paste a message, get a work item", p));

  // Work Inbox handshake (PRD goal 5, core flow 2).
  let w = "";
  w += R(56, 170, 250, 150, { fill: C.grey }) + T(80, 212, "SalesPal", { size: 22, weight: 650 }) + T(80, 246, ["or any companion app,", "own database"], { size: 16, fill: C.body });
  w += A(306, 245, 426, 245) + T(366, 232, "outbox", { size: 14, fill: C.muted, anchor: "middle" });
  w += R(430, 150, 330, 190, { fill: C.blueSoft, stroke: C.blue }) + T(456, 194, "Work Inbox", { size: 22, weight: 650, fill: C.blue }) + T(456, 228, ["Every item waits here", "for a person to decide"], { size: 16, fill: C.body });
  w += pill(456, 310, "Accept", C.greenSoft, C.green) + pill(560, 310, "Reject", C.redSoft, C.red);
  w += A(760, 215, 880, 215) + R(884, 150, 260, 120) + T(908, 192, "Work list", { size: 22, weight: 650 }) + T(908, 226, "with owner and project", { size: 16, fill: C.body });
  w += P("M 595 340 Q 595 400 181 400 L 181 324", { dash: "6 6" }) + T(388, 428, "the answer is written back to the sender", { size: 15, fill: C.muted, anchor: "middle" });
  w += T(56, 460, "Nothing is typed twice, and neither app reaches into the other's data.", { size: 16, fill: C.body });
  await emit(d, "work-inbox", frame(1200, 500, "CraftLeadTree · other apps hand work in", "Work arrives; a person accepts it", w));

  // Audit of the PRD's own 12 findings: 5 fixed, 1 removed until built, 2 partly done, 4 open.
  const seg = [["Fixed", 5, C.green, C.greenSoft], ["Removed until built", 1, C.blue, C.blueSoft], ["Partly done", 2, C.amber, C.amberSoft], ["Open", 4, C.red, C.redSoft]];
  let a = "", x = 56; const full = 1088;
  seg.forEach(([l, n, c, s]) => { const ww = (n / 12) * full; a += `<rect x="${x}" y="160" width="${ww - 6}" height="70" rx="10" fill="${s}" stroke="${c}" stroke-width="1.5"/>` + T(x + 20, 205, String(n), { size: 30, weight: 700, fill: c }); x += ww; });
  x = 56; seg.forEach(([l, n, c]) => { a += `<circle cx="${x + 7}" cy="272" r="7" fill="${c}"/>` + T(x + 22, 278, l, { size: 16, fill: C.body }); x += 230; });
  const open = ["Duplicate menu entries open the same screens", "Team members share no workspace yet", "No address per page, so no back button between modules", "No automated tests"];
  a += T(56, 340, "STILL OPEN", { size: 13, weight: 600, fill: C.muted, ls: 1.4 });
  open.forEach((s, i) => { a += T(56, 376 + i * 32, "–  " + s, { size: 17, fill: C.ink }); });
  const audit = await emit(d, "audit", frame(1200, 530, "CraftLeadTree · audited against its own PRD", "Twelve findings, and where each one stands", a));

  await sheet(d, "sheet-1", await cardPng("Audited", "12", ["findings against its own", "PRD: 5 fixed, 4 still", "open, listed by name"], C.green));
  await sheet(d, "sheet-2", await cardPng("Paste to fill", "2 taps", ["to new work from anywhere,", "the bar the PRD sets"]));
  await sheet(d, "sheet-3", "../craftleadtree/public/brand/craftleadtree-mark.png");
}

// ── UNTMD Sport ──────────────────────────────────────────────────────────
// Lead form + Firestore rules (13/13), client selection (13/13 server tests),
// commits per week from git log at d6cabf5.
async function untmd() {
  const d = "untmd";
  let l = "";
  l += T(56, 160, "BEFORE", { size: 13, weight: 600, fill: C.red, ls: 1.4 });
  l += R(56, 176, 220, 90) + T(80, 228, "Book button", { size: 19, weight: 600 });
  l += A(276, 221, 366, 221) + R(370, 176, 280, 90, { fill: C.grey }) + T(394, 214, "Email or WhatsApp", { size: 19, weight: 600 }) + T(394, 244, "the visitor leaves the site", { size: 15, fill: C.body });
  l += A(650, 221, 740, 221, { dash: "6 6" }) + R(744, 176, 400, 90, { fill: C.redSoft, stroke: C.red, dash: "6 6" }) + T(768, 214, "Database: no enquiries, ever", { size: 19, weight: 600, fill: C.red }) + T(768, 244, "a zero that meant “not wired”", { size: 15, fill: C.body });
  l += T(56, 330, "AFTER", { size: 13, weight: 600, fill: C.green, ls: 1.4 });
  l += R(56, 346, 220, 90) + T(80, 398, "Lead form", { size: 19, weight: 600 });
  l += A(276, 391, 366, 391) + R(370, 346, 280, 90, { fill: C.greenSoft, stroke: C.green }) + T(394, 384, "Firestore", { size: 19, weight: 600, fill: C.green }) + T(394, 414, "the one public write", { size: 15, fill: C.body });
  l += A(650, 391, 740, 391) + R(744, 346, 400, 90) + T(768, 384, "Leads card in the admin", { size: 19, weight: 600 }) + T(768, 414, "outsiders can't read or delete", { size: 15, fill: C.body });
  l += T(56, 490, "The rules were tested case by case against production: 13 of 13 passed.", { size: 16, fill: C.body });
  const leads = await emit(d, "leads", frame(1200, 530, "UNTMD Sport · the leads card", "Why the dashboard said “not wired” instead of 0", l));

  let s = "";
  const steps = [["Private link", "one per session"], ["Client marks photos", "up to their quota"], ["Sends the choice", "then it locks"], ["I edit those", "the ones they chose"]];
  steps.forEach(([t, u], i) => { const x = 56 + i * 276; s += R(x, 160, 244, 110) + T(x + 22, 205, t, { size: 19, weight: 600 }) + T(x + 22, 238, u, { size: 15, fill: C.body }); if (i < 3) s += A(x + 244, 215, x + 272, 215); });
  s += R(56, 310, 1088, 96, { fill: C.blueSoft, stroke: C.blue }) + T(80, 350, "Checked on the server, not in the browser", { size: 18, weight: 650, fill: C.blue }) + T(80, 382, "quota · unknown photo ids · the lock after sending — 13 of 13 tests pass", { size: 16, fill: C.body });
  s += R(56, 436, 1088, 70, { fill: "none", dash: "6 6" }) + T(80, 478, "Not built yet: reading straight from the shoot's Google Drive folder. Today photos go into the site library first.", { size: 16, fill: C.body });
  const select = await emit(d, "photo-selection", frame(1200, 550, "UNTMD Sport · client photo selection", "Clients pick their own photos", s));

  const wk = [["10 Aug", 69, 1], ["", 4], ["24 Aug", 48, 1], ["", 44], ["", 0], ["14 Sep", 2, 1], ["", 2], ["", 0], ["", 0], ["", 0], ["", 0], ["26 Oct", 1, 1]];
  await emit(d, "rhythm", rhythm("UNTMD Sport · commits per week", "170 commits, nearly all of them in four weeks", wk, "Week of: dates mark the Monday. Source: the repository's own history."));

  await sheet(d, "sheet-1", await cardPng("Lead form rules", "13/13", ["cases passed, tested", "against production"], C.green));
  await sheet(d, "sheet-2", await cardPng("The admin", "10", ["tabs: prices, schedule,", "stories, leads, photos,", "all without touching code"]));
  await crop(d, "sheet-3", `${OUT}/untmd/home.webp`, 0, 0, 640);
}

// ── BeUntamed ────────────────────────────────────────────────────────────
// docs/PRD-dead-ends-and-the-audit.md §2 (five notFound() routes), header (3 passes, 17 fixes), §8 (4).
async function beuntamed() {
  const d = "beuntamed";
  const routes = ["an unknown gallery", "a page past the last plate", "plate number zero", "a genre that isn't one of five", "the darkroom's album route"];
  let g = "";
  routes.forEach((r, i) => { const y = 150 + i * 66; g += R(56, y, 330, 50, { r: 10 }) + T(76, y + 32, r, { size: 17 }); g += P(`M 386 ${y + 25} C 470 ${y + 25}, 470 290, 540 290`); });
  g += R(544, 220, 270, 140, { fill: C.redSoft, stroke: C.red, dash: "6 6" }) + T(568, 266, "Before", { size: 15, weight: 600, fill: C.red }) + T(568, 300, ["the framework's blank", "screen: nothing to click"], { size: 17 });
  g += A(814, 290, 870, 290) + R(874, 220, 270, 140, { fill: C.greenSoft, stroke: C.green }) + T(898, 266, "After", { size: 15, weight: 600, fill: C.green }) + T(898, 300, ["one root not-found", "page closes all five"], { size: 17 });
  g += T(56, 510, "It reads no database, so the page the site falls back to can't itself fail.", { size: 16, fill: C.body });
  const dead = await emit(d, "dead-ends", frame(1200, 550, "BeUntamed · the worst finding", "Five dead ends, one fix", g));

  const nums = [["3", "passes", C.ink], ["17", "fixes", C.green], ["4", "false alarms left alone", C.amber], ["9", "owner-only actions, each checked", C.blue]];
  let n = "";
  nums.forEach(([v, l, c], i) => { const x = 56 + i * 276; n += R(x, 150, 252, 200) + T(x + 24, 260, v, { size: 84, weight: 700, fill: c, ls: -2 }) + T(x + 24, 306, l.length > 18 ? [l.slice(0, l.lastIndexOf(" ", 18)), l.slice(l.lastIndexOf(" ", 18) + 1)] : l, { size: 17, fill: C.body }); });
  n += T(56, 410, "Plus every row-level security policy read against what the product intends: all but one held.", { size: 16, fill: C.body });
  const audit = await emit(d, "audit", frame(1200, 450, "BeUntamed · the audit in numbers", "What three passes turned up", n));

  const wk = [["17 Aug", 6, 1], ["", 0], ["31 Aug", 43, 1], ["", 59], ["", 43], ["", 41], ["28 Sep", 9, 1], ["", 0], ["", 0], ["", 0], ["", 0], ["", 0], ["", 0], ["", 0], ["", 0], ["30 Nov", 44, 1]];
  await emit(d, "rhythm", rhythm("BeUntamed · commits per week", "245 commits over four months", wk, "A September build, a quiet October and November, then a December return. Week of: dates mark the Monday."));

  await sharp("../beuntamedphoto/public/lanes/food-600.webp").webp({ quality: 86 }).toFile(`${OUT}/${d}/food-lane.webp`);
  await sheet(d, "sheet-1", await cardPng("The audit", "17", ["fixes in three passes,", "and 4 false alarms", "left alone on purpose"], C.green));
  await sheet(d, "sheet-2", "../beuntamedphoto/public/lanes/food-600.webp");
  await crop(d, "sheet-3", `${OUT}/beuntamed/home.webp`, 600, 0, 640);
}

// ── Visufavor ────────────────────────────────────────────────────────────
async function visufavor() {
  const d = "visufavor";
  let f = "";
  f += R(470, 250, 260, 150, { fill: C.ink, stroke: C.ink }) + T(600, 312, "Visufavor", { size: 24, weight: 650, fill: "#fff", anchor: "middle" }) + T(600, 344, "static HTML, no build", { size: 15, fill: "#cfcac0", anchor: "middle" });
  // photos
  f += R(56, 150, 300, 110, { fill: C.blueSoft, stroke: C.blue }) + T(80, 192, "Photo archive feed", { size: 19, weight: 600, fill: C.blue }) + T(80, 224, "one upload shows in both sites", { size: 15, fill: C.body });
  f += A(356, 205, 468, 285);
  f += R(56, 290, 300, 80, { fill: "none", dash: "6 6" }) + T(80, 337, "if it's down: 14 saved photos", { size: 16, fill: C.body }); f += A(356, 330, 468, 320, { dash: "6 6" });
  // copy
  f += R(56, 420, 300, 110) + T(80, 462, "One content file", { size: 19, weight: 600 }) + T(80, 494, "a sync script writes it into the page", { size: 15, fill: C.body });
  f += A(356, 470, 500, 402);
  // salespal
  f += R(844, 150, 300, 110, { fill: C.greenSoft, stroke: C.green }) + T(868, 192, "SalesPal: prices", { size: 19, weight: 600, fill: C.green }) + T(868, 224, "fallback: last good copy", { size: 15, fill: C.body });
  f += A(844, 205, 732, 285);
  f += R(844, 420, 300, 110, { fill: C.greenSoft, stroke: C.green }) + T(868, 462, "SalesPal: leads", { size: 19, weight: 600, fill: C.green }) + T(868, 494, "sign-ups, offers, shoot briefs", { size: 15, fill: C.body });
  f += A(700, 402, 844, 470);
  f += T(56, 590, "A check on every push fails if the page and the content file ever drift apart.", { size: 16, fill: C.body });
  const flow = await emit(d, "data-flow", frame(1200, 630, "Visufavor · where everything comes from", "A static site with nothing kept twice", f));
  await sheet(d, "sheet-1", await cardPng("No build step", "0", ["things kept twice:", "photos, prices and leads", "come from other systems"]));
  await sheet(d, "sheet-2", await cardPng("Visufavor", "30 s", ["from liking the work", "to a WhatsApp chat:", "the goal after research"], C.green));
  await crop(d, "sheet-3", `${OUT}/visufavor/hero-left.webp`, 30, 0, 640);
}

// ── Excelsio ─────────────────────────────────────────────────────────────
// src/data/courses.ts: lessons and minutes per course; every videoUrl is null.
async function excelsio() {
  const d = "excelsio";
  const courses = [["Excel untuk Pemula", "Fundamentals", 5, 79], ["Formula yang Wajib Lo Tau", "Fundamentals", 4, 95], ["Pivot Table", "Intermediate", 3, 52], ["Visualisasi Data dengan Chart", "Intermediate", 2, 35], ["Tips Produktivitas Excel", "Tips & Tricks", 2, 24], ["Excel untuk Keuangan", "Advanced", 2, 55]];
  const col = { Fundamentals: [C.green, C.greenSoft], Intermediate: [C.blue, C.blueSoft], "Tips & Tricks": [C.amber, C.amberSoft], Advanced: [C.red, C.redSoft] };
  let c = ""; const x0 = 430, maxW = 520;
  courses.forEach(([t, cat, n, min], i) => {
    const y = 150 + i * 62; const w = (min / 95) * maxW; const [k, s] = col[cat];
    c += T(56, y + 30, t, { size: 18, weight: 600 }) + `<rect x="${x0}" y="${y + 8}" width="${w}" height="34" rx="6" fill="${s}" stroke="${k}" stroke-width="1.5"/>`;
    c += T(x0 + w + 12, y + 31, `${n} lessons · ${min} min`, { size: 15, fill: C.body });
  });
  let x = 56; Object.entries(col).forEach(([l, [k]]) => { c += `<circle cx="${x + 7}" cy="550" r="7" fill="${k}"/>` + T(x + 22, 556, l, { size: 15, fill: C.body }); x += 190; });
  c += T(56, 600, "18 lessons, 340 minutes planned. Videos recorded so far: 0 of 18.", { size: 16, weight: 600, fill: C.ink });
  const courseChart = await emit(d, "courses", frame(1200, 640, "Excelsio · the curriculum", "Six courses, from first cell to cash flow", c));

  let r = "";
  const st = [["Search", "shipped 3 Aug 2026", C.green, C.greenSoft, ""], ["Quiz", "4 questions per lesson", C.muted, C.card, "6 6"], ["Certificate", "for a score of 70% or more", C.muted, C.card, "6 6"]];
  st.forEach(([t, s, k, bg, dash], i) => { const xx = 56 + i * 372; r += R(xx, 160, 330, 120, { fill: bg, stroke: k, dash }) + T(xx + 24, 208, t, { size: 22, weight: 650, fill: k === C.muted ? C.ink : k }) + T(xx + 24, 244, s, { size: 16, fill: C.body }); if (i < 2) r += A(xx + 330, 220, xx + 368, 220); });
  r += T(56, 330, "The order was fixed when the plan was approved on 1 August 2026. Dashed means not built yet.", { size: 16, fill: C.body });
  await emit(d, "roadmap", frame(1200, 370, "Excelsio · what comes next", "One shipped, two to go, in this order", r));

  await sharp("../excelsiolearningcamp/public/banner.png").resize(1200).webp({ quality: 86 }).toFile(`${OUT}/${d}/banner.webp`);
  await sheet(d, "sheet-1", await cardPng("Excelsio", "18", ["lessons in six courses,", "in Bahasa Indonesia,", "free and no sign-up"], C.green));
  await sheet(d, "sheet-2", "../excelsiolearningcamp/public/fish-duotone.webp");
  await crop(d, "sheet-3", `${OUT}/excelsio/home.webp`, 0, 0, 640);
}

// ── vibing-director ──────────────────────────────────────────────────────
// src/commands/init.js (the .wolf files), src/utils/prompt-builder.js (what each prompt reads).
async function vibing() {
  const d = "vibing-director";
  let v = "";
  v += R(400, 150, 400, 330, { fill: C.ink, stroke: C.ink, r: 16 }) + T(428, 194, ".wolf/", { size: 22, weight: 650, fill: "#fff", mono: true });
  const files = [["identity.md", "who the project is"], ["anatomy.md", "a map of its files"], ["cerebrum.md", "rules, don't-repeat list"], ["memory.md", "append-only session log"], ["buglog.json", "bug history"], ["agents.json", "the team roster"]];
  files.forEach(([f, s], i) => { v += T(428, 238 + i * 38, f, { size: 16, fill: "#fff", mono: true }) + T(590, 238 + i * 38, s, { size: 14, fill: "#cfcac0" }); });
  const roles = [["Advisor", "vd advisor", "thinks before any code", 170], ["Dev", "vd dev", "writes the code", 290], ["Prod", "vd commit", "commits and ships", 410]];
  roles.forEach(([n, cmd, s, y]) => { v += R(56, y - 40, 290, 90, { fill: C.blueSoft, stroke: C.blue }) + T(80, y - 6, n, { size: 20, weight: 650, fill: C.blue }) + T(80, y + 24, cmd + "  ·  " + s, { size: 14, fill: C.body }); v += A(400, y, 350, y); });
  v += R(854, 230, 290, 170) + T(878, 270, "A fresh session", { size: 19, weight: 600 }) + T(878, 304, ["gets the role's brief,", "the log's last lines and", "the don't-repeat list,", "copied to the clipboard"], { size: 15, fill: C.body });
  v += A(800, 315, 850, 315);
  v += T(56, 530, "Each session appends what it did, so the next one starts where the last stopped.", { size: 16, fill: C.body });
  const loop = await emit(d, "memory-loop", frame(1200, 570, "vibing-director · how a session starts", "Three roles, one memory on disk", v));
  await sheet(d, "sheet-1", await cardPng(".wolf/", "6", ["memory files every", "session reads first", "and writes back to"]));
  await sheet(d, "sheet-2", await cardPng("vibing-director", "3", ["roles share one", "memory folder:", "Advisor, Dev, Prod"]));
}

await craftleadtree();
await untmd();
await beuntamed();
await visufavor();
await excelsio();
await vibing();
