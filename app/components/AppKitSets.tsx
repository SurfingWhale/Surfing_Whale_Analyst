// app/components/AppKitSets.tsx
//
// The three app showcases' drawing sets, one per case study. Each is the
// app's own artwork, exported from its source (see app/lib/appKits/).
import type { Lang } from "@/app/lib/ui-text";
import { AppKit, KitArt, KitGrid } from "@/app/components/AppKit";
import { SP_ICONS } from "@/app/lib/appKits/salespal";
import { FIN_LINE, FIN_OBJECTS, FIN_WHALE } from "@/app/lib/appKits/finance";
import { DALRS_LAYERS, DALRS_LOGO, DALRS_STEPS } from "@/app/lib/appKits/dalrs";
import { TYPES, typeSrc, type TypeId } from "@/app/components/salespal/geoLeads";

const T = <V,>(lang: Lang, en: V, id: V) => (lang === "en" ? en : id);

export function SalesPalKit({ lang }: { lang: Lang }) {
  const order: TypeId[] = ["lion", "owl", "dolphin", "rabbit"];
  return (
    <AppKit
      title={T(lang, "The drawings inside SalesPal", "Gambar-gambar di dalam SalesPal")}
      lede={T(
        lang,
        "Every lead gets one of four clay characters, a quick read of how that customer likes to be sold to. The icons around them are SalesPal's own line set, drawn on a 24-point grid.",
        "Tiap lead dapat satu dari empat karakter clay, tebakan cepat soal cara customer itu suka diajak jualan. Ikon di sekitarnya adalah set garis SalesPal sendiri, digambar di grid 24 titik."
      )}
      source={T(
        lang,
        "Characters and icons taken straight from the SalesPal source code, not screenshots. The clay art is the app's own.",
        "Karakter dan ikon diambil langsung dari kode sumber SalesPal, bukan tangkapan layar. Seni clay-nya milik aplikasi sendiri."
      )}
    >
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {order.map((k) => {
          const t = TYPES[k];
          return (
            <li key={k} className="kit-tile rounded-2xl bg-[var(--bg-subtle)] p-3">
              <span
                className="mx-auto block h-20 w-20 overflow-hidden rounded-full"
                style={{ background: `radial-gradient(circle at 50% 40%, ${t.color}55, ${t.color}10 70%)` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={typeSrc(k)} alt="" width={80} height={80} loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </span>
              <p className="mt-2 text-center text-[14px] font-medium text-fg">
                <span className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle" style={{ background: t.color }} />
                {t[lang]}
              </p>
              <p className="mt-1 text-center text-[12px] leading-[1.45] text-fg-muted">{t.tip[lang]}</p>
            </li>
          );
        })}
      </ul>
      <KitGrid icons={SP_ICONS} lang={lang} />
    </AppKit>
  );
}

export function FinanceKit({ lang }: { lang: Lang }) {
  return (
    <AppKit
      title={T(lang, "The app's own drawings", "Gambar-gambar milik aplikasinya")}
      lede={T(
        lang,
        "A surfing whale for the logo, small filled objects for each area of money, and a plain line set for the navigation. Same ocean palette throughout.",
        "Paus berselancar untuk logo, objek kecil berwarna untuk tiap area keuangan, dan set ikon garis untuk navigasi. Satu palet laut dari awal sampai akhir."
      )}
      source={T(
        lang,
        "Rendered from the dashboard's own icon components, so they stay sharp at any size. No screenshots.",
        "Digambar ulang dari komponen ikon dashboard-nya sendiri, jadi tetap tajam di ukuran berapa pun. Bukan tangkapan layar."
      )}
    >
      <style>{`
        .fin-whale { animation: finFloat 6s ease-in-out infinite; }
        @keyframes finFloat { 50% { transform: translateY(-6px) rotate(-2deg); } }
        @media (prefers-reduced-motion: reduce) { .fin-whale { animation: none; } }
      `}</style>
      <div className="grid gap-3 sm:grid-cols-[180px_1fr]">
        <div className="flex items-center justify-center rounded-2xl bg-[linear-gradient(160deg,#e9fbff,#f4ffe4)] p-4">
          <KitArt svg={FIN_WHALE} lang={lang} className="fin-whale h-32 w-32" label={T(lang, "The Surfing Whale logo", "Logo Surfing Whale")} />
        </div>
        <KitGrid icons={FIN_OBJECTS} lang={lang} tone="paper" size="lg" cols="grid-cols-3 sm:grid-cols-4" />
      </div>
      <div className="rounded-2xl bg-white p-3 shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06)]">
        <KitGrid icons={FIN_LINE} lang={lang} tone="paper" className="[&_.kit-tile]:shadow-none" />
      </div>
    </AppKit>
  );
}

export function DalrsKit({ lang }: { lang: Lang }) {
  return (
    <AppKit
      title={T(lang, "The drawings behind the four jobs", "Gambar di balik empat pekerjaan itu")}
      lede={T(
        lang,
        "DALRS draws its own world in isometric line: a box, a request ticket, a stamp, two hands, a rack. The amber is the packing tape. The stack on the right is the system in layers.",
        "DALRS menggambar dunianya sendiri dalam garis isometrik: kardus, tiket permintaan, stempel, dua tangan, rak. Warna amber-nya adalah lakban. Tumpukan di kanan adalah sistemnya dalam lapisan."
      )}
      source={T(
        lang,
        "Exported from the DALRS source code, with its own colours. No screenshots.",
        "Diekspor dari kode sumber DALRS, dengan warnanya sendiri. Bukan tangkapan layar."
      )}
    >
      <div className="dalrs-iso grid gap-3 rounded-2xl bg-white p-4 text-black shadow-[inset_0_0_0_1px_rgba(0,0,0,0.08)] sm:grid-cols-[1fr_200px]">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <KitArt svg={DALRS_LOGO} lang={lang} className="h-7 w-7" label="DALRS" />
            <span className="font-mono text-[12px] tracking-[0.12em]">DALRS</span>
          </div>
          <ol className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {DALRS_STEPS.map((s, i) => (
              <li key={s.key} className="kit-tile flex flex-col items-center gap-1 rounded-xl bg-[#f4f5f7] px-1 py-3 text-center">
                <KitArt svg={s.svg} lang={lang} className="h-16 w-16" />
                <span className="font-mono text-[10px] text-[#5b6068]">0{i + 1}</span>
                <span className="text-[12px] leading-[1.3]">{s.label[lang]}</span>
              </li>
            ))}
          </ol>
        </div>
        <KitArt svg={DALRS_LAYERS} lang={lang} className="mx-auto w-full max-w-[220px]" label={T(lang, "The DALRS system drawn as stacked layers", "Sistem DALRS digambar sebagai lapisan bertumpuk")} />
      </div>
    </AppKit>
  );
}
