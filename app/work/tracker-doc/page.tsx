// app/work/tracker-doc/page.tsx
//
// TrackerDoc, from the Tracker-TSM repo (private). A document approval
// tracker built on Google Sheets because the office already lived there.
// Included on the site because it is the product-shaped work — the finance
// dashboard and the analyses are both things I built for myself; this is one
// other people had to use.
import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd, articleGraph, breadcrumbs } from "@/app/lib/schema";
import { SITE } from "@/app/lib/site";
import { ShareRow } from "@/app/components/ShareRow";
import { MadeBoxBoth } from "@/app/components/reading/MadeBox";
import { prose, ReadBlock, ReadNav, ReadPage, ReadSection } from "@/app/components/Read";
import { Only } from "@/app/components/Lang";

const TITLE = "TrackerDoc";
const DESCRIPTION =
  "A document approval tracker built on the spreadsheet the office already used, because migrating them off it would have killed the project.";

export const metadata: Metadata = {
  alternates: { canonical: "/work/tracker-doc" },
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



/** The pipeline, as a list rather than a diagram — it is linear, so a
    diagram would only add decoration. */
function Flow({ steps }: { steps: [string, string][] }) {
  return (
    <ol className="my-5 border-t border-border">
      {steps.map(([name, what], i) => (
        <li
          key={name}
          className="py-3 border-b border-border grid gap-2 sm:grid-cols-[150px_1fr] sm:gap-6"
        >
          <span className="text-[11px] uppercase tracking-[0.14em] leading-[1.5] text-fg-label sm:pt-[5px]">
            <span className="font-mono normal-case tracking-normal mr-2 text-fg-muted">
              {String(i + 1).padStart(2, "0")}
            </span>
            {name}
          </span>
          <span className="text-[13px] leading-[1.8] text-fg-body">{what}</span>
        </li>
      ))}
    </ol>
  );
}

export default function TrackerDocPage() {
  return (
    <ReadPage>
      <JsonLd data={articleGraph({ headline: TITLE, description: DESCRIPTION, url: `${SITE}/work/tracker-doc` })} />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/" }, { name: "TrackerDoc", path: "/work/tracker-doc" }])} />
      <ReadNav share={{ url: `${SITE}/work/tracker-doc`, title: TITLE }} />

      <article className="py-16">
        {/* Both languages are in the page; the language button shows one. */}
        <Only lang="en">
        <ReadBlock className="mb-6">
          <header>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] leading-[1.5] text-fg-label mb-3">
              Internal tool · June 2026
            </p>
            <h1 className="read-h1">
              TrackerDoc
            </h1>
            <p className={`${prose} mt-4 max-w-[560px]`}>
              A document approval tracker built on top of the spreadsheet the
              office was already using — on purpose, because taking the
              spreadsheet away would have ended the project in week one.
            </p>
          </header>
        </ReadBlock>

        <ReadSection number="01" title="The actual problem">
          <p>
            Documents went in for approval and then existed only in somebody&apos;s
            memory. Where is it, who has it, has it been signed — every answer
            required asking a person, and the person often had to ask another
            person.
          </p>
          <p>
            The obvious fix is a workflow tool. The obvious fix is also the one
            that gets abandoned in a month, because it asks people who work in
            Sheets all day to go and live somewhere else.
          </p>
        </ReadSection>

        <ReadSection number="02" title="Keeping the spreadsheet as the database">
          <p>
            So the spreadsheet stayed, and became the actual store. Admins can
            still open the sheet, sort it, fix a typo, and the app reflects it.
            Nothing had to be migrated and nobody had to be retrained on the
            data layer — only on the view.
          </p>
          <Flow
            steps={[
              ["Tally form", "The intake. A requestor submits without needing an account."],
              ["Webhook", "Tally posts the submission straight through."],
              ["Apps Script", "A Web App deployment acting as the API — reads and writes rows."],
              ["Google Sheets", "The store. Still openable, sortable and fixable by hand."],
              ["Next.js", "Two views over the same rows: the tracker and the admin console."],
            ]}
          />
          <p>
            The trade is deliberate and worth naming: Sheets gives no
            transactions, no real constraints and a hard ceiling on row count.
            For a queue measured in hundreds of documents that ceiling is far
            away, and the thing bought with it — nobody had to change how they
            work — was worth more than referential integrity.
          </p>
        </ReadSection>

        <ReadSection number="03" title="Two views, two different audiences">
          <p>
            The requestor view answers one question — where is my document —
            and is reachable with a shared view password, because making
            external requestors create accounts would have put the tool back
            where the workflow app was.
          </p>
          <p>
            The admin console sits behind Google SSO through NextAuth, with the{" "}
            <code className="font-mono text-[11px] px-1 py-0.5 rounded bg-bg-muted">
              /admin
            </code>{" "}
            route protected by middleware rather than by a check inside the
            page. Admin desktop and admin mobile are separate components on
            purpose: approving on a phone is a queue you swipe through, and
            approving at a desk is a table you scan and filter. Making one
            layout do both would have made both worse.
          </p>
        </ReadSection>

        <ReadSection number="04" title="What it is honestly not">
          <p>
            The view password is a shared secret, which is appropriate for
            &quot;is my document signed yet&quot; and would not be appropriate
            for anything confidential. Approval history is append-only by
            convention, not enforced — a determined admin editing the sheet
            directly can rewrite it. Both are acceptable for an internal
            tracker and both would need replacing before this held anything
            sensitive.
          </p>
        </ReadSection>

        <ReadSection number="05" title="What was next">
          <p>
            The written-up next step was document tagging: each document
            labelled with where it came from — email, WhatsApp, walk-in,
            internal memo, ERP — with admins managing the tag list and
            requestors picking from it.
          </p>
          <p>
            The reason it was worth doing is that it turns the tracker into a
            source of evidence. Once origin is a field, the queue can answer a
            better question than &quot;where is this document&quot;: which
            intake channel actually generates the backlog. That is the point
            where an operations tool starts producing analysis instead of
            just status.
          </p>
        </ReadSection>

        <ReadSection number="06" title="Stack">
          <p>
            Next.js 16 with the App Router, React 19, NextAuth for Google SSO,
            Google Apps Script as the API layer, Google Sheets as the store,
            Tally for intake. Deployed on Vercel. The repository is private —
            it holds an internal workflow — so this page is the description
            rather than a link into it.
          </p>
        </ReadSection>

        <ReadSection number="07" title="Related">
          <p>
            The other product on this site, built for one user rather than an
            office, is the{" "}
            <Link
              href="/work/finance-dashboard"
              className="font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200"
            >
              finance dashboard
            </Link>
            .
          </p>
        </ReadSection>
        </Only>

        <Only lang="id">
        <ReadBlock className="mb-6">
          <header>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] leading-[1.5] text-fg-label mb-3">
              Alat internal · Juni 2026
            </p>
            <h1 className="read-h1">
              TrackerDoc
            </h1>
            <p className={`${prose} mt-4 max-w-[560px]`}>
              Pelacak persetujuan dokumen yang dibangun di atas spreadsheet
              yang memang sudah dipakai kantor. Itu disengaja. Kalau
              spreadsheet-nya diambil, proyek ini sudah bubar di minggu
              pertama.
            </p>
          </header>
        </ReadBlock>

        <ReadSection number="01" title="Masalah yang sebenarnya">
          <p>
            Dokumen masuk untuk disetujui, lalu setelah itu hanya ada di
            ingatan seseorang. Dokumennya di mana? Lagi dipegang siapa? Sudah
            ditandatangani belum? Setiap jawaban harus ditanyakan ke orang,
            dan orang itu sering harus bertanya lagi ke orang lain.
          </p>
          <p>
            Solusi yang paling jelas adalah aplikasi workflow. Tapi solusi yang
            paling jelas juga yang paling cepat ditinggalkan, biasanya dalam
            sebulan, karena ia meminta orang yang seharian kerja di Sheets
            untuk pindah ke tempat lain.
          </p>
        </ReadSection>

        <ReadSection number="02" title="Spreadsheet-nya tetap jadi database">
          <p>
            Jadi spreadsheet-nya tidak dibuang, malah dijadikan tempat
            penyimpanan utamanya. Admin masih bisa membuka sheet-nya,
            mengurutkan, membetulkan salah ketik, dan aplikasinya ikut
            berubah. Tidak ada yang perlu dimigrasi, dan tidak ada yang perlu
            belajar ulang soal datanya. Yang baru hanya tampilannya.
          </p>
          <Flow
            steps={[
              ["Form Tally", "Pintu masuknya. Pemohon bisa mengirim tanpa perlu akun."],
              ["Webhook", "Tally langsung meneruskan kirimannya."],
              ["Apps Script", "Deployment Web App yang berperan sebagai API, membaca dan menulis baris."],
              ["Google Sheets", "Tempat datanya. Masih bisa dibuka, diurutkan dan dibetulkan manual."],
              ["Next.js", "Dua tampilan dari baris yang sama: pelacak dan konsol admin."],
            ]}
          />
          <p>
            Ada harga yang sengaja dibayar, dan layak disebut terang-terangan:
            Sheets tidak punya transaksi, tidak punya batasan data yang
            sungguhan, dan jumlah barisnya terbatas. Untuk antrean yang
            jumlahnya ratusan dokumen, batas itu masih jauh. Dan yang didapat
            sebagai gantinya, tidak ada yang harus mengubah cara kerjanya,
            nilainya lebih besar daripada integritas data yang sempurna.
          </p>
        </ReadSection>

        <ReadSection number="03" title="Dua tampilan, dua jenis pengguna">
          <p>
            Tampilan pemohon hanya menjawab satu pertanyaan: dokumen saya
            sudah sampai mana? Tampilan ini dibuka dengan satu kata sandi
            bersama, karena kalau pemohon dari luar harus bikin akun, alat ini
            akan bernasib sama seperti aplikasi workflow tadi.
          </p>
          <p>
            Konsol admin ada di balik login Google lewat NextAuth, dan rute{" "}
            <code className="font-mono text-[11px] px-1 py-0.5 rounded bg-bg-muted">
              /admin
            </code>{" "}
            dijaga oleh middleware, bukan oleh pengecekan di dalam halamannya.
            Admin versi desktop dan versi ponsel sengaja dibuat sebagai
            komponen terpisah. Menyetujui dokumen di ponsel itu seperti antrean
            yang kamu geser satu per satu, sedangkan di meja kerja itu tabel
            yang kamu pindai dan saring. Memaksa satu tata letak untuk
            keduanya justru bikin dua-duanya jelek.
          </p>
        </ReadSection>

        <ReadSection number="04" title="Apa yang jujur saja bukan kelebihannya">
          <p>
            Kata sandi tampilan pemohon adalah rahasia bersama. Itu cukup untuk
            pertanyaan &quot;dokumen saya sudah ditandatangani belum&quot;,
            tapi tidak cocok untuk hal yang rahasia. Riwayat persetujuannya
            hanya ditambah berdasarkan kebiasaan, bukan dikunci sistem. Admin
            yang niat mengedit sheet-nya langsung bisa menulis ulang riwayat
            itu. Keduanya masih wajar untuk pelacak internal, dan keduanya
            harus diganti sebelum alat ini menyimpan hal yang sensitif.
          </p>
        </ReadSection>

        <ReadSection number="05" title="Rencana berikutnya">
          <p>
            Langkah berikut yang sudah ditulis adalah memberi label pada
            dokumen: setiap dokumen ditandai dari mana asalnya, entah email,
            WhatsApp, datang langsung, memo internal atau ERP. Admin mengelola
            daftar labelnya, pemohon tinggal memilih.
          </p>
          <p>
            Kenapa ini layak dikerjakan? Karena pelacaknya jadi punya bukti.
            Begitu asal dokumen jadi sebuah kolom, antreannya bisa menjawab
            pertanyaan yang lebih bagus daripada &quot;dokumen ini di
            mana&quot;: jalur masuk mana yang sebenarnya bikin antrean
            menumpuk. Di titik itulah alat operasional mulai menghasilkan
            analisis, bukan cuma status.
          </p>
        </ReadSection>

        <ReadSection number="06" title="Teknologi">
          <p>
            Next.js 16 dengan App Router, React 19, NextAuth untuk login
            Google, Google Apps Script sebagai lapisan API, Google Sheets
            sebagai penyimpanan, dan Tally untuk formulir masuk. Di-deploy di
            Vercel. Repositorinya privat karena berisi alur kerja internal,
            jadi halaman ini yang menjelaskannya, bukan tautan ke kodenya.
          </p>
        </ReadSection>

        <ReadSection number="07" title="Terkait">
          <p>
            Produk lain di situs ini, yang dibuat untuk satu pengguna dan bukan
            untuk satu kantor, adalah{" "}
            <Link
              href="/work/finance-dashboard"
              className="font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200"
            >
              dasbor keuangan
            </Link>
            .
          </p>
        </ReadSection>
        </Only>


        <MadeBoxBoth kind="app" />
        <ShareRow url={`${SITE}/work/tracker-doc`} title={TITLE} />
      </article>
    </ReadPage>
  );
}
