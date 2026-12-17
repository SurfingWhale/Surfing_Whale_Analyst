// app/work/padel/page.tsx
//
// Two padel studies from the Padel_Courts_Bintaro repo: the Bintaro gap
// analysis (22 kelurahan, BPS population, Google Maps supply) and the Pondok
// Labu strategic snapshot for Sense Padel Margasatwa.
//
// The strategic snapshot is embedded as the document it is (§04) rather than
// paraphrased — an earlier draft restated it across seven sections, which was
// both longer and less convincing than showing it.
//
// What this page adds around that document: a map built from the repo's own
// coordinates (§03), and the arithmetic the summary leaves implicit — the
// niche percentages come off a 41-review base, so "2.4%" is one review (§05).
import type { Metadata } from "next";
import { CaseHeader } from "@/app/components/CaseHeader";
import Link from "next/link";
import { EmbedFrame } from "@/app/components/EmbedFrame";
import { DocPreview } from "@/app/components/DocPreview";
import { ExecutiveSummary } from "./ExecutiveSummary";
import { KELURAHAN, TOTAL_COURTS, TOTAL_POP, perCapita } from "./kelurahan";
import { JsonLd, articleGraph, breadcrumbs } from "@/app/lib/schema";
import { SITE } from "@/app/lib/site";
import { ShareRow } from "@/app/components/ShareRow";
import { MadeBoxBoth } from "@/app/components/reading/MadeBox";
import { ReadBlock, ReadNav, ReadPage, ReadSection } from "@/app/components/Read";
import { Only } from "@/app/components/Lang";

const TITLE = "Padel, and the moat nobody has dug";
const DESCRIPTION =
  "Two spatial studies of padel around south Jakarta: where the supply gap is in Bintaro, and why a court in Pondok Labu competes with 140 others inside twenty minutes.";

export const metadata: Metadata = {
  alternates: { canonical: "/work/padel" },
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


/** Ranked bars. The number stays visible — the bar is the ranking, not the value. */
function Bars({
  rows,
  max,
  suffix = "",
  highlight,
}: {
  rows: [string, number][];
  max: number;
  suffix?: string;
  highlight?: string;
}) {
  return (
    <div className="my-5 border-t border-border">
      {rows.map(([label, value]) => {
        const on = label === highlight;
        return (
          <div key={label} className="py-3 border-b border-border">
            <div className="flex items-baseline justify-between gap-4">
              <span
                className={`text-[13px] leading-[1.8] ${on ? "font-medium text-fg" : "text-fg"}`}
              >
                {label}
              </span>
              <span className="text-[13px] leading-[1.8] text-fg-body tabular-nums flex-none">
                {value}
                {suffix}
              </span>
            </div>
            <div
              aria-hidden="true"
              className="mt-2 h-[3px] rounded-full bg-border"
            >
              <div
                className={`h-full rounded-full ${on ? "bg-fg" : "bg-border-strong"}`}
                style={{ width: `${(value / max) * 100}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Rows({ head, rows }: { head: string[]; rows: string[][] }) {
  const cols =
    head.length === 3
      ? "grid gap-3 grid-cols-[1fr_auto_auto]"
      : "grid gap-3 grid-cols-[1fr_auto]";
  return (
    <div className="my-5 border-t border-border">
      <div className={`${cols} py-2 border-b border-border`}>
        {head.map((h) => (
          <span
            key={h}
            className="text-[11px] uppercase tracking-[0.14em] text-fg-label"
          >
            {h}
          </span>
        ))}
      </div>
      {rows.map((row, i) => (
        <div key={i} className={`${cols} py-3 border-b border-border`}>
          {row.map((cell, k) => (
            <span
              key={k}
              className={
                k === 0
                  ? "text-[13px] leading-[1.8] text-fg"
                  : "text-[13px] leading-[1.8] text-fg-body tabular-nums"
              }
            >
              {cell}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

// Best and worst provision per head. The two zero-court kelurahan sit at the
// bottom of the second list, which is the point of showing both.
const BY_PC = [...KELURAHAN].sort((a, b) => perCapita(b) - perCapita(a));
const TOP_PC = BY_PC.slice(0, 4);
const BOTTOM_PC = BY_PC.slice(-4);

export default function PadelPage() {
  return (
    <ReadPage>
      <JsonLd data={articleGraph({ headline: TITLE, description: DESCRIPTION, url: `${SITE}/work/padel` })} />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/" }, { name: "Padel, and the moat nobody has dug", path: "/work/padel" }])} />
      <ReadNav share={{ url: `${SITE}/work/padel`, title: TITLE }} />

      <article className="py-16">
        {/* Both languages are in the page; the language button shows one. */}
        <Only lang="en">
        <ReadBlock>
          <CaseHeader
            scale="display"
            kicker="Strategic snapshot · May 2026"
            title="Padel, and the moat nobody has dug"
            facts={["Gap analysis", "22 kelurahan", "2026"]}
            claim="Two courts a few kilometres apart — one sitting in a gap, one inside forty competitors' ten-minute reach. And the demand signal worth quoting, 2.4%, turns out to be one review."
            made={[
              { label: "Method", value: "Ten-minute drive-time reach per court against kelurahan population; Haversine distances; review classification by NLP tagging" },
              { label: "Data", value: "142 venues from a Google Maps scrape, 41 reviews across 9 courts; population from BPS Tangerang Selatan and BPS Jakarta Selatan" },
              { label: "Reach", value: "OpenRouteService isochrones" },
            ]}
          />
        </ReadBlock>

        <ReadSection number="01" title="The question underneath the boom">
          <p>
            Padel has been the fastest-growing sport in Indonesia for three or
            four years. That is the part everybody agrees on. The part nobody
            checks is whether the courts being built are going anywhere near
            the people who would play on them.
          </p>
          <p>
            So: does supply follow demand geographically, or does it follow
            cheap land and a landlord who said yes? That question splits into
            two, and each needs a different method.
          </p>
          <Rows
            head={["Study", "Question"]}
            rows={[
              ["Bintaro Jaya", "Where is the gap — which neighbourhoods are underserved?"],
              ["Pondok Labu", "Given the gap is already filled, how does one court survive?"],
            ]}
          />
        </ReadSection>

        <ReadSection number="02" title="Bintaro: 22 kelurahan as the unit">
          <p>
            The scope was drawn to be defensible rather than convenient: 22
            kelurahan across three kecamatan, spanning two provinces —
            Pondok Aren and Ciputat Timur in Tangerang Selatan, Pesanggrahan in
            DKI Jakarta. Administrative boundaries, not a radius, because
            population data only exists at that grain.
          </p>
          <p>
            Supply came from the Google Maps Places API and was deduplicated by
            hand — false positives went to a separate file for review rather
            than being silently dropped. Population came from the BPS yearbooks
            for both cities. Courts were assigned to a kelurahan by Haversine
            distance, then reach was checked with OpenRouteService isochrones.
          </p>
          <EmbedFrame
            src="/work/padel/isochrone-multirange.html"
            title="Every padel court in the Bintaro scope with its ten-minute isochrone"
            caption="The supply side, before any scoring: every court the scrape found, with the drive-time band around it. Use the range control to change the reach. Served from this site rather than another deployment, so it cannot go dark on its own."
          />
          <p>The gap score is deliberately simple, and weighted on purpose:</p>
          <pre className="my-3 -mx-6 sm:mx-0 overflow-x-auto bg-bg-muted border-y sm:border border-border sm:rounded-lg px-6 sm:px-5 py-4">
            <code className="font-mono text-[11px] leading-[1.9] text-fg-body">
              gap_score = (court_scarcity × 0.6) + (population_density × 0.4)
            </code>
          </pre>
          <p>
            Scarcity outweighs density because the thing being located is a
            court, not a billboard: a dense area that already has four courts
            is not an opportunity. The weights are a judgement call, not a
            fitted parameter, and the ranking is only as good as that call.
          </p>
        </ReadSection>

        <ReadSection number="03" title="Where the gap actually is">
          <p>
            Across the 22 kelurahan there are {TOTAL_COURTS} courts serving{" "}
            {TOTAL_POP.toLocaleString("en-GB")} people. Plotted, the supply is
            not close to even — the map is live, so every kelurahan will give
            up its gap score, population and court count on a tap.
          </p>
          <EmbedFrame
            src="/work/padel/gap-map.html"
            title="Gap analysis map — 22 kelurahan around Bintaro"
            caption="The gap map, live: every kelurahan with its gap score, population and court count in the popup. Also served from this site."
          />
          <p>
            The gap score ranks Pondok Aren first at 0.79, then Perigi Lama at
            0.73. What the ranking hides is that those two are not merely
            underserved —{" "}
            <strong className="font-medium text-fg">
              they have no padel court at all
            </strong>
            , between them 53,442 people.
          </p>
          <p>
            Normalising to courts per 100,000 residents makes the spread
            legible in a way the 0-to-1 score does not:
          </p>
          <Bars
            rows={TOP_PC.map((k) => [k.name, Math.round(perCapita(k) * 10) / 10])}
            max={95}
            suffix=" per 100k"
          />
          <Bars
            rows={BOTTOM_PC.map((k) => [
              k.name,
              Math.round(perCapita(k) * 10) / 10,
            ])}
            max={95}
            suffix=" per 100k"
          />
          <p>
            Perigi Baru has 12 courts for 12,837 people. Pondok Kacang Timur
            has one for 37,947 — a 36-fold difference in provision between two
            kelurahan a short drive apart, and two more with none at all. That
            is the finding; the gap score is just the way it was ranked.
          </p>
          <p>
            One piece of context sharpens all of it. DKI Jakarta has since
            banned new padel courts in residential zones. If that holds, demand
            does not disappear — it moves across the provincial border, into
            exactly the Tangerang Selatan kelurahan sitting at the bottom of
            that second list.
          </p>
        </ReadSection>

        <ReadSection number="04" title="Pondok Labu: the other side of the same map">
          <p>
            A few kilometres east the question inverts. Sense Padel Margasatwa
            is not in a gap — it is in a saturated field. The map below is
            the live one: pan it, and tap a court to see whose ten-minute
            reach you are standing in.
          </p>
          <EmbedFrame
            src="https://sense-padel-pondoklabu.vercel.app"
            title="Isochrone map — Sense Padel Pondok Labu against 140 competitors"
            caption="Red is Sense Padel Margasatwa's ten-minute reach, blue is every competitor's, and the heat underneath is court density."
            ratio="3 / 4"
          />
          <p>
            What follows is the strategic snapshot itself rather than my
            summary of it: the density table, the review classification, the
            moat ranking, the blind spots, and the four questions it ends on
            instead of a recommendation. It is in the Indonesian it was
            written in.
          </p>
          <DocPreview
            title="ExecutiveSummary_PondokLabu.md"
            meta="Rendered from the markdown in the project repository rather than from the generated PDF, which lives in a gitignored output/ directory."
          >
            <ExecutiveSummary />
          </DocPreview>
        </ReadSection>

        <ReadSection number="05" title="One number the document does not sharpen">
          <p>
            The niche table is the part of that summary most likely to be
            misread, so here it is in plain arithmetic. The base is 41 reviews.{" "}
            <strong className="font-medium text-fg">
              A 2.4% demand signal is one review. 4.9% is two.
            </strong>
          </p>
          <p>
            A beginner academy really is the only niche with demand and no
            supply — but at that base it is an anecdote wearing a percent sign,
            not a market signal. Worth writing down as a hypothesis to go and
            test: ask twenty regulars whether they started as beginners and
            where they learned. Not worth spending capital on until someone
            does.
          </p>
          <p>
            The document already says the sample is small and
            survivorship-biased in its footnote. This is that footnote, moved
            to where the number is.
          </p>
        </ReadSection>

        <ReadSection number="06" title="Method, sources and limits">
          <p>
            Google Maps scrape, May 2026: 142 venues located, of which 41
            reviews across 9 courts were classified. Distances by Haversine,
            reach by OpenRouteService isochrone, review classification by NLP
            tagging. Population from BPS Tangerang Selatan and BPS Jakarta
            Selatan.
          </p>
          <p>
            What is safe to act on and what is not: the court counts are a
            census, so the density table holds. The moat ranking is a ranking
            with wide error bars. The niche table is a hypothesis. The document
            names its own four blind spots — silent majority, retention,
            invisible tribes, pricing — and none of them close by collecting
            more reviews.
          </p>
          <p>
            The scrapers, the kelurahan master list, the isochrone and
            gap-analysis scripts and the full executive summary all live in the
            project repository. It is not linked from here — ask and I will
            send it.
          </p>
          <p>
            Both maps are live:{" "}
            <a
              href="https://sense-padel-pondoklabu.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Pondok Labu isochrone
            </a>{" "}
            ·{" "}
            <a
              href="https://padel-visual.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Bintaro gap map
            </a>
          </p>
        </ReadSection>

        <ReadSection number="07" title="Related">
          <p>
            The same isochrone method applied to coffee rather than courts is{" "}
            <Link href="/work/coffee-access" className={linkish}>
              15 minutes to coffee
            </Link>{" "}
            — same city, same technique, a different thing being placed.
          </p>
        </ReadSection>

        </Only>

        <Only lang="id">
        <ReadBlock>
          <CaseHeader
            scale="display"
            lang="id"
            kicker="Snapshot strategis · Mei 2026"
            title="Padel, dan parit yang belum digali siapa pun"
            facts={["Analisis celah", "22 kelurahan", "2026"]}
            claim="Dua lapangan yang hanya terpaut beberapa kilometer: satu berada di celah, satu lagi di dalam jangkauan sepuluh menit empat puluh pesaing. Dan sinyal permintaan yang paling layak dikutip, 2,4%, ternyata hanya satu ulasan."
            made={[
              { label: "Metode", value: "Jangkauan berkendara sepuluh menit tiap lapangan dibandingkan dengan populasi kelurahan; jarak Haversine; klasifikasi ulasan dengan tagging NLP" },
              { label: "Data", value: "142 tempat dari scrape Google Maps, 41 ulasan dari 9 lapangan; populasi dari BPS Tangerang Selatan dan BPS Jakarta Selatan" },
              { label: "Jangkauan", value: "Isochrone OpenRouteService" },
            ]}
          />
        </ReadBlock>

        <ReadSection number="01" title="Pertanyaan di balik booming-nya">
          <p>
            Padel jadi olahraga dengan pertumbuhan tercepat di Indonesia selama
            tiga atau empat tahun terakhir. Bagian itu semua orang sepakat.
            Bagian yang tidak pernah dicek adalah apakah lapangan-lapangan yang
            dibangun itu memang dekat dengan orang yang akan bermain di sana.
          </p>
          <p>
            Jadi: apakah pasokan mengikuti permintaan secara geografis, atau
            mengikuti tanah murah dan pemilik lahan yang bilang iya? Pertanyaan
            itu terpecah jadi dua, dan masing-masing butuh metode yang berbeda.
          </p>
          <Rows
            head={["Studi", "Pertanyaan"]}
            rows={[
              ["Bintaro Jaya", "Di mana celahnya, lingkungan mana yang kurang terlayani?"],
              ["Pondok Labu", "Kalau celahnya sudah terisi, bagaimana satu lapangan bisa bertahan?"],
            ]}
          />
        </ReadSection>

        <ReadSection number="02" title="Bintaro: 22 kelurahan sebagai satuan">
          <p>
            Cakupannya ditarik supaya bisa dipertanggungjawabkan, bukan supaya
            praktis: 22 kelurahan di tiga kecamatan yang membentang di dua
            provinsi, yaitu Pondok Aren dan Ciputat Timur di Tangerang Selatan,
            serta Pesanggrahan di DKI Jakarta. Batasnya batas administrasi,
            bukan radius, karena data populasi hanya tersedia di tingkat itu.
          </p>
          <p>
            Data pasokan diambil dari Google Maps Places API lalu dibersihkan
            dari duplikat secara manual. Hasil yang keliru masuk ke file
            terpisah untuk ditinjau, bukan dibuang diam-diam. Populasi diambil
            dari buku statistik BPS kedua kota. Lapangan dimasukkan ke kelurahan
            berdasarkan jarak Haversine, lalu jangkauannya dicek dengan
            isochrone OpenRouteService.
          </p>
          <EmbedFrame
            lang="id"
            src="/work/padel/isochrone-multirange.html"
            title="Setiap lapangan padel di cakupan Bintaro dengan isochrone sepuluh menitnya"
            caption="Sisi pasokan, sebelum ada skor apa pun: setiap lapangan yang ditemukan scrape, dengan pita waktu tempuh di sekelilingnya. Pakai pengatur jangkauan untuk mengubahnya. Disajikan dari situs ini, bukan dari deployment lain, jadi tidak bisa mati sendiri. Label di dalam peta masih berbahasa Inggris."
          />
          <p>Skor celahnya sengaja sederhana, dan bobotnya disengaja:</p>
          <pre className="my-3 -mx-6 sm:mx-0 overflow-x-auto bg-bg-muted border-y sm:border border-border sm:rounded-lg px-6 sm:px-5 py-4">
            <code className="font-mono text-[11px] leading-[1.9] text-fg-body">
              gap_score = (court_scarcity × 0.6) + (population_density × 0.4)
            </code>
          </pre>
          <p>
            Kelangkaan lapangan diberi bobot lebih besar daripada kepadatan
            karena yang dicari lokasinya adalah lapangan, bukan papan iklan:
            area padat yang sudah punya empat lapangan bukan peluang. Bobotnya
            adalah keputusan penilaian, bukan parameter hasil fitting, dan
            peringkatnya hanya sebaik keputusan itu.
          </p>
        </ReadSection>

        <ReadSection number="03" title="Di mana sebenarnya celahnya">
          <p>
            Di 22 kelurahan itu ada {TOTAL_COURTS} lapangan yang melayani{" "}
            {TOTAL_POP.toLocaleString("id-ID")} orang. Begitu dipetakan,
            pasokannya jauh dari merata. Petanya live, jadi setiap kelurahan
            akan menunjukkan skor celah, populasi dan jumlah lapangannya
            begitu diketuk.
          </p>
          <EmbedFrame
            lang="id"
            src="/work/padel/gap-map.html"
            title="Peta analisis celah, 22 kelurahan di sekitar Bintaro"
            caption="Peta celah, live: setiap kelurahan dengan skor celah, populasi dan jumlah lapangannya di popup. Juga disajikan dari situs ini. Label di dalam peta masih berbahasa Inggris."
          />
          <p>
            Skor celah menempatkan Pondok Aren di urutan pertama dengan 0,79,
            lalu Perigi Lama dengan 0,73. Yang disembunyikan peringkat itu
            adalah bahwa keduanya bukan sekadar kurang terlayani,{" "}
            <strong className="font-medium text-fg">
              keduanya sama sekali tidak punya lapangan padel
            </strong>
            , padahal totalnya ada 53.442 orang.
          </p>
          <p>
            Kalau dinormalkan menjadi lapangan per 100.000 penduduk,
            sebarannya jadi jauh lebih mudah dibaca daripada skor 0 sampai 1:
          </p>
          <Bars
            rows={TOP_PC.map((k) => [k.name, Math.round(perCapita(k) * 10) / 10])}
            max={95}
            suffix=" per 100 rb"
          />
          <Bars
            rows={BOTTOM_PC.map((k) => [
              k.name,
              Math.round(perCapita(k) * 10) / 10,
            ])}
            max={95}
            suffix=" per 100 rb"
          />
          <p>
            Perigi Baru punya 12 lapangan untuk 12.837 orang. Pondok Kacang
            Timur punya satu untuk 37.947 orang. Itu selisih 36 kali lipat
            antara dua kelurahan yang hanya terpaut perjalanan singkat, dan
            masih ada dua lagi yang sama sekali tidak punya. Itulah temuannya;
            skor celah hanya cara mengurutkannya.
          </p>
          <p>
            Ada satu konteks yang membuat semua ini makin tajam. DKI Jakarta
            sejak itu melarang lapangan padel baru di zona perumahan. Kalau
            larangan itu bertahan, permintaannya tidak hilang. Permintaan itu
            pindah melewati batas provinsi, tepat ke kelurahan-kelurahan
            Tangerang Selatan yang ada di urutan bawah daftar kedua tadi.
          </p>
        </ReadSection>

        <ReadSection number="04" title="Pondok Labu: sisi lain dari peta yang sama">
          <p>
            Beberapa kilometer ke timur, pertanyaannya terbalik. Sense Padel
            Margasatwa tidak berada di celah. Ia berada di wilayah yang sudah
            jenuh. Peta di bawah ini yang live: geser, lalu ketuk sebuah
            lapangan untuk melihat jangkauan sepuluh menit siapa yang sedang
            kamu pijak.
          </p>
          <EmbedFrame
            lang="id"
            src="https://sense-padel-pondoklabu.vercel.app"
            title="Peta isochrone, Sense Padel Pondok Labu melawan 140 pesaing"
            caption="Merah adalah jangkauan sepuluh menit Sense Padel Margasatwa, biru jangkauan setiap pesaing, dan warna panas di bawahnya adalah kepadatan lapangan."
            ratio="3 / 4"
          />
          <p>
            Yang berikut ini adalah snapshot strategisnya sendiri, bukan
            ringkasan saya: tabel kepadatan, klasifikasi ulasan, peringkat
            parit, titik buta, dan empat pertanyaan yang jadi penutupnya
            sebagai ganti rekomendasi. Dokumen ini memang ditulis dalam bahasa
            Indonesia sejak awal.
          </p>
          <DocPreview
            lang="id"
            title="ExecutiveSummary_PondokLabu.md"
            meta="Ditampilkan dari file markdown di repositori proyek, bukan dari PDF hasil generate yang tinggal di direktori output/ yang tidak masuk git."
          >
            <ExecutiveSummary />
          </DocPreview>
        </ReadSection>

        <ReadSection number="05" title="Satu angka yang tidak dipertajam dokumennya">
          <p>
            Tabel ceruk adalah bagian ringkasan itu yang paling mungkin salah
            dibaca, jadi ini dia dalam hitungan polos. Dasarnya 41 ulasan.{" "}
            <strong className="font-medium text-fg">
              Sinyal permintaan 2,4% artinya satu ulasan. 4,9% artinya dua.
            </strong>
          </p>
          <p>
            Akademi untuk pemula memang satu-satunya ceruk yang punya
            permintaan tanpa pasokan. Tapi dengan dasar sekecil itu, ia anekdot
            yang memakai tanda persen, bukan sinyal pasar. Layak dicatat
            sebagai hipotesis untuk diuji: tanya dua puluh pemain tetap apakah
            mereka mulai sebagai pemula dan di mana mereka belajar. Belum layak
            dikucuri modal sampai ada yang melakukannya.
          </p>
          <p>
            Dokumennya sendiri sudah menyebut di catatan kakinya bahwa
            sampelnya kecil dan terkena survivorship bias. Ini catatan kaki
            itu, dipindahkan ke tempat angkanya berada.
          </p>
        </ReadSection>

        <ReadSection number="06" title="Metode, sumber dan batasan">
          <p>
            Scrape Google Maps, Mei 2026: 142 tempat ditemukan, dan 41 ulasan
            dari 9 lapangan diklasifikasikan. Jarak dengan Haversine, jangkauan
            dengan isochrone OpenRouteService, klasifikasi ulasan dengan
            tagging NLP. Populasi dari BPS Tangerang Selatan dan BPS Jakarta
            Selatan.
          </p>
          <p>
            Mana yang aman dipakai untuk bertindak dan mana yang tidak: jumlah
            lapangan adalah sensus, jadi tabel kepadatannya bisa dipegang.
            Peringkat paritnya adalah peringkat dengan rentang galat yang
            lebar. Tabel ceruknya hipotesis. Dokumennya menyebut sendiri empat
            titik butanya, yaitu mayoritas yang diam, retensi, komunitas yang
            tidak kelihatan, dan harga, dan tidak satu pun bisa ditutup dengan
            mengumpulkan lebih banyak ulasan.
          </p>
          <p>
            Scraper, daftar induk kelurahan, skrip isochrone dan analisis
            celah, serta ringkasan eksekutif lengkapnya semua ada di
            repositori proyek. Repositorinya tidak ditautkan dari sini. Minta
            saja, nanti saya kirim.
          </p>
          <p>
            Kedua peta live:{" "}
            <a
              href="https://sense-padel-pondoklabu.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Isochrone Pondok Labu
            </a>{" "}
            ·{" "}
            <a
              href="https://padel-visual.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Peta celah Bintaro
            </a>
          </p>
        </ReadSection>

        <ReadSection number="07" title="Terkait">
          <p>
            Metode isochrone yang sama, diterapkan ke kopi alih-alih lapangan,
            ada di{" "}
            <Link href="/work/coffee-access" className={linkish}>
              15 menit ke kopi
            </Link>
            : kota yang sama, teknik yang sama, hal berbeda yang dicari
            letaknya.
          </p>
        </ReadSection>
        </Only>

        <MadeBoxBoth kind="study" />
        <ShareRow url={`${SITE}/work/padel`} title={TITLE} />
      </article>
    </ReadPage>
  );
}
