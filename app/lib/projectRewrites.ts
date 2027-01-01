// app/lib/projectRewrites.ts
// Second versions of the six studio-written case studies: a warmer voice and
// real pictures. Fauzy read the first versions as too stiff and too bare.
//
// Nothing here writes to the database. In /studio → Projects, opening one of
// these projects shows "Load the prepared rewrite", which fills the editor
// and stops there. Only Fauzy's own Update or Save puts it on the site.
//
// Matched by short name, because saving in the studio renamed the slugs.
//
// The same rules as the first drafts (docs/PUBLISHING-RULES.md): every claim
// comes from the repo named in its Source row; no prices, phone numbers,
// emails, client names or other people's details; nothing about the bank
// work. Every picture is a file under public/work/studies/: screenshots of
// the live sites, and diagrams drawn by scripts/build-study-visuals.mjs from
// the repos' own numbers.
import type { Block } from "./writing";
import type { MadeRow, Sheet } from "./projects";
import { ARGUMENT_REWRITES } from "./projectArguments";

export interface ProjectRewrite {
  short: string;
  title: string;
  kicker: string;
  claim: string;
  method: string;
  facts: string[];
  made: MadeRow[];
  blocks: Block[];
  sheets: Sheet[];
  mark?: string;
  /** Written in Indonesian first: loading it clears the separate Indonesian version. */
  lang?: "id";
}

const p = (text: string): Block => ({ kind: "paragraph", text });
const h = (text: string): Block => ({ kind: "heading", text });
const b = (text: string): Block => ({ kind: "bullet", text });
const q = (text: string): Block => ({ kind: "quote", text });
const code = (text: string): Block => ({ kind: "code", text });
const img = (url: string, alt: string, width: number, height: number, caption = ""): Block => ({
  kind: "image", text: alt, url, width, height, ...(caption ? { caption } : {}),
});
const tbl = (rows: string[]): Block => ({ kind: "table", text: rows.join("\n") });
const S = "/work/studies";
const E = "/work/excelsio";
const emb = (url: string, text: string, caption: string): Block => ({ kind: "embed", url, text, caption });
const sheets = (dir: string, alt: string, n = 3): Sheet[] =>
  Array.from({ length: n }, (_, i) => ({ src: `${S}/${dir}/sheet-${i + 1}.jpg`, alt }));

export const PROJECT_REWRITES: ProjectRewrite[] = [
  // ── CraftLeadTree ─────────────────────────────────────────────────────
  {
    short: "CraftLeadTree",
    title: "A small studio's whole week, on one screen",
    kicker: "Product · Nov–Dec 2026",
    claim:
      "In a small studio the work lives in five places at once. I built CraftLeadTree to pull it onto one screen: what's due, how many hours are left, who's already full, and an inbox where my other apps can drop work in.",
    method: "Product · a local-first PWA for a small creative team's work, capacity and publishing",
    facts: ["Product + build", "PWA · local-first", "2026"],
    made: [
      { label: "Role", value: "Product, design and build" },
      { label: "Stack", value: "React and Vite, Tailwind, a Workbox service worker; saved in the browser first, with optional Firebase Auth and Firestore sync" },
      { label: "Tested", value: "No automated tests yet. Audited against its own PRD: 12 findings, 5 fixed, 4 open" },
      { label: "Span", value: "30 November to 1 December 2026, 33 commits" },
      { label: "Source", value: "Repository SurfingWhale/craftleadtree at commit f7482b2, with docs/PRD.md" },
    ],
    mark: `${S}/craftleadtree/mark.png`,
    sheets: sheets("craftleadtree", "CraftLeadTree"),
    blocks: [
      p("Monday morning in a small creative studio starts with the same three questions. What's due this week? How many hours are really left on it? And who on the team is already full? The answers sit in a chat, a notes app, a spreadsheet and somebody's memory, so the first hour goes to finding out where you stand."),
      p("CraftLeadTree is my answer to that hour. It's a small operations app that works offline, built in two very focused days."),
      img(`${S}/craftleadtree/modules.webp`, "The six screens of CraftLeadTree and the question each one answers", 2400, 1000, "Drawn from the module list in the project's PRD."),
      h("What you actually see"),
      p("Six screens, and each one answers one question. Home opens on today. Work is a list of cards: tap one to log time, re-estimate it or mark it done. Planning puts this week's capacity next to the hours still open, so overbooking shows up before it hurts. Content follows each piece from idea to release. Clients is read straight from the work, so there's no second list to keep in sync."),
      h("Paste it, don't retype it"),
      p("Briefs arrive as chat messages, and retyping them into a form is exactly the chore that makes people give up on a tool. So the New item form lets you paste instead. It understands English or Indonesian keys, dates like “5 Desember 2026” and effort like “2,5 jam”, then fills the form for you to check before saving."),
      img(`${S}/craftleadtree/paste-to-fill.webp`, "Pasted Indonesian text on the left, the filled New item form on the right", 2400, 940, "The right-hand side is the parser's real output for the text on the left."),
      p("The parser runs entirely in the browser: no network call, no AI. That was on purpose. It's instant, it works offline, and you can always see why it filled a field the way it did."),
      h("Other apps can hand work in"),
      p("I didn't want CraftLeadTree to be the one app that has to know everything. So other apps, like SalesPal, my sales tool, write work into their own outbox. CraftLeadTree picks it up in a Work Inbox, a person accepts or rejects each item, and the answer goes back to the sender. Each app keeps its own database, and nothing gets typed twice."),
      img(`${S}/craftleadtree/work-inbox.webp`, "Work flows from a companion app's outbox into the Work Inbox, then to the work list; the answer goes back to the sender", 2400, 1000),
      h("A few calls I'm happy with"),
      b("Local first. Everything saves in the browser before anything else, so it works with no account and no signal. Signing in only adds sync."),
      b("Phone and desktop are allowed to differ. On a phone the bottom bar is the navigation, so I removed the hamburger drawer that only repeated it."),
      b("Roles before invites. Every team member has an access level, Owner, Manager, Member or Viewer, and the interface hides what that level can't do."),
      h("Graded against its own brief"),
      p("The PRD sets the bar in plain words: every visible control does something, and a new user can create work in two taps or fewer from anywhere. I audited the app against it and wrote down twelve findings. Five are fixed, one control was pulled until it really works, two are partly done and four are still open. They stay on the list instead of quietly disappearing."),
      img(`${S}/craftleadtree/audit.webp`, "Twelve audit findings: five fixed, one removed until built, two partly done, four open", 2400, 1060, "From the audit table in the project's PRD."),
      h("Where it honestly stands"),
      p("Two days of work shows in the places you'd expect. There are no automated tests yet. Shared workspaces, email invites and the Firestore role rules are written but not tested, so I don't count team mode as finished. Assigning work started as free-text names and has only partly moved onto real accounts. Today it's a solid tool for one studio, and a team tool on paper."),
    ],
  },

  // ── UNTMD Sport ───────────────────────────────────────────────────────
  {
    short: "UNTMD Sport",
    title: "A photography business that runs from its own site",
    kicker: "Product · Aug–Oct 2026",
    claim:
      "I shoot sport, mostly padel, and UNTMD Sport is the whole business in one place: a site that sells coverage by the hour, and an admin behind it that runs the schedule, prices, stories, leads and client photo picks without me touching code.",
    method: "Product · the site and back office of my own photography service",
    facts: ["Product + build", "Web · Indonesia", "2026"],
    made: [
      { label: "Role", value: "Owner, product and design; built with Claude Code as a pair" },
      { label: "Stack", value: "Next.js 15 and Tailwind v4; Firebase Auth and Firestore; Supabase Storage; Vercel Analytics" },
      { label: "Tested", value: "13 of 13 server tests on photo selection; 13 of 13 Firestore rules cases on the lead form, run against production" },
      { label: "Span", value: "12 August to 29 October 2026, 170 commits" },
      { label: "Source", value: "Repository SurfingWhale/untmd_sport at commit d6cabf5, with its docs/PRD files" },
    ],
    sheets: sheets("untmd", "UNTMD Sport"),
    blocks: [
      p("I shoot sport, mostly padel, and sell coverage by session length, from one hour to four. The site has two jobs. Show the work well enough that someone books. Then run everything after the booking, so I'm not juggling five apps between shoots."),
      img(`${S}/untmd/home.webp`, "The UNTMD Sport home page: a padel player at the net under the line Untamed on court", 1280, 800, "The live site, December 2026."),
      h("An admin I actually use"),
      p("Behind a Google sign-in there's a panel with ten tabs: home, analytics, gallery, pricing, schedule, content, stories, collage, watermark and client selection. When I change a price or publish a story there, it's on the site straight away. No deploy, no code."),
      h("The day the dashboard said “not wired”"),
      p("When I asked for a home tab with leads, schedule and pricing, two of the six things turned out to have nothing behind them. Every Book button on the site was an email or WhatsApp link. The visitor left the site, and not one enquiry had ever reached the database."),
      p("A leads card showing 0 would have read like a slow month. So the card said what was really going on, that leads weren't wired yet, and named the fix."),
      img(`${S}/untmd/leads.webp`, "Before: the Book button sends visitors off the site and no enquiry reaches the database. After: a lead form writes to Firestore and shows in the admin", 2400, 1060),
      p("The fix shipped next: a lead form that writes to Firestore. It's the only collection anyone can write to without logging in, so I tested its rules case by case against production, 13 out of 13, including the two that matter most. Nobody outside can read a lead, and nobody can delete one."),
      h("Calendar sync, without keeping a new secret"),
      p("Signing in with Google gives identity, not calendar access. A background sync would have meant storing a long-lived token for a feature I use a few times a month, and that wasn't worth it. So the schedule tab does a manual, one-way pull. I grant calendar read in a popup, pick a calendar, and the next six months land in the form, not the database. I delete anything personal, then save."),
      h("Clients pick their own photos"),
      p("After a shoot, the client gets a private link, marks the photos they want edited and sends the choice. Then it locks. The quota, unknown photo ids and the lock are all checked on the server, not in the browser, and all 13 tests pass."),
      img(`${S}/untmd/photo-selection.webp`, "Client photo selection: private link, mark photos up to the quota, send and lock, then editing; checks run on the server", 2400, 1100),
      p("Each session is one JSON file in Supabase Storage rather than a database table. That took zero setup and could be tested the same day. The cost is no atomic writes, which one client per link can live with."),
      p("To be upfront: this feature is half finished, and the PRD says so on its first line. Photos still go into the site library first. Reading straight from the shoot's Google Drive folder is what makes it useful for a 200-photo shoot, and that part isn't built yet."),
      h("Rebuilt once instead of patched twice"),
      p("The collage tool started as boxes in a grid. Then seven reference layouts broke two of its assumptions: the background can be a photo, not only a colour, and photos overlap freely at different sizes. Patching both would have left two render paths fighting each other, so I replaced the model once: one frame, one background, and photos and text placed freely on top."),
      h("How it came together"),
      p("170 commits between 12 August and 29 October 2026, nearly all of them in four weeks. Accessibility and UI audits on 15 August found five high-severity issues, and all five are fixed. The repo keeps shipped work and open work in separate lists, so done never gets mixed up with almost done."),
      img(`${S}/untmd/rhythm.webp`, "Commits per week: 69, 4, 48 and 44 in the first four weeks, then a handful", 2400, 920, "From the repository's own history."),
    ],
  },

  // ── BeUntamed ─────────────────────────────────────────────────────────
  {
    short: "BeUntamed",
    title: "A photo archive, and the audit that found its dead ends",
    kicker: "Product · Aug–Dec 2026",
    claim:
      "BeUntamed is my photography archive: open galleries, members-only galleries, a guestbook and a darkroom only I can enter. The best part of the story is the audit: three passes, seventeen fixes, and four things that looked broken but weren't.",
    method: "Product · a photo archive on Next.js and Supabase, with a security and dead-end audit",
    facts: ["Product + build", "Web · archive", "2026"],
    made: [
      { label: "Role", value: "Owner, product and design; built with Claude Code as a pair" },
      { label: "Stack", value: "Next.js 16; Supabase Auth, Postgres with row-level security, and Storage; a design-token stylesheet; GitHub Actions" },
      { label: "Tested", value: "A measure harness that asserts the design brief; checks on every push; an audit of every row-level security policy" },
      { label: "Span", value: "23 August to 6 December 2026, 245 commits" },
      { label: "Source", value: "Repository SurfingWhale/beuntamedphoto at commit 3c9a7c1, with docs/PRD-dead-ends-and-the-audit.md" },
    ],
    sheets: sheets("beuntamed", "BeUntamed"),
    blocks: [
      p("This is where my photographs live. You can browse open galleries by genre. Some galleries are held back: you can see they exist, and a signed-in member opens them through links that expire after an hour. There's a guestbook for notes, and a darkroom where I upload, sort and feature photos. The first account ever created becomes the owner, and nobody else can."),
      img(`${S}/beuntamed/home.webp`, "The BeUntamed home page under the line Frames, not feeds", 1280, 800, "The live site, December 2026."),
      p("It also feeds my other sites. A small feed serves photos by genre, and my food and product studio reads from it, so one upload shows up in both places."),
      h("Security I checked instead of assumed"),
      b("At one point a visitor could promote themselves to owner by sending one extra field. A migration now only lets the display name change, and a database trigger refuses self-promotion."),
      b("No service-role key is deployed anywhere. Every write goes through the signed-in user and the database's own policies."),
      b("All nine darkroom actions check for the owner before doing anything. The audit lists each one by name."),
      b("I read every row-level security policy against what the product is meant to allow. All but one held, and that one is written up in full."),
      h("Three passes, seventeen fixes"),
      p("I asked for an audit of dead ends, loops and bugs. The worst finding was almost embarrassingly simple: the site had no 404 page and no error page. Five different routes ended on the framework's blank default screen, with nothing to click."),
      img(`${S}/beuntamed/dead-ends.webp`, "Five routes that all ended on a blank screen, closed by one root not-found page", 2400, 1100, "From the audit write-up in the repository."),
      p("One root not-found page closed all five. It reads nothing from the database on purpose, because the page you fall back to shouldn't be able to fail too."),
      p("The rest were quieter. The sign-in redirect could be pointed at another website, and the same faulty check lived in three copies; now it parses the address properly, in one place. Six components each asked the server who the visitor was on every page load, six uncacheable requests for one answer, now shared as one. And the photo uploader had six steps waiting on the network and not a single error handler."),
      img(`${S}/beuntamed/audit.webp`, "The audit in numbers: 3 passes, 17 fixes, 4 false alarms, 9 owner-only actions checked", 2400, 900),
      h("Four things that looked wrong, and weren't"),
      q("Suspect the instrument before the code."),
      p("The build tool flagged a modern CSS selector as a typo eight times; the built stylesheet showed every rule shipped fine. Two files with nearly identical names looked like duplicates; they do different jobs. A spacing bug from the design notes had already been fixed by a later rule, and fixing it again changed nothing at five screen widths. Each one was a single step away from being corrected into a real bug, so I left them alone and wrote down why."),
      h("What's still open"),
      p("The audit ends with what it didn't cover and what needs my own hands: two image re-exports, a privacy and terms page, and two database migrations to run. They're listed in the repo rather than left out of the story."),
      p("Altogether, 245 commits from 23 August to 6 December 2026: a big September build, a quiet stretch, then a December return."),
      img(`${S}/beuntamed/rhythm.webp`, "Commits per week across four months", 2400, 920, "From the repository's own history."),
      img(`${S}/beuntamed/food-lane.webp`, "An overhead food photograph from the archive", 600, 750, "One of my own photographs, from the archive's food lane."),
    ],
  },

  // ── Visufavor ─────────────────────────────────────────────────────────
  {
    short: "Visufavor",
    title: "A studio site with no build step, and nothing kept twice",
    kicker: "Product · Aug–Oct 2026",
    claim:
      "Visufavor is my food and product photography studio. The site is plain HTML with no build step, but its photos, prices and leads all come from my other systems, so I never update the same thing in two places.",
    method: "Product · a static studio site wired to an archive feed and a sales tool",
    facts: ["Product + build", "Static web · Indonesia", "2026"],
    made: [
      { label: "Role", value: "Owner, product and design; built with Claude Code as a pair" },
      { label: "Stack", value: "Static HTML, CSS and JavaScript; Supabase for uploads; Firebase Google sign-in for the admin; a Python sync script; GitHub Actions" },
      { label: "Tested", value: "A content check on every push: text in sync with the page, seed in sync, every JSON file parses" },
      { label: "Span", value: "18 August to 29 October 2026, 47 commits" },
      { label: "Source", value: "Repository SurfingWhale/visufavor at commit cec0928" },
    ],
    sheets: sheets("visufavor", "Visufavor"),
    blocks: [
      p("Visufavor shoots for restaurants, home kitchens and food labels. The first version of the site looked good and did almost nothing: no WhatsApp button, no packages, nothing that said this is a working studio."),
      img(`${S}/visufavor/home.webp`, "The Visufavor home page: We shoot the moment before the first bite", 1280, 610, "The live site, December 2026."),
      p("The research that followed was blunt. Food and drink owners here start anything to do with buying on WhatsApp, not email. So the goal became simple: someone who likes the work should be able to start a conversation in under 30 seconds."),
      h("Where everything comes from"),
      p("The site itself is static, but almost nothing on it is typed into it. Here's the map."),
      img(`${S}/visufavor/data-flow.webp`, "The static site in the middle; photos come from the archive feed, words from one content file, prices from SalesPal, and leads go to SalesPal", 2400, 1260),
      h("Photos come from the archive"),
      p("The gallery reads from my photo archive's feed first, so a photo I upload there shows up here without touching this repo. If the feed can't be reached, the page falls back to 14 saved photos, so nobody ever lands on an empty gallery."),
      h("One source for the words"),
      p("All the page copy lives in one content file. Search engines still need the words in the HTML, so a small script writes the content into the page, and a check on every push fails if the two ever drift apart. The same check rebuilds the seed data and makes sure every JSON file parses."),
      h("Prices and leads live in the sales tool"),
      p("The shoot menu reads its prices from SalesPal, the sales tool I built separately, and I can edit them there or in the site's own admin. If SalesPal can't be reached, the menu uses the last good copy, then the content file."),
      p("Leads go to SalesPal too: every new member on first sign-in, anyone who takes the welcome offer, and every shoot brief planned on the account page, which also opens WhatsApp with the brief already filled in. SalesPal is where all my sites send their leads, so none of them sits forgotten in an inbox."),
      h("Why I skipped the framework"),
      p("A studio site changes its photos and prices far more often than its layout. Keeping it static keeps it fast and cheap to host, and moving the parts that change into the archive and the sales tool means the site itself rarely needs a deploy. 47 commits, 18 August to 29 October 2026."),
    ],
  },

  // ── Excelsio Learning Camp ────────────────────────────────────────────
  // The site and its Instagram account as one case. Pictures live in
  // public/work/excelsio/, apart from studies/excelsio/, which the version
  // published before this one still shows.
  {
    short: "Excelsio",
    title: "Free Excel lessons in Bahasa Indonesia",
    kicker: "Product + AI · Jun 2026 – Jan 2027",
    claim:
      "Excelsio is a free Excel course in Bahasa Indonesia, with an Instagram account that brings its lessons to people who would never go looking for a course. I built both with AI. This is what the AI did, what stayed with me, and what broke.",
    method: "Product + AI · a learning site and the Instagram account it posts to by itself",
    facts: ["Product + content", "Built with Claude Code", "Site + Instagram"],
    made: [
      { label: "Role", value: "Product, editorial direction and final say; code, lesson drafts and post production made with Claude Code" },
      { label: "Stack", value: "Next.js and TypeScript on Vercel, Redis, an MCP server for editing content from an AI chat, the Instagram API for posting" },
      { label: "Span", value: "23 June 2026 to 1 January 2027, 60 commits" },
      { label: "Instagram", value: "@excelsio.learncamp" },
      { label: "Source", value: "Repository SurfingWhale/ExcelsioLearningCamp at commit dee2df0, and the account's production notes" },
    ],
    sheets: [
      { src: `${E}/sheet-1.jpg`, alt: "The Excelsio home page" },
      { src: `${E}/sheet-2.jpg`, alt: "An Excelsio lesson with its animated spreadsheet" },
      { src: `${E}/sheet-3.jpg`, alt: "Covers of Excelsio's January Instagram posts" },
    ],
    blocks: [
      p("Most good Excel tutorials are in English, and what exists in Indonesian is scattered across videos and blogs. Excelsio puts it in one order, from never having opened Excel to building a dashboard. In August it was six courses and eighteen lessons, mostly a structure waiting for its content. On 1 January 2027 it has thirteen courses and seventy-two published lessons."),
      img(`${E}/home.webp`, "The Excelsio home page showing 13 courses, 72 lessons and a reading cost of Rp 0", 1920, 1200, "The live site, 1 January 2027."),
      h("A lesson you do, not one you watch"),
      p("Reading about SUMIF doesn't teach you SUMIF. So each lesson has an exercise in a small spreadsheet inside the browser, where you type a real formula and the server checks the result. Many lessons also open with a sheet that types its own formula."),
      img(`${E}/lesson.webp`, "The SUMIF and COUNTIF lesson, with a demo sheet typing a formula", 1920, 1200, "The SUMIF and COUNTIF lesson: 20 practice steps, a four-question quiz and two files."),
      p("When a lesson mentions a part of Excel's screen, that part is drawn next to the text, so you know what to look for before you open the program."),
      img(`${E}/format-cells.webp`, "The Format Cells dialog redrawn inside a lesson", 1360, 1104, "Format Cells, redrawn for the lesson about dates, rupiah and percentages."),
      p("The same goes for the pivot table panel, where most people get lost."),
      img(`${E}/pivot-fields.webp`, "The PivotTable Fields panel redrawn inside a lesson", 1360, 1050, "The PivotTable Fields panel, in the first pivot table lesson."),
      p("There are also 26 Excel files to download and practise on."),
      img(`${E}/practice-files.webp`, "The page of downloadable Excel practice files", 1920, 1200, "The practice files page."),
      p("All of it works on a phone, because that's where the Instagram visitors arrive."),
      img(`${E}/on-a-phone.webp`, "Three phone screens: the home page, a lesson's demo sheet and the course list", 1800, 1245, "Home, a demo sheet and the course list on a phone."),
      p("Reading is open to everyone. Practising needs a Google sign-in, because that's how your progress is kept."),
      h("The Instagram account is part of the product"),
      p("Nobody scrolls Instagram hoping to meet a formula. So the posts on @excelsio.learncamp start with a person in trouble: your boss asks for Bandung's February target, VLOOKUP answers 300, and there's no error, but it's January's number. The formula only arrives once you feel the problem."),
      img(`${E}/instagram-january.webp`, "Covers of the twenty carousels and Reels posted in January 2027", 1572, 1660, "The first twenty posts. The names and figures in them are made up."),
      p("These are three of the Reels. Press one to play it."),
      emb(`${E}/reels.html`, "Three Excelsio Reels", "Two story Reels and one shortcut, with their own music. In Indonesian."),
      p("A carousel does the same job more slowly. This one starts with a list of people to call and ends with the formula that finds who was missed."),
      img(`${E}/carousel-1.webp`, "First slide: who hasn't been contacted? Don't scroll one by one", 1080, 1350, "The problem"),
      img(`${E}/carousel-2.webp`, "Second slide of the same carousel", 1080, 1350, "Slide two"),
      img(`${E}/carousel-3.webp`, "Third slide of the same carousel", 1080, 1350, "Slide three"),
      img(`${E}/carousel-4.webp`, "Last slide of the same carousel", 1080, 1350, "Slide four"),
      p("The pictures and animations are drawn with code, and so are the music and sound effects. The site then publishes on a schedule. The first post it sent by itself went out on 1 January 2027, and sixty more are prepared for February and March. If I want to move one, I ask for it in a chat."),
      h("What the AI did, and what stayed with me"),
      tbl([
        "Part | The AI | Me",
        "Site | Wrote the code and its tests | Chose what to build and in what order",
        "Lessons | Drafted text, exercises and quizzes | Set the curriculum and the tone",
        "Instagram | Wrote scripts, drew, animated and scheduled | Chose the stories and sent back what felt wrong",
      ]),
      p("The sending back mattered most. Early captions were correct and sounded like a machine. Early Reels moved too fast to think along with. One opened with “one word in the condition can change the result”, which is true and means nothing to somebody who doesn't know whose condition it is. Each correction became a written rule that the next session reads before it starts."),
      h("What broke"),
      b("Content was first stored in a service whose free plan counted every read. The allowance ran out on 28 December and the store locked for thirty days, so everything moved to Redis three days later."),
      b("An automatic poster can post the same thing twice. Before sending, this one compares the caption with the latest fifteen posts, and only one run may work at a time."),
      h("What I can't claim yet"),
      p("The Instagram account is new, so there are no results to show, and I won't dress up the number of posts as one. None of the lessons has a recorded video yet either. What this case does show is how far one person can take a product with AI when the decisions, and the checking, stay with that person."),
    ],
  },

  // ── vibing-director ───────────────────────────────────────────────────
  {
    short: "vibing-director",
    title: "A director for AI coding sessions",
    kicker: "Tool · May 2026",
    claim:
      "vibing-director is a tiny command-line tool that runs Claude Code as a team of three, Advisor, Dev and Prod, all sharing one project memory on disk, so each new session starts knowing what the last one learned.",
    method: "Tool · a CLI that gives AI coding sessions roles and shared memory",
    facts: ["Tool", "Node.js CLI", "2026"],
    made: [
      { label: "Role", value: "Design and build" },
      { label: "Stack", value: "Node.js command-line tool; plain Markdown and JSON files for memory" },
      { label: "Status", value: "Version 0.0.1, a pre-release scaffold, not yet published to npm" },
      { label: "Source", value: "Repository SurfingWhale/vibing_director at commit fc80334" },
    ],
    sheets: sheets("vibing-director", "vibing-director", 2),
    blocks: [
      p("AI coding sessions have a goldfish memory. When one ends, the next rediscovers the same files, repeats the same mistakes and asks the same questions. And one session asked to plan, build and ship all at once tends to do all three a little worse."),
      img(`${S}/vibing-director/memory-loop.webp`, "Three roles, Advisor, Dev and Prod, all reading one .wolf memory folder; a fresh session gets the role's brief and the log", 2400, 1140, "Drawn from the tool's own source."),
      h("How it works"),
      p("Run vd init and it creates a .wolf folder in your project: who the project is, a map of its files, the rules and decisions to keep, an append-only session log, a bug history and the team roster. Then each role gets its own command."),
      code("vd init      # create .wolf/ in this project\nvd advisor   # think it through before any code\nvd dev       # write the code\nvd commit    # commit and ship"),
      p("Each role command builds a prompt from that role's brief, the last lines of the log and the list of things not to repeat, then copies it to your clipboard to paste into a fresh session. The session is told to append what it did, so the next one picks up where it stopped."),
      h("Where it stands"),
      p("It's an early scaffold: one commit, version 0.0.1, not on npm yet. I'm including it anyway because the idea behind it, separate roles plus a shared memory that sessions write back to, is how I've worked with AI coding tools on every project since."),
    ],
  },
];

// The argumentative Indonesian rewrites of the public-data studies
// (projectArguments/), in the same shape. Matched with straight and curly
// apostrophes alike, since a short name typed in the studio may use either.
const ARGUMENTS: ProjectRewrite[] = ARGUMENT_REWRITES.map((r) => ({ ...r, sheets: [], lang: "id" as const }));

const norm = (s: string) => s.trim().toLowerCase().replace(/[\u2018\u2019]/g, "'");
export const rewriteFor = (short: string): ProjectRewrite | undefined =>
  [...ARGUMENTS, ...PROJECT_REWRITES].find((r) => norm(r.short) === norm(short));
