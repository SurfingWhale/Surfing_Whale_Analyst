"use client";
// app/components/salespal/SalesPalStory.tsx
//
// Two charts for sections 09 and 10 of /work/salespal, drawn from the
// repository's own record (see storyData.ts for where each number is from).
//
//   BuildTimeline  commits to main per week as bars, and each PRD as a dot
//                  above the week it was written. The 22nd dot, "Satu hari
//                  kerja", is the only one in colour: it is the first PRD
//                  that wrote down a whole working day.
//   TapDumbbell    taps per job before the one-day audit and after the
//                  rework. The intro row is drawn hollow and dashed because
//                  both its values are an estimate and a test limit.
//
// Drawn at the element's real width (useWidth) so the 11–12px labels stay
// 11–12px on a phone instead of shrinking with a viewBox.
import type { Lang } from "@/app/lib/ui-text";
import { INK } from "@/app/lib/reading/format";
import { scale, useWidth } from "@/app/components/reading/chartKit";
import { DAY_PRD, PRDS, TAPS, WEEKS } from "./storyData";

const DAY = 86_400_000;
const START = Date.parse(WEEKS[0][0]);
const weekOf = (iso: string) => Math.floor((Date.parse(iso) - START) / (7 * DAY));

const MONTHS: Record<Lang, string[]> = {
  id: ["Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"],
  en: ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
const MONTH_STARTS = ["2026-05-01", "2026-06-01", "2026-07-01", "2026-08-01", "2026-09-01", "2026-10-01", "2026-11-01", "2026-12-01"];

const T = {
  id: {
    title: "Kode datang bergelombang. PRD yang menulis satu hari kerja baru datang di urutan ke-22.",
    prd: "PRD",
    commits: "commit per minggu",
    first: "28 Apr: commit pertama",
    cut: "9 Okt: bagian 01–08 berhenti di sini",
    day: "PRD-022, 31 Okt",
    caption:
      "Batang abu-abu: commit ke main per minggu, 146 commit dari 28 April sampai 17 Desember 2026. Titik: satu PRD, di minggu file itu pertama masuk repositori. Sumber: riwayat git SurfingWhale/sales_pal, dihitung 19 Desember 2026.",
    aria: (n: number) =>
      `Grafik garis waktu. Commit per minggu dari 28 April sampai 17 Desember 2026, dengan puncak 22 commit di minggu 5 Oktober. Di atasnya ${n} titik PRD, kebanyakan ditulis antara 8 dan 31 Oktober. PRD-022, satu hari kerja, ditulis 31 Oktober.`,
  },
  en: {
    title: "The code came in waves. The PRD that wrote down a whole working day came 22nd.",
    prd: "PRD",
    commits: "commits a week",
    first: "28 Apr: first commit",
    cut: "9 Oct: sections 01–08 stop here",
    day: "PRD-022, 31 Oct",
    caption:
      "Grey bars: commits to main per week, 146 commits from 28 April to 17 December 2026. Dots: one PRD each, in the week the file first entered the repository. Source: the git history of SurfingWhale/sales_pal, counted on 19 December 2026.",
    aria: (n: number) =>
      `Timeline. Commits per week from 28 April to 17 December 2026, peaking at 22 in the week of 5 October. Above it, ${n} PRD dots, most written between 8 and 31 October. PRD-022, one working day, was written on 31 October.`,
  },
};

export function BuildTimeline({ lang }: { lang: Lang }) {
  const t = T[lang];
  const [wrap, width] = useWidth<HTMLDivElement>();
  const small = width < 480;
  const n = WEEKS.length;
  const left = 30;
  const right = 10;
  const x = scale(0, n, left, width - right);
  const bw = Math.max(3, (x(1) - x(0)) * 0.72);

  // PRD dots stack upward within their week.
  const stack = new Map<number, number>();
  const dots = PRDS.map(([d, num]) => {
    const w = weekOf(d);
    const k = stack.get(w) ?? 0;
    stack.set(w, k + 1);
    return { w, k, num };
  });
  const r = Math.max(2.6, Math.min(4.2, bw / 2.4));
  const step = r * 2 + 1.5;
  const maxStack = Math.max(...stack.values());
  const dotTop = 34;
  const dotBase = dotTop + maxStack * step;
  const barTop = dotBase + 22;
  const barH = small ? 120 : 150;
  const barBase = barTop + barH;
  const height = barBase + 30;
  const maxC = Math.max(...WEEKS.map((w) => w[1]));
  const y = scale(0, maxC, barBase, barTop);
  const cx = (w: number) => x(w) + (x(1) - x(0)) / 2;

  const cut = weekOf("2026-10-09");
  const dayDot = dots.find((d) => d.num === DAY_PRD)!;
  const dayY = dotBase - dayDot.k * step - r;

  return (
    <figure className="my-8" data-chart-figure>
      <h3 className="text-[16px] sm:text-[17px] font-medium leading-[1.35] text-fg text-balance mb-3">{t.title}</h3>
      <div ref={wrap} className="relative select-none">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={t.aria(PRDS.length)} className="block w-full h-auto overflow-visible">
          {/* y gridlines for the bars */}
          {[0, 10, 20].map((v) => (
            <g key={v}>
              <line x1={left} x2={width - right} y1={y(v)} y2={y(v)} stroke="var(--border)" strokeWidth={1} />
              <text x={left - 6} y={y(v) + 4} textAnchor="end" fontSize={11} className="fill-[var(--fg-muted)]">{v}</text>
            </g>
          ))}
          <text x={left} y={barTop - 8} fontSize={11} className="fill-[var(--fg-muted)]">{t.commits}</text>

          {/* 9 October: where the older sections stop */}
          <line x1={x(cut) + (x(1) - x(0)) * 0.62} x2={x(cut) + (x(1) - x(0)) * 0.62} y1={dotTop - 6} y2={barBase} stroke={INK.greyDark} strokeWidth={1} strokeDasharray="3 3" />

          {WEEKS.map(([d, c], i) =>
            c > 0 ? (
              <rect key={d} x={cx(i) - bw / 2} y={y(c)} width={bw} height={barBase - y(c)} rx={1} fill={INK.grey} />
            ) : null,
          )}

          {dots.map(({ w, k, num }) => (
            <circle
              key={num}
              cx={cx(w)}
              cy={dotBase - k * step - r}
              r={num === DAY_PRD ? r + 1.4 : r}
              fill={num === DAY_PRD ? INK.second : INK.point}
              stroke="var(--bg)"
              strokeWidth={1}
            />
          ))}
          <text x={left} y={dotBase - 2} fontSize={11} className="fill-[var(--fg-muted)]">{t.prd}</text>

          {/* labels */}
          <text x={cx(0) - bw / 2} y={dotTop - 18} fontSize={11} className="fill-[var(--fg-muted)]">{t.first}</text>
          <line x1={cx(0)} x2={cx(0)} y1={dotTop - 13} y2={y(WEEKS[0][1]) - 3} stroke={INK.greyDark} strokeWidth={1} />
          {!small && (
            <text x={x(cut) + (x(1) - x(0)) * 0.62 - 6} y={dotTop - 18} textAnchor="end" fontSize={11} className="fill-[var(--fg-muted)]">{t.cut}</text>
          )}
          <text x={cx(dayDot.w) + r + 6} y={dayY - 8} fontSize={12} fontWeight={600} paintOrder="stroke" stroke="var(--bg)" strokeWidth={3} style={{ fill: INK.second }} textAnchor={small ? "end" : "start"} dx={small ? -2 * r - 12 : 0}>
            {t.day}
          </text>

          {/* months */}
          {MONTH_STARTS.map((m, i) => {
            const w = (Date.parse(m) - START) / (7 * DAY);
            if (small && i % 2 === 1) return null;
            return (
              <text key={m} x={x(w)} y={barBase + 18} fontSize={11} textAnchor="middle" className="fill-[var(--fg-muted)]">{MONTHS[lang][i]}</text>
            );
          })}
        </svg>
      </div>
      {small && <p className="mt-1 font-mono text-[11px] text-fg-muted">┊ {t.cut}</p>}
      <figcaption className="mt-2 text-[11px] leading-[1.7] text-fg-muted">{t.caption}</figcaption>
    </figure>
  );
}

const D = {
  id: {
    title: "Dua pekerjaan jadi lebih pendek. Satu bertambah satu tap, dan sekarang mengecek data dobel.",
    before: "Audit 31 Okt",
    after: "Setelah dirombak",
    taps: "tap",
    caption:
      "Jumlah tap per pekerjaan, dihitung oleh tes otomatis yang menjalankan satu hari kerja di production build dengan akun simulasi 142 lead. Garis putus-putus: baris intro adalah perkiraan audit (16 tap untuk 5 lead, ditulis ±36 untuk 12) dan batas tes yang sekarang gagal di atas 27, bukan hitungan. Sumber: audit 31 Oktober dan PRD-022 SalesPal.",
  },
  en: {
    title: "Two jobs got shorter. One got a tap longer, and now checks for duplicates.",
    before: "Audit, 31 Oct",
    after: "After the rework",
    taps: "taps",
    caption:
      "Taps per job, counted by an automated test that runs one working day on a production build with a simulated account of 142 leads. Dashed: the intro row is the audit's estimate (16 taps for 5 leads, written as about 36 for 12) and the limit the test now fails above, 27, not a count. Source: SalesPal's 31 October audit and PRD-022.",
  },
};

export function TapDumbbell({ lang }: { lang: Lang }) {
  const t = D[lang];
  const [wrap, width] = useWidth<HTMLDivElement>();
  const left = 12;
  const right = 28;
  const x = scale(0, 40, left, width - right);
  const rowH = 70;
  const top = 26;
  const height = top + TAPS.length * rowH + 24;

  return (
    <figure className="my-8" data-chart-figure>
      <h3 className="text-[16px] sm:text-[17px] font-medium leading-[1.35] text-fg text-balance mb-3">{t.title}</h3>
      <div className="flex flex-wrap gap-x-5 gap-y-1 mb-2 text-[12px] text-fg-secondary">
        <span className="inline-flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: INK.grey }} />{t.before}</span>
        <span className="inline-flex items-center gap-1.5"><span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: INK.point }} />{t.after}</span>
      </div>
      <div ref={wrap} className="relative select-none">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} role="img" className="block w-full h-auto overflow-visible"
          aria-label={TAPS.map((r) => `${lang === "id" ? r.id : r.en}: ${r.before} → ${r.after}`).join("; ")}>
          {[0, 10, 20, 30, 40].map((v) => (
            <g key={v}>
              <line x1={x(v)} x2={x(v)} y1={top - 6} y2={height - 22} stroke="var(--border)" strokeWidth={1} />
              <text x={x(v)} y={height - 6} textAnchor="middle" fontSize={11} className="fill-[var(--fg-muted)]">{v}{v === 40 ? ` ${t.taps}` : ""}</text>
            </g>
          ))}
          {TAPS.map((row, i) => {
            const cy = top + i * rowH + 32;
            const a = x(row.before);
            const b = x(row.after);
            const dash = row.estimate ? "4 4" : undefined;
            return (
              <g key={row.en}>
                <text x={left} y={cy - 16} fontSize={12} fontWeight={500} className="fill-[var(--fg)]">{lang === "id" ? row.id : row.en}</text>
                <line x1={a} x2={b} y1={cy} y2={cy} stroke={INK.greyDark} strokeWidth={2} strokeDasharray={dash} />
                <circle cx={a} cy={cy} r={6} fill={row.estimate ? "var(--bg)" : INK.grey} stroke={INK.grey} strokeWidth={2} strokeDasharray={row.estimate ? "2 2" : undefined} />
                <circle cx={b} cy={cy} r={6} fill={row.estimate ? "var(--bg)" : INK.point} stroke={INK.point} strokeWidth={2} />
                <text x={a + (row.before > row.after ? 11 : -11)} y={cy + 4} fontSize={12} textAnchor={row.before > row.after ? "start" : "end"} className="fill-[var(--fg-muted)] tabular-nums">{row.estimate ? "±" : ""}{row.before}</text>
                <text x={b + (row.before > row.after ? -11 : 11)} y={cy + 4} fontSize={12} fontWeight={600} textAnchor={row.before > row.after ? "end" : "start"} style={{ fill: INK.point }} className="tabular-nums">{row.estimate ? "≤" : ""}{row.after}</text>
                <text x={left} y={cy + 24} fontSize={11} className="fill-[var(--fg-muted)]">{lang === "id" ? row.noteId : row.noteEn}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="mt-2 text-[11px] leading-[1.7] text-fg-muted">{t.caption}</figcaption>
    </figure>
  );
}
