// app/components/salespal/storyData.ts
//
// The numbers behind sections 09–11 of /work/salespal, every one read from
// the SalesPal repository (SurfingWhale/sales_pal) on 17 December 2026:
//
//   WEEKS  `git log --format=%ad --date=short` on main, counted per Monday
//          week. 146 commits from 28 April to 17 December 2026. Most pull
//          requests were squash-merged, so a commit is close to a merged
//          change, but a few early ones are plain commits and merge commits.
//   PRDS   the first commit that added each file in docs/prd/ (--diff-filter=A).
//   TAPS   docs/qa-reviews/2026-10-31-audit-satu-hari-kerja.md (before) and
//          PRD-022 §8–9 (after). The intro row is the one estimate here: the
//          audit measured 16 taps for 5 leads and wrote "12 orang ±36 tap";
//          the after value is the limit the `sehari kerja` test now fails
//          above, not a measured count.

/** Commits to main per week, the week starting on the Monday given. */
export const WEEKS: [string, number][] = [
  ["2026-04-27", 8], ["2026-05-04", 0], ["2026-05-11", 0], ["2026-05-18", 0],
  ["2026-05-25", 0], ["2026-06-01", 0], ["2026-06-08", 0], ["2026-06-15", 0],
  ["2026-06-22", 11], ["2026-06-29", 0], ["2026-07-06", 0], ["2026-07-13", 0],
  ["2026-07-20", 0], ["2026-07-27", 2], ["2026-08-03", 17], ["2026-08-10", 0],
  ["2026-08-17", 0], ["2026-08-24", 0], ["2026-08-31", 0], ["2026-09-07", 0],
  ["2026-09-14", 4], ["2026-09-21", 14], ["2026-09-28", 1], ["2026-10-05", 22],
  ["2026-10-12", 14], ["2026-10-19", 21], ["2026-10-26", 19], ["2026-11-02", 10],
  ["2026-11-09", 1], ["2026-11-16", 0], ["2026-11-23", 0], ["2026-11-30", 1],
  ["2026-12-07", 0], ["2026-12-14", 1],
];

/** Each PRD by the day it first entered the repository. */
export const PRDS: [string, number][] = [
  ["2026-08-01", 1], ["2026-09-19", 2], ["2026-09-26", 3], ["2026-09-26", 4],
  ["2026-10-08", 5], ["2026-10-08", 6], ["2026-10-08", 7], ["2026-10-09", 8],
  ["2026-10-10", 9], ["2026-10-16", 10], ["2026-10-22", 11], ["2026-10-22", 12],
  ["2026-10-22", 13], ["2026-10-22", 14], ["2026-10-23", 15], ["2026-10-23", 16],
  ["2026-10-23", 17], ["2026-10-23", 18], ["2026-10-30", 19], ["2026-10-30", 20],
  ["2026-10-30", 21], ["2026-10-31", 22], ["2026-11-05", 23], ["2026-11-05", 24],
  ["2026-11-05", 25], ["2026-11-06", 26],
];

/** The PRD that wrote one working day down: "Satu hari kerja". */
export const DAY_PRD = 22;

export interface TapRow {
  id: string;
  en: string;
  before: number;
  after: number;
  /** True where a value is an estimate or a test limit rather than a count. */
  estimate?: boolean;
  noteId: string;
  noteEn: string;
}

export const TAPS: TapRow[] = [
  {
    id: "Simpan 20 bisnis dari Cari di Maps",
    en: "Save 20 businesses from the Maps search",
    before: 15,
    after: 6,
    noteId: "Ada Pilih semua yang belum ada",
    noteEn: "A Select-all for the ones not yet saved",
  },
  {
    id: "Impor 20 baris dari Excel",
    en: "Import 20 rows from Excel",
    before: 5,
    after: 6,
    noteId: "Satu tap lebih, tapi sekarang dengan cek dobel",
    noteEn: "One tap more, now with a duplicate check",
  },
  {
    id: "Kirim intro ke 12 lead",
    en: "Send an intro to 12 leads",
    before: 36,
    after: 27,
    estimate: true,
    noteId: "Perkiraan audit, lalu batas tes",
    noteEn: "The audit's estimate, then the test's limit",
  },
];
