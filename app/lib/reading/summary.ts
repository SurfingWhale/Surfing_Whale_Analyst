// app/lib/reading/summary.ts
// What the summary box and the section menu say for a study that has no
// summary written for it: the reading time from its word count, and its key
// points from its section titles. The writing rules (guides/aturan-menulis-
// studi.md) ask for section titles that state the finding, so the first few
// that do are the study's points. Titles that only name a part of the page
// ("The question", "Method, sources and limits") are left out.
import type { Block } from "../writing";
import type { Lang } from "../ui-text";

/** Words a minute. Slower than skimming: these pages are read with charts. */
const WPM = 200;

export function readingMinutes(blocks: Block[]): number {
  const words = blocks.reduce((n, b) => {
    if (b.kind === "divider" || b.kind === "embed" || b.kind === "table") return n;
    const text = b.kind === "image" ? b.caption ?? "" : b.text;
    return n + (text.trim().match(/\S+/g)?.length ?? 0);
  }, 0);
  // Each chart takes a moment to look at.
  const charts = blocks.filter((b) => b.kind === "image").length;
  return Math.max(1, Math.round(words / WPM + charts * 0.2));
}

const NOT_A_POINT =
  /method|sources?|limits?|metode|sumber|batas|keterbatasan|what the data|yang tidak bisa|tidak bisa ditunjukkan|what i take|what i would|sikap saya|penutup|the question|pertanyaan|argumen tandingan|counter|catatan/i;

/** Up to three section titles that state a finding. */
export function keyPoints(titles: string[]): string[] {
  return titles
    .filter((t) => t.trim().split(/\s+/).length >= 4 && !NOT_A_POINT.test(t))
    .slice(0, 3);
}

export const READING_WORDS: Record<Lang, {
  summary: string; minutes: (n: number) => string; jump: string; sections: string;
  related: string; progress: string; close: string; section: string;
  sure: string; solid: string; careful: string; hunch: string; test: string;
  data: string; notes: string; back: string; dataset: string; decisions: string; code: string;
}> = {
  id: {
    summary: "Ringkasnya",
    minutes: (n) => `${n} menit baca`,
    jump: "Lompat ke bagian",
    sections: "Bagian",
    related: "Studi lain yang mungkin kamu suka",
    progress: "Kemajuan membaca",
    close: "Tutup",
    section: "Bagian",
    sure: "Seberapa yakin saya",
    solid: "Bisa dipegang",
    careful: "Baca dengan hati-hati",
    hunch: "Masih dugaan",
    test: "Cara membuktikan saya salah",
    data: "Data",
    notes: "Catatan",
    back: "Kembali ke teks",
    dataset: "Data yang dipakai",
    decisions: "Pilihan yang saya buat",
    code: "Lihat data dan kodenya",
  },
  en: {
    summary: "In short",
    minutes: (n) => `${n} min read`,
    jump: "Jump to a section",
    sections: "Sections",
    related: "More studies you might like",
    progress: "Reading progress",
    close: "Close",
    section: "Section",
    sure: "How sure I am",
    solid: "Safe to lean on",
    careful: "Read with care",
    hunch: "Still a hunch",
    test: "How to prove me wrong",
    data: "Data",
    notes: "Notes",
    back: "Back to the text",
    dataset: "The data",
    decisions: "Choices I made",
    code: "View data and code",
  },
};

/** The claim's first sentence, for the summary box when no claim was
 *  written for it (PRD L5: one sentence, the data, the reading time). */
export function firstSentence(t: string): string {
  const s = t.trim().split(/(?<=[.!?])\s+/)[0] ?? "";
  return s.length > 240 ? `${s.slice(0, 239).trimEnd()}…` : s;
}

/** The "Data" (or "Sumber"/"Source") row of a study's made list. */
export function datasetOf(made: { label: string; value: string }[]): string {
  const row = made.find((m) => /^(data|dataset|sumber data|source|sources|sumber)$/i.test(m.label.trim()));
  return row?.value.trim() ?? "";
}
