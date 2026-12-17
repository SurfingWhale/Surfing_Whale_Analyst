# Perempuan belum menyalip laki-laki di lari 100 mil

- Site folder: `public/work/ultra-100-mil/` · Slug: `perempuan-belum-menyalip-laki-laki-di-lari-100-mil`
- Article text read for this note: the Indonesian draft in `app/lib/projectDrafts.ts` and the hand-written English version in `app/lib/projectArguments/en/catalog.ts`, both on `main` @ ba94890. The two versions carry the same numbers. The published text lives in the site database and may have been edited since.
- Scripts: `studies/catalog-five-studies/ultra_analysis.py` (all numbers and the five charts)
- Note written: 2026-12-17

## The question

A popular line in running says the gap between men and women shrinks with distance, and that women may be faster in ultras. The study asks whether that holds at 100 miles once runners in the same position of the field are compared, and what the finisher data says about who runs these races (women's share, age).

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2021-10-26, `race.csv` and `ultra_rankings.csv` (rfordatascience/tidytuesday) | 1,207 races (date, distance, participation type, event, country); one row per finisher with time, gender, age, rank | https://github.com/rfordatascience/tidytuesday/tree/main/data/2021/2021-10-26 | Repo licence CC0 1.0. The results come from ITRA's website; ITRA's own terms were not checked | race dates 14 Jan 2012 to 3 Sep 2021; repo HEAD b4a59a5 on 2026-12-17 | 2026-12-17: both CSVs downloaded from raw.githubusercontent.com, recomputed |
| S2 | Benjamin Nowak, "UltraTrailRunning" (GitHub BjnNowak/UltraTrailRunning) | The scraper and README behind S1 | https://github.com/BjnNowak/UltraTrailRunning | No licence file in the repo | HEAD fd114e1 | 2026-12-17: README read; it says women "may be faster than men over long distances" and that women were faster on average at UTMB 2021 |
| S3 | RunRepeat, "The State of Ultra Running", as quoted in the TidyTuesday readme for 2021-10-26 | Pace gap 0.25% at 100 miles; women 0.6% faster above 195 miles | https://runrepeat.com/state-of-ultra-running (quote checked in the TidyTuesday readme) | RunRepeat website terms | readme of 2021-10-26 | 2026-12-17: quote in the TidyTuesday readme matches; RunRepeat page itself not opened |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | The data's own summary says women may be faster at long distances | README wording | S2 | text only | checked at source |
| C2 | Another report puts the 100-mile gap at 0.25%, and women 0.6% faster above 195 miles | as stated | S3 | text only | checked at source |
| C3 | UTMB is about 171 km, starting and ending in Chamonix | 170.7 km, city Chamonix, for 2021 in `race.csv` (start and finish place not in the data) | S1 | text only | recomputed |
| C4 | UTMB 2021: 1,414 men, 110 women; mean finish 39.9 h (women) vs 40.1 h (men); median 42.1 vs 41.6; winners 20.8 h and 22.5 h, women's winner 1 h 45 min behind | 39.94, 40.14; 42.07, 41.62; 20.77, 22.52 | S1 | `studies/catalog-five-studies/ultra_analysis.py` (utmb2021) | recomputed |
| C5 | 111,865 finishes from 1,107 races of 100 miles (2012 to 2021), 16,703 women; median distance 161.8 km | as stated; women 14.9% | S1 | `studies/catalog-five-studies/ultra_analysis.py` | recomputed |
| C6 | 251 races have at least 20 women and 20 men finishers | 251 | S1 | `studies/catalog-five-studies/ultra_analysis.py` (gap_races) | recomputed |
| C7 | Women slower at the same percentile (median over races): p5 10.1%, p10 8.5%, p50 5.4%, p90 0.9%, p95 0.5% | as stated | S1 | `studies/catalog-five-studies/ultra_analysis.py` (gap_pct) | recomputed |
| C8 | Comparing averages gives a small gap because most runners sit in the middle and back | median of per-race mean gaps 4.9% | S1 | `studies/catalog-five-studies/ultra_analysis.py` (gap_mean) | interpretation |
| C9 | At p90, men finish at 96.8% and women at 97.8% of the slowest finisher's time; at p10, 67.7% and 73.8% | as stated | S1 | `studies/catalog-five-studies/ultra_analysis.py` (vs_slowest) | recomputed |
| C10 | The gap disappears at the back because of the time limit, not because women's bodies last longer | a reading of C7 and C9; cut-off times are not in the data | none | none | interpretation |
| C11 | At equal rank, women are 21% (winner), 22% (2nd), 23% (3rd), 24% (5th), 26% (10th) slower | 21.0, 22.2, 23.1, 23.9, 26.3 | S1 | `studies/catalog-five-studies/ultra_analysis.py` (gap_rank) | recomputed |
| C12 | Men finishers are about 4 times women finishers in those races | median 4.1 | S1 | `studies/catalog-five-studies/ultra_analysis.py` (gap_men_per_woman) | recomputed |
| C13 | Finishers rose from 8,197 (2012) to 16,261 (2018) and 16,021 (2019), then 5,069 (2020) | as stated | S1 | `studies/catalog-five-studies/ultra_analysis.py` (by_year) | recomputed |
| C14 | Women's share stayed between 13.5% and 16.7%, "about 15%" | 13.5 (2013) to 16.7 (2020); 14.9 overall | S1 | `studies/catalog-five-studies/ultra_analysis.py` (by_year) | recomputed |
| C15 | Training time, cost and home duties may explain the flat share | the article calls this a guess | none | none | interpretation |
| C16 | The file records age at the 2021 scrape, not race day: 88.6% of runners seen in three or more years have one age throughout | 88.6% | S1 | `studies/catalog-five-studies/ultra_analysis.py` (age_constant_share) | recomputed |
| C17 | Age group 40 to 44 is the largest, about 23% of finishers | 22.6% men, 22.7% women | S1 | `studies/catalog-five-studies/ultra_analysis.py` (age_groups) | recomputed |
| C18 | Median age 42 (men) and 41 (women); 62% aged 40 or more; 6.2% under 30 | as stated | S1 | `studies/catalog-five-studies/ultra_analysis.py` | recomputed |
| C19 | Under-35s beat about 60% of men or 53 to 54% of women in their race; 40 to 44 beat about half; 60+ about 25 to 29% | men 60.1, 60.3; women 52.6, 54.4; 40 to 44: 52.2 and 49.4; 60+: 24.5 and 28.6 | S1 | `studies/catalog-five-studies/ultra_analysis.py` (age_groups) | recomputed |
| C20 | 100-mile running is a sport of people in their 40s, likely those with time and money for long training | the age part is C17 and C18; the reason is a guess | none | none | interpretation |
| C21 | The data only has finishers, so a lower women's drop-out rate would not show | no DNF field in S1 | S1 | none | checked at source |
| C22 | Data runs to early September 2021 | last race date 3 Sep 2021 | S1 | none | recomputed |

No claim is unverified.

Points found while checking:

- The 2021 UTMB row in `race.csv` has participation "Solo" with a capital S; the script lowercases it, so it is kept.
- The women's-share range in the chart caption (13.5% to 16.7%) includes 2020, a pandemic year with 84 races. Without 2020 the top is 15.6%.
- The podium median age (38) is computed in the script but not used in the text.

## How the data was cleaned

1. `race.csv`: year from `date`; keep `participation` equal to "solo" (case-insensitive) and `distance` of 150 km or more.
2. Join finishers from `ultra_rankings.csv` on `race_year_id`; keep rows with a finish time and gender M or W.
3. UTMB 2021: `race` equal to "UTMB®" and year 2021.
4. Gap by percentile and rank: only races with at least 20 women and 20 men finishers. For each race, women's time at a percentile divided by men's time at the same percentile (numpy `quantile`), minus 1; then the median across races. For ranks, the k-th fastest woman against the k-th fastest man.
5. Distance to the back: each percentile time divided by the slowest finisher of either gender in that race.
6. Age: file age kept only if 18 to 90; race-day age = file age − (2021 − race year); then kept only if 18 to 85.
7. Position by age: percentile rank of time within race and gender, reported as 100 × (1 − median percentile) = share of same-gender runners beaten.

## Caveats

- Finishers only. Drop-out rates by gender cannot be measured.
- Only races listed on ITRA; yearly counts are not all ultra runners.
- Race-day age can be off by one year, since birth dates are not in the file.
- Time limits are not in the data, so the "wall at the back" reading rests on finish times bunching near the slowest finisher, not on the actual cut-off.
- 2020 and 2021 are partial years (pandemic, and data to early September 2021).

## Open questions

- Get DNF counts by gender for a few large races (UTMB, Western States) from their own result pages and test the "women drop out less" counter-argument.
- Use each race's published cut-off time instead of the slowest finisher to measure how close the back of the field is to the limit.
- Pull ITRA results for 2022 to 2025 to see whether the women's share has moved since 2021.
- Repeat the percentile comparison for 50 km and 100 km races in the same file to test whether the front-of-field gap really shrinks with distance.
- Check UTMB's official 2021 distance and finisher counts against the 1,414 and 110 in the file.
