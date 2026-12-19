// app/work/salespal/page.tsx
//
// SalesPal, written up from four sources: the context document and the
// screenshots Fauzy exported on 9 October 2026, and the two design artifacts
// he opened afterwards —
//
//   the 14-artboard canvas "SalesPal Redesign" (five screens, a screen-and-flow
//   map, a screen-against-collection data matrix, six per-button specification
//   sheets, and the 78-row deploy check), and
//
//   PRD-005, "Tarik report bulanan dari HP", the monthly client report that
//   joins content numbers to revenue.
//
// Reading them corrected two things this page used to say. "Five artboards" is
// the five screens, not the canvas: there are fourteen boards. And the PRD-005
// report flow is NOT BUILT — its own closing note says so — so section 06 says
// so too, rather than letting the parts list imply it shipped.
//
// The per-button counts here were taken from the canvas twice, by two methods
// that do not share an assumption: counting the numbered badges in each sheet,
// and counting the grid rows minus each sheet's header. 96 both ways.
//
// Two things are deliberately NOT on this page:
//
//   Links to those artifacts. Both are private, and a portfolio that links a
//   page the reader cannot open is worse than one that does not mention it, so
//   they are quoted and not linked — their own row labels, not paraphrase. The
//   same goes for the claude-config repository, which holds the checklist: it
//   is quoted by its structure rather than linked.
//
//   Anything that would read as a sales page for the product. This is a
//   logbook entry about how a thing was built and what was measured, not a
//   landing page for it.
//
// Where something is built but not yet live — Threads Radar waits on a Meta
// app review — the page says so rather than letting the list imply it shipped.
//
// A fifth source: the Notion row "SalesPAL", which used to publish as a card
// of its own beside this page. Its STORY half is merged into section 01 — the
// position-not-the-name opening, the two jobs, and why a one-person tool is
// not a team tool. Three things from it are deliberately left out:
//
//   Everything under its "## Technical" heading, which that page itself marks
//   "Tidak untuk dipublikasikan" and which the site's own storyOnly() has
//   always withheld: the stack, the four archetype definitions, the objection
//   matrix, the pull-request log and the roadmap.
//
//   Its "Kondisi sebenarnya" paragraph, which is from September and says the
//   per-user login and the answer library are not built. Both are. The deploy
//   check has rows for them.
//
//   The row itself, now that its story is here. It is listed in SUPERSEDED in
//   app/lib/projects.ts, so it no longer publishes as a card or at its own URL.
import type { Metadata } from "next";
import Link from "next/link";
import { CaseHeader } from "@/app/components/CaseHeader";
import { SalesPalReelPlayer } from "@/app/components/SalesPalReelPlayer";
import { JsonLd, articleGraph, breadcrumbs } from "@/app/lib/schema";
import { SITE } from "@/app/lib/site";
import { ShareRow } from "@/app/components/ShareRow";
import { MadeBoxBoth } from "@/app/components/reading/MadeBox";
import { ReadBlock, ReadNav, ReadPage, ReadSection } from "@/app/components/Read";
import { Only } from "@/app/components/Lang";
import { SalesPalGeoDemo } from "@/app/components/salespal/SalesPalGeoDemo";
import { SalesPalKit } from "@/app/components/AppKitSets";
import { BuildTimeline, TapDumbbell } from "@/app/components/salespal/SalesPalStory";
import { GuessBlock } from "@/app/components/reading/Guess";
import { HowSure } from "@/app/components/reading/HowSure";
import { PullQuote } from "@/app/components/reading/Callouts";
import type { SliderGuess, Sure } from "@/app/lib/reading/types";

const TITLE = "The CRM opens with a form. This one opens with today.";
const DESCRIPTION =
  "A PWA for freelancers and small sales teams in Indonesia, where selling happens in WhatsApp rather than in a CRM: a home screen that names the four things to do today, a potential score you can argue with, and a chat parser that keeps the chat on the phone.";

export const metadata: Metadata = {
  alternates: { canonical: "/work/salespal" },
  title: `${TITLE} — Surfing Whale`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    images: [{ url: "/og-surfing-whale.jpg", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", images: ["/og-surfing-whale.jpg"] },
};

const linkish =
  "font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200";


// Each shot carries its real pixel size, so the browser reserves the box from
// the aspect ratio and the caption under it does not jump when the bytes land.
const SHOT: Record<string, [number, number]> = {
  beranda: [1280, 1965],
  "beranda-phone": [780, 1900],
  leads: [1280, 1410],
  profile: [1280, 900],
  "wa-choose": [1280, 900],
  "wa-result": [1280, 900],
  // Cut out of the same exports. A crop is the honest way to point at one
  // control without a red circle drawn over a whole screen.
  ask: [455, 270],
  panel: [455, 415],
  "lead-map": [1280, 630],
  tabs: [780, 480],
  stages: [1740, 195],
};

// How wide a shot is allowed to be drawn. Absent, it fills the column. A crop
// 455px wide stretched to 680 is a 1.5x upscale of a 1x screenshot, which puts
// soft type on a page whose whole argument is that the type was checked.
const CAP: Record<string, number> = { ask: 455, panel: 455, tabs: 390 };

function Shot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [w, h] = SHOT[src] ?? [1280, 900];
  const cap = CAP[src];
  if (cap) {
    return (
      <figure className="my-6" style={{ maxWidth: cap }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/work/salespal/${src}.webp`}
          alt={alt}
          width={w}
          height={h}
          loading="lazy"
          className="w-full h-auto block bg-white border border-border rounded-lg"
        />
        <figcaption className="text-[11px] leading-[1.7] text-fg-muted mt-2">
          {caption}
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="my-6 -mx-6 sm:mx-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/work/salespal/${src}.webp`}
        alt={alt}
        width={w}
        height={h}
        loading="lazy"
        className="w-full h-auto block bg-white border-y sm:border border-border sm:rounded-lg"
      />
      <figcaption className="text-[11px] leading-[1.7] text-fg-muted mt-2 px-6 sm:px-0">
        {caption}
      </figcaption>
    </figure>
  );
}

function Rows({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="my-6 border-t border-border-strong">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 py-2 border-b border-border">
        {head.map((h) => (
          <span
            key={h}
            className="text-[11px] font-medium uppercase tracking-[0.14em] leading-[1.5] text-fg-label"
          >
            {h}
          </span>
        ))}
      </div>
      {rows.map(([a, b]) => (
        <div
          key={a}
          className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 py-2 border-b border-border"
        >
          <span className="text-[13px] leading-[1.8] text-fg">{a}</span>
          <span className="text-[13px] leading-[1.8] text-fg-body">{b}</span>
        </div>
      ))}
    </div>
  );
}

// A specification row, quoted from the canvas: the control, what pressing it
// does, and what it writes. Three columns at 13px inside a 680px measure is a
// table nobody can read on a phone, so it stacks instead — the control on its
// own line, the consequence under it, the write target last and in the mono
// face, because that is the column somebody scans for.
function Spec({
  rows,
}: {
  rows: { el: string; does: string; writes?: string }[];
}) {
  return (
    <div className="my-6 border-t border-border-strong">
      {rows.map((r) => (
        <div key={r.el} className="py-3 border-b border-border">
          <p className="text-[13px] leading-[1.7] font-medium text-fg">{r.el}</p>
          <p className="text-[13px] leading-[1.8] text-fg-body mt-0.5">{r.does}</p>
          {r.writes && (
            <p className="font-mono text-[11px] leading-[1.7] text-fg-muted mt-1">
              {r.writes}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

// Five signals, each a measurement of one field, each field written by named
// buttons. Quoted from the canvas's data board, which draws it as a chain:
// button → field → signal → score → where the score is used.
const SIGNALS: { signal: string; max: string; field: string; how: string; by: string }[] = [
  {
    signal: "Respons",
    max: "30",
    field: "lastReplyAt",
    how: "Replied today 30, falling to 0 past thirteen days",
    by: "“Mereka bales hari ini”, a WhatsApp pull, or a reply to a hunt",
  },
  {
    signal: "Langkah berikutnya",
    max: "20",
    field: "nextActionDate",
    how: "Scheduled 20, overdue 10",
    by: "Jadwalkan, or Tunda on the home screen",
  },
  {
    signal: "Nilai deal",
    max: "20",
    field: "value",
    how: "Value ÷ Rp 20 jt × 20",
    by: "Adding a lead, an import, or a quotation being approved",
  },
  {
    signal: "WhatsApp",
    max: "10",
    field: "phone",
    how: "A number on file, 10",
    by: "Adding a lead, a shared contact, or a scanned business profile",
  },
  {
    signal: "Kontak terakhir",
    max: "20",
    field: "lastContact",
    how: "Contacted today 20, falling to 0 past thirteen days",
    by: "“Mereka bales hari ini”, marking a follow-up done, or a WhatsApp pull",
  },
];

// The same chain in Indonesian, for the Indonesian half of the page.
const SIGNALS_ID: typeof SIGNALS = [
  { signal: "Respons", max: "30", field: "lastReplyAt", how: "Dibalas hari ini 30, turun sampai 0 setelah tiga belas hari", by: "“Mereka bales hari ini”, tarik dari WhatsApp, atau balasan untuk hunting" },
  { signal: "Langkah berikutnya", max: "20", field: "nextActionDate", how: "Terjadwal 20, terlambat 10", by: "Jadwalkan, atau Tunda di beranda" },
  { signal: "Nilai deal", max: "20", field: "value", how: "Nilai ÷ Rp 20 jt × 20", by: "Menambah lead, impor, atau penawaran yang disetujui" },
  { signal: "WhatsApp", max: "10", field: "phone", how: "Ada nomor yang tersimpan, 10", by: "Menambah lead, kontak yang dibagikan, atau profil bisnis yang dipindai" },
  { signal: "Kontak terakhir", max: "20", field: "lastContact", how: "Dihubungi hari ini 20, turun sampai 0 setelah tiga belas hari", by: "“Mereka bales hari ini”, menandai follow-up selesai, atau tarik dari WhatsApp" },
];

// ── Sections 09–11: what happened after 9 October ─────────────────────────
// Sections 01–08 describe the app as it stood on 9 October 2026. The
// repository kept going to 17 December. Every number below is from its git
// history and its own documents: PRD-022 "Satu hari kerja", the 31 October
// audit (docs/qa-reviews/2026-10-31-audit-satu-hari-kerja.md), the decision
// log (docs/interaction/decisions.md) and docs/prd/ROADMAP.md.

const GUESS_EN: SliderGuess = {
  kind: "slider",
  question:
    "By 30 October, 18 PRDs mentioned Hunting, the mode for finding and messaging new prospects. How many of them walk through one working day of it, from start to finish?",
  min: 0,
  max: 18,
  step: 1,
  start: 9,
  answer: 0,
  unit: "count",
  near: 1,
  explain:
    "None. PRD-022 counts it itself: PRD-002 planned the Threads DMs, PRD-012 added businesses from Google Maps, and the two were never joined.",
};

const GUESS_ID: SliderGuess = {
  ...GUESS_EN,
  question:
    "Sampai 30 Oktober, 18 PRD menyebut Hunting, mode untuk mencari dan menghubungi prospek baru. Berapa yang menulis satu hari kerja Hunting dari awal sampai akhir?",
  explain:
    "Tidak ada. PRD-022 menghitungnya sendiri: PRD-002 merancang DM Threads, PRD-012 menambah bisnis dari Google Maps, dan keduanya tidak pernah disambung.",
};

const SURE_EN: Sure = {
  solid: [
    "146 commits to main between 28 April and 17 December 2026, and 26 PRDs, each dated by the commit that first added it.",
    "PRD-022, the first to write down a whole working day, is the 22nd of the 26, added on 31 October.",
    "Saving 20 businesses from Maps went from 15 taps to 6, counted by the same automated flow before and after.",
  ],
  careful: [
    "Taps are not time. The flow counts presses on a test account, at 1280px, not a person on a phone between shoots.",
    "The intro row is an estimate: 16 taps for 5 leads, written as about 36 for 12. The 27 after it is the limit the test fails above, not a count.",
  ],
  hunch: [
    "That a shorter day turns into more deals. Nothing in the repository measures replies, quotes or payments, and by the owner’s account nothing has been sold through the app yet.",
  ],
  test:
    "Count the first 100 intros confirmed as sent, then how many got a reply, a quote and a payment. PRD-022 asks for exactly this, 100 to 200 sends, before any forecast.",
};

const SURE_ID: Sure = {
  solid: [
    "146 commit ke main antara 28 April dan 17 Desember 2026, dan 26 PRD, masing-masing bertanggal commit yang pertama menambahkannya.",
    "PRD-022, yang pertama menulis satu hari kerja utuh, adalah PRD ke-22 dari 26, ditambahkan 31 Oktober.",
    "Menyimpan 20 bisnis dari Maps turun dari 15 tap jadi 6, dihitung alur otomatis yang sama sebelum dan sesudah.",
  ],
  careful: [
    "Tap bukan waktu. Alurnya menghitung tekanan tombol di akun tes, di lebar 1280px, bukan orang di HP di sela pemotretan.",
    "Baris intro adalah perkiraan: 16 tap untuk 5 lead, ditulis sekitar 36 untuk 12. Angka 27 sesudahnya adalah batas yang membuat tes gagal, bukan hitungan.",
  ],
  hunch: [
    "Bahwa hari yang lebih pendek menghasilkan lebih banyak deal. Belum ada yang di repositori mengukur balasan, penawaran, atau pembayaran, dan menurut pemiliknya belum ada penjualan lewat aplikasi ini.",
  ],
  test:
    "Hitung 100 intro pertama yang dikonfirmasi terkirim, lalu berapa yang dibalas, dikirimi penawaran, dan membayar. PRD-022 meminta persis ini, 100 sampai 200 kiriman, sebelum ada ramalan.",
};

// FROM_FAUZY: the owner's own words, given in this thread on 19 December 2026
// and only tidied into full sentences. Nothing here is written on his behalf.
const FROM_FAUZY: Record<"en" | "id", string[]> = {
  en: [
    "I first built SalesPal for BeUntamed, to sell photography. But I couldn’t actually sell through it: invoicing, setting up packages and running other businesses in it weren’t comfortable yet.",
    "What I still don’t know is how to give each user a way to choose how their own business is handled. Before this I had built an MCP for food photography services and the like.",
  ],
  id: [
    "Saya bikin SalesPal awalnya untuk BeUntamed, buat jualan jasa foto. Tapi memang belum bisa dipakai jualan, karena invoice, cara menaruh paket, dan bisnis lainnya belum enak.",
    "Yang belum saya tahu: bagaimana caranya supaya setiap pengguna punya pilihan untuk memperlakukan bisnisnya sendiri. Sebelumnya saya juga pernah bikin MCP untuk jasa foto makanan dan sejenisnya.",
  ],
};

function FauzySays({ lang }: { lang: "en" | "id" }) {
  const parts = FROM_FAUZY[lang];
  if (parts.length === 0) return null;
  return (
    <div className="my-6 border-l-2 border-border-strong pl-4">
      <p className="font-mono text-[11px] uppercase tracking-wide text-fg-muted mb-2">
        {lang === "id" ? "Kata Fauzy" : "In Fauzy’s words"}
      </p>
      {parts.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
  );
}

export default function SalesPalPage() {
  return (
    <ReadPage>
      <JsonLd data={articleGraph({ headline: TITLE, description: DESCRIPTION, url: `${SITE}/work/salespal` })} />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/" }, { name: "SalesPal", path: "/work/salespal" }])} />
      <ReadNav share={{ url: `${SITE}/work/salespal`, title: TITLE }} />

      <article className="py-16">
        {/* Both languages are in the page; the language button shows one. */}
        <Only lang="en">
        <ReadBlock>
          <CaseHeader
            scale="display"
            kicker="Product · Apr–Dec 2026"
            title="SalesPal"
            facts={["Product + build", "PWA · Indonesia", "2026"]}
            claim="Selling services in Indonesia happens in WhatsApp and DMs, not in a CRM — so this one reads the chat that already exists, and opens on the handful of things that need doing today."
            made={[
              { label: "Role", value: "Product owner, design and build, with Claude Code as a pair" },
              { label: "Specified", value: "A 14-artboard design canvas: five screens, a screen-and-flow map, a screen-against-collection data matrix, six per-button sheets totalling 96 rows, and the 78-row deploy check" },
              { label: "Stack", value: "Next.js 14 App Router and TypeScript; Firebase Auth and Firestore with per-role rules; Vercel for deploys and cron; Web Push over VAPID; a service worker for the Android share target" },
              { label: "Tested, by 9 October", value: "12 Playwright flows against the Firebase emulator at 390px and 1280px, every screen re-checked at 320px; 123 Firestore rules tests" },
              { label: "Span", value: "28 April to 17 December 2026, 146 commits to main. Sections 01–08 cover the build up to 9 October (41 pull requests); 09–11 cover what came after" },
            ]}
          />
        </ReadBlock>

        {/* The film sits between the header and the first section, which is
            where the reader is still deciding whether to read. It is offered,
            not played: nothing below waits for it, and the poster is what the
            page actually costs unless somebody presses. */}
        <ReadBlock>
          <SalesPalReelPlayer
            poster="/work/salespal/reel-poster.webp"
            posterSmall="/work/salespal/reel-poster-960.webp"
            mp4="/work/salespal/reel.mp4"
            seconds={30}
            label="A WhatsApp thread on the left — a price asked for, a reply promised, then nineteen days of silence — and on the right the lead record read out of it: who, what position, how long, how much."
          >
            Thirty seconds, six scenes, and it argues the same thing this page
            does rather than listing how it was made: a conversation that
            already happened, the one button that reads it, the record that
            assembles itself out of it, a score with its reasons printed next
            to it, a home screen that names three jobs instead of drawing a
            funnel, and the chat being let go of while what was lifted from it
            stays. The figures on the end card are the ones section 08 states —
            12 flows, 123 rules tests, 41 merges. Built with Remotion; the
            composition is in{" "}
            <code className="font-mono text-[11px]">app/remotion/salespal/</code>,
            in this site&rsquo;s faces rather than the app&rsquo;s, and in the
            app&rsquo;s own colours, sampled from its screenshots. It replaces a
            fifteen-second film that was about the build — the artboards and the
            merges — which is a fact about the making rather than a reason to
            watch.
          </SalesPalReelPlayer>
        </ReadBlock>

        <ReadSection number="01" title="The tools ask for data. The work is already in the chat.">
          <p>
            What goes missing is never the name. It is the position — which one
            said &ldquo;I&rsquo;ll let you know&rdquo; three weeks ago, which
            one needs one more number before it closes, which one is not worth
            chasing any more. Ten conversations fit in a head. Forty do not.
          </p>
          <p>
            What usually gets used to patch that is a note on the phone, a
            spreadsheet filled in when remembered, or nothing at all, and all
            three fail in the same place: they store{" "}
            <strong className="font-medium text-fg">contacts</strong>, not the{" "}
            <strong className="font-medium text-fg">position of a
            conversation</strong>.
          </p>
          <p>
            Every CRM starts the same way: a form. Add the lead, set the stage,
            log the activity. The work it is meant to support, in Indonesia,
            happened hours ago in a WhatsApp thread that nobody is going to
            re-type.
          </p>
          <p>
            So the premise here is inverted twice. The home screen does not
            report a pipeline, it names what has to be done today. And the lead
            record is not something you fill in — it is read out of the chat
            export you already have.
          </p>
          <p>
            It sets itself two jobs, and the second is what makes it more than
            a notebook. The first is to hold where each lead stands — not a
            list of names but a list of states: who is waiting on an answer
            from me, who am I waiting on, and for how long. The second is to
            help at the moment of being stuck. Rejections repeat in shape — it
            costs more than the other one, let me think about it, then silence
            — and only the person changes, so the reply can be written before
            it is needed rather than invented in a panic. A list of leads tells
            you <em>who</em> to contact. It is no help at all with{" "}
            <em>what to write</em>.
          </p>
          <p>
            Tools of this shape exist, and nearly all of them are built for a
            team: an administrator, a shared pipeline, a report that goes
            upward. Someone selling on their own needs none of that. They need
            one screen that opens in the gaps of a day, on a phone, and answers
            one question — who do I contact first today. Team mode came
            afterwards and is a switch; the workspace a new account starts in
            is still the personal one.
          </p>
          <Shot
            src="ask"
            alt="The Profil block of an empty lead record. Instead of input fields it reads 'Belum diisi. Tarik dari chat WhatsApp, atau isi sendiri setelah chat pertama' above two buttons: a filled 'Tarik dari WhatsApp' and an outlined 'Isi manual'."
            caption="The whole inversion is in one block. Where a CRM puts a form, this puts an offer to read the chat — and typing it in by hand is the second button, not the first."
          />
        </ReadSection>

        <ReadSection number="02" title="A home screen that gives an instruction">
          <p>
            The first line is a sentence, not a number:{" "}
            <em>&ldquo;Ada 2 hal yang perlu ditindak hari ini.&rdquo;</em> Under
            it, one card per thing — a follow-up due, a quotation sitting more
            than three days, an invoice past its date, a deal stalled beyond a
            week — and each card carries one button: open WhatsApp, open the
            lead, or snooze.
          </p>
          <p>
            The counts live <em>below</em> that, not above it. An earlier
            version opened on four stat tiles, which told a freelancer how many
            leads they had and nothing about what to do with them.
          </p>
          <Shot
            src="beranda"
            alt="SalesPal home screen: a line reading 'Selamat pagi. Ada 2 hal yang perlu ditindak hari ini', four counters beneath it, a row of action cards each with an open and a snooze button, and a lead map plotting each lead as a point across four quadrants."
            caption="The home screen. Sample data on a test account — the business names are made up. Counters sit under the instruction, not above it, and the lead map puts every lead on two axes: potential score against deal value."
          />
          <Shot
            src="beranda-phone"
            alt="The same home screen on a phone: the instruction, a horizontally scrolling rail of action cards, a smaller lead map, and a floating navigation bar at the bottom."
            caption="The same screen at 390px. It is a PWA and most of its use is on a phone, so this is the layout that matters: the action cards become a rail, the map shrinks, and the nav floats within thumb reach."
          />
          <Rows
            head={["Quadrant", "What it means"]}
            rows={[
              ["Kejar sekarang", "High score, high value — chase today"],
              ["Rawat", "High value, low score — needs warming before it is worth time"],
              ["Cepat closing", "High score, low value — quick to close, small"],
              ["Nanti", "Low on both — leave it"],
            ]}
          />
          <Shot
            src="lead-map"
            alt="The lead map: twelve leads plotted as dots, potential score along the bottom from 60 to 100 and deal value up the side from Rp 10 jt to Rp 25 jt, with the four quadrants labelled and counted. One dot is selected and shows a card reading 'Kedai Senja, 83 skor, Rp 12,5 jt' with buttons to open the lead or to chat. Beside it, a 'Kejar sekarang' list of the three leads in that quadrant."
            caption="The table above, drawn. Both axes are labelled with their real units, the quadrants carry their counts, and selecting a point gives the lead rather than a tooltip — the chart is a way into the record, not a picture of one."
          />
          <SalesPalGeoDemo lang="en" />
        </ReadSection>

        <ReadSection number="03" title="A score that can be argued with">
          <p>
            The first version scored leads with a number nobody could question.
            It was replaced with five signals that each name their own weight —
            response 30, next step 20, deal value 20, WhatsApp 10, last contact
            20 — and two lines beside the total: <em>&ldquo;Kenapa 90&rdquo;</em>, which
            itemises where the points came from, and <em>&ldquo;Biar naik&rdquo;</em>,
            which names the button that would raise it and by how much.
          </p>
          <p>
            It is recomputed every time the screen opens and never stored. A
            stored score is a number that goes stale quietly; a derived one
            cannot disagree with the record it came from.
          </p>
          <Shot
            src="leads"
            alt="The leads list beside a detail panel. The panel shows a score of 90 out of 100, a breakdown of five signals with their points out of their maximums, and a suggestion line naming the one action that would raise the score."
            caption="Twelve sample leads, filtered by potential tier. The panel shows the whole arithmetic: +24 of 30 for response, +20 of 20 for next step, and a line saying which action is worth six more points."
          />
          <p>
            The canvas draws the mechanism as a chain rather than a formula —
            a named button writes one field, each field is measured into one
            signal, the five signals sum. The point of drawing it that way is
            that every signal can be traced back to something a person did:
          </p>
          <div className="my-6 border-t border-border-strong">
            {SIGNALS.map((x) => (
              <div key={x.signal} className="py-3 border-b border-border">
                <p className="text-[13px] leading-[1.7] text-fg">
                  <span className="font-medium">{x.signal}</span>
                  <span className="font-mono text-[12px] text-fg-muted">
                    {" "}· max {x.max} ·{" "}
                  </span>
                  <span className="font-mono text-[12px] text-fg-body">{x.field}</span>
                </p>
                <p className="text-[13px] leading-[1.8] text-fg-body mt-0.5">{x.how}</p>
                <p className="text-[12px] leading-[1.7] text-fg-muted mt-0.5">
                  Written by: {x.by}
                </p>
              </div>
            ))}
          </div>
          <p>
            The total is banded rather than left as a bare number — 85 and over
            is <em>Sangat tinggi</em>, 70 to 84 <em>Tinggi</em>, 50 to 69{" "}
            <em>Sedang</em>, 30 to 49 <em>Rendah</em>, under 30{" "}
            <em>Sangat rendah</em> — and the same figure drives four other
            things: the five coloured dots on a lead card, the{" "}
            <em>Potensi tinggi</em> count on the home screen, the horizontal
            axis of the lead map, and the <em>Kejar sekarang</em> cut at a score
            of 60 and Rp 10 jt. One number, computed on open, used in five
            places and stored in none of them.
          </p>
        </ReadSection>

        <ReadSection number="04" title="Reading the chat without keeping it">
          <p>
            A customer profile is built from a WhatsApp export — the{" "}
            <code className="font-mono text-[12px]">.txt</code> Android produces
            or the <code className="font-mono text-[12px]">.zip</code> from an
            iPhone. The parser runs <strong className="font-medium text-fg">on
            the phone</strong>. The server never sees the conversation; it
            receives only the sections the user ticks.
          </p>
          <Shot
            src="wa-choose"
            alt="A sheet titled 'Tarik dari WhatsApp' offering three sources — a chat export, a shared contact, or a screenshot of a business profile — with step-by-step export instructions underneath."
            caption="Three ways in, ranked by how much they yield. On Android the share sheet can send the export straight to the app."
          />
          <Shot
            src="wa-result"
            alt="A results sheet headed 'Ketemu dari 26 pesan' listing six findings — brief, customer type, objection, questions, chat pattern, last reply — each with its own toggle, above a save button and a line stating that the chat itself is not stored."
            caption="What the parse found, section by section, each with a switch. The line under the button is the promise the architecture makes: the chat is not kept, only the summary that was ticked."
          />
          <p>
            What comes out is a brief, a reply-time pattern, one of four
            customer archetypes, the objections raised, and — the part that
            earns its place — the questions asked and never answered, dated.
          </p>
          <p>
            That archetype is not a label for its own sake; it is the first
            axis of the second job. The profile screen has a{" "}
            <em>Buka script</em> control, and what it opens is a reply chosen
            by archetype against objection — the price one, say, for a customer
            who decides fast — in a formal and a casual version, with a button
            to copy it and a button to send it over WhatsApp. The archetype
            sets the <strong className="font-medium text-fg">tone</strong>; the
            objection sets the{" "}
            <strong className="font-medium text-fg">content</strong>. Two axes,
            not one list of answers. It has its own row in the deploy check,
            which is how this page knows it is built and not just drawn.
          </p>
          <Shot
            src="profile"
            alt="A customer profile: 26 messages since September, a 20-minute average reply time, peak activity between 10 and 12, a weekly message chart, a who-talks-more comparison, an archetype card reading 'Singa — dominant, decides fast', and a list of questions the customer asked, one flagged as unanswered since 8 October."
            caption="The profile from 26 sample messages. The last block is the useful one: a question asked on 8 October and still marked unanswered."
          />
          <Shot
            src="panel"
            alt="The same Profil block as in section 01, now filled: a brief reading '26 messages since 9 September. They reply in about 20 minutes, most active between 10 and 12. Their style is Singa — short, direct, focused on results. 2 questions still unanswered.' Underneath, a line reading 'Dari chat WhatsApp, 9 Okt' with a 'Tarik ulang' link."
            caption="The same block as section 01, after the parse. Four sentences where there was a form, with the date it was read and a link to read it again — and the chat it came from is still only on the phone."
          />
        </ReadSection>

        <ReadSection number="05" title="Team permissions live in the database">
          <p>
            Guild is the team mode: Leader, Officer, Member and Viewer, with a
            shared pipeline, a team report, an activity log, and a switch
            between a personal and a team workspace.
          </p>
          <p>
            The roles are enforced in{" "}
            <code className="font-mono text-[12px]">firestore.rules</code>, not
            in the interface — a hidden button is not a permission — and there
            are <strong className="font-medium text-fg">123 rules tests</strong>{" "}
            that assert what each role can and cannot read or write.
          </p>
          {/* Every other section on this page carries a picture. This one
              cannot, and saying so is better than finding something adjacent
              to photograph: a screenshot here would show a button missing,
              which is the one piece of evidence that proves nothing. */}
          <figure className="my-6 border border-border rounded-lg p-5 bg-bg-subtle">
            <figcaption className="text-[11px] uppercase tracking-[0.14em] leading-[1.5] text-fg-label">
              No screenshot
            </figcaption>
            <p className="text-[12px] leading-[1.9] text-fg-body mt-2">
              There is nothing to photograph. What enforces a role is a rule in{" "}
              <code className="font-mono text-[12px]">firestore.rules</code>,
              and a screenshot of a screen with one button missing would be
              evidence of the interface rather than of the permission. The 123
              tests are the picture.
            </p>
          </figure>
        </ReadSection>

        <ReadSection number="06" title="What else is in it">
          <Rows
            head={["Part", "What it does"]}
            rows={[
              ["Hunting Mode", "Logs which template each DM used, so the one that actually gets replies is visible"],
              ["Quotes and invoices", "Package to quotation to invoice to deposit, sent over WhatsApp or printed to PDF"],
              ["Client report", "Traces each thread through to payment and freezes a monthly report. Built."],
              ["Morning push", "Web Push at 08:00 WIB over Vercel cron — only when something needs doing"],
              ["Threads Radar", "Built and waiting on a Meta app review. Not live."],
            ]}
          />
          <p>
            A second artifact specifies where the client report goes next, and
            it is worth saying plainly that <strong className="font-medium text-fg">
            this part is not built</strong>. PRD-005 joins the content numbers
            to the revenue: every post gets a code, a nightly job stores its
            views and engagement — Instagram only keeps ninety days, so it has
            to be collected daily rather than at report time — and the month
            closes with a funnel from views to paid, revenue split by source,
            and the part nobody shows: how much came in with no source at all.
          </p>
          <p>
            The interesting work there is the arithmetic it refuses. A first
            month is written &ldquo;baseline&rdquo;, never ▲100%. Under ten
            events it prints X → Y and no percentage. A change in a rate is
            given in percentage points. Reach is reported per platform and
            never summed. It is staged so that everything needing no
            platform permission can ship first, and only the automatic
            collection waits on a Meta review.
          </p>
          <Shot
            src="tabs"
            alt="The floating navigation bar on a phone, over the leads list: five tabs — Beranda, Hunting, Leads, Jualan and Lainnya — with Leads selected, and a round chat button at the right edge."
            caption="Where the list above lives. Five tabs, within thumb reach: Hunting holds the templates, Jualan the quotations and invoices, Lainnya the reports and the team. The chat button is the one control that is always on screen, because the work is always in WhatsApp."
          />
          <SalesPalKit lang="en" />
        </ReadSection>

        <ReadSection number="07" title="Every button, written down before it was built">
          <p>
            The design canvas is not five pictures of screens. It is fourteen
            artboards in four groups: the five screens, a map of where every
            button goes, a matrix of which screen reads or writes which
            collection, six specification sheets, and the deploy check. The
            sheets are the part that made the build go quickly — before any of
            it was coded, every control on every screen had a row.
          </p>
          <Rows
            head={["Group", "What is in it"]}
            rows={[
              ["Arah desain baru", "Five screens — Beranda at 1440 and at 390, Leads with its panel, the customer profile, the WhatsApp pull"],
              ["Alur & relasi data", "The screen map, the data matrix, and the header and menu spec"],
              ["Tiap layar, tiap tombol", "Five more sheets — Beranda, Leads, Beranda on a phone, the profile, the WhatsApp pull"],
              ["Uji tiap deploy", "78 rows in 12 groups, 6 of them mandatory"],
            ]}
          />
          <p>
            Every specification row carries the same five columns: the number
            on the screenshot, the element, the action, where it leads, and —
            the column that made this worth doing —{" "}
            <em>data yang berubah</em>, what it writes. Ninety-six rows across
            the six sheets, counted twice and by two different methods, because
            the summary that came with the screenshots said five artboards and
            that is only the screens.
          </p>
          <Spec
            rows={[
              {
                el: "Ruang kerja (Pribadi / guild)",
                does: "Pick one, and every screen's data follows the workspace chosen.",
                writes: "users/{uid} ↔ guilds/{g}",
              },
              {
                el: "Tunda",
                does: "Pushes a follow-up to tomorrow — one tap, from the card, without opening the lead.",
                writes: "leads.nextActionDate +1",
              },
              {
                el: "Titik lead (on the map)",
                does: "Press to select and get a frosted card; hover for a tooltip of name, score and value.",
              },
              {
                el: "Simpan N bagian ke {lead}",
                does: "Saves only the sections that are switched on, closes the sheet, fills the profile.",
                writes: "leads.profile, phone, lastReplyAt",
              },
              {
                el: "Screenshot profil bisnis",
                does: "Reads a photo on the server — and spends one of the scan quota, which is why the quota is in the row.",
                writes: "usage/ (kuota)",
              },
            ]}
          />
          <p>
            That last column is also the data map. Twelve collections —{" "}
            <code className="font-mono text-[12px]">leads</code>,{" "}
            <code className="font-mono text-[12px]">hunts</code>,{" "}
            <code className="font-mono text-[12px]">quotes</code>,{" "}
            <code className="font-mono text-[12px]">invoices</code>,{" "}
            <code className="font-mono text-[12px]">clients/&#123;c&#125;/deals</code>,{" "}
            <code className="font-mono text-[12px]">guilds/&#123;g&#125;/deals</code>,{" "}
            <code className="font-mono text-[12px]">rejections</code>,{" "}
            <code className="font-mono text-[12px]">pushSubs</code>,{" "}
            <code className="font-mono text-[12px]">usage</code> and three
            settings paths — against nine screens, each cell saying read, write,
            or neither, and naming the button that does it. Everything sits
            under the active workspace, either{" "}
            <code className="font-mono text-[12px]">users/&#123;uid&#125;/…</code>{" "}
            or <code className="font-mono text-[12px]">guilds/&#123;g&#125;/…</code>,
            which is the single decision that makes personal and team mode the
            same code.
          </p>
          <p className="text-[11px] leading-[1.7] text-fg-muted">
            The canvas itself is private, so it is quoted here rather than
            linked. Nothing above is paraphrase: the row labels are its own.
          </p>
        </ReadSection>

        <ReadSection number="08" title="How it was checked">
          <p>
            The order was canvas, then spec, then code, then audit — fourteen
            artboards to a PRD, six staged pull requests, a pass to make the
            visuals agree, then an interface audit.
          </p>
          <Rows
            head={["Check", "Result"]}
            rows={[
              ["Automated flows", "12, on Playwright against the Firebase emulator, at 390px and 1280px"],
              ["Reflow", "Every screen re-checked at 320px, against WCAG 1.4.10"],
              ["Firestore rules", "123 tests, one per role per path"],
              ["Interface audit", "2 HIGH and 5 MEDIUM findings, all fixed; 130 UI strings raised to 12px or more"],
              ["Per-deploy checklist", "78 lines, of which a 6-line smoke test is mandatory"],
              ["Shipped", "41 pull requests to main in about two weeks, by 9 October"],
            ]}
          />
          <p>
            The checklist is the fourteenth artboard, and it is not a list of
            good intentions. Seventy-eight rows in twelve groups — sign-in and
            session, header and navigation, the home screen, leads, the
            WhatsApp pull, hunting, selling, the client report, guild, morning
            push, and appearance — each row an ID, a step, what has to be
            visible, and a box for phone and for desktop. Six of them are
            marked smoke and run on every deploy without exception.
          </p>
          <Rows
            head={["Rule", "What it says"]}
            rows={[
              ["Before anything", "Vercel shows the newest deploy READY on the right commit, and Profil → Cek update reports that version"],
              ["What to re-test", "git diff --name-only <last tested commit>..origin/main, matched against a table of fourteen source paths"],
              ["components/LeadDetail.tsx, lib/score.ts", "→ re-run rows L4–L12"],
              ["app/globals.css, or any colour or font change", "→ rows X1–X4, and a look at every screen in both themes"],
              ["firestore.rules", "→ rows G1–G9 and L1–L2, and run the rules tests before deploying them"],
              ["A failure in smoke", "Roll back in Vercel — promote the previous deploy. Any other failure opens an issue under that row's ID."],
            ]}
          />
          <p>
            That middle rule is the one worth stealing: the checklist does not
            ask for all 78 rows every time. It asks which files changed, and
            the table turns that into the rows that have to be re-tested. A
            checklist nobody can finish is a checklist nobody runs.
          </p>
          <p>
            By 9 October, eight PRDs sat in the repository under{" "}
            <code className="font-mono text-[12px]">docs/prd/</code>, each
            naming what it covers and whether it is built, partly built, or
            waiting on something outside the project. By December there were
            26, and section 09 is about why.
          </p>
          <Shot
            src="stages"
            alt="Six stages in a row, each numbered: 01 Canvas, fourteen boards, five of them screens; 02 Spec, 96 rows, one per control; 03 Build, six pull requests staged; 04 Reconcile, one pass to make the visuals agree; 05 Audit, keyboard, errors, 12px and 320px reflow; 06 Check, 78 rows, six mandatory every deploy."
            caption="The order, as a still — the same six the film at the top of this page runs through. It is also the loop this site is built with, one project wide instead of one component wide."
          />
        </ReadSection>

        <ReadSection number="09" title="Every button was written down. A working day wasn’t.">
          <p>
            Sections 01 to 08 describe SalesPal as it stood on 9 October 2026.
            The repository kept going. By 17 December it had 146 commits to
            main, pull requests numbered up to #117, and 26 PRDs instead of
            eight. Most of that came in October, and one document in the
            middle of it changes how the rest reads.
          </p>
          <p>
            On 30 October, three weeks after the spec-first build above, the
            owner put this line at the top of a new PRD:
          </p>
          <PullQuote text="“Hunting ini belom dipikirkan dengan baik PRD-nya. Kayanya masalah tiap fitur ga ditulis dengan baik.”" />
          <p>
            In English: the PRD for Hunting hasn&rsquo;t been thought through,
            and the trouble seems to be that no feature was written down well.
            That is a strange thing to say about an app where every button had
            its own spec row. The question below is where the gap was.
          </p>
          <GuessBlock guess={GUESS_EN} lang="en">
            <BuildTimeline lang="en" />
          </GuessBlock>
          <p>
            The spec in section 07 was written per button: what each control
            does, what it shows, where it leads. That is a good way to make
            sure every control works. It says nothing about whether one person
            can get through a morning with them. The audit run on 31 October
            measured exactly that, with an automated flow on a production
            build and a test account of 142 leads, counting taps per job.
          </p>
          <Rows
            head={["Job in one day", "What the audit found"]}
            rows={[
              ["Send intros to 5 leads", "16 taps, written as about 36 for the 12 a day the plan wants"],
              ["Find a lead from Hunting", "Search found nothing, and Enter created a new prospect instead"],
              ["Mark that someone replied", "7 taps, with the button folded inside the score panel"],
              ["Import 20 rows from Excel", "5 taps, with no check for duplicates"],
              ["Save 20 businesses from Maps", "15 taps"],
              ["Price a Rp 300,000 package", "With a Rp 15 million camera as its cost, the margin read −4,900%, with no warning"],
              ["End-of-day count", "A WhatsApp intro was logged as a note, and Hunting showed 0 sent"],
            ]}
          />
          <p>
            The last row matters most. SalesPal sends WhatsApp messages by
            opening a <code className="font-mono text-[12px]">wa.me</code> link,
            and <code className="font-mono text-[12px]">wa.me</code> tells the
            app nothing about what happens next. So the app logged a message
            when the button was pressed, not when anything left the phone. The
            audit&rsquo;s own words: &ldquo;Tercatat saat tombol dipencet, bukan
            saat terkirim&rdquo;, recorded when the button is pressed, not when
            it is sent. Every count built on &ldquo;sent&rdquo; was counting
            intentions.
          </p>
        </ReadSection>

        <ReadSection number="10" title="One working day became the test">
          <p>
            PRD-022, &ldquo;Satu hari kerja&rdquo; (one working day), went in on
            31 October. It starts from one person, a small photo studio selling
            between shoots, and writes their day in six rows.
          </p>
          <Rows
            head={["When", "What they do, and how it should feel"]}
            rows={[
              ["Morning", "Open Hunting, see who replied, answer them first. One screen, no searching"],
              ["Midday", "Add new businesses from Maps, Excel or pasted text. What’s already there shows, no duplicates"],
              ["Midday", "Send intros one by one, 10 to 12 people. Straight from one person to the next"],
              ["Any time", "Send a quote to whoever is interested. The right price, a cost that makes sense"],
              ["After a deal", "Make the invoice, record the deposit and the final payment. From the quote, no retyping"],
              ["Late afternoon", "See how many went out and got a reply today. One honest number"],
            ]}
          />
          <p>
            It also sets a rule for every feature after it: start from the
            owner&rsquo;s scenario with real numbers, question it hard before
            building, and make the scenario the test. The test exists as a
            Playwright flow called{" "}
            <code className="font-mono text-[12px]">sehari kerja</code>. It runs
            the day above on an account the size of the owner&rsquo;s, and it
            fails on a dead end or on any job that goes over its tap limit.
          </p>
          <TapDumbbell lang="en" />
          <p>
            Two decisions from the same week are about honesty more than
            features. The first is that &ldquo;sent&rdquo; now means the seller
            confirmed it went (DEC-001 in the decision log), and one function,{" "}
            <code className="font-mono text-[12px]">sentIn</code>, gives the same
            number on the home screen, in Hunting, on the session bar and in the
            activity log. The log is open about how far this got: eight places
            in the app send a message, and Hunting, conversations and lead
            messages ask first, while the home screen, quotes and invoices still
            don&rsquo;t.
          </p>
          <p>
            The second is the daily target: 12 new chats a working day, not 20.
            There is no official safe number. One vendor reports warnings at 300
            unanswered chats a month, so the plan stays at 10 to 14 a day and
            every message goes out by hand. The budget was set at Rp 0 on 31
            October, which is why there is no paid AI in the flow (DEC-013): a
            rules engine fills the script and guesses what a reply means, and the
            seller confirms with one tap. The roadmap approved on 5 November puts
            the aim in one sentence, here translated:
          </p>
          <PullQuote text="Don’t optimise for sending more messages. Optimise for more profitable deals from each prospect found." />
        </ReadSection>

        <ReadSection number="11" title="What came of it, and what hasn’t been measured">
          <p>
            What is measured is the tool. After the rework on 5 November, the
            same flow that found the problems counts 6 taps to save 20 businesses
            from Maps and 6 to import 20 rows from Excel, now with a duplicate
            check. That says the day got shorter on a test account. It
            doesn&rsquo;t say anyone sold more.
          </p>
          <p>
            One phase isn&rsquo;t built. Phase 3, the cost of equipment, has no
            commit. Depreciation per job has existed in the component catalog and
            on a quote&rsquo;s internal costs since 29 October, but the
            package&rsquo;s own cost field is the one that produced the
            −4,900% margin, and the roadmap lists fixing it as a step to finish
            before quotes are used seriously.
          </p>
          <p>
            Sales aren&rsquo;t measured. PRD-022 does its own sums and
            labels them as guesses: at 12 chats a working day, about 260 contacts
            a month, a Rp 450,000 package, and 1 in 3 interested people becoming
            a deal:
          </p>
          <Rows
            head={["If this share is interested", "Deals and revenue a month"]}
            rows={[
              ["1%", "About 1 deal, about Rp 450,000"],
              ["3%", "About 3 deals, about Rp 1,350,000"],
              ["5%", "About 4 deals, about Rp 1,800,000"],
            ]}
          />
          <p>
            Its own note under the table: no local benchmark was found, so the
            first 100 to 200 sends are a measurement, not a forecast. That
            measurement isn&rsquo;t in the repository, and the owner&rsquo;s
            own answer is that there was nothing to measure yet:
          </p>
          <FauzySays lang="en" />
          <p>
            The repository shows the same question from the inside. On 22
            October, PRD-011 set the rule that BeUntamed should be one business
            that uses SalesPal, not the model built into the app, and listed the
            places where the code still assumed the owner&rsquo;s business: the
            three brand logos offered to every user, a food photographer&rsquo;s
            pitch as the starting template, &ldquo;Visufavor&rdquo; as the example
            business name. All three are still in the code on 17 December, and
            brands are still mostly a label. The gap list written
            on 11 November notes that a script for UNTMD Sports can go out with
            the name Visufavor, because a message fills in one business name per
            workspace.
          </p>
          <p>
            After 11 November, when that list went in as pull request #117, there
            are two more commits. The second, on 17 December, works on the
            invoice: the letterhead and the bank account can now be changed per
            invoice, and new invoices start from a business profile that holds
            several accounts.
          </p>
          <HowSure sure={SURE_EN} lang="en" />
        </ReadSection>

        <ReadSection number="12" title="See it">
          <p>
            <a
              href="https://salespal-alpha.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              The app, live
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/SurfingWhale/sales_pal"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Source
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/SurfingWhale/sales_pal/blob/main/docs/prd/README.md"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              The 26 PRDs
            </a>
          </p>
          <p className="text-[11px] leading-[1.7] text-fg-muted">
            Every screenshot on this page is a test account with sample data.
            The design canvas and the monthly-report specification are quoted
            throughout and not linked, because both are private — a link a
            reader cannot open is worse than no link.
          </p>
        </ReadSection>

        <ReadSection number="13" title="Related">
          <p>
            The other thing on this site built around a question rather than a
            dataset is{" "}
            <Link href="/work/coffee-access" className={linkish}>
              15 minutes to coffee
            </Link>{" "}
            — same instinct, a map instead of a pipeline.
          </p>
        </ReadSection>
        </Only>

        <Only lang="id">
        <ReadBlock>
          <CaseHeader
            scale="display"
            lang="id"
            kicker="Produk · Apr–Des 2026"
            title="SalesPal"
            facts={["Produk + build", "PWA · Indonesia", "2026"]}
            claim="Jualan jasa di Indonesia terjadi di WhatsApp dan DM, bukan di CRM. Jadi aplikasi ini membaca chat yang sudah ada, dan begitu dibuka langsung menunjukkan beberapa hal yang perlu dikerjakan hari ini."
            made={[
              { label: "Peran", value: "Product owner, desain dan build, berpasangan dengan Claude Code" },
              { label: "Spesifikasi", value: "Kanvas desain 14 artboard: lima layar, peta layar dan alur, matriks layar terhadap koleksi data, enam lembar spesifikasi per tombol dengan total 96 baris, dan daftar cek deploy 78 baris" },
              { label: "Teknologi", value: "Next.js 14 App Router dan TypeScript; Firebase Auth dan Firestore dengan aturan per peran; Vercel untuk deploy dan cron; Web Push lewat VAPID; service worker untuk share target Android" },
              { label: "Pengujian, per 9 Oktober", value: "12 alur Playwright terhadap emulator Firebase di 390px dan 1280px, setiap layar dicek ulang di 320px; 123 tes aturan Firestore" },
              { label: "Periode", value: "28 April sampai 17 Desember 2026, 146 commit ke main. Bagian 01–08 membahas pembangunan sampai 9 Oktober (41 pull request); 09–11 membahas sesudahnya" },
            ]}
          />
        </ReadBlock>

        <ReadBlock>
          <SalesPalReelPlayer
            lang="id"
            poster="/work/salespal/reel-poster.webp"
            posterSmall="/work/salespal/reel-poster-960.webp"
            mp4="/work/salespal/reel.mp4"
            seconds={30}
            label="Percakapan WhatsApp di kiri, ada yang menanyakan harga, balasan yang dijanjikan, lalu sembilan belas hari hening, dan di kanan catatan lead yang dibaca dari situ: siapa, posisinya di mana, sudah berapa lama, nilainya berapa."
          >
            Tiga puluh detik, enam adegan, dan film ini menyampaikan hal yang
            sama dengan halaman ini, bukan daftar cara membuatnya: percakapan
            yang sudah terjadi, satu tombol yang membacanya, catatan yang
            tersusun sendiri dari situ, skor dengan alasannya tertulis di
            sebelahnya, beranda yang menyebut tiga tugas alih-alih menggambar
            corong penjualan, dan chat yang dilepas sementara isinya yang
            penting tetap disimpan. Angka di kartu penutupnya sama dengan yang
            disebut di bagian 08: 12 alur, 123 tes aturan, 41 merge. Dibuat
            dengan Remotion; komposisinya ada di{" "}
            <code className="font-mono text-[11px]">app/remotion/salespal/</code>,
            memakai huruf situs ini, bukan huruf aplikasinya, dan warna
            aplikasinya sendiri yang diambil dari tangkapan layarnya. Film ini
            menggantikan film lima belas detik tentang proses pembuatannya,
            artboard dan merge, yang lebih merupakan fakta soal pembuatan
            daripada alasan untuk menonton.
          </SalesPalReelPlayer>
        </ReadBlock>

        <ReadSection number="01" title="Alatnya minta data. Pekerjaannya sudah ada di chat.">
          <p>
            Yang hilang tidak pernah namanya. Yang hilang adalah posisinya:
            yang mana yang bilang &ldquo;nanti saya kabari&rdquo; tiga minggu
            lalu, yang mana yang butuh satu angka lagi sebelum deal, yang mana
            yang sudah tidak layak dikejar. Sepuluh percakapan masih muat di
            kepala. Empat puluh tidak.
          </p>
          <p>
            Biasanya yang dipakai untuk menambalnya adalah catatan di HP,
            spreadsheet yang diisi kalau ingat, atau tidak ada sama sekali. Dan
            ketiganya gagal di titik yang sama: semuanya menyimpan{" "}
            <strong className="font-medium text-fg">kontak</strong>, bukan{" "}
            <strong className="font-medium text-fg">posisi sebuah
            percakapan</strong>.
          </p>
          <p>
            Setiap CRM dimulai dengan cara yang sama: formulir. Tambah lead,
            atur tahapnya, catat aktivitasnya. Padahal pekerjaan yang mau
            dibantunya, di Indonesia, sudah terjadi beberapa jam sebelumnya di
            chat WhatsApp yang tidak akan diketik ulang siapa pun.
          </p>
          <p>
            Jadi premisnya dibalik dua kali. Berandanya tidak melaporkan
            pipeline, tapi menyebut apa yang harus dikerjakan hari ini. Dan
            catatan lead-nya bukan sesuatu yang kamu isi, tapi dibaca dari
            ekspor chat yang sudah kamu punya.
          </p>
          <p>
            Aplikasi ini punya dua tugas, dan tugas kedua yang membuatnya lebih
            dari sekadar buku catatan. Tugas pertama: menyimpan posisi setiap
            lead. Bukan daftar nama, tapi daftar keadaan: siapa yang sedang
            menunggu jawaban saya, siapa yang sedang saya tunggu, dan sudah
            berapa lama. Tugas kedua: membantu saat sedang buntu. Penolakan
            selalu berulang dengan pola yang sama, lebih mahal dari yang
            sebelah, saya pikir-pikir dulu, lalu hening, dan yang berganti
            hanya orangnya. Jadi balasannya bisa disiapkan sebelum dibutuhkan,
            bukan dikarang sambil panik. Daftar lead memberi tahu{" "}
            <em>siapa</em> yang harus dihubungi. Daftar itu sama sekali tidak
            membantu soal <em>apa yang harus ditulis</em>.
          </p>
          <p>
            Alat dengan bentuk seperti ini sudah ada, dan hampir semuanya
            dibuat untuk tim: ada administrator, pipeline bersama, laporan yang
            naik ke atasan. Orang yang jualan sendiri tidak butuh semua itu.
            Yang dibutuhkan adalah satu layar yang bisa dibuka di sela-sela
            hari, di HP, dan menjawab satu pertanyaan: siapa yang saya hubungi
            duluan hari ini. Mode tim datang belakangan dan hanya sebuah
            sakelar; ruang kerja tempat akun baru memulai tetap yang pribadi.
          </p>
          <Shot
            src="ask"
            alt="Blok Profil dari catatan lead yang masih kosong. Alih-alih kolom isian, tertulis 'Belum diisi. Tarik dari chat WhatsApp, atau isi sendiri setelah chat pertama' di atas dua tombol: 'Tarik dari WhatsApp' yang terisi dan 'Isi manual' yang bergaris."
            caption="Seluruh pembalikan itu ada di satu blok. Di tempat CRM menaruh formulir, aplikasi ini menawarkan untuk membaca chat, dan mengetik manual jadi tombol kedua, bukan yang pertama."
          />
        </ReadSection>

        <ReadSection number="02" title="Beranda yang memberi instruksi">
          <p>
            Baris pertamanya kalimat, bukan angka:{" "}
            <em>&ldquo;Ada 2 hal yang perlu ditindak hari ini.&rdquo;</em> Di
            bawahnya, satu kartu untuk tiap hal: follow-up yang jatuh tempo,
            penawaran yang sudah lebih dari tiga hari, invoice yang lewat
            tanggal, deal yang mandek lebih dari seminggu. Setiap kartu punya
            satu tombol: buka WhatsApp, buka lead-nya, atau tunda.
          </p>
          <p>
            Angka-angkanya ada <em>di bawah</em>, bukan di atas. Versi awalnya
            dibuka dengan empat kotak statistik, yang memberi tahu freelancer
            berapa banyak lead yang mereka punya, tapi tidak memberi tahu apa
            yang harus dilakukan dengan lead itu.
          </p>
          <Shot
            src="beranda"
            alt="Beranda SalesPal: tulisan 'Selamat pagi. Ada 2 hal yang perlu ditindak hari ini', empat penghitung di bawahnya, deretan kartu tindakan masing-masing dengan tombol buka dan tunda, dan peta lead yang menaruh setiap lead sebagai titik di empat kuadran."
            caption="Berandanya. Data contoh di akun uji, nama-nama usahanya karangan. Penghitung ada di bawah instruksi, bukan di atasnya, dan peta lead menaruh setiap lead di dua sumbu: skor potensi terhadap nilai deal."
          />
          <Shot
            src="beranda-phone"
            alt="Beranda yang sama di HP: instruksinya, deretan kartu tindakan yang bisa digeser ke samping, peta lead yang lebih kecil, dan bilah navigasi melayang di bawah."
            caption="Layar yang sama di 390px. Ini PWA dan kebanyakan dipakai di HP, jadi tata letak inilah yang penting: kartu tindakan jadi deretan geser, petanya mengecil, dan navigasinya melayang dalam jangkauan jempol."
          />
          <Rows
            head={["Kuadran", "Artinya"]}
            rows={[
              ["Kejar sekarang", "Skor tinggi, nilai tinggi: kejar hari ini"],
              ["Rawat", "Nilai tinggi, skor rendah: perlu dihangatkan dulu sebelum layak diberi waktu"],
              ["Cepat closing", "Skor tinggi, nilai rendah: cepat deal, tapi kecil"],
              ["Nanti", "Rendah di keduanya: biarkan dulu"],
            ]}
          />
          <Shot
            src="lead-map"
            alt="Peta lead: dua belas lead sebagai titik, skor potensi di sumbu bawah dari 60 sampai 100 dan nilai deal di sumbu samping dari Rp 10 jt sampai Rp 25 jt, dengan empat kuadran berlabel dan jumlahnya. Satu titik dipilih dan menampilkan kartu 'Kedai Senja, 83 skor, Rp 12,5 jt' dengan tombol untuk membuka lead atau chat. Di sampingnya, daftar 'Kejar sekarang' berisi tiga lead di kuadran itu."
            caption="Tabel di atas, dalam bentuk gambar. Kedua sumbu diberi label dengan satuan aslinya, kuadrannya memuat jumlahnya, dan memilih sebuah titik membuka lead-nya, bukan tooltip. Grafiknya adalah pintu masuk ke catatan, bukan sekadar gambar dari catatan."
          />
          <SalesPalGeoDemo lang="id" />
        </ReadSection>

        <ReadSection number="03" title="Skor yang bisa dibantah">
          <p>
            Versi pertama memberi skor lead dengan angka yang tidak bisa
            dipertanyakan siapa pun. Angka itu diganti dengan lima sinyal yang
            masing-masing menyebut bobotnya sendiri: respons 30, langkah
            berikutnya 20, nilai deal 20, WhatsApp 10, kontak terakhir 20. Di
            samping totalnya ada dua baris: <em>&ldquo;Kenapa 90&rdquo;</em>,
            yang merinci dari mana poinnya datang, dan{" "}
            <em>&ldquo;Biar naik&rdquo;</em>, yang menyebut tombol mana yang
            bisa menaikkannya dan seberapa banyak.
          </p>
          <p>
            Skornya dihitung ulang setiap kali layarnya dibuka dan tidak pernah
            disimpan. Skor yang disimpan adalah angka yang diam-diam basi; skor
            yang diturunkan dari data tidak mungkin berbeda dengan catatan
            asalnya.
          </p>
          <Shot
            src="leads"
            alt="Daftar lead di samping panel detail. Panelnya menampilkan skor 90 dari 100, rincian lima sinyal dengan poin terhadap maksimumnya, dan baris saran yang menyebut satu tindakan yang bisa menaikkan skor."
            caption="Dua belas lead contoh, disaring menurut tingkat potensi. Panelnya menampilkan seluruh hitungannya: +24 dari 30 untuk respons, +20 dari 20 untuk langkah berikutnya, dan satu baris yang bilang tindakan mana yang bernilai enam poin lagi."
          />
          <p>
            Kanvas desainnya menggambar mekanismenya sebagai rantai, bukan
            rumus: sebuah tombol bernama menulis satu kolom, setiap kolom
            diukur menjadi satu sinyal, lalu kelima sinyal dijumlahkan.
            Gunanya digambar begitu: setiap sinyal bisa ditelusuri balik ke
            sesuatu yang dilakukan seseorang.
          </p>
          <div className="my-6 border-t border-border-strong">
            {SIGNALS_ID.map((x) => (
              <div key={x.signal} className="py-3 border-b border-border">
                <p className="text-[13px] leading-[1.7] text-fg">
                  <span className="font-medium">{x.signal}</span>
                  <span className="font-mono text-[12px] text-fg-muted">
                    {" "}· maks {x.max} ·{" "}
                  </span>
                  <span className="font-mono text-[12px] text-fg-body">{x.field}</span>
                </p>
                <p className="text-[13px] leading-[1.8] text-fg-body mt-0.5">{x.how}</p>
                <p className="text-[12px] leading-[1.7] text-fg-muted mt-0.5">
                  Ditulis oleh: {x.by}
                </p>
              </div>
            ))}
          </div>
          <p>
            Totalnya dikelompokkan, tidak dibiarkan jadi angka telanjang: 85 ke
            atas <em>Sangat tinggi</em>, 70 sampai 84 <em>Tinggi</em>, 50
            sampai 69 <em>Sedang</em>, 30 sampai 49 <em>Rendah</em>, di bawah
            30 <em>Sangat rendah</em>. Angka yang sama menggerakkan empat hal
            lain: lima titik berwarna di kartu lead, hitungan{" "}
            <em>Potensi tinggi</em> di beranda, sumbu mendatar peta lead, dan
            batas <em>Kejar sekarang</em> di skor 60 dan Rp 10 jt. Satu angka,
            dihitung saat dibuka, dipakai di lima tempat, dan tidak disimpan di
            satu pun.
          </p>
        </ReadSection>

        <ReadSection number="04" title="Membaca chat tanpa menyimpannya">
          <p>
            Profil pelanggan dibangun dari ekspor WhatsApp, yaitu file{" "}
            <code className="font-mono text-[12px]">.txt</code> dari Android
            atau <code className="font-mono text-[12px]">.zip</code> dari
            iPhone. Parsernya berjalan{" "}
            <strong className="font-medium text-fg">di HP</strong>. Server
            tidak pernah melihat percakapannya; server hanya menerima bagian
            yang dicentang pengguna.
          </p>
          <Shot
            src="wa-choose"
            alt="Lembar berjudul 'Tarik dari WhatsApp' yang menawarkan tiga sumber, yaitu ekspor chat, kontak yang dibagikan, atau tangkapan layar profil bisnis, dengan langkah-langkah ekspor di bawahnya."
            caption="Tiga jalan masuk, diurutkan menurut seberapa banyak hasilnya. Di Android, menu bagikan bisa langsung mengirim ekspornya ke aplikasi."
          />
          <Shot
            src="wa-result"
            alt="Lembar hasil berjudul 'Ketemu dari 26 pesan' berisi enam temuan, yaitu brief, tipe pelanggan, keberatan, pertanyaan, pola chat, balasan terakhir, masing-masing dengan sakelarnya, di atas tombol simpan dan baris yang menyatakan bahwa chat-nya sendiri tidak disimpan."
            caption="Apa yang ditemukan parser, bagian demi bagian, masing-masing dengan sakelar. Baris di bawah tombol adalah janji arsitekturnya: chat-nya tidak disimpan, hanya ringkasan yang dicentang."
          />
          <p>
            Yang keluar adalah sebuah brief, pola waktu balas, salah satu dari
            empat arketipe pelanggan, keberatan yang muncul, dan bagian yang
            paling berharga: pertanyaan yang pernah diajukan tapi belum
            dijawab, lengkap dengan tanggalnya.
          </p>
          <p>
            Arketipe itu bukan label sekadar label; ia sumbu pertama dari tugas
            kedua. Layar profil punya tombol <em>Buka script</em>, dan yang
            dibukanya adalah balasan yang dipilih berdasarkan arketipe dan
            keberatannya, misalnya soal harga untuk pelanggan yang memutuskan
            dengan cepat, dalam versi formal dan santai, dengan tombol untuk
            menyalin dan tombol untuk mengirimnya lewat WhatsApp. Arketipe
            menentukan <strong className="font-medium text-fg">nadanya</strong>;
            keberatan menentukan{" "}
            <strong className="font-medium text-fg">isinya</strong>. Dua sumbu,
            bukan satu daftar jawaban. Fitur ini punya barisnya sendiri di
            daftar cek deploy, dan dari situlah halaman ini tahu fiturnya sudah
            dibangun, bukan cuma digambar.
          </p>
          <Shot
            src="profile"
            alt="Profil pelanggan: 26 pesan sejak September, rata-rata waktu balas 20 menit, paling aktif antara jam 10 dan 12, grafik pesan mingguan, perbandingan siapa yang lebih banyak bicara, kartu arketipe 'Singa, dominan, cepat memutuskan', dan daftar pertanyaan pelanggan, satu ditandai belum dijawab sejak 8 Oktober."
            caption="Profil dari 26 pesan contoh. Blok terakhirnya yang paling berguna: pertanyaan yang diajukan pada 8 Oktober dan masih ditandai belum dijawab."
          />
          <Shot
            src="panel"
            alt="Blok Profil yang sama seperti di bagian 01, sekarang terisi: brief berbunyi '26 pesan sejak 9 September. Mereka membalas dalam sekitar 20 menit, paling aktif antara jam 10 dan 12. Gayanya Singa, singkat, langsung, fokus pada hasil. 2 pertanyaan masih belum dijawab.' Di bawahnya tertulis 'Dari chat WhatsApp, 9 Okt' dengan tautan 'Tarik ulang'."
            caption="Blok yang sama seperti bagian 01, setelah diurai. Empat kalimat di tempat yang tadinya formulir, dengan tanggal dibacanya dan tautan untuk membacanya lagi. Chat asalnya tetap hanya ada di HP."
          />
        </ReadSection>

        <ReadSection number="05" title="Izin tim tinggal di database">
          <p>
            Guild adalah mode timnya: Leader, Officer, Member dan Viewer,
            dengan pipeline bersama, laporan tim, log aktivitas, dan sakelar
            untuk berpindah antara ruang kerja pribadi dan tim.
          </p>
          <p>
            Perannya ditegakkan di{" "}
            <code className="font-mono text-[12px]">firestore.rules</code>,
            bukan di antarmuka. Tombol yang disembunyikan bukan izin. Dan ada{" "}
            <strong className="font-medium text-fg">123 tes aturan</strong>{" "}
            yang memastikan apa yang boleh dan tidak boleh dibaca atau ditulis
            setiap peran.
          </p>
          <figure className="my-6 border border-border rounded-lg p-5 bg-bg-subtle">
            <figcaption className="text-[11px] uppercase tracking-[0.14em] leading-[1.5] text-fg-label">
              Tanpa tangkapan layar
            </figcaption>
            <p className="text-[12px] leading-[1.9] text-fg-body mt-2">
              Tidak ada yang bisa difoto. Yang menegakkan peran adalah aturan di{" "}
              <code className="font-mono text-[12px]">firestore.rules</code>,
              dan tangkapan layar dari layar dengan satu tombol yang hilang
              hanya jadi bukti soal antarmukanya, bukan soal izinnya. Ke-123
              tes itulah gambarnya.
            </p>
          </figure>
        </ReadSection>

        <ReadSection number="06" title="Apa lagi yang ada di dalamnya">
          <Rows
            head={["Bagian", "Fungsinya"]}
            rows={[
              ["Hunting Mode", "Mencatat template mana yang dipakai tiap DM, jadi kelihatan template mana yang benar-benar dibalas"],
              ["Penawaran dan invoice", "Paket ke penawaran ke invoice ke DP, dikirim lewat WhatsApp atau dicetak jadi PDF"],
              ["Laporan klien", "Menelusuri setiap percakapan sampai pembayaran dan membekukan laporan bulanan. Sudah dibangun."],
              ["Notifikasi pagi", "Web Push jam 08.00 WIB lewat cron Vercel, hanya kalau ada yang perlu dikerjakan"],
              ["Threads Radar", "Sudah dibangun dan menunggu review aplikasi dari Meta. Belum live."],
            ]}
          />
          <p>
            Ada dokumen kedua yang merinci arah laporan klien berikutnya, dan
            perlu dikatakan terang-terangan bahwa{" "}
            <strong className="font-medium text-fg">bagian ini belum
            dibangun</strong>. PRD-005 menyambungkan angka konten ke
            pendapatan: setiap postingan diberi kode, sebuah job malam
            menyimpan views dan engagement-nya (Instagram hanya menyimpan
            sembilan puluh hari, jadi datanya harus dikumpulkan harian, bukan
            saat laporan dibuat), dan bulannya ditutup dengan corong dari
            views sampai bayar, pendapatan per sumber, dan bagian yang tidak
            pernah ditunjukkan orang: berapa banyak yang masuk tanpa sumber
            sama sekali.
          </p>
          <p>
            Pekerjaan yang menarik di sana justru hitungan yang ditolaknya.
            Bulan pertama ditulis &ldquo;baseline&rdquo;, tidak pernah ▲100%.
            Di bawah sepuluh kejadian, ia mencetak X → Y tanpa persentase.
            Perubahan sebuah rasio ditulis dalam poin persentase. Jangkauan
            dilaporkan per platform dan tidak pernah dijumlahkan. Semuanya
            disusun bertahap supaya semua yang tidak butuh izin platform bisa
            rilis duluan, dan hanya pengumpulan otomatisnya yang menunggu
            review Meta.
          </p>
          <Shot
            src="tabs"
            alt="Bilah navigasi melayang di HP, di atas daftar lead: lima tab, Beranda, Hunting, Leads, Jualan dan Lainnya, dengan Leads terpilih, dan tombol chat bulat di tepi kanan."
            caption="Di sinilah daftar di atas tinggal. Lima tab dalam jangkauan jempol: Hunting berisi template, Jualan berisi penawaran dan invoice, Lainnya berisi laporan dan tim. Tombol chat adalah satu-satunya kontrol yang selalu ada di layar, karena pekerjaannya selalu ada di WhatsApp."
          />
          <SalesPalKit lang="id" />
        </ReadSection>

        <ReadSection number="07" title="Setiap tombol ditulis sebelum dibangun">
          <p>
            Kanvas desainnya bukan lima gambar layar. Isinya empat belas
            artboard dalam empat kelompok: lima layar, peta ke mana setiap
            tombol mengarah, matriks layar mana yang membaca atau menulis
            koleksi data mana, enam lembar spesifikasi, dan daftar cek deploy.
            Lembar-lembar spesifikasi itulah yang membuat pembangunannya cepat:
            sebelum ada yang dikoding, setiap kontrol di setiap layar sudah
            punya barisnya.
          </p>
          <Rows
            head={["Kelompok", "Isinya"]}
            rows={[
              ["Arah desain baru", "Lima layar: Beranda di 1440 dan 390, Leads dengan panelnya, profil pelanggan, tarik dari WhatsApp"],
              ["Alur & relasi data", "Peta layar, matriks data, dan spesifikasi header dan menu"],
              ["Tiap layar, tiap tombol", "Lima lembar lagi: Beranda, Leads, Beranda di HP, profil, tarik dari WhatsApp"],
              ["Uji tiap deploy", "78 baris dalam 12 kelompok, 6 di antaranya wajib"],
            ]}
          />
          <p>
            Setiap baris spesifikasi punya lima kolom yang sama: nomor di
            tangkapan layar, elemennya, aksinya, ke mana ia mengarah, dan kolom
            yang membuat semua ini layak dikerjakan,{" "}
            <em>data yang berubah</em>, yaitu apa yang ditulisnya. Sembilan
            puluh enam baris di enam lembar, dihitung dua kali dengan dua cara
            berbeda, karena ringkasan yang ikut bersama tangkapan layarnya
            bilang lima artboard, padahal itu hanya layarnya.
          </p>
          <Spec
            rows={[
              {
                el: "Ruang kerja (Pribadi / guild)",
                does: "Pilih salah satu, dan data di setiap layar mengikuti ruang kerja yang dipilih.",
                writes: "users/{uid} ↔ guilds/{g}",
              },
              {
                el: "Tunda",
                does: "Memundurkan follow-up ke besok, sekali ketuk dari kartunya, tanpa membuka lead-nya.",
                writes: "leads.nextActionDate +1",
              },
              {
                el: "Titik lead (di peta)",
                does: "Tekan untuk memilih dan muncul kartu buram; arahkan kursor untuk tooltip berisi nama, skor dan nilai.",
              },
              {
                el: "Simpan N bagian ke {lead}",
                does: "Hanya menyimpan bagian yang sakelarnya menyala, menutup lembarnya, dan mengisi profil.",
                writes: "leads.profile, phone, lastReplyAt",
              },
              {
                el: "Screenshot profil bisnis",
                does: "Membaca foto di server, dan memakai satu jatah kuota pemindaian, makanya kuota itu ada di barisnya.",
                writes: "usage/ (kuota)",
              },
            ]}
          />
          <p>
            Kolom terakhir itu sekaligus jadi peta datanya. Dua belas koleksi,{" "}
            <code className="font-mono text-[12px]">leads</code>,{" "}
            <code className="font-mono text-[12px]">hunts</code>,{" "}
            <code className="font-mono text-[12px]">quotes</code>,{" "}
            <code className="font-mono text-[12px]">invoices</code>,{" "}
            <code className="font-mono text-[12px]">clients/&#123;c&#125;/deals</code>,{" "}
            <code className="font-mono text-[12px]">guilds/&#123;g&#125;/deals</code>,{" "}
            <code className="font-mono text-[12px]">rejections</code>,{" "}
            <code className="font-mono text-[12px]">pushSubs</code>,{" "}
            <code className="font-mono text-[12px]">usage</code> dan tiga
            jalur pengaturan, dipetakan terhadap sembilan layar. Setiap sel
            bilang baca, tulis, atau tidak keduanya, dan menyebut tombol yang
            melakukannya. Semuanya ada di bawah ruang kerja yang aktif, entah{" "}
            <code className="font-mono text-[12px]">users/&#123;uid&#125;/…</code>{" "}
            atau <code className="font-mono text-[12px]">guilds/&#123;g&#125;/…</code>.
            Satu keputusan itulah yang membuat mode pribadi dan mode tim
            memakai kode yang sama.
          </p>
          <p className="text-[11px] leading-[1.7] text-fg-muted">
            Kanvasnya sendiri privat, jadi di sini dikutip, bukan ditautkan.
            Label barisnya adalah label aslinya; deskripsinya diterjemahkan.
          </p>
        </ReadSection>

        <ReadSection number="08" title="Cara mengeceknya">
          <p>
            Urutannya kanvas, lalu spesifikasi, lalu kode, lalu audit: empat
            belas artboard jadi PRD, enam pull request bertahap, satu putaran
            untuk menyamakan tampilannya, lalu audit antarmuka.
          </p>
          <Rows
            head={["Pengecekan", "Hasil"]}
            rows={[
              ["Alur otomatis", "12, dengan Playwright terhadap emulator Firebase, di 390px dan 1280px"],
              ["Reflow", "Setiap layar dicek ulang di 320px, sesuai WCAG 1.4.10"],
              ["Aturan Firestore", "123 tes, satu per peran per jalur"],
              ["Audit antarmuka", "2 temuan HIGH dan 5 MEDIUM, semuanya diperbaiki; 130 teks UI dinaikkan ke 12px atau lebih"],
              ["Daftar cek tiap deploy", "78 baris, dengan 6 baris smoke test yang wajib"],
              ["Rilis", "41 pull request ke main dalam sekitar dua minggu, sampai 9 Oktober"],
            ]}
          />
          <p>
            Daftar ceknya adalah artboard keempat belas, dan isinya bukan daftar
            niat baik. Tujuh puluh delapan baris dalam dua belas kelompok:
            login dan sesi, header dan navigasi, beranda, leads, tarik dari
            WhatsApp, hunting, jualan, laporan klien, guild, notifikasi pagi,
            dan tampilan. Setiap baris berisi ID, langkah, apa yang harus
            terlihat, dan kotak centang untuk HP dan desktop. Enam di antaranya
            ditandai smoke dan dijalankan di setiap deploy tanpa kecuali.
          </p>
          <Rows
            head={["Aturan", "Isinya"]}
            rows={[
              ["Sebelum apa pun", "Vercel menunjukkan deploy terbaru READY di commit yang benar, dan Profil → Cek update menampilkan versi itu"],
              ["Apa yang diuji ulang", "git diff --name-only <commit terakhir yang diuji>..origin/main, dicocokkan dengan tabel empat belas jalur kode"],
              ["components/LeadDetail.tsx, lib/score.ts", "→ jalankan ulang baris L4–L12"],
              ["app/globals.css, atau perubahan warna atau huruf apa pun", "→ baris X1–X4, dan lihat setiap layar di kedua tema"],
              ["firestore.rules", "→ baris G1–G9 dan L1–L2, dan jalankan tes aturan sebelum men-deploy-nya"],
              ["Gagal di smoke", "Rollback di Vercel, promosikan deploy sebelumnya. Kegagalan lain membuka issue di bawah ID baris itu."],
            ]}
          />
          <p>
            Aturan tengah itulah yang layak dicontek: daftar ceknya tidak minta
            ke-78 baris dijalankan setiap kali. Ia bertanya file mana yang
            berubah, dan tabelnya mengubah jawaban itu jadi baris-baris yang
            harus diuji ulang. Daftar cek yang tidak mungkin diselesaikan
            adalah daftar cek yang tidak akan pernah dijalankan.
          </p>
          <p>
            Sampai 9 Oktober, delapan PRD ada di repositori di{" "}
            <code className="font-mono text-[12px]">docs/prd/</code>, masing-masing
            menyebut apa yang dicakupnya dan apakah sudah dibangun, baru
            sebagian, atau menunggu sesuatu di luar proyek. Sampai Desember
            jumlahnya 26, dan bagian 09 membahas alasannya.
          </p>
          <Shot
            src="stages"
            alt="Enam tahap berderet, masing-masing bernomor: 01 Canvas, empat belas board, lima di antaranya layar; 02 Spec, 96 baris, satu per kontrol; 03 Build, enam pull request bertahap; 04 Reconcile, satu putaran untuk menyamakan tampilan; 05 Audit, keyboard, error, 12px dan reflow 320px; 06 Check, 78 baris, enam wajib di setiap deploy."
            caption="Urutannya, dalam satu gambar: enam tahap yang sama dengan yang dilalui film di atas halaman ini. Ini juga siklus yang dipakai untuk membangun situs ini, hanya saja selebar satu proyek, bukan satu komponen. Label di gambar masih berbahasa Inggris."
          />
        </ReadSection>

        <ReadSection number="09" title="Setiap tombol ditulis. Satu hari kerja tidak.">
          <p>
            Bagian 01 sampai 08 menggambarkan SalesPal per 9 Oktober 2026.
            Repositorinya jalan terus. Sampai 17 Desember ada 146 commit ke main,
            pull request bernomor sampai #117, dan 26 PRD, bukan delapan.
            Kebanyakan datang di bulan Oktober, dan satu dokumen di tengahnya
            mengubah cara membaca sisanya.
          </p>
          <p>
            Pada 30 Oktober, tiga minggu setelah pembangunan berbasis spesifikasi
            di atas, pemiliknya menaruh kalimat ini di awal PRD baru:
          </p>
          <PullQuote text="“Hunting ini belom dipikirkan dengan baik PRD-nya. Kayanya masalah tiap fitur ga ditulis dengan baik.”" />
          <p>
            Kalimat itu aneh untuk aplikasi yang setiap tombolnya punya baris
            spesifikasi sendiri. Pertanyaan di bawah ini menunjukkan di mana
            celahnya.
          </p>
          <GuessBlock guess={GUESS_ID} lang="id">
            <BuildTimeline lang="id" />
          </GuessBlock>
          <p>
            Spesifikasi di bagian 07 ditulis per tombol: apa yang dilakukan, apa
            yang ditampilkan, ke mana arahnya. Cara itu bagus untuk memastikan
            setiap tombol bekerja. Cara itu tidak memeriksa apakah satu orang
            bisa melewati satu pagi dengan tombol-tombol itu. Audit tanggal 31
            Oktober mengukur persis hal itu, dengan alur otomatis di production
            build dan akun tes berisi 142 lead, sambil menghitung tap per
            pekerjaan.
          </p>
          <Rows
            head={["Pekerjaan dalam sehari", "Temuan audit"]}
            rows={[
              ["Kirim intro ke 5 lead", "16 tap, ditulis sekitar 36 untuk 12 orang sehari yang direncanakan"],
              ["Cari lead dari Hunting", "Pencarian tidak menemukan apa-apa, dan Enter malah membuat prospek baru"],
              ["Tandai ada yang membalas", "7 tap, tombolnya terlipat di dalam panel skor"],
              ["Impor 20 baris dari Excel", "5 tap, tanpa cek data dobel"],
              ["Simpan 20 bisnis dari Maps", "15 tap"],
              ["Hitung harga paket Rp 300.000", "Dengan kamera Rp 15 juta sebagai biaya, marginnya −4.900%, tanpa peringatan"],
              ["Hitungan sore", "Intro WhatsApp tercatat sebagai catatan, dan Hunting menunjukkan 0 terkirim"],
            ]}
          />
          <p>
            Baris terakhir paling penting. SalesPal mengirim pesan WhatsApp
            dengan membuka tautan <code className="font-mono text-[12px]">wa.me</code>,
            dan <code className="font-mono text-[12px]">wa.me</code> tidak
            memberi tahu aplikasi apa yang terjadi sesudahnya. Jadi aplikasi
            mencatat pesan saat tombol dipencet, bukan saat ada yang benar-benar
            terkirim. Kata audit itu sendiri: &ldquo;Tercatat saat tombol
            dipencet, bukan saat terkirim&rdquo;. Setiap hitungan yang berdiri di
            atas kata &ldquo;terkirim&rdquo; sebenarnya menghitung niat.
          </p>
        </ReadSection>

        <ReadSection number="10" title="Satu hari kerja jadi tesnya">
          <p>
            PRD-022, &ldquo;Satu hari kerja&rdquo;, masuk pada 31 Oktober. Dokumen
            ini berangkat dari satu orang, pemilik studio foto kecil yang
            berjualan di sela pemotretan, dan menulis harinya dalam enam baris.
          </p>
          <Rows
            head={["Kapan", "Yang dilakukan, dan harus terasa seperti apa"]}
            rows={[
              ["Pagi", "Buka Hunting, lihat siapa yang membalas, balas dulu. Satu layar, tanpa mencari"],
              ["Siang", "Tambah bisnis baru dari Maps, Excel, atau teks tempelan. Yang sudah ada kelihatan, tanpa dobel"],
              ["Siang", "Kirim intro satu per satu, 10 sampai 12 orang. Dari satu orang langsung ke orang berikutnya"],
              ["Kapan saja", "Kirim penawaran ke yang tertarik. Harga benar, biaya masuk akal"],
              ["Sesudah deal", "Buat invoice, catat DP dan pelunasan. Dari penawaran, tanpa mengetik ulang"],
              ["Sore", "Lihat berapa yang terkirim dan dibalas hari ini. Satu angka jujur"],
            ]}
          />
          <p>
            Dokumen ini juga membuat aturan untuk setiap fitur sesudahnya: mulai
            dari skenario pemilik dengan angka aslinya, uji pertanyaannya dengan
            keras sebelum membangun, dan jadikan skenario itu tesnya. Tes itu ada
            sebagai alur Playwright bernama{" "}
            <code className="font-mono text-[12px]">sehari kerja</code>. Alur ini
            menjalankan hari di atas dengan akun seukuran milik pemiliknya, dan
            gagal kalau ada jalan buntu atau kalau satu pekerjaan melewati batas
            tapnya.
          </p>
          <TapDumbbell lang="id" />
          <p>
            Dua keputusan dari minggu yang sama lebih soal kejujuran daripada
            fitur. Yang pertama, &ldquo;terkirim&rdquo; sekarang berarti penjual
            mengonfirmasi pesannya sudah terkirim (DEC-001 di log keputusan), dan
            satu fungsi, <code className="font-mono text-[12px]">sentIn</code>,
            memberi angka yang sama di Beranda, di Hunting, di bar sesi, dan di
            Log aktivitas. Log keputusan itu terbuka soal sejauh mana ini jalan:
            ada delapan tempat di aplikasi yang mengirim pesan, dan Hunting,
            Percakapan, serta Pesan lead sudah bertanya dulu, sementara Beranda,
            penawaran, dan invoice belum.
          </p>
          <p>
            Yang kedua adalah target harian: 12 chat baru per hari kerja, bukan
            20. Tidak ada angka aman resmi. Satu vendor melaporkan peringatan di
            300 chat tak terbalas per bulan, jadi rencananya tetap 10 sampai 14
            per hari dan setiap pesan dikirim manual. Anggarannya ditetapkan Rp 0
            pada 31 Oktober, karena itu tidak ada AI berbayar di alurnya
            (DEC-013): mesin aturan mengisi script dan menebak maksud balasan,
            lalu penjual mengonfirmasi dengan satu tap. Roadmap yang disetujui 5
            November merangkum tujuannya dalam satu kalimat:
          </p>
          <PullQuote text="Jangan optimalkan untuk mengirim lebih banyak pesan. Optimalkan untuk lebih banyak transaksi yang menguntungkan dari tiap prospek yang ditemukan." />
        </ReadSection>

        <ReadSection number="11" title="Hasilnya, dan yang belum diukur">
          <p>
            Yang sudah terukur adalah alatnya. Setelah dirombak pada 5 November,
            alur yang sama yang menemukan masalahnya menghitung 6 tap untuk
            menyimpan 20 bisnis dari Maps dan 6 tap untuk mengimpor 20 baris dari
            Excel, sekarang dengan cek data dobel. Artinya harinya jadi lebih
            pendek di akun tes. Itu belum berarti ada yang menjual lebih banyak.
          </p>
          <p>
            Satu fase belum dibangun. Fase 3, biaya alat, tidak punya commit.
            Penyusutan per job sudah ada di katalog komponen dan di biaya
            internal penawaran sejak 29 Oktober, tetapi kolom biaya di paket
            itulah yang menghasilkan margin −4.900%, dan roadmap menulis
            perbaikannya sebagai langkah yang harus selesai sebelum penawaran
            dipakai serius.
          </p>
          <p>
            Penjualan belum diukur. PRD-022 membuat hitungannya
            sendiri dan menyebutnya asumsi: 12 chat per hari kerja, sekitar 260
            kontak sebulan, paket Rp 450.000, dan 1 dari 3 orang yang tertarik
            jadi deal:
          </p>
          <Rows
            head={["Kalau yang tertarik sebanyak", "Deal dan omzet per bulan"]}
            rows={[
              ["1%", "Sekitar 1 deal, sekitar Rp 450.000"],
              ["3%", "Sekitar 3 deal, sekitar Rp 1.350.000"],
              ["5%", "Sekitar 4 deal, sekitar Rp 1.800.000"],
            ]}
          />
          <p>
            Catatannya sendiri di bawah tabel itu: tolok ukur lokal tidak
            ditemukan, jadi 100 sampai 200 kiriman pertama adalah pengukuran,
            bukan ramalan. Pengukuran itu belum ada di repositori, dan jawaban
            pemiliknya sendiri: memang belum ada yang bisa diukur.
          </p>
          <FauzySays lang="id" />
          <p>
            Repositorinya menunjukkan pertanyaan yang sama dari dalam. Pada 22
            Oktober, PRD-011 menetapkan aturan bahwa BeUntamed harus jadi satu
            bisnis yang memakai SalesPal, bukan model bawaan aplikasi, lalu
            mendaftar tempat-tempat di kode yang masih mengandaikan bisnis
            pemiliknya: tiga logo brand yang muncul untuk semua pengguna, template
            awal untuk fotografer makanan, dan &ldquo;Visufavor&rdquo; sebagai
            contoh nama bisnis. Ketiganya masih ada di kode per 17 Desember, dan
            brand masih sebatas label. Daftar celah yang
            ditulis 11 November mencatat bahwa script UNTMD Sports bisa terkirim
            dengan nama Visufavor, karena pesan hanya mengisi satu nama bisnis per
            ruang kerja.
          </p>
          <p>
            Setelah 11 November, saat daftar itu masuk sebagai pull request #117,
            ada dua commit lagi. Yang kedua, pada 17 Desember, menggarap invoice:
            kop dan rekening sekarang bisa diubah per invoice, dan invoice baru
            dimulai dari profil bisnis yang menyimpan beberapa rekening.
          </p>
          <HowSure sure={SURE_ID} lang="id" />
        </ReadSection>

        <ReadSection number="12" title="Lihat langsung">
          <p>
            <a
              href="https://salespal-alpha.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Aplikasinya, live
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/SurfingWhale/sales_pal"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Kode sumber
            </a>{" "}
            ·{" "}
            <a
              href="https://github.com/SurfingWhale/sales_pal/blob/main/docs/prd/README.md"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              26 PRD-nya
            </a>
          </p>
          <p className="text-[11px] leading-[1.7] text-fg-muted">
            Semua tangkapan layar di halaman ini dari akun uji dengan data
            contoh. Kanvas desain dan spesifikasi laporan bulanan dikutip di
            sepanjang halaman tapi tidak ditautkan, karena keduanya privat.
            Tautan yang tidak bisa dibuka pembaca lebih buruk daripada tidak
            ada tautan sama sekali.
          </p>
        </ReadSection>

        <ReadSection number="13" title="Terkait">
          <p>
            Hal lain di situs ini yang dibangun dari sebuah pertanyaan, bukan
            dari dataset, adalah{" "}
            <Link href="/work/coffee-access" className={linkish}>
              15 menit ke kopi
            </Link>
            : naluri yang sama, hanya peta alih-alih pipeline.
          </p>
        </ReadSection>
        </Only>


        <MadeBoxBoth kind="app" />
        <ShareRow url={`${SITE}/work/salespal`} title={TITLE} />
      </article>
    </ReadPage>
  );
}
