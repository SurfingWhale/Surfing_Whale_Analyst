# Barang rusak lebih sering bisa hidup lagi dari yang kita kira

- Site folder: `public/work/servis-barang/` · Slug: `barang-rusak-lebih-sering-bisa-hidup-lagi-dari-yang-kita-kira`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/repair_charts.py` (all four charts)
- Note written: 2026-12-17

## The question

"Just buy a new one" rests on a belief that broken things, especially electronics, are past saving. The study asks how often volunteer repairers actually fix what people bring, and, when they fail, whether the item was truly dead or the repair was blocked by parts, diagnosis or a case that will not open.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Repair Monitor (Repair Café data), via TidyTuesday | `repairs.csv` (178,749 rows: date, café, country, category, brand, estimated production year, outcome) and `repairs_text.csv` (same ids: defect, failure reason, notes) | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-04-07 (original: https://dashboard.repairmonitor.org/?language=en) | No licence stated in the TidyTuesday readme; the Repair Monitor dashboard did not render as text, so its terms could not be read. TidyTuesday repo CC0 | Repairs 4 Apr 2015 to 7 Aug 2026; TidyTuesday week of 7 Apr 2026 | 2026-12-17: TidyTuesday CSVs downloaded, match the script's input. Dashboard reachable but not readable without a browser |
| S2 | Repair Café International, "About" page | Founding date, founder, number of cafés | https://www.repaircafe.org/en/about/ | Organisation web page | read 2026-12-17 | 2026-12-17: reachable; first Repair Café in Amsterdam on 18 Oct 2009, initiated by Martine Postma; says "thousands of Repair Cafés worldwide", no 2,500 figure |

Note: the file's latest repair date (7 Aug 2026) is later than the TidyTuesday week (7 Apr 2026), so the file was likely updated after the week was first published. The counts in the current file match the article.

## Claims and where they come from

Recomputed from the TidyTuesday CSVs on 2026-12-17.

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 178.746 repair attempts with a recorded outcome, April 2015 to August 2026; three entries with blank or unclear status dropped | 178,749 rows; 2 blank and 1 "ja" dropped = 178,746; 4 Apr 2015 to 7 Aug 2026 | S1 | `studies/fifty-articles/repair_charts.py` (filter at top) | recomputed |
| C2 | 63% fixed, 13% partly fixed; three in four go home better, one in four fails | 63.1%, 12.8%; 24.1% failed | S1 | `studies/fifty-articles/repair_charts.py`, chart `kategori` | recomputed |
| C3 | About half from the Netherlands, then the UK and France | NL 50.8%, GB 21.1%, FR 11.0% | S1 | not in the script | recomputed |
| C4 | Fixed share by category: textiles 92%, hand tools 90%, jewellery 83%, bicycles 82%; electric household 55%, electric tools 54%, computers and phones 46%, TV/display/audio 46% | 92.3, 90.0, 82.9, 81.7; 55.3, 54.0, 46.4, 45.8 | S1 | `studies/fifty-articles/repair_charts.py`, chart `kategori` | recomputed |
| C5 | Electric household appliances are the largest group, 71 thousand attempts | 70,983 | S1 | `studies/fifty-articles/repair_charts.py`, chart `kategori` | recomputed |
| C6 | 26.270 failures with a recorded reason | 26,270 after the script's join (26,256 if duplicate ids are dropped first) | S1 | `studies/fifty-articles/repair_charts.py`, chart `alasan-gagal` | recomputed |
| C7 | Of 100 failures: 33 truly broken or worn out, 34 parts, 14 fault not found, 9 cannot open, 10 time, tools or info | 33.6, 34.0, 13.8, 8.7, 9.9 (the chart rounds to whole squares and takes one off the largest to make 100) | S1 | `studies/fifty-articles/repair_charts.py`, chart `alasan-gagal` | recomputed |
| C8 | Parts are the biggest reason for electric tools (40%) and electric household (38%) | 40 and 38 | S1 | `studies/fifty-articles/repair_charts.py`, chart `alasan-kategori` | recomputed |
| C9 | Fault not found 22% for computers/phones and TV/audio; cannot open 10–11% for electric household and electric toys; textiles fail as truly broken 43% and time/tools/info 32% | 22 and 22; 10 and 11; 43 and 32 | S1 | `studies/fifty-articles/repair_charts.py`, chart `alasan-kategori` | recomputed |
| C10 | Production year known for about a third (technical note: about 35%) | 36.0% have a year; 35.1% usable (year 1950+ and age 0 or more) | S1 | `studies/fifty-articles/repair_charts.py`, chart `umur-barang` | recomputed |
| C11 | By age: electric household 50% (0–2 years) to 66% (over 30); electric tools 52% to 61%; TV/display/audio flat about 41–49%; computers/phones flat about 44–49% | 50.2 to 66.1; 52.4 to 60.6; 41.0 to 48.9; 44.2 to 48.8 | S1 | `studies/fifty-articles/repair_charts.py`, chart `umur-barang` | recomputed |
| C12 | First Repair Café in Amsterdam on 18 Oct 2009, started by Martine Postma | as stated | S2 | typed in text | checked at source |
| C13 | More than 2.500 Repair Cafés worldwide | the About page now says "thousands"; no 2,500 figure found there | S2 | typed in text | unverified |
| C14 | The older-is-better pattern for appliances is likely survivorship (fragile old items were thrown away long ago) | reading; the data has no record of items never brought in | S1 | n/a | interpretation |
| C15 | Most failures are access problems (parts, opening, diagnosis), fixable by makers rather than owners | reading of C7 to C9 | S1 | n/a | interpretation |

Unverified claims:

- C13: footnote [1] cites the Repair Café International About page for "more than 2,500". Opened on 2026-12-17, the page says "There are thousands of Repair Cafés worldwide" and gives no number. The figure may come from an older version of the page or another Repair Café page; the café map on repaircafe.org would give a current count.

## How the data was cleaned

1. Read `repairs.csv` and `repairs_text.csv` from `data/repair/`.
2. Keep `repaired` in yes, no, half (drops 2 blanks and 1 "ja"): 178,746 rows.
3. Category chart: share of yes, half, no within each `category` (14 categories).
4. Failure reasons: inner join with `repairs_text.csv` on `repair_id`, keep `repaired == "no"` with a `failure_reasons` value (26,270). Reasons grouped: "No way to fix the product" and "Too worn out" = truly broken; the three "Spare parts" reasons = parts; "Unidentified failure" = fault not found; "No way to open the product" = cannot open; everything else (too time consuming, lack of equipment, repair information not available) = time, tools, info.
5. Heatmap: same grouping by category, only categories with at least 300 failures with a reason.
6. Age: repair year minus `estimated_year_of_production`, keeping production year 1950 or later and age 0 or more; bands 0–2, 3–5, 6–10, 11–20, 21–30, over 30; points with fewer than 100 attempts dropped. "Fixed" here counts only full repairs (half counts as not fixed).
7. Both files have 33 repeated `repair_id` values, so the join yields 178,812 rows rather than 178,746 and adds 14 extra failure rows. The effect on shares is below 0.1 point.

## Caveats

- People bring what they think is worth trying, and volunteers record what they choose to. Neither is a sample of all broken things.
- Half of the records are Dutch and most of the rest British or French. Spare-part supply in Indonesia may be very different.
- Failure reason is one pick per item from a fixed list; many failures have no reason recorded (about 43,000 failures, 26,270 with a reason).
- Production year is an estimate and missing for almost two thirds of items.
- Nothing records how long a repaired item lasted afterwards.

## Open questions

- Track the fixed share by repair year (`repair_date`) for computers and phones: did it fall as phones became glued shut?
- Use `brand` within "Computer equipment / phones" to see whether some brands fail more often for "No way to open the product".
- Check whether failures with no reason recorded (about 17,000) differ by country or café (`repair_cafe_number`) from those with a reason, to judge how far C7 can be trusted.
- Read `repair_info_source` in `repairs_text.csv` to see how often volunteers used manuals, YouTube or AI help, and whether that raises the fixed share.
- Count cafés per country in the data (`repair_cafe_number` by `country`) as a check on the "more than 2,500" figure in C13.
