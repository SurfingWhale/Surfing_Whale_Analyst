# F1 makin mudah ditebak, dan penontonnya justru makin banyak

- Site folder: `public/work/f1-mudah-ditebak/` · Slug: `f1-makin-mudah-ditebak-dan-penontonnya-justru-makin-banyak`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/f1_charts.py` (all four charts; reads `data/f1_results.csv`). The step that turned the f1db YAML files into `data/f1_results.csv` (columns year, round, pos, grid, team) is not on this branch; the article lists PyYAML among its tools.
- Note written: 2026-12-17

## The question

An old idea in sports economics says fans come because the result is uncertain. Formula 1 has become more predictable in some ways while drawing record crowds. The study asks how predictable F1 really got, whether dominance comes in cycles tied to rule changes, and whether crowd numbers moved with dominance at all.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | f1db | Every World Championship Grand Prix: race results with finishing position, grid position, constructor. 1,172 races, 1950-05-13 to 2026-12-06 (Abu Dhabi) | https://github.com/f1db/f1db | CC BY 4.0 | Article says downloaded Dec 2026 (YAML). This note used the latest release CSV (`f1db-csv.zip`, `f1db-races-race-results.csv`) fetched 2026-12-17 | 2026-12-17: reachable; recomputed from the release CSV |
| S2 | Formula 1, "Grand Prix attendance surpasses 4 million in 2019", formula1.com | Season attendance 2019 | https://www.formula1.com/en/latest/article/grand-prix-attendance-surpasses-4-million-in-2019.61fEHE3wb7Wl8tHfP8cBTd | formula1.com terms | 2019-12-19 | 2026-12-17: reachable; 4,164,948 over 21 Grands Prix |
| S3 | Formula 1, "Formula 1's record-breaking 2025 season in numbers", formula1.com | 2025 attendance, global fan base | https://www.formula1.com/en/latest/article/formula-1s-record-breaking-2025-season-in-numbers.irq7aR8PcyAw7ysO72vJn | formula1.com terms | 2025-12-19 | 2026-12-17: reachable; 6.7 million (record), 827 million fans, +63% vs 2018 |
| S4 | RacingNews365, "The staggering numbers behind the meteoric rise of F1" | First 14 rounds 2018 vs 2025 attendance | https://racingnews365.com/the-staggering-numbers-behind-the-meteoric-rise-of-f1 | Publisher's terms | 2025-08-28 | 2026-12-17: reachable; 2.6 million to 3.9 million, about +50% |
| S5 | Formula 1, "IN NUMBERS: From record crowds to environmental initiatives – the incredible stats behind the 2026 F1 season so far", formula1.com | First 11 rounds 2026 vs 2025 | https://www.formula1.com/en/latest/article/in-numbers-from-record-crowds-to-environmental-initiatives-the-incredible-stats-behind-the-2026-f1-season-so-far.fqLZeO0jmXKY8oEu6aT34 | formula1.com terms | 2026-07-29 | 2026-12-17: reachable; nearly 3.7 million vs 3.4 million, +6% |
| S6 | Simon Rottenberg (1956), "The Baseball Players' Labor Market", Journal of Political Economy 64, p. 242 | Origin of the uncertainty-of-outcome idea | https://econpapers.repec.org/RePEc:ucp:jpolec:v:64:y:1956:p:242 | Journal copyright | 1956 | 2026-12-17: citation record found; paper not read |
| S7 | Wikipedia, "Formula 1: Drive to Survive" | Release date | https://en.wikipedia.org/wiki/Formula_1:_Drive_to_Survive | CC BY-SA 4.0 | Live page | 2026-12-17: first season released 8 March 2019 |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 1,172 Grands Prix since 1950 (to Abu Dhabi, 6 Dec 2026) | 1,172 | S1 | `studies/fifty-articles/f1_charts.py` | recomputed |
| C2 | 2023: Verstappen won 19 of 22, Red Bull 21; the only other winner was Sainz (Ferrari) in Singapore | 19/22, 21/22 | S1 | text only | recomputed |
| C3 | Uncertainty-of-outcome hypothesis first set out by Rottenberg in 1956 | 1956 | S6 | text only | checked at source |
| C4 | Red Bull 2023 won 95% of races, highest since 1950; 2024 fell to 38% | 95.5%; 37.5% | S1 | `studies/fifty-articles/f1_charts.py` (`dominasi`) | recomputed |
| C5 | Seasons at 75%+: McLaren 1988 94% (15 of 16), Ferrari 2002 88%, Mercedes 2014–2016 84% to 90% | as stated | S1 | `studies/fifty-articles/f1_charts.py` | recomputed |
| C6 | Decade averages of the top team's win share: 1970s 43%, 2010s 66%, 2020s so far 65% | 42.5, 65.7, 64.5% | S1 | `studies/fifty-articles/f1_charts.py` (printed) | recomputed |
| C7 | Pole sitter wins per decade: 1950s 42%, 1960s 37%, 1970s 37%, 1980s 28%, 1990s 43%, 2000s 50%, 2010s 50%, 2020s 57% | as stated | S1 | `studies/fifty-articles/f1_charts.py` (`pole`) | recomputed |
| C8 | Overtaking is hard in modern cars because of dirty air, and pit strategy is heavily computed | mechanism | none | none | interpretation |
| C9 | Hybrid era from 2014: 84, 84, 90, 60, 52, 71, 76, 50%; ground-effect era from 2022: 77, 95, 38, 58%; first season of the 2026 rules 57% | as stated | S1 | `studies/fifty-articles/f1_charts.py` (`siklus-aturan`) | recomputed |
| C10 | 2024: seven different drivers won | 7 | S1 | text only | recomputed |
| C11 | 2026: Mercedes won 13 of 23 races (57%) | 13/23 | S1 | `studies/fifty-articles/f1_charts.py` | recomputed |
| C12 | 4.16 million at the track in 2019 (4,164,948) | 4,164,948 | S2 | typed into `studies/fifty-articles/f1_charts.py` (`penonton`) | checked at source |
| C13 | 6.7 million in 2025, the highest on record; 827 million fans in 2025, +63% vs 2018 | 6.7 m; 827 m | S3 | typed into `studies/fifty-articles/f1_charts.py` | checked at source |
| C14 | First 14 rounds of 2025: about +50% vs same 14 rounds of 2018 (2.6 to 3.9 million) | +50% | S4 | text only | checked at source |
| C15 | First 11 rounds of 2026: +6% vs the same rounds in 2025 | +6% | S5 | text only | checked at source |
| C16 | Drive to Survive has aired since 2019 | 8 Mar 2019 | S7 | text only | checked at source |
| C17 | About 7% of result rows have no grid position, mostly in early decades | 7.3% (in the f1db release CSV) | S1 | text only | recomputed |
| C18 | Results 1950 to 1960 include the Indianapolis 500 | data note | S1 | none | interpretation |
| C19 | F1 moves in cycles: new rules open a gap, time closes it; dominance phases last three to four seasons | reading of C9 | S1 | none | interpretation |
| C20 | The most predictable season sat inside the fastest crowd growth; the simple uncertainty-of-outcome story does not fit | reading of C4, C12 to C15 | S1 to S5 | none | interpretation |
| C21 | New fans come for characters, team rivalries and the trackside experience, not to guess the champion | reading, not measured | none | none | interpretation |

Unverified claims:

- None. The note recomputed from f1db's release CSV rather than the YAML the study read; the two are generated from the same source and every figure matched.

## How the data was cleaned

1. Race results are flattened from f1db to one row per driver per race with year, round, finishing position, grid position and team (step not on the branch).
2. Position and grid are coerced to numbers; non-finishers become missing.
3. Winners: rows with position 1, one per race (shared drives counted once).
4. Top team per season: the constructor with the most wins, divided by the number of races that season. Decade average: mean of the seasonal shares.
5. Pole conversion: share of winners whose grid position was 1, grouped by decade; races with no grid position count as "not from pole".
6. Attendance figures (2019 and 2025) are typed in from F1's own releases. Seasons 2020 to 2024 are left out for lack of a consistent official series.

## Caveats

- Attendance is F1's own count, not an independent audit, and counts weekend tickets, not unique people.
- Trackside crowds are not TV audiences; TV numbers in some markets may have fallen in dominant seasons.
- Dominance, Netflix, new races in the US and Middle East, and post-pandemic recovery all overlap; the data cannot separate them.
- Two points (2019 and 2025) are too few to test any link between dominance and attendance.
- Missing grid positions count as non-pole in the pole-conversion share, which slightly lowers the early-decade figures.

## Open questions

- Collect F1's per-season attendance releases for 2021 to 2024 (formula1.com publishes year-end numbers) to draw a full line against dominance.
- Measure predictability within the season: share of races where the championship leader after round 10 went on to win, by decade, from f1db's driver standings file.
- Use f1db's starting-grid file to compute average places gained per finisher by decade, a direct overtaking measure.
- Compare per-race attendance at long-running venues (Silverstone, Monza) in 2023 vs 2022 and 2024 to see whether the dominant season dented ticket sales anywhere.
- Test the pole-conversion trend with a logistic model of win on grid position plus decade, to separate "pole wins more" from "front rows win more".
