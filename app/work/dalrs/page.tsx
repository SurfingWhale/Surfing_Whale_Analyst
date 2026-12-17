// app/work/dalrs/page.tsx
//
// DALRS, written up from three sources: the repository SurfingWhale/dalrs at
// a9a677e, its design artifact, and screenshots taken from the app running
// locally in demo mode (without VITE_FIREBASE_API_KEY it serves its own
// in-browser sample data, which is what these show — no real records).
//
// THE PAGE WAS WRITTEN IN INDONESIAN, and the English beside it is a careful
// hand translation, not a machine one. DALRS is an Indonesian product, so the
// Indonesian is the original and its terms stay where they are the subject:
// "BAST" is kept and explained once. Both versions are in the page and the
// language button shows one (see Lang.tsx). The automatic translator used to
// do this page and translated it only as far as the reader had scrolled, and
// moved inline code to the end of a sentence, so it is no longer used here.
//
// ONE NUMBER FROM THE BRIEF IS NOT HERE. It asked for "tap->frame ~40 ms".
// docs/native-audit.md lists K7 (tap to next frame) under "Not measured yet",
// and the standard's own target is p75 under 100 ms. Section 06 says that
// instead. A page whose argument is that the controls were measured cannot
// carry a measurement nobody took.
import type { Metadata } from "next";
import Link from "next/link";
import { CaseHeader } from "@/app/components/CaseHeader";
import { ReadBlock, ReadNav, ReadPage, ReadSection } from "@/app/components/Read";
import { DalrsReelPlayer } from "@/app/components/DalrsReelPlayer";
import { ShareRow } from "@/app/components/ShareRow";
import { MadeBoxBoth } from "@/app/components/reading/MadeBox";
import { Only } from "@/app/components/Lang";
import type { Lang } from "@/app/lib/ui-text";
import { JsonLd, articleGraph, breadcrumbs } from "@/app/lib/schema";
import { SITE } from "@/app/lib/site";
import "./dalrs.css";

const TITLE = "DALRS — Know who holds every item, at every moment.";
const DESCRIPTION =
  "An asset life-cycle and reconciliation system for warehouses and small offices: every item has one record and one holder, hand-overs go through approval and a signed hand-over record (BAST), and a monthly stock count flags every difference as an exception.";

export const metadata: Metadata = {
  alternates: { canonical: "/work/dalrs" },
  title: `${TITLE} — Surfing Whale`,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "article",
    locale: "en_GB",
    alternateLocale: ["id_ID"],
    images: [{ url: "/work/dalrs/og.png", width: 1200, height: 630, alt: TITLE }],
  },
  twitter: { card: "summary_large_image", images: ["/work/dalrs/og.png"] },
};

const linkish =
  "font-medium text-fg underline decoration-border-strong underline-offset-[3px] hover:decoration-[var(--accent-soft)] transition-colors duration-200";

// Intrinsic sizes, so nothing reflows as the figures arrive.
const SHOT: Record<string, [number, number]> = {
  "app-landing": [2560, 1520],
  "app-movements": [2560, 1240],
  "app-reconciliation": [2560, 1320],
  "app-dashboard": [2560, 1520],
  "app-movements-phone": [780, 1688],
  "app-dashboard-phone": [780, 1688],
};
const CAP: Record<string, number> = { "app-movements-phone": 300, "app-dashboard-phone": 300 };

function Shot({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [w, h] = SHOT[src] ?? [2560, 1400];
  const cap = CAP[src];
  return (
    <figure className="my-6" style={cap ? { maxWidth: cap } : undefined}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/work/dalrs/${src}.webp`}
        alt={alt}
        width={w}
        height={h}
        loading="lazy"
        className="w-full h-auto block bg-white border border-border rounded-lg"
      />
      <figcaption className="text-[11px] leading-[1.7] text-fg-muted mt-2">{caption}</figcaption>
    </figure>
  );
}

function Iso({ src, alt, caption, max }: { src: string; alt: string; caption: string; max?: number }) {
  return (
    <figure className="my-6" style={max ? { maxWidth: max } : undefined}>
      <div className="dalrs-quote">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/work/dalrs/${src}.svg`} alt={alt} className="w-full h-auto block" />
      </div>
      <figcaption className="text-[11px] leading-[1.7] text-fg-muted mt-2">{caption}</figcaption>
    </figure>
  );
}

function Rows({ head, rows }: { head: [string, string]; rows: [string, string][] }) {
  return (
    <div className="my-6 border-t border-border-strong">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 py-2 border-b border-border">
        {head.map((h) => (
          <span key={h} className="text-[11px] font-medium uppercase tracking-[0.14em] leading-[1.5] text-fg-label">{h}</span>
        ))}
      </div>
      {rows.map(([a, b]) => (
        <div key={a} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] gap-4 py-2 border-b border-border">
          <span className="leading-[1.8] text-fg">{a}</span>
          <span className="leading-[1.8] text-fg-body">{b}</span>
        </div>
      ))}
    </div>
  );
}

// Every figure is from docs/evaluation.md and the property test, at a9a677e.
const STATS: Record<Lang, [string, string][]> = {
  en: [
    ["20,455", "defects planted in 90 synthetic spreadsheets"],
    ["99.99%", "found, even when the data was 3× messier"],
    ["0.9 s", "to trace the full history of one item"],
    ["3,000", "random flows per test run, and not one custody leak"],
  ],
  id: [
    ["20.455", "cacat disisipkan ke 90 spreadsheet sintetis"],
    ["99,99%", "ditemukan, bahkan saat datanya 3× lebih berantakan"],
    ["0,9 dtk", "untuk menelusuri histori satu barang"],
    ["3.000", "alur acak per pengujian, tanpa satu pun custody bocor"],
  ],
};

const CHAIN: [string, string, boolean][] = [
  ["#41", "a3f9…", false],
  ["#42", "7c10…", false],
  ["#43", "e4d2…", true],
  ["#44", "91bb…", false],
];

const code = "font-mono text-[12px]";

/** The whole body, once per language. `t(en, id)` picks the words. */
function Body({ l }: { l: Lang }) {
  function t<T>(en: T, id: T): T {
    return l === "en" ? en : id;
  }
  return (
    <>
      <ReadBlock>
        <CaseHeader
          scale="display"
          lang={l}
          kicker={t("Product · Oct 2026", "Produk · Okt 2026")}
          title="DALRS"
          facts={t(["Product + build", "PWA · Indonesia", "2026"], ["Produk + build", "PWA · Indonesia", "2026"])}
          claim={t(
            "Know who holds every item, at every moment. Built for warehouses and small offices, where things change hands far more often than the records do.",
            "Tahu siapa memegang setiap barang, setiap saat — untuk gudang dan kantor kecil, di mana aset berpindah tangan jauh lebih sering daripada catatannya diperbarui."
          )}
          made={t(
            [
              { label: "Role", value: "Product, design and full-stack" },
              { label: "Stack", value: "React 19 + Vite PWA; a TypeScript domain package with Vitest and property tests; Firebase (Firestore in Jakarta, Google sign-in, Cloud Functions v2, security rules); Playwright on Chromium and WebKit iPhone; Three.js; Vercel; GitHub Actions" },
              { label: "Tested", value: "20,455 synthetic defects against an answer key; 3,000 random flows per property-based test; a native-quality audit on WebKit iPhone 12" },
              { label: "Sources", value: "The SurfingWhale/dalrs repository at commit a9a677e, and its docs/evaluation.md and docs/native-audit.md" },
            ],
            [
              { label: "Peran", value: "Produk, desain, dan full-stack" },
              { label: "Stack", value: "React 19 + Vite PWA; paket domain TypeScript dengan Vitest dan property test; Firebase — Firestore Jakarta, Auth Google, Cloud Functions v2, security rules; Playwright di Chromium dan WebKit iPhone; Three.js; Vercel; GitHub Actions" },
              { label: "Diuji", value: "20.455 cacat sintetis terhadap kunci jawaban; 3.000 alur acak per pengujian property-based; audit standar native di WebKit iPhone 12" },
              { label: "Sumber", value: "Repositori SurfingWhale/dalrs pada commit a9a677e, dan dokumen docs/evaluation.md serta docs/native-audit.md di dalamnya" },
            ]
          )}
        />
      </ReadBlock>

      <ReadBlock>
        <DalrsReelPlayer
          lang={l}
          poster="/work/dalrs/reel-poster.webp"
          posterSmall="/work/dalrs/reel-poster-960.webp"
          mp4="/work/dalrs/reel.mp4"
          seconds={30}
          label={t(
            "The DALRS film: an isometric warehouse that builds itself, a scanning gate, four hand-over steps, an audit chain that breaks, then the numbers that prove it.",
            "Film DALRS: gudang isometrik yang menyusun diri, gerbang scan, empat langkah serah terima, rantai audit yang putus, lalu angka buktinya."
          )}
        >
          {t(
            <>
              Thirty seconds, six scenes: the warehouse floor builds itself, a
              box passes through scan gate G-1, a hand-over runs through four
              steps with one point where the holder really changes, an audit
              chain breaks at exactly the row that was edited, and then the
              numbers. It is made with Remotion. The composition lives in{" "}
              <code className="font-mono text-[11px]">app/remotion/</code> and
              runs directly in React rather than as a video file, so it stays
              sharp at any width. There is no sound.
            </>,
            <>
              Tiga puluh detik, enam adegan: lantai gudang menyusun diri, satu
              kardus lewat gerbang scan G-1, empat langkah serah terima dengan
              satu titik di mana pemegang benar-benar berganti, rantai audit yang
              putus tepat di baris yang diubah, lalu angka buktinya. Dibuat dengan
              Remotion — komposisinya ada di{" "}
              <code className="font-mono text-[11px]">app/remotion/</code> dan
              berjalan langsung di React, bukan sebagai berkas video, jadi tetap
              tajam di lebar berapa pun. Tanpa suara.
            </>
          )}
        </DalrsReelPlayer>
      </ReadBlock>

      <ReadSection number="01" title={t("The data exists. What is missing is who holds it now.", "Datanya ada. Yang tidak ada: siapa yang memegangnya sekarang.")}>
        {t(
          <>
            <p>
              In warehouses and small offices, things change hands far more
              often than the records do. A colleague borrows a laptop. A scanner
              goes to another site. The stock-count tablet leaves with someone
              who resigned three weeks ago. The spreadsheet is still there, and
              it is still correct, for last month.
            </p>
            <p>
              What goes missing is not the name of the item. It is the item&rsquo;s
              position: who holds it, since when, and on whose say-so. With no
              proof of hand-over, nobody can be pointed to when an item cannot
              be found. All that is left is people trying to remember.
            </p>
          </>,
          <>
            <p>
              Di gudang dan kantor kecil, barang berpindah tangan jauh lebih sering
              daripada catatannya diperbarui. Laptop dipinjam rekan sebelah, scanner
              dibawa ke site lain, tablet stok opname ikut orang yang sudah resign
              tiga minggu lalu. Spreadsheet-nya masih ada, dan isinya masih benar —
              untuk keadaan bulan lalu.
            </p>
            <p>
              Yang hilang bukan nama barangnya. Yang hilang posisinya: siapa
              memegang, sejak kapan, atas dasar apa. Dan karena tidak ada bukti
              serah terima, tidak ada yang bisa ditunjuk ketika barangnya tidak
              ketemu — yang tersisa cuma saling ingat.
            </p>
          </>
        )}
        <Iso
          src="iso-warehouse"
          alt={t(
            "Isometric drawing of a warehouse: rack B-02 with boxes, a conveyor carrying a box, a pallet, and a hand scanner shining a yellow beam at a sticker that reads AST-000123.",
            "Gambar isometrik gudang: rak B-02 berisi kardus, konveyor dengan kardus di atasnya, palet, dan scanner tangan yang menembakkan sinar kuning ke stiker bertuliskan AST-000123."
          )}
          caption={t(
            "An isometric drawing from the app itself, generated from apps/web/src/iso.ts, the one projection behind every illustration in DALRS. The animation is frozen here on purpose; the moving version is in the film above.",
            "Gambar isometrik dari aplikasinya sendiri — dibangkitkan dari apps/web/src/iso.ts, satu proyeksi yang sama untuk semua ilustrasi di DALRS. Animasinya sengaja dibekukan di sini; yang bergerak ada di film di atas."
          )}
        />
      </ReadSection>

      <ReadSection number="02" title={t("Four jobs, and only one of them moves custody", "Empat hal, dan hanya satu yang memindahkan custody")}>
        <p>
          {t(
            "DALRS does four jobs. The order matters, because the order is exactly where it differs from an ordinary inventory list.",
            "DALRS mengerjakan empat hal. Urutannya penting, karena justru di urutan itulah sistem ini berbeda dari daftar inventaris biasa."
          )}
        </p>
        <Rows
          head={t(["Part", "What it does"], ["Bagian", "Yang dikerjakan"])}
          rows={t(
            [
              ["Registry", "Every item gets one asset ID. An exact duplicate serial is rejected. A near match (Z and 2, O and 0) is held for a physical check instead of being merged quietly."],
              ["Hand-over", "Request → approve → BAST → the holder changes. One point, once, with proof. A BAST is the signed hand-over record."],
              ["Audit trail", "Every event stores the hash of the event before it, written in the same transaction as the change."],
              ["Reconciliation", "Once a month every item is checked in person. Each difference becomes an exception, and the correction keeps the old value, who corrected it, and why."],
            ],
            [
              ["Registry", "Setiap barang dapat satu ID aset. Serial yang persis sama ditolak; yang mirip (Z dan 2, O dan 0) ditahan untuk dicek fisik, tidak diam-diam digabung."],
              ["Serah terima", "Ajukan → setujui → BAST → pemegang berganti. Satu titik, sekali, dengan bukti."],
              ["Jejak audit", "Setiap kejadian menyimpan hash kejadian sebelumnya, ditulis satu transaksi bersama perubahannya."],
              ["Rekonsiliasi", "Sebulan sekali semua barang dicek fisik. Yang beda jadi exception, dan koreksinya menyimpan nilai lama, siapa yang mengoreksi, dan alasannya."],
            ]
          )}
        />
        <p>
          {t(
            "The second job is the easiest to design wrong. The official holder does not change when the item is handed over, and it does not change when the request is approved. It changes when the receiver confirms with a valid BAST. Until then the item stays recorded with the old holder, even if it has physically moved.",
            "Yang paling mudah salah dirancang adalah yang kedua. Pemegang resmi tidak berganti saat barangnya diserahkan, dan tidak berganti saat permintaannya disetujui — tapi saat penerima mengonfirmasi dengan BAST yang valid. Sebelum titik itu, barangnya masih tercatat di tangan yang lama, sekalipun fisiknya sudah pindah."
          )}
        </p>
        <Shot
          src="app-movements"
          alt={t(
            "The Hand-over screen: a simulated role picker, a transfer request form with item, recipient and destination, then the list of requests and this session's audit trail.",
            "Layar Serah terima: pemilih peran simulasi, formulir ajuan perpindahan dengan barang, kepada, dan lokasi tujuan, lalu daftar permintaan dan jejak audit sesi ini."
          )}
          caption={t(
            "The hand-over screen, with sample data. The role picker at the top lets one person try the whole flow, and run it into the rules, for example by approving their own request.",
            "Layar serah terima, data contoh. Pemilih peran di atas ada supaya satu orang bisa mencoba seluruh alurnya — dan membenturkannya ke aturan, misalnya menyetujui permintaannya sendiri."
          )}
        />
      </ReadSection>

      <ReadSection number="03" title={t("The controls live in the database, not in the screen", "Kontrolnya ada di database, bukan di tampilan")}>
        <p>
          {t(
            <>
              A hidden button is not a permission. Every rule below is enforced
              in <code className={code}>firestore.rules</code> and in Cloud
              Functions, and each one has a test that fails if the control leaks.
            </>,
            <>
              Tombol yang disembunyikan bukan izin. Semua aturan di bawah ini
              ditegakkan di <code className={code}>firestore.rules</code> dan di
              Cloud Functions, dan masing-masing punya tes yang gagal kalau
              kontrolnya bocor.
            </>
          )}
        </p>
        <Rows
          head={t(["Control", "How it is enforced"], ["Kontrol", "Cara menegakkannya"])}
          rows={t(
            [
              ["Separation of duties", "Whoever asks cannot approve their own request, and an approver can only act in their own region"],
              ["Access by region", "Security rules limit reads by region. The Jakarta lead cannot see Bandung's items, not even through the API"],
              ["The client only reads", "The browser never writes to the database; every change goes through Cloud Functions"],
              ["Proof cannot be overwritten", "Storage rules allow a create only when resource == null, so a BAST or a photo cannot be replaced"],
            ],
            [
              ["Pemisahan tugas", "Pemohon tidak bisa menyetujui permintaannya sendiri, dan approver hanya bertindak di regionnya"],
              ["Akses per region", "Security rules membatasi baca per region — PIC Jakarta tidak melihat barang Bandung, bahkan lewat API"],
              ["Klien hanya membaca", "Browser tidak pernah menulis ke database; semua perubahan lewat Cloud Functions"],
              ["Bukti tidak bisa ditimpa", "Storage rules: allow create hanya kalau resource == null, jadi BAST dan foto tidak bisa diganti"],
            ]
          )}
        />
        <p>
          {t(
            <>
              The last one was found by a test, not by a review. In Firebase
              Storage, overwriting a file that already exists counts as a{" "}
              <code className={code}>create</code>, not an{" "}
              <code className={code}>update</code>. So a rule that looked right
              still let the proof be overwritten.
            </>,
            <>
              Yang terakhir itu ketemu lewat tes, bukan lewat review. Di Firebase
              Storage, menimpa berkas yang sudah ada dievaluasi sebagai{" "}
              <code className={code}>create</code>, bukan{" "}
              <code className={code}>update</code> — jadi aturan yang kelihatannya
              sudah benar tetap mengizinkan bukti ditimpa.
            </>
          )}
        </p>
        <Iso
          src="iso-layers"
          alt={t(
            "Three layers stacked isometrically: the web app on top, Cloud Functions in the middle, and a dark layer labelled Firestore · Jakarta at the bottom.",
            "Tiga lapisan bertumpuk secara isometrik: aplikasi web di atas, cloud functions di tengah, lalu lapisan gelap bertuliskan Firestore · Jakarta di bawah."
          )}
          caption={t(
            "Three layers, one job each. The dark bottom layer is the only one allowed to write.",
            "Tiga lapisan, satu tugas masing-masing. Lapisan paling bawah yang gelap itu satu-satunya yang boleh menulis."
          )}
          max={330}
        />
      </ReadSection>

      <ReadSection number="04" title={t("A chain that breaks at exactly the row that was changed", "Rantai yang putus tepat di baris yang diubah")}>
        <p>
          {t(
            "Every event (an item registered, a request approved, custody moved) stores the hash of the event before it. Editing an old row means its hash no longer matches the one the next row kept, so the chain breaks at that exact row, not at the end.",
            "Setiap kejadian — barang didaftarkan, permintaan disetujui, custody berpindah — menyimpan hash kejadian sebelumnya. Mengubah satu baris lama berarti hash-nya tidak lagi cocok dengan yang disimpan baris berikutnya, dan rantainya putus persis di baris itu, bukan di ujungnya."
          )}
        </p>
        <p>
          {t(
            "That does not stop anyone from changing the data. What it does is simpler and more useful: it makes the change impossible to hide.",
            "Itu tidak mencegah orang mengubah data. Yang dilakukannya lebih sederhana dan lebih berguna: membuat perubahan itu tidak bisa disembunyikan."
          )}
        </p>
        <div className="dalrs-quote my-6">
          <p className="lbl">{t("Audit trail", "Jejak audit")}</p>
          <div className="dalrs-mono mt-3 flex items-center gap-2 overflow-x-auto text-[12px]">
            {CHAIN.map(([n, h, broken], i) => (
              <div key={n} className="flex items-center gap-2">
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="block h-[2px] w-5 shrink-0"
                    style={
                      i >= 2
                        ? { borderTop: "2px dashed #000", opacity: 0.5 }
                        : { background: "#000" }
                    }
                  />
                )}
                <span
                  className="shrink-0 rounded-lg px-3 py-2"
                  style={{
                    border: `${broken ? 2 : 1}px solid #000`,
                    background: broken ? "rgba(0,0,0,.05)" : "#fff",
                  }}
                >
                  <b className="block font-semibold">{n}</b>
                  <span style={{ color: "#5b6068" }}>{h}</span>
                </span>
              </div>
            ))}
          </div>
          <p className="lbl mt-3">{t("#43 edited · the chain breaks here", "#43 diubah · rantai putus di sini")}</p>
        </div>
      </ReadSection>

      <ReadSection number="05" title={t("Scored against an answer key, not against taste", "Diukur terhadap kunci jawaban, bukan terhadap selera")}>
        <p>
          {t(
            <>
              The real question is not &ldquo;does it look right&rdquo; but
              &ldquo;does the reconciliation find what is actually wrong&rdquo;.
              So the system was tested against synthetic legacy spreadsheets. A
              generator planted serial typos, duplicate rows, ghost assets,
              unregistered devices, stale holders, wrong locations, changed
              conditions and missing BASTs, and wrote each one down in an answer
              key. The detector never saw that key.
            </>,
            <>
              Pertanyaan yang sebenarnya bukan &ldquo;apakah tampilannya
              benar&rdquo;, tapi &ldquo;apakah rekonsiliasinya menemukan yang
              memang salah&rdquo;. Jadi sistemnya diadu dengan spreadsheet warisan
              sintetis: generator menyisipkan typo serial, baris duplikat, aset
              hantu, perangkat tak terdaftar, pemegang basi, lokasi salah, kondisi
              yang berubah, dan BAST yang hilang — lalu mencatat setiap satu
              sebagai kunci jawaban. Detektornya tidak pernah melihat kunci itu.
            </>
          )}
        </p>
        <div className="dalrs-stats my-6">
          {STATS[l].map(([v, lbl]) => (
            <div key={lbl} className="dalrs-stat">
              <b>{v}</b>
              <span>{lbl}</span>
            </div>
          ))}
        </div>
        <p>
          {t(
            <>
              At the normal defect rate, every type was found 100% of the time,
              in both precision and recall. With the rate tripled, the figure
              fell to 99.99%: one miss out of 9,867, and even that one was still
              reported, only under the wrong label. The item had two defects at
              once (a transposed typo <em>and</em> a duplicate that lost a
              character), so its two rows were two edits apart and showed up as
              a ghost asset instead of a duplicate.
            </>,
            <>
              Pada tingkat cacat normal, semua jenis ketemu 100% — presisi dan
              recall. Saat tingkatnya dinaikkan 3×, angkanya turun jadi 99,99%:
              satu luput dari 9.867, dan luputnya pun masih dilaporkan, hanya
              dengan label yang salah. Barang itu kena dua cacat sekaligus (typo
              transposisi <em>dan</em> duplikat yang kehilangan satu karakter),
              jadi kedua barisnya berjarak dua edit dan muncul sebagai aset hantu,
              bukan sebagai duplikat.
            </>
          )}
        </p>
        <p>
          {t(
            <>
              These numbers are{" "}
              <strong className="font-medium text-fg">in-sample</strong>, and the
              evaluation document says so before it gives the results. The
              detector was built against the same generator, so what it proves
              is &ldquo;it handles every defect as modelled&rdquo;, not &ldquo;it
              will score 100% on real data&rdquo;. The next test that would mean
              something is a dataset made by someone else, scored once with no
              tuning.
            </>,
            <>
              Angka-angka ini{" "}
              <strong className="font-medium text-fg">in-sample</strong>, dan
              dokumen evaluasinya menulis itu lebih dulu sebelum menulis hasilnya.
              Detektornya dikembangkan terhadap generator yang sama, jadi yang
              dibuktikan adalah &ldquo;menangani setiap cacat sebagaimana
              dimodelkan&rdquo;, bukan &ldquo;akan dapat 100% di data
              sungguhan&rdquo;. Uji berikutnya yang benar-benar berarti adalah
              dataset yang dibuat orang lain, dinilai sekali tanpa penyetelan.
            </>
          )}
        </p>
        <p>
          {t(
            <>
              The evaluation also changed the system, not just scored it. On the
              first run, precision for <code className={code}>staleHolder</code>{" "}
              was only about 30%. The flags turned out to be right and the answer
              key was short: items still held by people who had resigned were
              flagged but missing from the key. They became a defect type of
              their own. The property test had also passed even though not one
              of its 2,000 random runs completed a single transfer. The generator
              was reweighted, and an assertion now fails if that coverage drops
              below 10%.
            </>,
            <>
              Evaluasi itu juga yang mengubah sistemnya, bukan sekadar menilainya.
              Pada run pertama presisi{" "}
              <code className={code}>staleHolder</code> cuma sekitar 30% — dan
              ternyata flag-nya benar, kunci jawabannya yang kurang: barang yang
              masih dipegang orang yang sudah resign ditandai, tapi tidak ada di
              kunci. Dipisah jadi jenis cacat tersendiri. Property test-nya pun
              sempat lulus padahal dari 2.000 run acak tidak satu pun benar-benar
              menyelesaikan satu perpindahan; generatornya dibobot ulang, dan
              sekarang ada assertion yang gagal kalau cakupannya turun di bawah
              10%.
            </>
          )}
        </p>
        <Shot
          src="app-reconciliation"
          alt={t(
            "The monthly Reconciliation screen with an open period: the items to check in each region, and where a difference is recorded as an exception.",
            "Layar Rekonsiliasi bulanan dengan periode terbuka: daftar barang per region untuk dicek, dan tempat perbedaan dicatat sebagai exception."
          )}
          caption={t(
            "Monthly reconciliation, with sample data. Every item is checked once per period; a difference is never deleted, it is declared as an exception.",
            "Rekonsiliasi bulanan, data contoh. Setiap barang dicek sekali per periode; perbedaannya tidak dihapus, melainkan dideklarasikan sebagai exception."
          )}
        />
      </ReadSection>

      <ReadSection number="06" title={t("A native standard, measured on a real device", "Standar native, diukur di perangkat sungguhan")}>
        <p>
          {t(
            <>
              Every screen and every step of the hand-over flow is audited
              automatically by{" "}
              <code className={code}>apps/web/e2e/native.spec.ts</code>, not
              eyeballed. It runs on a phone-profile Chromium locally and on{" "}
              <strong className="font-medium text-fg">WebKit iPhone 12</strong>{" "}
              in CI.
            </>,
            <>
              Semua layar dan setiap langkah alur serah terima diaudit otomatis
              oleh{" "}
              <code className={code}>apps/web/e2e/native.spec.ts</code>,
              bukan dilihat sekilas. Jalan di Chromium profil ponsel secara lokal,
              dan di{" "}
              <strong className="font-medium text-fg">WebKit iPhone 12</strong> di
              CI.
            </>
          )}
        </p>
        <Rows
          head={t(["Criterion", "Result"], ["Kriteria", "Hasil"])}
          rows={t(
            [
              ["Touch targets ≥ 44px", "Every visible control, after every step"],
              ["Fields ≥ 16px", "Every input, select and textarea"],
              ["No sideways scrolling", "At phone width, and again at 320px"],
              ["WCAG 2 AA", "axe, zero serious or critical findings"],
              ["First run", "Nav 21px, buttons 38–39px, fields 13–14px, an unlabelled file input, a table the keyboard could not reach"],
              ["Second run", "0 findings across 6 pages and 6 steps"],
            ],
            [
              ["Target sentuh ≥ 44px", "Setiap kontrol terlihat, setelah setiap langkah"],
              ["Field ≥ 16px", "Setiap input, select, dan textarea"],
              ["Tanpa geser samping", "Di lebar ponsel dan lagi di 320px"],
              ["WCAG 2 AA", "axe, nol temuan serious atau critical"],
              ["Run pertama", "Nav 21px, tombol 38–39px, field 13–14px, file input tanpa label, tabel tak terjangkau keyboard"],
              ["Run kedua", "0 temuan, di 6 halaman dan 6 langkah"],
            ]
          )}
        />
        <p>
          {t(
            <>
              One number is <em>not</em> on this page: tap&nbsp;→&nbsp;frame. The
              standard does have that criterion (K7, a p75 target under 100 ms),
              but the audit document files it under{" "}
              <em>&ldquo;Not measured yet&rdquo;</em>, along with K8
              (production-sized data), K9 (motion review) and K10 (field data). A
              page whose whole argument is &ldquo;this was measured&rdquo; cannot
              carry a number nobody measured.
            </>,
            <>
              Satu hal yang <em>tidak</em> ada di halaman ini: angka
              tap&nbsp;→&nbsp;frame. Standarnya memang punya kriteria itu (K7,
              target p75 di bawah 100 ms), tapi dokumen auditnya menaruhnya di
              bawah judul <em>&ldquo;Not measured yet&rdquo;</em> — bersama K8
              (data sebesar produksi), K9 (review motion), dan K10 (data lapangan).
              Halaman yang seluruh argumennya adalah &ldquo;ini diukur&rdquo; tidak
              boleh memuat angka yang belum diukur.
            </>
          )}
        </p>
        <div className="flex flex-wrap gap-4 my-6">
          <Shot
            src="app-movements-phone"
            alt={t(
              "The hand-over screen at 390px wide: the request form stacks downward with touch-sized fields and buttons.",
              "Layar serah terima di lebar 390px: formulir ajuan menumpuk ke bawah dengan field dan tombol berukuran sentuh."
            )}
            caption={t("390px, the most common width.", "390px — lebar yang paling sering dipakai.")}
          />
          <Shot
            src="app-dashboard-phone"
            alt={t(
              "The dashboard at 390px wide: summary figures, a bar per region, and a table of items that scrolls sideways.",
              "Dashboard di lebar 390px: angka ringkasan, batang per region, dan tabel barang yang bisa digeser."
            )}
            caption={t("The dashboard at the same width.", "Dashboard di lebar yang sama.")}
          />
        </div>
      </ReadSection>

      <ReadSection number="07" title={t("Design exploration", "Eksplorasi desain")}>
        <p>
          {t(
            <>
              The look was settled first, as one exploration page: white, black
              ink, and a single amber accent,{" "}
              <span className="dalrs-mono text-[12px]">#F5A623</span>, used the
              way packing tape is used on a box: as a marker, never as a
              background. The headings are in Archivo stretched wide
              (font-stretch 115–120%, like warehouse stencil letters), and every
              label and number is in IBM Plex Mono.
            </>,
            <>
              Tampilannya ditetapkan lebih dulu sebagai satu halaman eksplorasi:
              putih, tinta hitam, dan satu aksen amber{" "}
              <span className="dalrs-mono text-[12px]">#F5A623</span> yang dipakai
              seperti lakban di kardus — penanda, bukan latar. Hurufnya Archivo
              yang dilebarkan (font-stretch 115–120%, seperti huruf stensil di
              gudang) untuk judul, dan IBM Plex Mono untuk setiap label dan angka.
            </>
          )}
        </p>
        <p>
          {t(
            <>
              One rule is easy to break: the amber{" "}
              <strong className="font-medium text-fg">never sits behind text</strong>.
              Against white its contrast ratio is about 1.9:1, far below any
              threshold, so on this page and in the film it only appears as
              lines, dots and the scanner&rsquo;s beam.
            </>,
            <>
              Satu aturan yang mudah dilanggar: amber itu{" "}
              <strong className="font-medium text-fg">tidak pernah jadi alas teks</strong>.
              Terhadap putih rasionya sekitar 1,9:1, jauh di bawah ambang mana pun,
              jadi di halaman ini dan di filmnya ia hanya muncul sebagai garis,
              titik, dan sinar scanner.
            </>
          )}
        </p>
        <div className="my-6 flex flex-wrap items-center gap-4">
          {["box", "ticket", "stamp", "handover", "rack"].map((k) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={k}
              src={`/work/dalrs/iso-${k}.svg`}
              alt={t(`Isometric icon: ${k}`, `Ikon isometrik: ${k}`)}
              width={56}
              height={56}
              className="h-14 w-auto"
            />
          ))}
        </div>
        <p>
          {t(
            <>
              The five step icons above, the warehouse drawing in section 01 and
              the stack of layers in section 03 all come out of one module,{" "}
              <code className={code}>apps/web/src/iso.ts</code>, a single
              isometric projection for the whole product. The SVG files on this
              page were regenerated from that module, not redrawn.
            </>,
            <>
              Lima ikon langkah di atas, gambar gudang di bagian 01, dan tumpukan
              lapisan di bagian 03 semuanya keluar dari satu modul yang sama —{" "}
              <code className={code}>apps/web/src/iso.ts</code>, satu proyeksi
              isometrik untuk seluruh produk. Berkas SVG di halaman ini
              dibangkitkan ulang dari modul itu, bukan digambar ulang.
            </>
          )}
        </p>
        <p>
          <a
            href="https://claude.ai/artifact/JxUGSuojj5LCVwVaLLm93Q"
            target="_blank"
            rel="noopener noreferrer"
            className={linkish}
          >
            {t("See the design artifact", "Lihat artifact desain")}
          </a>{" "}
          {t(
            "— the exploration page itself. It needs access; if it does not open, this section quotes what is in it.",
            "— halaman eksplorasinya. Butuh akses; kalau tidak terbuka, isinya dikutip di bagian ini."
          )}
        </p>
      </ReadSection>

      <ReadSection number="08" title={t("See it yourself", "Lihat sendiri")}>
        <p>
          <a href="https://dalrs.vercel.app" target="_blank" rel="noopener noreferrer" className={linkish}>
            {t("The app", "Aplikasinya")}
          </a>{" "}
          ·{" "}
          <a href="https://dalrs.vercel.app/demo" target="_blank" rel="noopener noreferrer" className={linkish}>
            {t("The flow demo", "Demo alurnya")}
          </a>{" "}
          ·{" "}
          <a href="https://github.com/SurfingWhale/DALRs" target="_blank" rel="noopener noreferrer" className={linkish}>
            {t("Source code", "Kode sumber")}
          </a>{" "}
          ·{" "}
          <a
            href="https://github.com/SurfingWhale/DALRs/blob/main/docs/evaluation.md"
            target="_blank"
            rel="noopener noreferrer"
            className={linkish}
          >
            {t("The evaluation document", "Dokumen evaluasinya")}
          </a>
        </p>
        <Shot
          src="app-dashboard"
          alt={t(
            "The DALRS dashboard: 36 items, 31 held, 2 in the warehouse, 7 needing attention; a bar for each of Jakarta, Bandung and Surabaya; then a table of every item with its holder, condition and status.",
            "Dashboard DALRS: 36 barang, 31 dipegang, 2 di gudang, 7 perlu perhatian; batang per region untuk Jakarta, Bandung, dan Surabaya; lalu tabel seluruh barang dengan pemegang, kondisi, dan statusnya."
          )}
          caption={t(
            "The dashboard, with sample data. Every number above the table is counted from the same rows, not stored separately.",
            "Dashboard, data contoh. Setiap angka di atas tabel adalah hitungan dari baris yang sama — bukan nilai yang disimpan terpisah."
          )}
        />
        <p className="text-[11px] leading-[1.7] text-fg-muted">
          {t(
            "Every screenshot on this page was taken from the app running locally with its built-in sample data. Without Firebase credentials, DALRS runs in a demo mode inside the browser, so no real records appear here.",
            "Semua tangkapan layar di halaman ini diambil dari aplikasinya yang dijalankan lokal dengan data contoh bawaannya. Tanpa kredensial Firebase, DALRS memang berjalan dalam mode demo di browser — jadi tidak ada data sungguhan yang muncul di sini."
          )}
        </p>
      </ReadSection>

      <ReadSection number="09" title={t("Related", "Terkait")}>
        <p>
          {t(
            <>
              The other thing on this site built from a question rather than a
              dataset is{" "}
              <Link href="/work/salespal" className={linkish}>SalesPal</Link>.
              Both are about recording what already happened, one in a warehouse
              and one in a chat.
            </>,
            <>
              Hal lain di situs ini yang dibangun dari pertanyaan, bukan dari
              dataset, adalah{" "}
              <Link href="/work/salespal" className={linkish}>SalesPal</Link>{" "}
              — sama-sama soal mencatat yang sudah terjadi, satu di gudang dan satu
              di ruang chat.
            </>
          )}
        </p>
      </ReadSection>
    </>
  );
}

export default function DalrsPage() {
  return (
    <ReadPage>
      <JsonLd data={articleGraph({ headline: TITLE, description: DESCRIPTION, url: `${SITE}/work/dalrs`, inLanguage: "en-GB" })} />
      <JsonLd data={breadcrumbs([{ name: "Work", path: "/" }, { name: "DALRS", path: "/work/dalrs" }])} />

      <ReadNav share={{ url: `${SITE}/work/dalrs`, title: TITLE }} />

      <article className="py-16 dalrs">
        {/* Both languages are in the page; the language button shows one. */}
        <Only lang="en">
          <Body l="en" />
        </Only>
        <Only lang="id">
          <Body l="id" />
        </Only>

        <MadeBoxBoth kind="app" />
        <ShareRow url={`${SITE}/work/dalrs`} title={TITLE} />
      </article>
    </ReadPage>
  );
}
