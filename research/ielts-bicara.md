# Kita paham bahasa Inggris lebih baik daripada yang kita ucapkan

- Site folder: `public/work/ielts-bicara/` · Slug: `kita-paham-bahasa-inggris-lebih-baik-daripada-yang-kita-ucapkan`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/ielts_charts.py` (all five charts)
- Note written: 2026-12-17

## The question

Scholarship applicants usually name writing as the hardest IELTS section. The study asks whether writing is a weakness of Indonesian test takers in particular, or a hard section for everyone, and where Indonesian test takers fall short of their own level compared with other nationalities.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | IELTS test statistics, via TidyTuesday | Mean band per skill and overall by nationality (40 in 2024–25, 39 in earlier years) and by first language (40), and band distribution by nationality; Academic and General Training; 2022–23 to 2024–25 | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-08-18 (original: https://ielts.org/researchers/our-research/test-statistics) | No licence stated on the IELTS page (copyright line and a legal page only); TidyTuesday repo CC0 | TidyTuesday week of 18 Aug 2026 | 2026-12-17: TidyTuesday CSVs downloaded. IELTS page reachable; it now shows 2024–25 only and says the tables list "the top nationalities and languages listed alphabetically, not in order of the size of the candidature" |
| S2 | IDP Indonesia, "Minimum TOEFL, PTE and IELTS scores for LPDP scholarship" | LPDP English score minimums | https://www.idp.com/indonesia/blog/minimum-toefl-pte-ielts-requirement-lpdp-scholarship/?lang=en | Commercial blog, all rights reserved | published 17 Apr 2024, updated 23 Jan 2026 | 2026-12-17: reachable; IELTS 6.5 for S2 and 7.0 for S3 abroad, regular tracks |

## Claims and where they come from

All IELTS figures are Academic. Recomputed from the TidyTuesday CSVs on 2026-12-17.

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 40 nationalities in the 2024–25 table; IELTS calls them top nationalities without saying how they were picked | 40 (39 in 2022–23 and 2023–24); wording found on the IELTS page | S1 | `studies/fifty-articles/ielts_charts.py` | recomputed |
| C2 | Indonesia 2024–25: listening 6,89, reading 7,07, speaking 6,35, writing 6,16 | 6.893, 7.069, 6.353, 6.160 | S1 | `studies/fifty-articles/ielts_charts.py`, chart `profil` | recomputed |
| C3 | Median of 40 nationalities: listening 6,44, reading 6,78, speaking 6,35, writing 6,02; Indonesia speaking "persis di median" (exactly at the median) | 6.438, 6.779, 6.351, 6.016 | S1 | `studies/fifty-articles/ielts_charts.py`, chart `profil` | recomputed |
| C4 | Indonesia's rank of 40: listening 7, reading 8, writing 13, speaking 20 | 7, 8, 13, 20 | S1 | `studies/fifty-articles/ielts_charts.py`, chart `peringkat` | recomputed |
| C5 | Listening minus speaking: Indonesia 0,54, median 0,13; only four countries larger | 0.54; 0.13; four (Vietnam, Italy, China, Korea) | S1 | not printed by the script; same table as chart `dengar-bicara` | recomputed |
| C6 | Nigeria, Ghana and the Philippines sit above the diagonal; Vietnam and Japan below | all as stated (17 of 40 above) | S1 | `studies/fifty-articles/ielts_charts.py`, chart `dengar-bicara` | recomputed |
| C7 | Receptive minus productive gap for Indonesia: 0,70 (2022–23), 0,68 (2023–24), 0,72 (2024–25); in the top six each year | 0.700, 0.682, 0.724; rank 5 each year | S1 | not printed by the script | recomputed |
| C8 | Writing is below overall for all 40 first languages | 40 of 40 | S1 | `studies/fifty-articles/ielts_charts.py`, chart `bahasa-ibu` | recomputed |
| C9 | Native English speakers: writing 6,49, about 0,6 below their overall | 6.49; −0.57 | S1 | `studies/fifty-articles/ielts_charts.py`, chart `bahasa-ibu` | recomputed |
| C10 | Heatmap values: writing English −0,6, German −1,0, Indonesian −0,5; speaking Indonesian −0,3 (text: −0,34), English +0,2, Swahili +0,3, Arabic +0,3 | −0.57, −0.96, −0.52; −0.34, +0.20, +0.30, +0.26 | S1 | `studies/fifty-articles/ielts_charts.py`, chart `bahasa-ibu` | recomputed |
| C11 | Speaking below overall also for Burmese, Thai, Korean, Japanese, Chinese, Vietnamese; not for Tagalog, Swahili, Arabic | as stated (−0.26 to −0.59 vs +0.06 to +0.30) | S1 | `studies/fifty-articles/ielts_charts.py`, chart `bahasa-ibu` | recomputed |
| C12 | Writing is the lowest skill for 31 of 40 nationalities | 31 | S1 | not printed by the script | recomputed |
| C13 | Higher-scoring countries tend to have a larger receptive minus productive gap; Germany overall 7,57 with gap 0,88 | correlation 0.64 across 40 nationalities; Germany 7.57 and 0.88 | S1 | not printed by the script | recomputed |
| C14 | Indonesia band distribution 2024–25: below 6,5 is 31%, 6,5+ is 69% (6,5: 21%, 7: 20%, 7,5: 17%, 8: 9%, 8,5: 2%); 17% stop at 6 | 31.2%, 68.8% (20.7, 20.0, 16.9, 9.5, 1.7); 16.9% at 6 | S1 | `studies/fifty-articles/ielts_charts.py`, chart `ambang` | recomputed |
| C15 | 69% at 6,5+ ranks Indonesia 11th of 40 | 11 | S1 | not printed by the script | recomputed |
| C16 | LPDP asks IELTS 6,5 for S2 abroad and 7,0 for S3 (via IDP Indonesia) | 6.5 and 7.0 | S2 | typed in text | checked at source |
| C17 | Writing is hard for everyone, so it is a test effect, not an Indonesian one; the Indonesian gap is between understanding and speaking | reading of C8 to C12 | S1 | n/a | interpretation |
| C18 | Speaking is where Indonesian test takers can gain most, since that is where they fall behind their own level | reading of C2 to C7; data has no individual scores | S1 | n/a | interpretation |

Unverified claims:

- None. All numbers matched. Note on C14: the 8.0 band is 9.5% (9.499...), shown as 9% in the chart.

## How the data was cleaned

1. Read `performance_by_nationality.csv`, keep `type == "Academic"`.
2. 2024–25 table pivoted to nationality by skill; medians and ranks are over the 40 nationalities in that year. Ranks count nationalities with a strictly higher mean, plus one.
3. The three-year profile uses the Indonesia rows of each year.
4. `performance_by_first_language.csv`, Academic, 2024–25: each skill minus the same group's overall; the heatmap shows 15 chosen languages, but the "all 40" statement uses every language in the table.
5. `demo_by_nationality.csv`, Academic, 2024–25, Indonesia: band shares, split at 6.5. Bands are taken as published; "<4" sits in the lowest bar.
6. No other filters. Nationality and first-language tables are separate IELTS tables, so the Indonesia-by-nationality and Indonesian-by-first-language rows differ slightly.

## Caveats

- These are means per nationality. There are no individual scores and no test-taker counts, so it cannot say how many people missed 6.5 because of speaking rather than writing.
- Test takers are a selected group, mostly people preparing to study or work abroad.
- IELTS does not say how the 40 nationalities are chosen. Earlier years have 39, so ranks are not on exactly the same list across years.
- Scores mix ability with how each section is marked. A speaking score below listening may partly reflect the speaking rubric, which the data cannot separate.
- No cause is in the data: schooling, chances to speak English and exam habits are not measured.

## Open questions

- Rerun C5 and C7 on the General Training rows (`type == "General_Training"`) to see whether the Indonesian listening-speaking gap holds for people taking IELTS for work or migration.
- Compare Indonesian by first language with Indonesia by nationality (`performance_by_first_language.csv` vs `performance_by_nationality.csv`) to see how much the two tables differ.
- Use `demo_by_reasons.csv` in the same TidyTuesday week to check whether the high overall scorers among nationalities are mostly higher-education candidates.
- Test whether the correlation between overall score and receptive minus productive gap (0.64) holds within regions, for example among the Asian nationalities only.
- Download the 2024–25 IELTS XLSX files from the IELTS page and check that they match the TidyTuesday copy for Indonesia.
