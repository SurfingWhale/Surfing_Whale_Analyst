// Run: node scripts/verify-mobile-motion.mjs [port]   (default 3477)
//
// "Pas gw scroll ke bawah, interactive di mobile-nya hilang… mapnya gede
// banget di mobile." Past the first screen a phone had nothing that answered
// the thumb: the case folders only open on hover, so every one stayed shut —
// a column of blank white cards with a title at the foot — and the map plate
// was a 390px square that pushed the name off the first screen.
//
//   A  on a phone, a folder scrolled into the middle of the screen opens
//   B  ... and shuts again once it is scrolled away
//   C  on a desktop, scrolling alone opens nothing (hover still decides)
//   D  the map plate is a plate, not a screen: at most 300px tall on a phone
//   E  the plate moves with the scroll (where scroll timelines exist)
//   F  with reduced motion, the plate is still
//   G  the work stage's live row follows the scroll and steps forward
//   H  on a phone the folders sit two to a row, four to a track at first,
//      and the section stays under 2,000px (stacked, it was 2,740 for two
//      groups and 2,868+ for three)
//   I  the shelf on screen has its folders open, so the maps show
//   J  "show all" brings the rest of a long track in
//   N  on a phone the index shows one track at a time, picked from tabs
//   K  on a desktop the folders are still a grid, side by side
//   L  prose inks in as it rises: the words of a paragraph low on the screen
//      are faint, the same words higher up are full ink, and the sentence
//      still reads as written (copy, search, screen readers)
//   M  with reduced motion every word is full ink wherever it is
//
// Proved against the bug: with CaseFolder no longer observing the folder
// (io.observe removed), A fails; with the plate's height back at 46svh, D fails; with
// the scroll-driven animation removed, E fails; with the rail's phone
// classes taken out (folders stacked again), H fails; with the ink
// animation removed, L fails.
import { chromium } from 'playwright';

const PORT = process.argv[2] || '3477';
const URL_ = `http://localhost:${PORT}/`;
let fails = 0;
const check = (name, ok, got) => {
  console.log(`  ${ok ? 'PASS' : 'FAIL'}  ${name}${ok ? '' : '  -> ' + got}`);
  if (!ok) fails++;
};

const b = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium' });

async function open(ctxOpts) {
  const ctx = await b.newContext(ctxOpts);
  // The guest-note card floats in partway down the page and would sit over
  // the controls under test; a returning visitor has already dismissed it.
  await ctx.addInitScript(() => { try { localStorage.setItem('sw-visitor-card', String(Date.now())); } catch {} });
  const p = await ctx.newPage();
  await p.goto(URL_, { waitUntil: 'networkidle' });
  await p.waitForTimeout(3500); // the intro
  return { ctx, p };
}

const centre = (p, sel, i = 0) => p.evaluate(([sel, i]) => {
  const el = document.querySelectorAll(sel)[i];
  const r = el.getBoundingClientRect();
  scrollTo(0, scrollY + r.top + r.height / 2 - innerHeight / 2);
}, [sel, i]);

const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };

{
  const { ctx, p } = await open(phone);
  const n = await p.locator('a.group:has(svg path.fill-folder), button.group:has(svg path.fill-folder)').count();
  check('guard: the page has case folders', n >= 2, `${n} folders`);

  console.log('-- A, B. folders on a phone --');
  await centre(p, 'svg path.fill-folder', 0);
  await p.waitForTimeout(800);
  const openNow = await p.evaluate(() => {
    const f = document.querySelector('svg path.fill-folder').closest('a,button');
    return f.hasAttribute('data-folder-open');
  });
  check('A  a folder in the middle of the screen is open', openNow, 'still shut');
  await p.evaluate(() => scrollTo(0, 0));
  await p.waitForTimeout(800);
  const shut = await p.evaluate(() =>
    !document.querySelector('svg path.fill-folder').closest('a,button').hasAttribute('data-folder-open'));
  check('B  scrolled away, it shuts', shut, 'still open');

  console.log('-- D, E. the map plate --');
  const plate = await p.evaluate(() => {
    // The frame, which clips: the picture inside it is scaled while it moves.
    const f = document.querySelector('.hero-plate-frame');
    return f ? Math.round(f.getBoundingClientRect().height) : -1;
  });
  check('D  the plate is at most 300px tall', plate > 0 && plate <= 300, `${plate}px`);
  const scaleAt = async (y) => {
    await p.evaluate((y) => scrollTo(0, y), y);
    await p.waitForTimeout(400);
    return p.evaluate(() => getComputedStyle(document.querySelector('.hero-plate-frame > img')).transform);
  };
  const top = await p.evaluate(() => document.querySelector('.hero-plate-frame').getBoundingClientRect().top + scrollY);
  const t1 = await scaleAt(Math.max(0, top - 700));
  const t2 = await scaleAt(top + 100);
  check('E  the plate moves with the scroll', t1 !== t2 && t1 !== 'none', `${t1} vs ${t2}`);

  console.log('-- G. the work stage --');
  const rows = await p.locator('[data-stage-row]').count();
  await centre(p, '[data-stage-row]', Math.min(3, rows - 1));
  await p.waitForTimeout(700);
  const live = await p.evaluate(() => {
    const rs = [...document.querySelectorAll('[data-stage-row]')];
    const mid = innerHeight / 2;
    const near = rs.map((r) => Math.abs(r.getBoundingClientRect().top + r.getBoundingClientRect().height / 2 - mid));
    const want = near.indexOf(Math.min(...near));
    const shift = (i) => getComputedStyle(rs[i].firstElementChild).transform;
    return { want, wantShift: shift(want), otherShift: shift(want === 0 ? 1 : 0) };
  });
  check('G  the row in the middle steps forward, the others do not',
    live.wantShift !== 'none' && live.wantShift !== live.otherShift, JSON.stringify(live));
  const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check('   nothing scrolls sideways', over <= 0, `${over}px`);

  console.log('-- H, I, J. the folder shelf --');
  const sec = await p.evaluate(() => Math.round(document.querySelector('#project').closest('section').getBoundingClientRect().height));
  check('H  the folders section is under 2,000px', sec < 2000, `${sec}px`);
  const shelf = () => p.evaluate(() => {
    const r = document.querySelectorAll('[data-folder-rail]')[0];
    const cards = [...r.children].filter((c) => c.getClientRects().length > 0);
    const rs = cards.map((c) => c.getBoundingClientRect());
    return {
      total: r.children.length,
      shown: cards.length,
      twoUp: rs.length >= 2 && Math.abs(rs[0].top - rs[1].top) < 2 && rs[1].left > rs[0].right,
      open: cards.filter((c) => c.querySelector('[data-folder-open]')).length,
    };
  });
  await centre(p, '[data-folder-rail]', 0);
  await p.waitForTimeout(900);
  const h0 = await shelf();
  check('H  two folders to a row', h0.twoUp, JSON.stringify(h0));
  check('H  at most four shown at first', h0.shown === Math.min(4, h0.total), JSON.stringify(h0));
  check('I  the shelf on screen has its folders open', h0.open === h0.shown, JSON.stringify(h0));
  if (h0.total > 4) {
    await p.locator('[data-folder-more]').first().click();
    await p.waitForTimeout(600);
    const h1 = await shelf();
    check('J  show all brings in the rest', h1.shown === h1.total, JSON.stringify(h1));
  }

  console.log('-- N. the index, one track at a time --');
  const tabs = await p.locator('[data-stage-tab]').count();
  if (tabs > 1) {
    const visible = () => p.evaluate(() =>
      [...document.querySelectorAll('[data-stage-row]')].filter((r) => r.getClientRects().length > 0).length);
    const before = await visible();
    const all = await p.locator('[data-stage-row]').count();
    check('N  fewer rows than the whole index', before < all, `${before} of ${all}`);
    await p.locator('[data-stage-tab]').nth(1).click();
    await p.waitForTimeout(400);
    const after = await visible();
    const sel = await p.locator('[data-stage-tab]').nth(1).getAttribute('aria-selected');
    check('N  a tab switches the track', sel === 'true' && after > 0, `${sel} ${after}`);
  }

  console.log('-- L. ink --');
  const ink = async (offset) => {
    await p.evaluate((o) => {
      const e = document.querySelector('#CV .ink');
      scrollTo(0, e.getBoundingClientRect().top + scrollY - o);
    }, offset);
    await p.waitForTimeout(500);
    return p.evaluate(() => {
      const e = document.querySelector('#CV .ink');
      const ws = [...e.querySelectorAll('.ink-word')];
      const op = (w) => Number(getComputedStyle(w).opacity);
      return { last: op(ws[ws.length - 1]), text: e.textContent };
    });
  };
  const low = await ink(790);
  const high = await ink(200);
  check('L  low on the screen the last word is faint', low.last < 0.6, String(low.last));
  check('L  higher up it is full ink', high.last > 0.95, String(high.last));
  // The one thing only the scroll-linked version does — the one-shot
  // fallback also starts faint and ends inked, so faint-then-full alone
  // cannot tell them apart. Scrolled back, a scrubbed word un-inks.
  const back = await ink(790);
  check('L  scrolled back down, it un-inks — it follows the scroll', back.last < 0.6, String(back.last));
  check('L  the sentence reads as written',
    high.text === 'Accounting first, then data. That order matters: I learned to care whether a number reconciles before I learned to plot one. Most of what is here started because something looked off and I wanted to know why.',
    high.text);

  const over2 = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check('   the shelf does not make the page scroll sideways', over2 <= 0, `${over2}px`);
  await ctx.close();
}

{
  console.log('-- C. a desktop --');
  const { ctx, p } = await open({ viewport: { width: 1280, height: 900 } });
  await centre(p, 'svg path.fill-folder', 0);
  await p.mouse.move(5, 5);
  await p.waitForTimeout(800);
  const opened = await p.evaluate(() =>
    document.querySelector('svg path.fill-folder').closest('a,button').hasAttribute('data-folder-open'));
  check('C  scrolling alone opens nothing', !opened, 'opened by scroll');
  const grid = await p.evaluate(() => {
    const cs = [...document.querySelectorAll('[data-folder-rail]')[0].children].map((c) => c.getBoundingClientRect());
    return cs.length >= 2 && Math.abs(cs[0].top - cs[1].top) < 2 && cs[1].left > cs[0].right;
  });
  check('K  the folders are side by side in a grid', grid, 'not a grid');
  await ctx.close();
}

{
  console.log('-- F. reduced motion --');
  const { ctx, p } = await open({ ...phone, reducedMotion: 'reduce' });
  const top = await p.evaluate(() => document.querySelector('.hero-plate-frame').getBoundingClientRect().top + scrollY);
  const at = async (y) => {
    await p.evaluate((y) => scrollTo(0, y), y);
    await p.waitForTimeout(300);
    return p.evaluate(() => getComputedStyle(document.querySelector('.hero-plate-frame > img')).transform);
  };
  const a = await at(Math.max(0, top - 700));
  const c = await at(top + 100);
  check('F  the plate is still', a === c, `${a} vs ${c}`);
  await p.evaluate(() => {
    const e = document.querySelector('#CV .ink');
    scrollTo(0, e.getBoundingClientRect().top + scrollY - 790);
  });
  await p.waitForTimeout(500);
  const faint = await p.evaluate(() =>
    Math.min(...[...document.querySelectorAll('#CV .ink-word')].map((w) => Number(getComputedStyle(w).opacity))));
  check('M  every word is full ink, even low on the screen', faint > 0.99, String(faint));
  await ctx.close();
}

console.log(fails ? `\n${fails} FAILED` : '\nALL PASS');
await b.close();
process.exit(fails ? 1 : 0);
