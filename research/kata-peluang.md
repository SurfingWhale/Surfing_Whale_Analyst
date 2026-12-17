# Kata mungkin tidak punya angka yang disepakati

- Site folder: `public/work/kata-peluang/` · Slug: `kata-mungkin-tidak-punya-angka-yang-disepakati`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since; an earlier note records that this database row was once overwritten with the chess study's text and then restored (13 Dec 2026).
- Scripts: `studies/fifty-articles/likely_charts.py` (all five charts)
- Note written: 2026-12-17

## The question

Words like "likely" or "might" feel clear because everyone uses them. The study asks whether people who agree on the order of these words also agree on the numbers behind them, and whether an official dictionary (the UK intelligence Probability Yardstick) matches how readers hear its terms.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | CAPphrase quiz by Adam Kucharski, via TidyTuesday | 5,174 respondents; `absolute_judgements.csv` (one 0–100 number per respondent for each of 19 phrases, 98,306 rows), `pairwise_comparisons.csv` (10 pairs each, 51,740 rows), `respondent_metadata.csv` (age band, English background, education, country, month) | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-03-10 (original: https://github.com/adamkucharski/CAPphrase, DOI 10.5281/zenodo.18750055) | CC BY 4.0 (stated in the CAPphrase README) | Responses Jan–Feb 2026; TidyTuesday week of 10 Mar 2026 | 2026-12-17: TidyTuesday CSVs downloaded, match the script's input; CAPphrase README still says 5,174 participants |
| S2 | GOV.UK, "Explaining uncertainty in UK intelligence assessment" (PHIA Probability Yardstick) | Official ranges for seven terms | https://www.gov.uk/government/publications/explaining-uncertainty-in-uk-intelligence-assessment/explaining-uncertainty-in-uk-intelligence-assessment | Open Government Licence v3.0 | published 24 Mar 2025 | 2026-12-17: reachable; ranges match the script (remote chance to ≈5%, highly unlikely ≈10–20%, unlikely ≈25–35%, realistic possibility ≈40% to <50%, likely or probable ≈55–75%, highly likely ≈80–90%, almost certain ≈95% to <100%) |
| S3 | LSHTM staff page, Adam Kucharski | Role | https://lshtm.ac.uk/node/84816 | University web page | read 2026-12-17 | 2026-12-17: reachable; "Prof of Infectious Disease Epidemiology" |

## Claims and where they come from

Recomputed from the TidyTuesday CSVs on 2026-12-17.

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 5.174 respondents, 19 phrases, 51.740 pairwise answers (10 each), Jan–Feb 2026 | 5,174; 19; 51,740; 4,112 in Jan and 1,062 in Feb | S1 | `studies/fifty-articles/likely_charts.py` | recomputed |
| C2 | 2.018 live in the UK, 1.436 in the US; most are native English speakers | 2,018; 1,436; 3,993 of 5,174 first-language English | S1 | not in the script (metadata file) | recomputed |
| C3 | Medians: almost no chance 2%, unlikely 20%, may/might/could happen 40%, about even 50%, realistic possibility 60%, likely and probable 75%, will happen 100% | all match | S1 | `studies/fifty-articles/likely_charts.py`, chart `rentang` | recomputed |
| C4 | May/might/could: middle 80% between 15 and 60 | might and could 15–60; may 20–60 | S1 | `studies/fifty-articles/likely_charts.py`, chart `rentang` | recomputed |
| C5 | Realistic possibility: middle 80% between 25 and 80 | 25–80 | S1 | `studies/fifty-articles/likely_charts.py`, chart `rentang` | recomputed |
| C6 | "Might/could happen": a quarter give 25% or less, almost a fifth give 60% or more | might 25.7% and 18.1%; could 26.3% and 17.2% | S1 | not printed by the script | recomputed |
| C7 | About even almost always 50%; almost certain almost always above 90% | about even: 10th to 90th percentile all 50; almost certain 10th percentile 90 | S1 | `studies/fifty-articles/likely_charts.py`, chart `rentang` | recomputed |
| C8 | Yardstick ranges as quoted (realistic possibility ≈40 to below 50, likely/probable ≈55–75, unlikely ≈25–35), published March 2025 | as quoted | S2 | typed in the script (`ys` list) and text | checked at source |
| C9 | Share inside the official range: remote chance 58%, highly unlikely 38%, unlikely 28%, realistic possibility 11%, likely 66%, probable 62%, highly likely 73%, almost certain 69% | 58.3, 37.7, 28.1, 10.8, 65.5, 62.2, 73.2, 69.3 | S1, S2 | `studies/fifty-articles/likely_charts.py`, chart `kamus-resmi` | recomputed |
| C10 | Realistic possibility: 71% above the range; two thirds give "unlikely" less than 25% | 70.7% above; unlikely below 25: 66.4% | S1, S2 | `studies/fifty-articles/likely_charts.py`, chart `kamus-resmi` | recomputed |
| C11 | Realistic possibility: 64% above 50, median 60; peak at 60 with about 740 people, then 75 and 70; about 550 people in the official range | 64.0%; 60; 737 at 60, 620 at 75, 560 at 70; 559 in 40–49 | S1 | `studies/fifty-articles/likely_charts.py`, chart `realistic-possibility` | recomputed |
| C12 | UK respondents: 12,5% in range, 61% above 50; US: 9,8% and 68%; both medians 60 | UK 12.5, 61.3, 60; US 9.8, 67.6, 60 | S1 | not in the script | recomputed |
| C13 | 94% of pairwise answers follow the crowd's median order; near-perfect above 20 points | 94.4% (of 48,673 pairs whose two medians differ); 98.4% above 20 points | S1 | `studies/fifty-articles/likely_charts.py`, chart `urutan` | recomputed |
| C14 | Agreement with crowd order by gap 1–5 to >40: 79, 81, 91, 98, 99; pairs 10 points apart or less: about one in five answers against the crowd | 78.5, 81.3, 91.0, 97.6, 98.8; 20.0% against at gap ≤10 | S1 | `studies/fifty-articles/likely_charts.py`, chart `urutan` | recomputed |
| C15 | Consistency with one's own numbers by gap: 73, 81, 89, 96, 99; at 1–5 points 27% pick the opposite of their own numbers; 49.379 pairs used | 73.3, 81.3, 88.6, 95.8, 98.6; 26.7%; 49,379 | S1 | `studies/fifty-articles/likely_charts.py`, chart `urutan` | recomputed |
| C16 | Likely vs probable: both medians 75; 22% equal, 42% likely higher, 36% probable higher; the yardstick treats them as the same | 21.96%, 41.7%, 36.4%; yardstick has one row "likely or probable" | S1, S2 | `studies/fifty-articles/likely_charts.py`, chart `likely-probable` | recomputed |
| C17 | 720 fluent non-native speakers give "unlikely" median 15%, natives 20%; only 40 say they are not fluent | 720 and 15; 3,993 and 20; 40 | S1 | not in the script | recomputed |
| C18 | Kucharski is an epidemiologist | "Prof of Infectious Disease Epidemiology" | S3 | typed in text | checked at source |
| C19 | Technical note: order agreement "dihitung dari 51.740 pertanyaan berpasangan" (computed from 51,740 pairs) | the script drops 3,067 pairs whose two terms share a median (likely and probable), so agreement rests on 48,673 | S1 | `studies/fifty-articles/likely_charts.py` | recomputed |
| C20 | Probability words carry order, not numbers; when a decision depends on the size of the chance, write the number | reading of C3 to C16 | S1 | n/a | interpretation |
| C21 | For Indonesians the problem applies twice (English word, then its translation to "mungkin") | stated by the article as a guess; no Indonesian data | none | n/a | interpretation |

Unverified claims:

- None. One wording fix: C19, the technical note should say the crowd-order agreement uses the 48,673 pairs whose medians differ, not all 51,740.

## How the data was cleaned

1. Read `absolute_judgements.csv` and `pairwise_comparisons.csv`; pivot absolute answers to one row per respondent, one column per phrase (all 5,174 respondents answered all 19).
2. Interval chart: 10th, 25th, 50th, 75th and 90th percentile per phrase, ordered by median then mean.
3. Yardstick chart: official ranges typed into the script as whole numbers (remote chance 0–5, highly unlikely 10–20, unlikely 25–35, realistic possibility 40–49, likely and probable 55–75, highly likely 80–90, almost certain 95–99). "Below", "in" and "above" are counted per respondent.
4. Personal consistency: for each pair, look up the respondent's own numbers for the two terms, drop pairs where they gave equal numbers (49,379 left), and check whether the chosen term is the one they gave the higher number.
5. Crowd order: the higher term is the one with the higher overall median; pairs whose terms share a median are dropped (48,673 left). Both are grouped by gap: 1–5, 6–10, 11–20, 21–40, above 40 points.
6. Country and English-background splits use `respondent_metadata.csv` (not in the chart script).

## Caveats

- Volunteers who chose to take a quiz about probability, mostly educated and mostly in the UK and US. Not a sample of any population.
- Numbers were asked with no context. The same word may be read differently about rain, illness or money.
- English only. Nothing here measures "mungkin" or "kemungkinan besar".
- The yardstick ranges contain "≈". Turning them into whole-number cut-offs (for example 40–49) is a choice; a looser reading would raise the in-range shares a little.
- Each respondent saw only 10 of the 171 possible pairs, so any single pair has between 127 and 634 answers (median 286).

## Open questions

- Repeat C9 and C11 by `education_level` and `age_band` in `respondent_metadata.csv`: do postgraduates read "realistic possibility" closer to the yardstick?
- Use the `order` column in `absolute_judgements.csv` to test whether the number given to a phrase depends on which phrase came just before it.
- Compare fluent non-native speakers (720) with natives on every phrase, not only "unlikely", to see which words shift most for second-language readers.
- Run a small Indonesian version with the same 19 phrases translated ("mungkin", "kemungkinan besar", "hampir pasti") to test the article's guess in C21.
- Compare with the older US "words of estimative probability" surveys to see whether "probable" has moved over time.
