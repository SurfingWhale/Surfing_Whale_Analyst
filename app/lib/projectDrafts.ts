// app/lib/projectDrafts.ts
// Draft case studies written from each project's own repository. Every one
// goes in as a DRAFT (published = false): nothing here is public until Fauzy
// reads it in /studio → Projects and presses Publish.
//
// Two ways in, same result:
// - the "Import drafts" button in /studio → Projects (app/api/studio/project/import);
// - supabase/draft-projects.sql, written from this file by
//   scripts/build-draft-projects.mjs, pasted into Supabase → SQL Editor.
// Both add a slug only if it is not there yet, and fill an existing row only
// while it is still an empty draft. Nothing already written is overwritten.
//
// Rules these drafts were written to (docs/PUBLISHING-RULES.md):
// - every claim comes from the repo named in its "Source" row;
// - no prices, phone numbers, emails, client names or other people's details;
// - nothing about the bank work;
// - no links except the project's own live domain.
//
// Plain data with type-only imports, so the build script can load it with
// `node --experimental-strip-types`.
import type { Block } from "./writing";
import type { MadeRow, Track } from "./projects";

export interface ProjectDraft {
  slug: string;
  title: string;
  short: string;
  kicker: string;
  claim: string;
  method: string;
  track: Track;
  sort: number;
  date: string;
  link: string;
  facts: string[];
  made: MadeRow[];
  blocks: Block[];
}

const p = (text: string): Block => ({ kind: 'paragraph', text });
const h = (text: string): Block => ({ kind: 'heading', text });
const b = (text: string): Block => ({ kind: 'bullet', text });
const q = (text: string): Block => ({ kind: 'quote', text });

export const PROJECT_DRAFTS: ProjectDraft[] = [
  // ── CraftLeadTree ─────────────────────────────────────────────────────
  // The row already exists as an empty shelf slot (seed-projects.sql).
  // The generator only fills it while it is still empty.
  {
    slug: 'craftleadtree',
    title: "A small studio's week, on one screen",
    short: 'CraftLeadTree',
    kicker: 'Product · Nov–Dec 2026',
    claim:
      "A small studio's work lives in chats, notes and someone's memory. CraftLeadTree puts the work, the hours left and who is carrying it on one screen, and lets other apps hand work in instead of having it typed twice.",
    method: 'Product · a local-first PWA for a small creative team’s work, capacity and publishing',
    track: 'apps',
    sort: 5,
    date: '2026-12-01',
    link: '',
    facts: ['Product + build', 'PWA · local-first', '2026'],
    made: [
      { label: 'Role', value: 'Product, design and build' },
      { label: 'Stack', value: 'React and Vite, Tailwind, a Workbox service worker; saved in the browser first, with optional Firebase Auth and Firestore sync' },
      { label: 'Tested', value: 'No automated tests yet. Checked against its own PRD in a 12-finding audit table' },
      { label: 'Span', value: '30 November to 1 December 2026, 33 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/craftleadtree at commit f7482b2, with docs/PRD.md' },
    ],
    blocks: [
      h('The problem'),
      p("Small creative studios rarely lose work because nobody is busy. They lose it because the work sits in five places at once: a chat, a note, a spreadsheet, somebody's head. Every Monday asks the same three questions. What is due, how many hours are still left on it, and who is already full?"),
      h('What it is'),
      p('CraftLeadTree is an operations app for a small studio. Home opens on today: what is due and what is waiting. Work is a list of cards, and each one opens a sheet where you log time, re-estimate or complete it. Planning sets the week’s capacity against the hours still open. Content follows each piece through a publishing pipeline. Clients are read from the work itself, so there is no second list to keep in sync.'),
      h('The decisions that shaped it'),
      b('Local first. Everything saves to the browser before anything else, so the app works with no account and no network. Signing in only adds sync.'),
      b('Paste instead of retype. The New item form takes pasted text and fills itself: JSON, “Key: value” lines with English or Indonesian keys, dates like “5 Desember 2026”, effort like “2,5 jam”. The parser runs in the browser with no network call and no AI, and you review the result before saving.'),
      b('Other apps hand work in. A companion app such as SalesPal writes work to its own outbox; CraftLeadTree listens to it and shows each item in a Work Inbox to accept or reject, then writes the answer back. Each app keeps its own database.'),
      b('Phone and desktop navigate differently on purpose. On a phone the bottom bar is the navigation, so the hamburger drawer that duplicated it was removed.'),
      b('Roles before invites. Each team member carries an access level, Owner, Manager, Member or Viewer, and the interface hides what that level cannot do.'),
      h('Measured against its own brief'),
      p('The PRD sets the bar in plain terms: every visible control does something, and a new user can create work in two taps or fewer from anywhere. I audited the app against it in a table of twelve findings. Several are fixed; the rest are listed as open rather than quietly dropped.'),
      h('What is not done'),
      p('This is two days of work, and the gaps are where you would expect. There are no automated tests. The shared workspace, the email invites and the Firestore role rules are written but not yet tested, so I do not count team mode as finished. Assigning work started as free-text names and has only partly moved onto real accounts.'),
    ],
  },

  // ── UNTMD Sport ───────────────────────────────────────────────────────
  {
    slug: 'untmd-sport',
    title: 'A photography business that runs from its own site',
    short: 'UNTMD Sport',
    kicker: 'Product · Aug–Oct 2026',
    claim:
      'UNTMD Sport is my sports photography service, mostly padel. The public site sells coverage by session length; behind it, an admin runs the schedule, pricing, stories, leads and client photo selection without touching code.',
    method: 'Product · the site and back office of my own photography service',
    track: 'apps',
    sort: 70,
    date: '2026-10-29',
    link: 'https://untmd-sports.vercel.app',
    facts: ['Product + build', 'Web · Indonesia', '2026'],
    made: [
      { label: 'Role', value: 'Owner, product and design; built with Claude Code as a pair' },
      { label: 'Stack', value: 'Next.js 15 and Tailwind v4; Firebase Auth and Firestore; Supabase Storage; Vercel Analytics' },
      { label: 'Tested', value: '13 of 13 server tests on photo selection limits; 13 of 13 Firestore rules cases on the lead form, run against production' },
      { label: 'Span', value: '12 August to 29 October 2026, 170 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/untmd_sport at commit d6cabf5, with its docs/PRD files' },
    ],
    blocks: [
      h('The business behind it'),
      p('I shoot sport, mostly padel, and sell coverage by session length, from one hour to four. The site has two jobs: show the work well enough that someone books, and run the business after the booking so the admin does not live in five different apps.'),
      h('The admin'),
      p('Behind a Google sign-in sits a panel with tabs for home, analytics, gallery, pricing, schedule, content, stories, collage, watermark and client selection. Pricing and story pages are edited there and appear on the site without a deploy.'),
      h('An honest zero is not a zero'),
      p('When I asked for a home tab with leads, schedule and pricing, two of the six things had nothing behind them. Every call to action on the site was an email or WhatsApp link that took the visitor off the site, so no enquiry had ever reached the database. The leads card said exactly that and named the fix, instead of showing a zero that would read as “no leads this month”.'),
      p('The fix shipped next: a lead form that writes to Firestore. It is the only collection anyone can write to without logging in, so its rules were tested case by case against production, 13 of 13, including the two that matter most: nobody outside can read or delete a lead.'),
      h('A calendar pull, without a new secret'),
      p('Signing in with Google gives identity, not calendar access. A background sync would have meant storing a long-lived refresh token for a feature one person uses a few times a month. So the schedule tab has a manual, one-way pull: grant calendar read in a popup, pick a calendar, and the next six months land in the form, not the database. I delete anything personal, then save.'),
      h('Clients pick their own photos'),
      p('After a shoot the client gets a private link, marks the photos they want edited and sends the choice. The quota, unknown photo ids and the lock after sending are all enforced on the server, and all 13 tests pass. Each session is one JSON file in Supabase Storage rather than a Postgres table, because that needed no setup and could be tested the same day; the cost is no atomic writes, which one client per link can live with.'),
      p('It is half finished, and the PRD says so on its first line. Photos still have to be uploaded to the site library first. Reading straight from the shoot’s Google Drive folder is the part that makes it useful for a 200-photo shoot, and it is not built yet.'),
      h('Rebuilt once instead of patched twice'),
      p('The collage tool began as boxes in a grid. Seven reference layouts broke two of its assumptions: the background can be a photo, not only a colour, and photos overlap freely at different sizes instead of sitting in cells. Patching both would have left two render paths fighting each other, so the model was replaced once: one frame, one ground, and freely placed photos and text on top.'),
      h('Checked'),
      p('Accessibility and UI audits on 15 August 2026 found five high-severity issues, and all five are fixed. The project keeps a ledger of shipped work apart from its open list, so done and not done are never mixed.'),
    ],
  },

  // ── BeUntamed ─────────────────────────────────────────────────────────
  {
    slug: 'beuntamed',
    title: 'A photo archive, and the audit that found its dead ends',
    short: 'BeUntamed',
    kicker: 'Product · Aug–Dec 2026',
    claim:
      'BeUntamed is my photographic archive: open galleries, galleries held back for members, a guestbook and an owner-only darkroom. The part worth reading is the audit, three passes and seventeen fixes, and the four things that looked broken and were not.',
    method: 'Product · a photo archive on Next.js and Supabase, with a security and dead-end audit',
    track: 'apps',
    sort: 71,
    date: '2026-12-06',
    link: 'https://beuntamed-photo.vercel.app',
    facts: ['Product + build', 'Web · archive', '2026'],
    made: [
      { label: 'Role', value: 'Owner, product and design; built with Claude Code as a pair' },
      { label: 'Stack', value: 'Next.js 16; Supabase Auth, Postgres with row-level security, and Storage; a design-token stylesheet; GitHub Actions' },
      { label: 'Tested', value: 'A measure harness that asserts the design brief; checks on every push; an audit of every row-level security policy' },
      { label: 'Span', value: '23 August to 6 December 2026, 245 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/beuntamedphoto at commit 3c9a7c1, with docs/PRD-dead-ends-and-the-audit.md' },
    ],
    blocks: [
      h('What it is'),
      p('An archive for my photographs. Visitors browse open galleries by genre. Some galleries are held back: a visitor can see that they exist, and a signed-in member can open them through links that expire after an hour. There is a guestbook, and a darkroom where I upload, sort and feature photos. The first account to sign up becomes the owner; nobody else can.'),
      p('The archive also feeds other sites. A small feed endpoint serves photos by genre, and my food and product photography site reads from it, so one upload shows up in both places.'),
      h('Security that was checked, not assumed'),
      b('Visitors could once promote themselves to owner by sending one field. A migration now allows profile updates to the display name only, and a trigger refuses self-promotion.'),
      b('No service-role key is deployed. Every write goes through the signed-in user and the database’s own policies.'),
      b('All nine darkroom server actions check for the owner before doing anything. The audit listed them by name.'),
      b('Every row-level security policy was read against what the product intends. All but one held, and the one that did not is written up in the audit.'),
      h('The audit: three passes, seventeen fixes'),
      p('I asked for an audit of dead ends, loops and bugs. The worst finding was simple: the site had no 404 and no error page. Five different routes ended on the framework’s blank default screen, with nothing to click. One root not-found page closed all five.'),
      p('Others were less visible. The sign-in redirect could be pointed at another website, and the same faulty check existed in three copies; it now parses the address properly in one place. Six components each asked the server who the visitor was on every page load, six uncacheable requests for one answer, now shared as one. The photo uploader had six awaited steps and not one error handler.'),
      h('Four things that looked wrong and were not'),
      q('Suspect the instrument before the code.'),
      p('The build tool called a modern CSS selector a typo eight times; reading the built stylesheet showed every rule shipped intact. Two files with near-identical names looked duplicated; they do different jobs. A spacing defect the design notes described had already been fixed by a later rule, and “fixing” it again changed nothing at five widths. Each of these was one step from being corrected into a real bug.'),
      h('What is still open'),
      p('The audit ends with what it did not cover and what needs my own hands: two image re-exports, a privacy and terms page, and two database migrations to run. They are listed in the repository rather than left out of the story.'),
    ],
  },

  // ── Visufavor ─────────────────────────────────────────────────────────
  {
    slug: 'visufavor',
    title: 'A studio site with no build step and one source of truth',
    short: 'Visufavor',
    kicker: 'Product · Aug–Oct 2026',
    claim:
      'Visufavor is my food and product photography studio. The site is plain HTML, CSS and JavaScript with no build step, but its photos, prices and leads all come from my other systems, so nothing is kept in two places.',
    method: 'Product · a static studio site wired to an archive feed and a sales tool',
    track: 'apps',
    sort: 72,
    date: '2026-10-29',
    link: 'https://visufavor.vercel.app',
    facts: ['Product + build', 'Static web · Indonesia', '2026'],
    made: [
      { label: 'Role', value: 'Owner, product and design; built with Claude Code as a pair' },
      { label: 'Stack', value: 'Static HTML, CSS and JavaScript; Supabase for uploads; Firebase Google sign-in for the admin; a Python sync script; GitHub Actions' },
      { label: 'Tested', value: 'A content check on every push: text in sync with the page, seed in sync, every JSON file parses' },
      { label: 'Span', value: '18 August to 29 October 2026, 47 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/visufavor at commit cec0928' },
    ],
    blocks: [
      h('The brief'),
      p('Visufavor shoots for restaurants, home kitchens and food labels. The first version of the site was built before any research, and the research that followed was blunt: the look held up, but there was no WhatsApp button, no packages, and nothing that showed it was a working studio. Indonesian food and drink buyers start anything transactional on WhatsApp, not by email, so the goal became simple: someone who likes the work can start a conversation in under 30 seconds.'),
      h('Photos come from the archive'),
      p('The gallery reads from my photo archive’s feed first, so a photo I upload there appears here without touching this repository. If the feed cannot be reached, the page falls back to a saved export of 14 photos, so a visitor never sees an empty gallery.'),
      h('Text has one source'),
      p('All page copy lives in one content file. Search engines still need the words in the HTML itself, so a small sync script writes the content into the page, and the check that runs on every push fails if the two ever drift apart. The same check rebuilds the seed data and parses every JSON file.'),
      h('Prices and leads live in the sales tool'),
      p('The shoot menu reads its prices from SalesPal, the sales tool I built separately, and can be edited there or in the site’s own admin; if SalesPal cannot be reached, the menu uses the last good copy and then the content file. Leads land in SalesPal too: every new member on first sign-in, anyone who takes the welcome offer, and every shoot brief planned on the account page, which also opens WhatsApp with the brief filled in.'),
      p('SalesPal is the one place every one of my sites sends its leads, so a lead from this site is never left sitting in an inbox.'),
      h('Why no framework'),
      p('A studio site changes its photos and its prices far more often than its layout. Keeping the site static keeps it fast and cheap to host, and moving the parts that change into the archive and the sales tool means the site itself rarely needs a deploy.'),
    ],
  },

  // ── Excelsio Learning Camp ────────────────────────────────────────────
  {
    slug: 'excelsio',
    title: 'Free Excel lessons in Bahasa Indonesia',
    short: 'Excelsio',
    kicker: 'Product · Jun–Aug 2026',
    claim:
      'Excelsio Learning Camp is a free site for learning Excel in Bahasa Indonesia: six courses, eighteen lessons, progress saved without an account. The course structure is built; the videos are not recorded yet.',
    method: 'Product · a learning site with file-based content and no accounts',
    track: 'apps',
    sort: 73,
    date: '2026-08-03',
    link: 'https://excelsio-learning-camp.vercel.app',
    facts: ['Product + build', 'Web · Bahasa Indonesia', '2026'],
    made: [
      { label: 'Role', value: 'Product, design and content structure; built with Claude Code as a pair' },
      { label: 'Stack', value: 'Next.js and TypeScript; course content in one typed data file; progress in the browser’s local storage' },
      { label: 'Span', value: '23 June to 3 August 2026, 18 commits' },
      { label: 'Source', value: 'Repository SurfingWhale/excelsiolearningcamp at commit 77037ba' },
    ],
    blocks: [
      h('Why'),
      p('Most good Excel tutorials are in English, what exists in Indonesian is scattered across random videos and blogs, and paid course platforms put a sign-up and a payment between a learner and the first lesson. Excelsio is a free, structured curriculum in Bahasa Indonesia, from zero to advanced, for beginners, students, fresh graduates and office workers.'),
      p('The rule for the experience is three steps: open, watch, continue. That is why there are no accounts.'),
      h('What is built'),
      b('Six courses and eighteen lessons, kept in one typed content file, so adding a lesson is an edit and not a database migration.'),
      b('Progress saved in the browser, with no account and no sign-up between a learner and the first lesson.'),
      b('A category filter, and a command-palette search that shipped on 3 August 2026.'),
      b('A risograph visual identity, two-colour print with paper grain, so the site is easy to remember.'),
      h('What comes next, in order'),
      p('A plan for interactive features was approved on 1 August 2026 with a fixed order: search first, then a four-question quiz at the end of each lesson, then a certificate for a score of 70 percent or more. Search is done. The quiz and the certificate are not built yet.'),
      h('What is honest to say'),
      p('Every lesson has a place for its video, and none of the eighteen videos is recorded yet. Today Excelsio is a finished structure waiting for its content, and I would rather say that here than let the course list suggest otherwise.'),
    ],
  },

  // ── vibing-director ───────────────────────────────────────────────────
  {
    slug: 'vibing-director',
    title: 'A director for AI coding sessions',
    short: 'vibing-director',
    kicker: 'Tool · May 2026',
    claim:
      'vibing-director is a small command-line tool that runs Claude Code as a team of three roles, Advisor, Dev and Prod, sharing one file-based project memory so each new session starts knowing what the last one learned.',
    method: 'Tool · a CLI that gives AI coding sessions roles and shared memory',
    track: 'early',
    sort: 74,
    date: '2026-05-19',
    link: '',
    facts: ['Tool', 'Node.js CLI', '2026'],
    made: [
      { label: 'Role', value: 'Design and build' },
      { label: 'Stack', value: 'Node.js command-line tool; plain Markdown and JSON files for memory' },
      { label: 'Status', value: 'Version 0.0.1, a pre-release scaffold, not yet published to npm' },
      { label: 'Source', value: 'Repository SurfingWhale/vibing_director at commit fc80334' },
    ],
    blocks: [
      h('The problem'),
      p('An AI coding session forgets everything when it ends. The next one rediscovers the same files, repeats the same mistakes and re-asks the same questions. And one session asked to plan, build and ship at once tends to do all three a little worse.'),
      h('How it works'),
      p('Running vd init creates a .wolf folder in the project: who the project is, a map of its files, the conventions and decisions to keep, an append-only session log, a bug history and the team roster. Each role command, vd advisor, vd dev or vd commit, builds a prompt from that role’s brief plus the last lines of the log and the list of things not to repeat, and copies it to the clipboard to paste into a fresh session.'),
      b('Advisor thinks through the problem before any code.'),
      b('Dev writes the code.'),
      b('Prod commits and ships.'),
      h('Where it stands'),
      p('It is an early scaffold, one commit, and not on npm yet. I include it because the idea, roles plus a shared memory the sessions write back to, is how I have worked with AI coding tools on every project since.'),
    ],
  },
];
