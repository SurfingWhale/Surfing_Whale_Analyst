// app/work/crime-la/page.tsx
//
// The Los Angeles crime analysis, from the Unveiling-Crime-Trends-in-Lost-
// Angeles repo (2023). Tagged #Finished in Notion but it never appeared in
// the site's project list, so it is written up here directly.
//
// The account handle stays out of this file on purpose — it ends up in the
// server source map, and the rule is that it appears nowhere a build emits.
//
// This is deliberately framed as early work rather than dressed up as a
// study. It is an exercise in loading, cleaning and plotting a public
// dataset — the README says as much — and the honest interest is the
// distance between it and the padel analysis two years later.
import type { Metadata } from "next";
import Link from "next/link";
import { EmbedFrame } from "@/app/components/EmbedFrame";
import { JsonLd, articleGraph, breadcrumbs } from "@/app/lib/schema";
import { SITE } from "@/app/lib/site";
import { ShareRow } from "@/app/components/ShareRow";
import { MadeBoxBoth } from "@/app/components/reading/MadeBox";
import { prose, ReadBlock, ReadNav, ReadPage, ReadSection } from "@/app/components/Read";
import { Only } from "@/app/components/Lang";

const TITLE = "Reading Los Angeles by its crime reports";
const DESCRIPTION =
  "An early pass at a public dataset: cleaning LAPD crime records, plotting where and against whom, and putting the Harbor area's worst thirty blocks on a map.";

export const metadata: Metadata = {
  alternates: { canonical: "/work/crime-la" },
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


// Every chart carries its real pixel size. The browser turns width and height
// into an aspect-ratio and reserves the box before the bytes arrive, so the
// caption under it does not jump when the image lands.
//
// These four were the only measured layout shift on the whole site — 0.0685 on
// a throttled phone, against a 0.1 budget. Everywhere else an image already
// sits in a box CSS has sized, so the twenty-three "missing width/height" the
// crawler reported elsewhere cost nothing; measuring found one real case out
// of thirty-eight.
//
// The ratios differ per chart (2:1, 4:3, 5:3), so there is no one aspect class
// to apply — the numbers have to come from the files.
const CHART_SIZE: Record<string, [number, number]> = {
  "counts-by-area": [1200, 600],
  "code-by-area": [1200, 600],
  "crime-location": [1000, 600],
  "victim-ages": [640, 480],
};

function Chart({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [w, h] = CHART_SIZE[src] ?? [1200, 600];
  return (
    <figure className="my-6 -mx-6 sm:mx-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/work/crime/${src}.jpg`}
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

export default function CrimeLAPage() {
  return (
    <ReadPage>
      <JsonLd data={articleGraph({ headline: TITLE, description: DESCRIPTION, url: `${SITE}/work/crime-la` })} />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/" }, { name: "Reading Los Angeles by its crime reports", path: "/work/crime-la" }])} />
      <ReadNav share={{ url: `${SITE}/work/crime-la`, title: TITLE }} />

      <article className="py-16">
        {/* Both languages are in the page; the language button shows one. */}
        <Only lang="en">
        <ReadBlock className="mb-6">
          <header>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] leading-[1.5] text-fg-label mb-3">
              Early work · 2023
            </p>
            <h1 className="read-h1">
              {TITLE}
            </h1>
            <p className={`${prose} mt-4 max-w-[560px]`}>
              The LAPD publishes every reported crime with a date, a location and
              a victim. This was an early pass at it — load, clean, plot, and see
              what the shape of the city looks like from the report log.
            </p>
          </header>
        </ReadBlock>

        <ReadSection number="01" title="Where the reports land">
          <p>
            The first question a dataset like this answers is the least
            interesting one, and it still has to be asked: where do the reports
            come from? Counts by LAPD area, straight off the cleaned frame.
          </p>
          <Chart
            src="counts-by-area"
            alt="Bar chart of reported crime counts by Los Angeles police area."
            caption="Reports by area. The ranking is the whole finding — no rate, no population denominator, so this is volume and not risk."
          />
          <p>
            That last caveat matters more than the chart. A count is not a rate:
            an area with more people, more reporting and more patrols produces
            more records without being more dangerous. Nothing here divides by
            population, so this says where reports are filed, not where you are
            most likely to be a victim.
          </p>
        </ReadSection>

        <ReadSection number="02" title="Who appears in them">
          <Chart
            src="victim-ages"
            alt="Histogram of victim ages across the dataset."
            caption="Victim age distribution."
          />
          <p>
            Ages cluster hard through the twenties and thirties and thin out
            either side. The zero bucket is the one to be careful with: in this
            data an unknown age is often recorded as 0 rather than left blank,
            so the leftmost bar is partly missing data wearing a number.
          </p>
          <Chart
            src="code-by-area"
            alt="Box plot of crime code distribution by area."
            caption="Crime codes by area — the spread, not the average."
          />
        </ReadSection>

        <ReadSection number="03" title="The Harbor, block by block">
          <p>
            The map is the part worth keeping. Filtered to the Harbor area,
            grouped by exact coordinate, the thirty locations with the most
            reports — each pin carrying its address and count.
          </p>
          <EmbedFrame
            src="/work/crime/harbor-map.html"
            title="Top thirty crime locations in the Harbor area"
            caption="Thirty pins, one per location, ranked by report count. Served from this site."
          />
          <p>
            Grouping by exact latitude and longitude is a blunt instrument — it
            treats one address as one place, so a large site reported under a
            single coordinate outranks a street where reports spread across
            several. The pins are real; the ranking between them is softer than
            it looks.
          </p>
        </ReadSection>

        <ReadSection number="04" title="A bug, left in">
          <p>
            One chart from the original run is worth keeping precisely because
            it is broken.
          </p>
          <Chart
            src="crime-location"
            alt="Scatter plot of crime locations: a dense cluster at longitude -118, and a single point at 0,0 that stretches the axes across the whole plot."
            caption="Crime locations, as originally plotted."
          />
          <p>
            Los Angeles sits at roughly &minus;118&deg;. The axes here run to
            zero, because some rows carry no coordinate and the export writes
            those as{" "}
            <span className="font-mono text-fg">0, 0</span> rather than leaving
            them empty — a point in the Atlantic off West Africa, which
            analysts call null island. Two or three of those drag the frame
            wide enough that the entire city collapses into a smudge in the
            corner.
          </p>
          <p>
            Nothing filtered them, and nothing in the notebook noticed. The
            cleaning step dropped rows missing a premises description and
            stopped there. It is a small bug with a useful shape: missing data
            that arrives as a plausible number is far more dangerous than
            missing data that arrives as a blank, because only one of the two
            survives a null check.
          </p>
        </ReadSection>

        <ReadSection number="05" title="What this is, honestly">
          <p>
            This is 2023 work and it shows: it loads, cleans and plots, and it
            stops there. There is no question driving it, no denominator, and
            nothing anyone could act on at the end.
          </p>
          <p>
            It is on the site because the distance is the point. Two years
            later the{" "}
            <Link href="/work/padel" className={linkish}>
              padel study
            </Link>{" "}
            starts from a question, names its own blind spots, and ends on four
            things it cannot answer. Same tools — pandas, folium, a public
            dataset. Different discipline.
          </p>
          <p>
            The original notebook is no longer public; the rest of my
            notebooks are on{" "}
            <a
              href="https://www.kaggle.com/muhammadfauzy43/code"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Kaggle
            </a>
            .
          </p>
        </ReadSection>
        </Only>

        <Only lang="id">
        <ReadBlock className="mb-6">
          <header>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] leading-[1.5] text-fg-label mb-3">
              Karya awal · 2023
            </p>
            <h1 className="read-h1">
              Membaca Los Angeles dari laporan kejahatannya
            </h1>
            <p className={`${prose} mt-4 max-w-[560px]`}>
              LAPD menerbitkan setiap kejahatan yang dilaporkan, lengkap dengan
              tanggal, lokasi dan korbannya. Ini percobaan awal saya dengan data
              itu: muat, bersihkan, plot, lalu lihat seperti apa bentuk kota
              ini dari catatan laporannya.
            </p>
          </header>
        </ReadBlock>

        <ReadSection number="01" title="Di mana laporannya berasal">
          <p>
            Pertanyaan pertama yang dijawab dataset seperti ini adalah yang
            paling tidak menarik, tapi tetap harus ditanyakan: laporannya
            datang dari mana? Jumlah per wilayah LAPD, langsung dari data yang
            sudah dibersihkan.
          </p>
          <Chart
            src="counts-by-area"
            alt="Grafik batang jumlah kejahatan yang dilaporkan per wilayah kepolisian Los Angeles."
            caption="Laporan per wilayah. Peringkatnya adalah seluruh temuannya: tidak ada rasio, tidak ada pembagi populasi, jadi ini volume, bukan risiko."
          />
          <p>
            Catatan terakhir itu lebih penting daripada grafiknya. Jumlah bukan
            rasio: wilayah dengan lebih banyak orang, lebih banyak pelaporan
            dan lebih banyak patroli menghasilkan lebih banyak catatan tanpa
            harus lebih berbahaya. Tidak ada yang dibagi dengan populasi di
            sini, jadi ini menunjukkan di mana laporan dibuat, bukan di mana
            kamu paling mungkin jadi korban.
          </p>
        </ReadSection>

        <ReadSection number="02" title="Siapa yang muncul di dalamnya">
          <Chart
            src="victim-ages"
            alt="Histogram usia korban di seluruh dataset."
            caption="Sebaran usia korban."
          />
          <p>
            Usianya menumpuk kuat di usia dua puluhan dan tiga puluhan, lalu
            menipis di kedua sisi. Kelompok nol yang perlu diwaspadai: di data
            ini, usia yang tidak diketahui sering dicatat sebagai 0, bukan
            dibiarkan kosong, jadi batang paling kiri sebagian adalah data
            hilang yang menyamar jadi angka.
          </p>
          <Chart
            src="code-by-area"
            alt="Box plot sebaran kode kejahatan per wilayah."
            caption="Kode kejahatan per wilayah: sebarannya, bukan rata-ratanya."
          />
        </ReadSection>

        <ReadSection number="03" title="Harbor, blok demi blok">
          <p>
            Petanya adalah bagian yang layak disimpan. Disaring ke wilayah
            Harbor, dikelompokkan menurut koordinat persis, tiga puluh lokasi
            dengan laporan terbanyak, masing-masing pin dengan alamat dan
            jumlahnya.
          </p>
          <EmbedFrame
            lang="id"
            src="/work/crime/harbor-map.html"
            title="Tiga puluh lokasi kejahatan teratas di wilayah Harbor"
            caption="Tiga puluh pin, satu per lokasi, diurutkan menurut jumlah laporan. Disajikan dari situs ini. Label di dalam peta masih berbahasa Inggris."
          />
          <p>
            Mengelompokkan menurut lintang dan bujur persis adalah alat yang
            kasar. Satu alamat dianggap satu tempat, jadi lokasi besar yang
            dilaporkan di satu koordinat bisa mengalahkan jalan yang
            laporannya tersebar di beberapa titik. Pin-pinnya nyata; peringkat
            di antara mereka lebih lunak daripada kelihatannya.
          </p>
        </ReadSection>

        <ReadSection number="04" title="Bug yang sengaja dibiarkan">
          <p>
            Ada satu grafik dari percobaan aslinya yang layak disimpan justru
            karena rusak.
          </p>
          <Chart
            src="crime-location"
            alt="Scatter plot lokasi kejahatan: kumpulan padat di bujur -118, dan satu titik di 0,0 yang menarik sumbunya sampai melebar ke seluruh grafik."
            caption="Lokasi kejahatan, seperti yang diplot pertama kali."
          />
          <p>
            Los Angeles kira-kira ada di &minus;118&deg;. Sumbu di sini
            membentang sampai nol, karena sebagian baris tidak punya koordinat
            dan ekspornya menulisnya sebagai{" "}
            <span className="font-mono text-fg">0, 0</span> alih-alih
            membiarkannya kosong. Itu titik di Samudra Atlantik di lepas pantai
            Afrika Barat, yang oleh para analis disebut null island. Dua atau
            tiga titik seperti itu menarik bingkainya cukup lebar sampai
            seluruh kota menciut jadi noda kecil di pojok.
          </p>
          <p>
            Tidak ada yang menyaringnya, dan tidak ada apa pun di notebook yang
            menyadarinya. Langkah pembersihannya membuang baris yang tidak
            punya deskripsi tempat kejadian dan berhenti di situ. Ini bug kecil
            dengan pelajaran yang berguna: data hilang yang datang sebagai
            angka yang masuk akal jauh lebih berbahaya daripada data hilang
            yang datang sebagai kolom kosong, karena hanya salah satunya yang
            lolos dari pengecekan null.
          </p>
        </ReadSection>

        <ReadSection number="05" title="Apa ini sebenarnya">
          <p>
            Ini karya 2023 dan kelihatan: ia memuat, membersihkan dan membuat
            plot, lalu berhenti di situ. Tidak ada pertanyaan yang
            menggerakkannya, tidak ada pembagi, dan tidak ada yang bisa
            ditindaklanjuti siapa pun di akhirnya.
          </p>
          <p>
            Ia ada di situs ini karena jaraknya itulah intinya. Dua tahun
            kemudian,{" "}
            <Link href="/work/padel" className={linkish}>
              studi padel
            </Link>{" "}
            dimulai dari sebuah pertanyaan, menyebut titik butanya sendiri, dan
            ditutup dengan empat hal yang tidak bisa dijawabnya. Alatnya sama,
            pandas, folium, dataset publik. Disiplinnya yang berbeda.
          </p>
          <p>
            Notebook aslinya sudah tidak publik; notebook saya yang lain ada di{" "}
            <a
              href="https://www.kaggle.com/muhammadfauzy43/code"
              target="_blank"
              rel="noopener noreferrer"
              className={linkish}
            >
              Kaggle
            </a>
            .
          </p>
        </ReadSection>
        </Only>


        <MadeBoxBoth kind="study" />
        <ShareRow url={`${SITE}/work/crime-la`} title={TITLE} />
      </article>
    </ReadPage>
  );
}
