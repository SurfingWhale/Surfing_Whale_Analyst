# Everest makin ramai, tapi justru makin aman

- Site folder: `public/work/everest/` · Slug: `everest-makin-ramai-tapi-justru-makin-aman`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/him.py` (builds the yearly Everest table from the two TidyTuesday releases, prints decade rates), `studies/fifty-articles/him_charts.py` (all four charts)
- Note written: 2026-12-17

## The question

The 2019 photos of a queue near the summit made many people conclude that commercial Everest had become a deadly tourist trap. The study asks whether more people on the mountain has meant more risk per person, and whether the risk has changed shape (who dies, and of what).

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | The Himalayan Database via TidyTuesday 2020-09-22, `members.csv` | One row per person per expedition, Nepal Himalaya, to 2019: peak, year, hired, success, oxygen, died, death cause | https://github.com/rfordatascience/tidytuesday/tree/master/data/2020/2020-09-22 | TidyTuesday repo is open; the Himalayan Database states no reuse licence ("freely available for download") | Release 2020-09-22, data to 2019 | 2026-12-17: reachable; downloaded and recomputed |
| S2 | The Himalayan Database via TidyTuesday 2025-01-21, `exped_tidy.csv` | One row per expedition, filtered to 2020–2024: members, summiters, deaths, hired staff, hired summiters, hired deaths | https://github.com/rfordatascience/tidytuesday/tree/main/data/2025/2025-01-21 | As S1; readme states no licence | Release 2025-01-21, data 2020–2024 | 2026-12-17: reachable; downloaded and recomputed |
| S3 | Wikipedia, "List of people who died climbing Mount Everest" | Deaths by year, 2019 queue, 2014 avalanche | https://en.wikipedia.org/wiki/List_of_people_who_died_climbing_Mount_Everest | CC BY-SA 4.0 | Live page | 2026-12-17: reachable; 11 deaths in 2019 with queue videos; 2023 text says 17, its own table lists 18; 16 Sherpas killed 18 April 2014 |
| S4 | Wikipedia, "2014 Mount Everest ice avalanche" | The 2014 Icefall avalanche | https://en.wikipedia.org/wiki/2014_Mount_Everest_ice_avalanche | CC BY-SA 4.0 | Live page | 2026-12-17: not opened; the same facts were confirmed on S3 |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | May 2019: videos and photos of long summit queues spread; 11 people died that season | 11 | S3 | text only | checked at source |
| C2 | About 350 people a year in the 1990s, about 880 in the 2010s, about 1,150 a year in 2021–2024; 1,272 in 2024; "tiga kali lebih ramai" (three times busier) | 350, 880, 1,150, 1,272 | S1, S2 | `studies/fifty-articles/him_charts.py` (`makin-ramai`) | recomputed |
| C3 | More than half the people on the mountain are now hired staff | 59.7% in 2021–24 (15% in the 1990s) | S1, S2 | `studies/fifty-articles/him.py` | recomputed |
| C4 | Share reaching the summit: 25% (1990s), 53% (2000s), 62% (2010s), 59% (2021–24) | 25.1, 53.2, 62.5, 59.2 | S1, S2 | `studies/fifty-articles/him_charts.py` (`makin-aman`) | recomputed |
| C5 | Deaths per 100 summiters: 7.1 (1990s), 1.5 (2000s and 2010s), 1.2 (2021–24); "turun hampir enam kali" (almost six times lower) | 7.05, 1.51, 1.51, 1.25 | S1, S2 | `studies/fifty-articles/him_charts.py` | recomputed |
| C6 | Fixed ropes, better forecasts and near-universal supplemental oxygen explain the drop; paid for by commercial clients | mechanism; oxygen use among summiters 93% (1990s), 98% (2000s), 99% (2010s) in S1 | S1 | none | interpretation |
| C7 | 2023: 18 deaths in the Himalayan Database, the most in one year in the data | 18 | S2 | `studies/fifty-articles/him.py` | recomputed |
| C8 | Deaths per 100 people: 1990s average 1.8; 1996 15 of 402 (3.7); 2014 17 of 519 (3.3); 2019 11 of 1,083 (1.0); 2023 18 of 1,251 (1.4) | as stated | S1, S2 | `studies/fifty-articles/him_charts.py` (`antrean`) | recomputed |
| C9 | The big fall came between the 1990s and 2000s; since then the rate is flat | 1.77, 0.80, 0.94, 0.74 per 100 people | S1, S2 | `studies/fifty-articles/him.py` | recomputed |
| C10 | Causes of death 1990–2019: climbers (128): 8% avalanche, 26% fall, 50% body gave out, 16% other; hired staff (68): 54% avalanche, 21% fall, 10% body, 15% other | as stated | S1 | `studies/fifty-articles/him_charts.py` (`penyebab`) | recomputed |
| C11 | 18 April 2014: ice collapse in the Khumbu Icefall killed 16 Nepali guides fixing ropes | 16 | S3 | text only | checked at source |
| C12 | Wikipedia counts 17 deaths in 2023; the Himalayan Database counts 18 "because it also counts staff outside summit trips" | 17 vs 18 | S3 | text only | unverified |
| C13 | Crowding relates to the first kind of risk (bodies giving out in the death zone), not to avalanches | reading of C10 | S1 | none | interpretation |
| C14 | Commercial Everest is safer than the adventurers' Everest of the 1990s; experience rules for clients and protection for Icefall staff beat permit caps | opinion | none | none | interpretation |

Unverified claims:

- C12: Wikipedia's text says 17 died "to and from the summit" in 2023, while its own table lists 18 names. The reason footnote [3] gives (that the Himalayan Database also counts staff who died away from summit pushes) was not checked against the database's death records; `exped_tidy.csv` has only death counts per expedition, not where each death happened. The 17 vs 18 gap may simply be Wikipedia's own inconsistency.

## How the data was cleaned

1. 1953–2019: `members.csv` filtered to `peak_name == "Everest"`, grouped by year and `hired`; counts of people, summits (`success`) and deaths (`died`).
2. 2020–2024: `exped_tidy.csv` (latin-1) filtered to `PEAKID == "EVER"`, summed by year: `TOTMEMBERS`, `SMTMEMBERS`, `MDEATHS` for members, `TOTHIRED`, `SMTHIRED`, `HDEATHS` for hired staff.
3. The two are stacked by year (no overlap). People counts are person-expedition rows, so a person on two expeditions counts twice.
4. Period rates pool the years: deaths over people, deaths over summiters, summiters over people. 2020 (almost no expeditions) is in the 2020 row but outside the 2021–2024 period and off the yearly chart.
5. Causes of death (1990–2019, member file only): avalanche, icefall collapse, falling rock or ice grouped as avalanche; fall and crevasse as fall; AMS, exhaustion, exposure or frostbite as "body gave out"; everything else as other.

## Caveats

- No record of time spent queuing, so deaths caused by queues cannot be counted.
- Hired staff were likely under-recorded in the 1980s and 1990s; if so, the per-person death rate for that period is slightly too high.
- Risk per trip through the Icefall cannot be measured: one staff member crosses it many times a season.
- 2020–2024 come from expedition totals, earlier years from member rows; same definitions, possibly small differences.
- Cause-of-death data stops at 2019; the 2023 deaths are not broken down.

## Open questions

- Use the full Himalayan Database download (members table to 2024) to extend the cause-of-death split past 2019 and check 2023.
- Compare Everest with other 8,000 m peaks in `members.csv` (Lhotse, Manaslu, Cho Oyu) to see whether the post-2000 drop is Everest-specific or general.
- Split by season (`season`) and route (`ROUTE1` in `exped_tidy.csv`) to see whether the south-side spring season drives the numbers.
- Estimate deaths per summit for clients without prior 8,000 m experience vs with, using member history in the full database.
- Test the oxygen story: death rate among summiters with and without `oxygen_used`, by decade.
