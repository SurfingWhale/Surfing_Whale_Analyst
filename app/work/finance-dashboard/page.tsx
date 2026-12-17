// app/work/finance-dashboard/page.tsx
// Case study — structure per PRD v2 §4.2.
//
// The reasoning in this page is drawn from Fauzy's own project documentation
// in Notion (market research Apr 2026, the security audit of 2026-05-15, the
// UI/UX self-review of 2026-05-29, and the Finku teardown of 2026-05-31).
// Nothing here is invented: the prorate model comes from the PRD in
// the Personal_Finance_Dashboard repo, the forecasting rule is printed on
// the planning screen itself, and the research is his own executive summary.

import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, articleGraph, breadcrumbs } from "@/app/lib/schema";
import { SITE } from "@/app/lib/site";
import { ShareRow } from "@/app/components/ShareRow";
import { MadeBoxBoth } from "@/app/components/reading/MadeBox";
import { prose, ReadBlock, ReadNav, ReadPage, ReadSection } from "@/app/components/Read";
import { Only } from "@/app/components/Lang";
import { FinanceKit } from "@/app/components/AppKitSets";

const TITLE = "A ledger that behaves like a product";
const DESCRIPTION =
  "A personal finance dashboard on double-entry accounting: a 112-account general ledger, prorate budgeting against working days, PDF statement import, and a security audit run as its own pass.";

export const metadata: Metadata = {
  alternates: { canonical: "/work/finance-dashboard" },
  title: `${TITLE} — Surfing Whale`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    images: [{ url: "/og-finance.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", images: ["/og-finance.png"] },
};

const LIVE_URL = "https://financialdashboardwhale.vercel.app";

const SCREENS = [
  {
    src: "/work/finance/01-beranda.jpg",
    alt: "The home screen: liquid funds for the month, income and spending, and a row of section shortcuts above a five-tab bar with a centre add button.",
    caption:
      "Beranda — liquid funds first, total assets second, and the month it belongs to. Five tabs around the centre add button.",
  },
  {
    src: "/work/finance/02-laporan-keuangan.jpg",
    alt: "The financial statements screen: assets, liabilities, capital and retained earnings, a balanced-books badge, and the chart of accounts expanded by code.",
    caption:
      "Laporan Keuangan — the accounting equation up top, the balance check as reassurance, then accounts by their GL codes.",
  },
  {
    src: "/work/finance/03-finplan.jpg",
    alt: "The planning sheet: budget, recurring bills, saving, debt and investment totals, and a six-rung financial ladder showing progress.",
    caption:
      "FinPlan — the six rungs in order, and the sentence stating where every figure on the sheet came from.",
  },
];

const SCREENS_ID = [
  {
    src: "/work/finance/01-beranda.jpg",
    alt: "Layar beranda: dana likuid bulan ini, pemasukan dan pengeluaran, dan deretan pintasan bagian di atas bilah lima tab dengan tombol tambah di tengah.",
    caption:
      "Beranda: dana likuid dulu, total aset kedua, dan bulan yang sedang dihitung. Lima tab mengelilingi tombol tambah di tengah.",
  },
  {
    src: "/work/finance/02-laporan-keuangan.jpg",
    alt: "Layar laporan keuangan: aset, liabilitas, modal dan laba ditahan, lencana pembukuan seimbang, dan bagan akun yang dibuka menurut kodenya.",
    caption:
      "Laporan Keuangan: persamaan akuntansi di atas, cek keseimbangan sebagai penenang, lalu akun-akun menurut kode GL-nya.",
  },
  {
    src: "/work/finance/03-finplan.jpg",
    alt: "Lembar perencanaan: total anggaran, tagihan rutin, tabungan, utang dan investasi, serta tangga keuangan enam anak tangga yang menunjukkan kemajuan.",
    caption:
      "FinPlan: enam anak tangga berurutan, dan kalimat yang menyebut dari mana setiap angka di lembar ini berasal.",
  },
];

/** A phone capture, placed beside the section it illustrates rather than in a
    gallery at the end. Constrained to 260px — a full-width phone screenshot in
    a 680px column is a tower the reader has to scroll past. */
function Screen({
  src,
  alt,
  caption,
  side = "center",
}: {
  src: string;
  alt: string;
  caption: string;
  side?: "center" | "left";
}) {
  return (
    <figure
      className={`my-7 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6 ${
        side === "center" ? "sm:justify-center" : ""
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={780}
        height={1688}
        loading="lazy"
        className="w-full max-w-[220px] sm:max-w-[240px] h-auto block rounded-xl border border-border bg-bg-muted flex-none"
      />
      <figcaption className="text-[11px] leading-[1.8] text-fg-muted sm:pt-1 sm:max-w-[260px]">
        {caption}
      </figcaption>
    </figure>
  );
}



// A finding worth reading as a unit rather than as prose — used for the audit,
// where the point is the shape of the mistake, not the paragraph around it.
function Finding({
  severity,
  file,
  children,
}: {
  severity: string;
  file: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-l-2 border-border-strong pl-4 py-1">
      <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
        <span className="font-mono text-[11px] uppercase tracking-wider text-fg">
          {severity}
        </span>
        <span className="font-mono text-[11px] text-fg-muted">{file}</span>
      </p>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export default function FinanceDashboardCaseStudy() {
  return (
    <ReadPage>
      <JsonLd data={articleGraph({ headline: TITLE, description: DESCRIPTION, url: `${SITE}/work/finance-dashboard` })} />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/" }, { name: "A ledger that behaves like a product", path: "/work/finance-dashboard" }])} />
      <ReadNav href="/" label="Back" share={{ url: `${SITE}/work/finance-dashboard`, title: TITLE }} />

      <article className="py-16">
        {/* Both languages are in the page; the language button shows one. */}
        <Only lang="en">
        <ReadBlock className="mb-6">
          <header>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] leading-[1.5] text-fg-label mb-3">
              Case study
            </p>
            <h1 className="read-h1">
              A ledger that behaves like a product
            </h1>
            <p className={`${prose} mt-4 max-w-[560px]`}>
              A personal finance dashboard built on real double-entry accounting —
              a 112-account general ledger, monthly financial statements, a
              built-in Indonesian tax estimator, and prorate budgeting against
              working days. Researched against 1,050 app-store reviews, then
              audited as its own separate pass.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {[
                "React 19",
                "Vite",
                "Tailwind",
                "Firebase Auth",
                "Firestore",
                "Modal.com",
                "Double-entry accounting",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-3 py-1 border border-border rounded-full text-fg-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 text-[13px] font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200"
            >
              View the live dashboard
            </a>
          </header>
        </ReadBlock>

        <ReadBlock>
          <Screen
            src={SCREENS[0].src}
            alt={SCREENS[0].alt}
            caption={SCREENS[0].caption}
          />
        </ReadBlock>

        <ReadSection number="01" title="Starting from reviews, not features">
          <p>
            I did not begin with a feature list. I began by reading{" "}
            <span className="text-fg">1,050 Google Play reviews</span> — 600
            Indonesian, 450 American — across nine budgeting apps, over March
            and April 2026.
          </p>
          <p>
            Two segments came out of it and both are still the ones I build for.{" "}
            <span className="text-fg">Pencari Efisiensi</span> wants structure,
            guidance, an actual accounting workflow; their deepest complaint is
            that no app ever teaches them a <em>way of thinking</em> about
            money. They are also the most frustrated and by far the most active
            reviewers. <span className="text-fg">Pengendali Ketat</span> wants
            manual control and privacy; they do not trust that their data is
            safe, and moving off a paper ledger feels like a chore. They are
            slow to arrive and loyal once trust is built.
          </p>
          <p>What the competitors told me:</p>
          <ul className="space-y-2 list-disc pl-5 marker:text-fg-muted">
            <li>
              <span className="text-fg">YNAB</span> — the strongest feature set
              and the worst onboarding in the US. People give up before it
              clicks.
            </li>
            <li>
              <span className="text-fg">Monefy and Bluecoins</span> — the
              highest ratings in Indonesia, won purely on consistent simplicity.
              They teach nothing.
            </li>
            <li>
              <span className="text-fg">BudgetBakers and Spendee</span> — the
              absence of Bahasa Indonesia is enough on its own to kill adoption
              here.
            </li>
            <li>
              <span className="text-fg">Jenius</span> — the most negative
              sentiment of any app I read, and almost none of it about
              budgeting. It is infrastructure: login failures, dead QRIS.
            </li>
          </ul>
          <p className="text-fg">
            The gap nobody had filled: structured onboarding with local
            Indonesian financial context.
          </p>
          <p>
            The full study — method, every chart, the competitor breakdown and
            the opportunity matrix — is{" "}
            <Link
              href="/work/finance-dashboard/research"
              className="font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200"
            >
              the executive summary
            </Link>
            .
          </p>
        </ReadSection>

        <ReadSection number="02" title="Why a general ledger, not categories">
          <p>
            Spending rolls up through GL accounts rather than a flat category
            list, so a single expense carries both its account and its group —
            Kebutuhan Pokok, Tempat Tinggal, Gaya Hidup, Kesehatan, Pendidikan.
            The dashboard reports composition as{" "}
            <span className="text-fg">GL &gt; Kategori</span>, and surfaces a
            largest-accounts view alongside it.
          </p>
          <p>
            Underneath that sits the part I came to from accounting rather than
            from product: a{" "}
            <span className="text-fg">
              112-account Chart of Accounts in a HEAD / SUB / GL hierarchy
            </span>
            , a real double-entry Jurnal Umum, a Buku Besar with a running
            balance per account, and monthly Neraca and Laba Rugi. Categories
            tell you where money went. A ledger tells you whether the story adds
            up — and when it does not, it says so out loud.
          </p>
          <Screen
            src={SCREENS[1].src}
            alt={SCREENS[1].alt}
            caption={SCREENS[1].caption}
          />
          <p>
            A PPh 21 and final-tax estimator runs on top of the same data. As
            far as I can find, no other consumer finance app in Indonesia
            carries a general ledger, a P&amp;L and a tax estimator at once.
            That is the one dimension where I am not competing with anyone.
          </p>
          <p className="text-fg">
            The positioning I wrote for that segment: a complete financial
            system for people who want to <em>understand</em>, not just record.
          </p>
        </ReadSection>

        <ReadSection number="03" title="Prorate against working days">
          <p>
            The allocation model divides available liquid funds across{" "}
            <span className="text-fg">working days</span>, not calendar days.
            August 2026 resolves to 21 working days — 11 elapsed, 10 remaining —
            turning Rp 3.870.000 of liquid funds into a Rp 387.000 daily
            allowance, or roughly Rp 1.935.000 per week.
          </p>
          <p>
            Each day then reports its own allowance, spend, and remainder, with a
            status marker once the day&apos;s share is exceeded.
          </p>
          <p>
            Liquid means current assets only — accounts under{" "}
            <span className="font-mono">11xx</span> in the chart of accounts. A
            term deposit at <span className="font-mono">1200</span> is money I
            have and cannot spend this week, so it sits outside the allowance
            on purpose.
          </p>
          <p>
            The part worth being honest about is where it is still wrong.
            Budgets do not carry over, so last month&apos;s overspend leaves no
            mark on this one. Categories are free text and undeduplicated, so{" "}
            <span className="text-fg">Makan</span> and{" "}
            <span className="text-fg">Makan &amp; Minum</span> can sit side by
            side and split their own total. And an actual is matched to a
            category by its description rather than by its GL account — which
            means the one screen built on a general ledger is the one screen
            not using it. That is written down as the next thing to fix.
          </p>
        </ReadSection>

        <ReadSection number="04" title="Forecasting">
          <p>
            The dashboard projects an end-of-month balance from the current
            spending pattern and flags the result when liquid funds are on track
            to run out before month end. An automatic budget runs alongside it,
            projecting a shortfall figure against any goal that has been set.
          </p>
          <p>
            The planning sheet states its own rule underneath the figures, in
            the app, in plain Indonesian: numbers come from a{" "}
            <span className="text-fg">
              three-month trailing average plus the account&apos;s actual
              balance, with adjustment and reconciliation entries excluded
            </span>
            . That exclusion is the part I care about. A reconciliation entry
            is me correcting the books, not me spending money; averaging it in
            would let my own bookkeeping mistakes forecast my future.
          </p>
          <Screen
            src={SCREENS[2].src}
            alt={SCREENS[2].alt}
            caption={SCREENS[2].caption}
          />
          <p>
            Printing the rule on the screen rather than burying it is the same
            instinct. A projected number that will not say where it came from
            is a number nobody should act on.
          </p>
        </ReadSection>

        <ReadSection number="05" title="Rekap Finansial — learning the pattern from a competitor">
          <p>
            Each month resolves to a persona —{" "}
            <span className="text-fg">Sang Penikmat #SiRoyal</span> for a month
            weighted toward eating out and new purchases — paired with a
            shareable story card, a four-badge progression, and a plain-language
            summary.
          </p>
          <p>
            That shape is not an invention. It came out of a teardown I did of{" "}
            <span className="text-fg">Finku</span>, a direct Indonesian
            competitor, working through 25 in-app screenshots screen by screen.
            What I took from it: an insight should be one sentence and one
            action, not a chart; a persona chip does more to make someone read
            the number than the number does; the receipt-styled card with a
            plain-language summary is the format people actually finish reading.
          </p>
          <p>
            What I deliberately did not take: emoji as category icons, the
            density of the mascot, and plain-white negative figures. Writing
            down what <em>not</em> to copy turned out to matter as much as the
            list of what to copy.
          </p>
          <p>
            The teardown also settled the navigation. It shipped as five tabs —
            Beranda, Jurnal, Buku Besar, Laporan — around a{" "}
            <span className="text-fg">single centre button for adding</span>,
            sitting where the thumb already rests. That replaced an
            eighteen-item side navigation. A double-entry app has a great many
            places to go, and the fix was not to shorten that list but to stop
            showing it all at once.
          </p>
          <p>
            A FIRE calculation sits beside it: annualised spending is multiplied
            by 25 (the 4% withdrawal rule) to produce a target, with current
            position tracked against it as a percentage. Beside that sits{" "}
            <span className="text-fg">Tangga Keuangan</span> — budget, emergency
            fund, debt, saving, investing, retirement — six rungs in a fixed
            order, with a plain count of how many are done. It is the one screen
            that answers &ldquo;what should I do next&rdquo; rather than
            &ldquo;what did I do.&rdquo;
          </p>
        </ReadSection>

        <ReadSection number="06" title="Getting data in, and keeping it trustworthy">
          <p>
            Bank statements arrive as PDFs, so a FastAPI parser running on
            Modal.com reads them and drops the results into a{" "}
            <span className="text-fg">staging bucket</span> with duplicate
            detection, rather than straight into the journal. Nothing posts
            until it has been looked at: staging, then validation, then the
            journal.
          </p>
          <p>
            A reconciliation view then checks recorded balances against the real
            figures in the banking app — the step that keeps the ledger
            trustworthy rather than merely tidy.
          </p>
        </ReadSection>

        <ReadSection number="07" title="Auditing my own build">
          <p>
            On 15 May 2026 I ran a security and code audit of the codebase as
            its own separate pass, with an auditor&apos;s brief rather than a
            builder&apos;s — the point being to read the code as someone trying
            to break it, not as the person who had just written it. It found
            three criticals, and the reason I keep this project close is that
            all three were mistakes I would not have caught while shipping the
            feature.
          </p>

          <div className="space-y-6 py-2">
            <Finding severity="Critical" file="firestore.rules">
              <p>
                The rule for a subscription document was{" "}
                <span className="font-mono text-fg">
                  allow update: if request.auth.uid == uid
                </span>{" "}
                — ownership, with no field-level restriction. Any signed-in user
                could open the browser console and write{" "}
                <span className="font-mono text-fg">
                  {"{ status: 'active', plan: 'pro' }"}
                </span>{" "}
                onto their own record. The entire subscription system was
                bypassable in one line.
              </p>
              <p>
                The fix was to deny any diff that touches{" "}
                <span className="font-mono">status</span>,{" "}
                <span className="font-mono">plan</span>,{" "}
                <span className="font-mono">approvedAt</span> or{" "}
                <span className="font-mono">approvedBy</span>, and to give the
                admin path its own separate rule.
              </p>
            </Finding>

            <Finding severity="Critical" file="SubscriptionGate.jsx">
              <p>
                The expired-trial screen blurred the app with{" "}
                <span className="font-mono">blur-sm pointer-events-none</span>{" "}
                — while still rendering every child into the DOM. Unchecking one
                class in DevTools gave you the whole product back.
              </p>
              <p className="text-fg">
                A blur is a visual effect, not a boundary. The fix was not a
                better blur; it was to not render the children at all.
              </p>
            </Finding>

            <Finding severity="Critical" file="AuthGate.jsx">
              <p>
                The biometric lock decided whether you were in by reading{" "}
                <span className="font-mono">
                  sessionStorage.getItem(&apos;sw_bio_unlocked&apos;)
                </span>
                , with nothing validating it server-side. Setting that key by
                hand and refreshing walks straight through it.
              </p>
              <p>
                Here I chose not to rebuild. Firebase Auth is the actual
                security boundary; the biometric prompt is a convenience lock on
                top of it. So the resolution was to say that plainly in the code
                and to strip any claim from the UI copy that implied otherwise —
                the real bug was the promise, not the mechanism.
              </p>
            </Finding>
          </div>

          <p>
            Below the criticals, the findings were the ordinary kind and just as
            worth having: a PDF endpoint accepting any file of any size with no
            token, held back only by localhost CORS; a dead hook still importing
            the old Google Apps Script layer months after the app moved to
            Firestore; no error boundary anywhere, so a single throw inside the
            journal view took out the whole screen; and a helper commented as a
            &ldquo;Levenshtein approximation&rdquo; that was in fact counting
            character presence — which scores{" "}
            <span className="font-mono">KFC</span> against{" "}
            <span className="font-mono">FKC</span> as a 100% match.
          </p>
        </ReadSection>

        <ReadSection number="08" title="Reviewing my own interface, and losing">
          <p>
            Two weeks later I did the same thing to the UI: a written self-review
            against CatatYu, a competitor whose product is far simpler than
            mine. I scored it honestly and I lost four dimensions out of six.
            Feature depth, the tax estimator and the import workflow were mine
            outright. <span className="text-fg">Visual polish</span>,{" "}
            <span className="text-fg">colour consistency</span>,{" "}
            <span className="text-fg">micro-copy</span> and{" "}
            <span className="text-fg">technical cleanliness</span> went to them,
            and not narrowly.
          </p>
          <p>
            The specifics were uncomfortable in a useful way. Internal database
            IDs — <span className="font-mono">[fp:fpe0g1uu]</span> — were
            printing next to real transactions in the journal. The financial
            statements showed a small red{" "}
            <span className="text-fg">&ldquo;Tidak Balance&rdquo;</span> tag with
            no indication of which account was wrong or how to fix it: alarming
            to anyone who is not an accountant, and useless to everyone else.
            The colour system had drifted into purple for staging, teal for the
            journal, orange for liabilities, blue for assets — a different
            decision per screen, which is another way of saying no decision at
            all.
          </p>
          <p>
            The most useful finding came out of the Finku teardown, and it was
            about type rather than colour. Finku commits to two or three sizes
            per screen with large jumps between them; mine had five or six, each
            one step apart from the last. That is the whole difference.{" "}
            <span className="text-fg">
              The root cause was the scale, not the font
            </span>{" "}
            — big jumps and few sizes produce hierarchy instantly, many near-identical
            sizes produce mud. The fix was a fixed mobile scale and deleting
            every 10px style in the app.
          </p>
          <p>
            The conclusion I wrote for myself is the one I still work from: I do
            not have to beat a simpler app on simplicity, because that is not my
            segment. Complexity is a feature here, not a bug. But visual polish
            and technical cleanliness are not mine to lose — losing those just
            means the depth never gets seen.
          </p>
          <p>
            The statement screen further down this page is what became of that
            review. The red <span className="text-fg">Tidak Balance</span> tag
            with nothing behind it is gone; in its place is a quiet green{" "}
            <span className="text-fg">Catatan seimbang ✓</span>, sitting under
            assets, liabilities, capital and retained earnings, so the check
            reads as reassurance rather than an alarm you cannot act on.
          </p>
          <FinanceKit lang="en" />
        </ReadSection>

        <ReadSection number="09" title="What is still open">
          <p>
            Both gaps the May review named have since closed: monthly budgeting
            by the prorate view, and debt by the planning sheet, which now
            carries totals for debt and investments beside the rest. What has
            not moved is the shape — it is a mobile-first PWA and stays one for
            now, with no native app.
          </p>
          <p>
            Both audits are dated documents rather than a finished state, and I
            would rather show them that way. The interesting part of this project
            was never that it works; it is that I wrote down where it did not.
          </p>
        </ReadSection>
        </Only>

        <Only lang="id">
        <ReadBlock className="mb-6">
          <header>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] leading-[1.5] text-fg-label mb-3">
              Studi kasus
            </p>
            <h1 className="read-h1">
              Buku besar yang terasa seperti produk
            </h1>
            <p className={`${prose} mt-4 max-w-[560px]`}>
              Dasbor keuangan pribadi yang dibangun di atas akuntansi double-entry
              sungguhan: buku besar dengan 112 akun, laporan keuangan bulanan,
              kalkulator pajak Indonesia bawaan, dan anggaran prorata yang
              dihitung dari hari kerja. Risetnya berangkat dari 1.050 ulasan di
              toko aplikasi, lalu diaudit dalam putaran tersendiri.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {[
                "React 19",
                "Vite",
                "Tailwind",
                "Firebase Auth",
                "Firestore",
                "Modal.com",
                "Akuntansi double-entry",
              ].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] px-3 py-1 border border-border rounded-full text-fg-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href={LIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-8 text-[13px] font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200"
            >
              Lihat dasbornya langsung
            </a>
          </header>
        </ReadBlock>

        <ReadBlock>
          <Screen
            src={SCREENS_ID[0].src}
            alt={SCREENS_ID[0].alt}
            caption={SCREENS_ID[0].caption}
          />
        </ReadBlock>

        <ReadSection number="01" title="Mulai dari ulasan, bukan dari fitur">
          <p>
            Saya tidak memulai dengan daftar fitur. Saya mulai dengan membaca{" "}
            <span className="text-fg">1.050 ulasan Google Play</span>, 600 dari
            Indonesia dan 450 dari Amerika, untuk sembilan aplikasi anggaran,
            sepanjang Maret dan April 2026.
          </p>
          <p>
            Dari situ muncul dua kelompok pengguna, dan sampai sekarang
            keduanya yang saya layani.{" "}
            <span className="text-fg">Pencari Efisiensi</span> ingin struktur,
            arahan, dan alur akuntansi yang sungguhan. Keluhan terdalam mereka:
            tidak ada aplikasi yang pernah mengajarkan <em>cara berpikir</em>{" "}
            soal uang. Mereka juga yang paling frustrasi, dan sejauh ini yang
            paling rajin menulis ulasan.{" "}
            <span className="text-fg">Pengendali Ketat</span> ingin kendali
            manual dan privasi. Mereka tidak yakin datanya aman, dan pindah dari
            buku catatan kertas terasa merepotkan. Mereka lambat datang, tapi
            setia begitu percaya.
          </p>
          <p>Yang saya pelajari dari para pesaing:</p>
          <ul className="space-y-2 list-disc pl-5 marker:text-fg-muted">
            <li>
              <span className="text-fg">YNAB</span>: fiturnya paling lengkap,
              tapi proses awalnya paling buruk di Amerika. Orang menyerah
              sebelum paham cara pakainya.
            </li>
            <li>
              <span className="text-fg">Monefy dan Bluecoins</span>: rating
              tertinggi di Indonesia, menang murni karena konsisten sederhana.
              Tapi tidak mengajarkan apa-apa.
            </li>
            <li>
              <span className="text-fg">BudgetBakers dan Spendee</span>: tidak
              adanya bahasa Indonesia saja sudah cukup bikin aplikasi ini sulit
              diterima di sini.
            </li>
            <li>
              <span className="text-fg">Jenius</span>: sentimen paling negatif
              dari semua aplikasi yang saya baca, dan hampir tidak ada yang
              soal anggaran. Masalahnya infrastruktur: gagal login, QRIS mati.
            </li>
          </ul>
          <p className="text-fg">
            Celah yang belum diisi siapa pun: proses awal yang terstruktur,
            dengan konteks keuangan lokal Indonesia.
          </p>
          <p>
            Studi lengkapnya, mulai dari metode, semua grafik, perbandingan
            pesaing sampai matriks peluangnya, ada di{" "}
            <Link
              href="/work/finance-dashboard/research"
              className="font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200"
            >
              ringkasan eksekutifnya
            </Link>
            .
          </p>
        </ReadSection>

        <ReadSection number="02" title="Kenapa buku besar, bukan sekadar kategori">
          <p>
            Pengeluaran dikumpulkan lewat akun buku besar (GL), bukan daftar
            kategori yang datar. Jadi satu pengeluaran membawa akun sekaligus
            kelompoknya: Kebutuhan Pokok, Tempat Tinggal, Gaya Hidup,
            Kesehatan, Pendidikan. Dasbornya menampilkan komposisi sebagai{" "}
            <span className="text-fg">GL &gt; Kategori</span>, ditambah
            tampilan akun-akun terbesar di sebelahnya.
          </p>
          <p>
            Di bawahnya ada bagian yang saya bawa dari dunia akuntansi, bukan
            dari dunia produk:{" "}
            <span className="text-fg">
              bagan akun berisi 112 akun dalam hierarki HEAD / SUB / GL
            </span>
            , Jurnal Umum double-entry yang sungguhan, Buku Besar dengan saldo
            berjalan per akun, serta Neraca dan Laba Rugi bulanan. Kategori
            memberi tahu ke mana uangmu pergi. Buku besar memberi tahu apakah
            ceritanya masuk akal, dan kalau tidak, ia bilang terang-terangan.
          </p>
          <Screen
            src={SCREENS_ID[1].src}
            alt={SCREENS_ID[1].alt}
            caption={SCREENS_ID[1].caption}
          />
          <p>
            Kalkulator PPh 21 dan pajak final berjalan di atas data yang sama.
            Sejauh yang bisa saya temukan, belum ada aplikasi keuangan konsumen
            lain di Indonesia yang punya buku besar, laporan laba rugi dan
            kalkulator pajak sekaligus. Di sisi inilah saya tidak bersaing
            dengan siapa pun.
          </p>
          <p className="text-fg">
            Posisi yang saya tulis untuk kelompok itu: sistem keuangan lengkap
            untuk orang yang ingin <em>mengerti</em>, bukan sekadar mencatat.
          </p>
        </ReadSection>

        <ReadSection number="03" title="Prorata berdasarkan hari kerja">
          <p>
            Model alokasinya membagi dana likuid yang tersedia ke{" "}
            <span className="text-fg">hari kerja</span>, bukan hari kalender.
            Agustus 2026 punya 21 hari kerja, 11 sudah lewat dan 10 tersisa.
            Jadi dana likuid Rp 3.870.000 berubah jadi jatah harian Rp 387.000,
            atau kira-kira Rp 1.935.000 per minggu.
          </p>
          <p>
            Setiap hari lalu menampilkan jatahnya sendiri, pengeluarannya, dan
            sisanya, dengan penanda status begitu jatah hari itu terlewati.
          </p>
          <p>
            Likuid di sini artinya aset lancar saja, yaitu akun{" "}
            <span className="font-mono">11xx</span> di bagan akun. Deposito di
            akun <span className="font-mono">1200</span> adalah uang yang saya
            punya tapi tidak bisa dipakai minggu ini, jadi sengaja tidak
            dihitung ke jatah.
          </p>
          <p>
            Bagian yang perlu jujur adalah di mana ia masih keliru. Anggaran
            tidak terbawa ke bulan berikutnya, jadi kelebihan belanja bulan
            lalu tidak meninggalkan jejak di bulan ini. Kategorinya teks bebas
            dan belum dibersihkan dari duplikat, jadi{" "}
            <span className="text-fg">Makan</span> dan{" "}
            <span className="text-fg">Makan &amp; Minum</span> bisa muncul
            berdampingan dan membelah totalnya sendiri. Dan realisasi belanja
            dicocokkan ke kategori lewat deskripsinya, bukan lewat akun GL-nya.
            Artinya, satu-satunya layar yang dibangun di atas buku besar justru
            satu-satunya layar yang tidak memakainya. Itu sudah dicatat sebagai
            perbaikan berikutnya.
          </p>
        </ReadSection>

        <ReadSection number="04" title="Proyeksi">
          <p>
            Dasbornya memproyeksikan saldo akhir bulan dari pola belanja saat
            ini, dan memberi tanda kalau dana likuid diperkirakan habis sebelum
            akhir bulan. Anggaran otomatis berjalan di sampingnya, menghitung
            berapa kekurangannya terhadap target yang sudah dipasang.
          </p>
          <p>
            Lembar perencanaannya menuliskan aturannya sendiri di bawah
            angka-angkanya, di dalam aplikasi, dalam bahasa Indonesia yang
            sederhana: angkanya berasal dari{" "}
            <span className="text-fg">
              rata-rata tiga bulan terakhir ditambah saldo akun yang
              sebenarnya, tanpa jurnal penyesuaian dan rekonsiliasi
            </span>
            . Pengecualian itulah yang penting buat saya. Jurnal rekonsiliasi
            adalah saya membetulkan pembukuan, bukan saya belanja. Kalau ikut
            dirata-rata, kesalahan pembukuan saya sendiri yang akan meramal
            masa depan saya.
          </p>
          <Screen
            src={SCREENS_ID[2].src}
            alt={SCREENS_ID[2].alt}
            caption={SCREENS_ID[2].caption}
          />
          <p>
            Menuliskan aturannya di layar alih-alih menyembunyikannya berangkat
            dari naluri yang sama. Angka proyeksi yang tidak mau bilang dari
            mana asalnya bukan angka yang layak dipakai untuk mengambil
            keputusan.
          </p>
        </ReadSection>

        <ReadSection number="05" title="Rekap Finansial: belajar polanya dari pesaing">
          <p>
            Setiap bulan diringkas jadi sebuah persona, misalnya{" "}
            <span className="text-fg">Sang Penikmat #SiRoyal</span> untuk bulan
            yang banyak makan di luar dan belanja barang baru, lengkap dengan
            kartu cerita yang bisa dibagikan, empat lencana bertingkat, dan
            ringkasan dalam bahasa sehari-hari.
          </p>
          <p>
            Bentuk itu bukan ciptaan saya sendiri. Ia lahir dari bedah aplikasi
            yang saya lakukan pada <span className="text-fg">Finku</span>,
            pesaing langsung dari Indonesia, dengan menelusuri 25 tangkapan
            layar satu per satu. Yang saya ambil: sebuah insight sebaiknya satu
            kalimat dan satu tindakan, bukan grafik; chip persona lebih ampuh
            membuat orang membaca angkanya daripada angka itu sendiri; dan
            kartu bergaya struk dengan ringkasan sederhana adalah format yang
            benar-benar dibaca sampai habis.
          </p>
          <p>
            Yang sengaja tidak saya ambil: emoji sebagai ikon kategori,
            maskot yang terlalu ramai, dan angka negatif yang tetap putih
            polos. Mencatat apa yang <em>tidak</em> boleh ditiru ternyata sama
            pentingnya dengan daftar yang boleh ditiru.
          </p>
          <p>
            Bedah aplikasi itu juga menyelesaikan soal navigasi. Hasilnya lima
            tab, Beranda, Jurnal, Buku Besar, Laporan, mengelilingi{" "}
            <span className="text-fg">satu tombol tambah di tengah</span>,
            tepat di tempat jempol biasa beristirahat. Itu menggantikan
            navigasi samping berisi delapan belas menu. Aplikasi double-entry
            memang punya banyak sekali tempat yang bisa dituju, dan solusinya
            bukan memendekkan daftarnya, tapi berhenti menampilkan semuanya
            sekaligus.
          </p>
          <p>
            Di sebelahnya ada hitungan FIRE: pengeluaran setahun dikali 25
            (aturan penarikan 4%) untuk mendapat target, lalu posisi saat ini
            dilacak sebagai persentase dari target itu. Di sampingnya lagi ada{" "}
            <span className="text-fg">Tangga Keuangan</span>: anggaran, dana
            darurat, utang, tabungan, investasi, pensiun. Enam anak tangga
            dengan urutan tetap, plus hitungan sederhana berapa yang sudah
            beres. Ini satu-satunya layar yang menjawab &ldquo;saya harus
            ngapain berikutnya&rdquo;, bukan &ldquo;saya sudah ngapain
            saja.&rdquo;
          </p>
        </ReadSection>

        <ReadSection number="06" title="Memasukkan data, dan menjaganya tetap bisa dipercaya">
          <p>
            Rekening koran datang dalam bentuk PDF, jadi parser FastAPI yang
            berjalan di Modal.com membacanya lalu menaruh hasilnya ke{" "}
            <span className="text-fg">area staging</span> dengan pendeteksi
            duplikat, bukan langsung ke jurnal. Tidak ada yang diposting
            sebelum diperiksa: staging, lalu validasi, baru jurnal.
          </p>
          <p>
            Tampilan rekonsiliasi kemudian mencocokkan saldo yang tercatat
            dengan angka sebenarnya di aplikasi bank. Langkah inilah yang
            membuat buku besarnya bisa dipercaya, bukan sekadar rapi.
          </p>
        </ReadSection>

        <ReadSection number="07" title="Mengaudit buatan saya sendiri">
          <p>
            Pada 15 Mei 2026 saya menjalankan audit keamanan dan kode untuk
            seluruh basis kodenya sebagai putaran tersendiri, dengan sudut
            pandang auditor, bukan pembangun. Intinya membaca kode sebagai
            orang yang berusaha membobolnya, bukan sebagai orang yang baru saja
            menulisnya. Hasilnya tiga temuan kritis, dan alasan saya menyimpan
            proyek ini dekat-dekat adalah karena ketiganya kesalahan yang tidak
            akan saya sadari saat sedang mengejar fitur.
          </p>

          <div className="space-y-6 py-2">
            <Finding severity="Kritis" file="firestore.rules">
              <p>
                Aturan untuk dokumen langganan berbunyi{" "}
                <span className="font-mono text-fg">
                  allow update: if request.auth.uid == uid
                </span>
                , cuma soal kepemilikan, tanpa pembatasan per kolom. Siapa pun
                yang login bisa membuka console browser dan menulis{" "}
                <span className="font-mono text-fg">
                  {"{ status: 'active', plan: 'pro' }"}
                </span>{" "}
                ke datanya sendiri. Seluruh sistem langganan bisa ditembus
                dengan satu baris.
              </p>
              <p>
                Perbaikannya: tolak setiap perubahan yang menyentuh{" "}
                <span className="font-mono">status</span>,{" "}
                <span className="font-mono">plan</span>,{" "}
                <span className="font-mono">approvedAt</span> atau{" "}
                <span className="font-mono">approvedBy</span>, dan beri jalur
                admin aturannya sendiri.
              </p>
            </Finding>

            <Finding severity="Kritis" file="SubscriptionGate.jsx">
              <p>
                Layar masa uji coba yang habis memburamkan aplikasinya dengan{" "}
                <span className="font-mono">blur-sm pointer-events-none</span>
                , tapi tetap merender semua isinya ke DOM. Matikan satu class di
                DevTools, dan seluruh produknya kembali utuh.
              </p>
              <p className="text-fg">
                Efek blur itu tampilan, bukan pagar. Perbaikannya bukan blur
                yang lebih tebal, tapi tidak merender isinya sama sekali.
              </p>
            </Finding>

            <Finding severity="Kritis" file="AuthGate.jsx">
              <p>
                Kunci biometriknya memutuskan kamu boleh masuk atau tidak dengan
                membaca{" "}
                <span className="font-mono">
                  sessionStorage.getItem(&apos;sw_bio_unlocked&apos;)
                </span>
                , tanpa validasi apa pun di server. Isi kunci itu manual,
                refresh, dan kamu langsung lewat.
              </p>
              <p>
                Di sini saya memilih tidak membangun ulang. Firebase Auth adalah
                batas keamanan yang sebenarnya; prompt biometrik hanya kunci
                praktis di atasnya. Jadi solusinya adalah mengatakan itu
                terus terang di kode, dan membuang klaim apa pun di teks
                antarmuka yang mengesankan sebaliknya. Bug yang sebenarnya ada
                di janjinya, bukan di mekanismenya.
              </p>
            </Finding>
          </div>

          <p>
            Di bawah temuan kritis, sisanya temuan biasa yang tetap berharga:
            endpoint PDF yang menerima file apa saja dengan ukuran berapa saja
            tanpa token, dan hanya tertahan oleh CORS localhost; hook mati yang
            masih mengimpor lapisan Google Apps Script lama berbulan-bulan
            setelah aplikasinya pindah ke Firestore; tidak ada error boundary
            sama sekali, jadi satu error di tampilan jurnal menjatuhkan
            seluruh layar; dan sebuah helper yang dikomentari sebagai
            &ldquo;Levenshtein approximation&rdquo; padahal sebenarnya hanya
            menghitung keberadaan huruf, sehingga{" "}
            <span className="font-mono">KFC</span> dan{" "}
            <span className="font-mono">FKC</span> dianggap cocok 100%.
          </p>
        </ReadSection>

        <ReadSection number="08" title="Mengulas antarmuka sendiri, dan kalah">
          <p>
            Dua minggu kemudian saya melakukan hal yang sama untuk UI-nya:
            ulasan tertulis terhadap CatatYu, pesaing yang produknya jauh lebih
            sederhana. Saya menilainya dengan jujur, dan saya kalah di empat
            dari enam aspek. Kedalaman fitur, kalkulator pajak dan alur impor
            jelas milik saya. <span className="text-fg">Kerapian visual</span>,{" "}
            <span className="text-fg">konsistensi warna</span>,{" "}
            <span className="text-fg">teks kecil di antarmuka</span> dan{" "}
            <span className="text-fg">kebersihan teknis</span> jatuh ke mereka,
            dan bukan tipis-tipis.
          </p>
          <p>
            Detailnya tidak enak, tapi berguna. ID database internal seperti{" "}
            <span className="font-mono">[fp:fpe0g1uu]</span> tercetak di
            samping transaksi sungguhan di jurnal. Laporan keuangannya
            menampilkan label merah kecil{" "}
            <span className="text-fg">&ldquo;Tidak Balance&rdquo;</span> tanpa
            keterangan akun mana yang salah atau cara membetulkannya: bikin
            panik orang yang bukan akuntan, dan tidak berguna buat yang lain.
            Sistem warnanya sudah melenceng ke ungu untuk staging, hijau
            kebiruan untuk jurnal, oranye untuk liabilitas, biru untuk aset.
            Keputusan berbeda di tiap layar, yang artinya sama saja dengan
            tidak ada keputusan.
          </p>
          <p>
            Temuan paling berguna datang dari bedah Finku, dan itu soal ukuran
            huruf, bukan warna. Finku memakai dua atau tiga ukuran per layar
            dengan lompatan besar di antaranya; punya saya lima atau enam, yang
            bedanya tipis-tipis. Itulah seluruh perbedaannya.{" "}
            <span className="text-fg">
              Akar masalahnya ada di skala, bukan di jenis hurufnya
            </span>
            . Lompatan besar dengan sedikit ukuran langsung menciptakan
            hierarki, sedangkan banyak ukuran yang nyaris sama hanya bikin
            semuanya jadi bubur. Perbaikannya: skala mobile yang tetap, dan
            menghapus semua gaya 10px di aplikasinya.
          </p>
          <p>
            Kesimpulan yang saya tulis untuk diri sendiri masih saya pegang
            sampai sekarang: saya tidak perlu mengalahkan aplikasi yang lebih
            sederhana dalam soal kesederhanaan, karena itu bukan segmen saya.
            Di sini kerumitan itu fitur, bukan bug. Tapi kerapian visual dan
            kebersihan teknis bukan hal yang boleh saya kalahkan, karena kalau
            kalah di situ, kedalamannya tidak akan pernah kelihatan.
          </p>
          <p>
            Layar laporan keuangan di atas adalah hasil dari ulasan itu. Label
            merah <span className="text-fg">Tidak Balance</span> yang tidak
            menjelaskan apa-apa sudah hilang. Gantinya, tanda hijau yang
            tenang, <span className="text-fg">Catatan seimbang ✓</span>, di
            bawah aset, liabilitas, modal dan laba ditahan, jadi pengecekannya
            terbaca sebagai penenang, bukan alarm yang tidak bisa ditindaklanjuti.
          </p>
          <FinanceKit lang="id" />
        </ReadSection>

        <ReadSection number="09" title="Yang masih terbuka">
          <p>
            Dua celah yang disebut dalam ulasan bulan Mei sudah tertutup:
            anggaran bulanan lewat tampilan prorata, dan utang lewat lembar
            perencanaan, yang sekarang memuat total utang dan investasi di
            samping yang lain. Yang belum berubah adalah bentuknya. Ini PWA yang
            mengutamakan ponsel dan untuk sementara tetap begitu, belum ada
            aplikasi native.
          </p>
          <p>
            Kedua audit itu adalah dokumen bertanggal, bukan kondisi akhir, dan
            saya lebih suka menunjukkannya begitu. Bagian menarik dari proyek
            ini tidak pernah soal ia berfungsi, tapi soal saya mencatat di mana
            ia tidak berfungsi.
          </p>
        </ReadSection>
        </Only>



        <MadeBoxBoth kind="app" />
        <ShareRow url={`${SITE}/work/finance-dashboard`} title={TITLE} />
      </article>
    </ReadPage>
  );
}
