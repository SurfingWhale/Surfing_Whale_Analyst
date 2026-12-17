# Untung menendang pertama di adu penalti sudah hilang

- Site folder: `public/work/adu-penalti/` · Slug: `untung-menendang-pertama-di-adu-penalti-sudah-hilang`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/penalty_charts.py` (all four charts and the printed test results)
- Note written: 2026-12-17

## The question

Since 2010 many captains choose to kick first in a shootout, on the strength of one study that found first kickers win about 60%. The study asks whether that advantage still shows in international shootouts, and whether anything else (playing at home) shows more clearly.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Mart Jürisoo, international_results: `shootouts.csv` and `results.csv` | 734 men's international shootouts 1967-08-22 to 2026-10-05 (date, teams, winner, first_shooter); match results for the neutral flag and tournament | https://github.com/martj42/international_results | CC0-1.0 | Article says downloaded Dec 2026; raw files fetched 2026-12-17 still have 734 shootouts, last on 2026-10-05 | 2026-12-17: reachable; downloaded and recomputed every figure below |
| S2 | Apesteguia and Palacios-Huerta (2010), "Psychological Pressure in Competitive Environments: Evidence from a Randomized Natural Experiment", American Economic Review 100(5) | 129 shootouts, first-kicker win share | https://econ-papers.upf.edu/papers/1116.pdf (working-paper version) | Journal copyright | 2010 | 2026-12-17: found by search; figures confirmed through S3, which quotes them |
| S3 | Kocher, Lenz and Sutter (2010), comment on S2, Working Papers in Economics and Statistics 2010-08, University of Innsbruck | 262 shootouts, first-kicker win share, binomial test | https://www2.uibk.ac.at/downloads/c4041030/wpaper/2010-08.pdf | Working paper, author copyright | 2010 | 2026-12-17: reachable; 140 of 262 = 53.4%, p = 0.29; quotes S2 as 78 of 129 = 60.5%, p = 0.022 |
| S4 | Euronews / Reuters, "Soccer: IFAB wants clearer handball rule, gives thumbs down to ABBA" | News report on IFAB's decision | https://www.euronews.com/2018/11/22/soccer-ifab-wants-clearer-handball-rule-gives-thumbs-down-to-abba | Publisher's terms | 2018-11-22 | 2026-12-17: reachable; ABBA dropped mainly because the procedure was complex |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 5 Oct 2026: Indonesia 2–2 Thailand, FIFA ASEAN Cup, Jakarta; Indonesia kicked first and won the shootout | as stated | S1 | rows in `results.csv`, `shootouts.csv` | recomputed |
| C2 | "Hampir semua kapten memilihnya" (almost every captain chooses to kick first) | claim | none named | none | unverified |
| C3 | Apesteguia and Palacios-Huerta 2010: first kicker won 60.5% of 129 shootouts | 78/129 | S2 via S3 | typed into `studies/fifty-articles/penalty_charts.py` | checked at source |
| C4 | Kocher, Lenz and Sutter 2010: 53.4% of 262, not distinguishable from 50% (p 0.29) | 140/262, p 0.29 | S3 | typed into `studies/fifty-articles/penalty_charts.py` | checked at source |
| C5 | 734 men's international shootouts, 1967 to Oct 2026; first shooter recorded for 268 | 734; 268 | S1 | `studies/fifty-articles/penalty_charts.py` | recomputed |
| C6 | Overall, first kickers won 141 of 268 (52.6%), p about 0.43 | 141/268; p 0.427 | S1 | `studies/fifty-articles/penalty_charts.py` (`penendang-pertama`) | recomputed |
| C7 | Up to 2009: 59 of 96 (61.5%); records start 1976 | 59/96; first year 1976 | S1 | `studies/fifty-articles/penalty_charts.py` | recomputed |
| C8 | Since 2010: 82 of 172 (47.7%), 95% CI about 40% to 55%, p about 0.59 | 82/172; CI 40.0–55.4%; p 0.594 | S1 | `studies/fifty-articles/penalty_charts.py` | recomputed |
| C9 | Shootouts needed at 80% power, alpha 5%: about 194 for 60%, 783 for 55%, 2,178 for 53% | 194 / 783 / 2,178 | formula | `studies/fifty-articles/penalty_charts.py` (`ukuran-sampel`, `nreq`) | recomputed |
| C10 | Home side won 165 of 295 shootouts played at its own ground (55.9%), p about 0.048 | 165/295; p 0.048 | S1 | `studies/fifty-articles/penalty_charts.py` (`tuan-rumah`) | recomputed |
| C11 | At neutral venues, the first-listed team won 52.7% of 438 | 52.7% of 438 | S1 | `studies/fifty-articles/penalty_charts.py` (printed) | recomputed |
| C12 | 51 shootouts in the 1970s, 172 in the 2010s, 24 in 2026 so far; 11 to 27 a year since 2010 except 4 in 2020 | as stated | S1 | `studies/fifty-articles/penalty_charts.py` (`per-tahun`) | recomputed |
| C13 | 1990 to 2009 only: first kicker won 55 of 86 (64%) | 55/86 | S1 | text only | recomputed |
| C14 | World Cup only: first kicker won 17 of 39 recorded shootouts | 17/39 | S1 | text only (join on `tournament`) | recomputed |
| C15 | IFAB tested ABBA order and dropped it in November 2018 as too complicated | Nov 2018 | S4 | text only | checked at source |
| C16 | The pre-2010 advantage may be partly chance with about 100 shootouts, or may have faded because players and keepers now prepare with data; the data cannot separate the two | reading | S1 | none | interpretation |
| C17 | A 60% advantage no longer exists; any remaining edge is too small to be a strategy | reading of C8, C9 | S1 | none | interpretation |
| C18 | Home crowd is a hint, not proof; more likely to have helped Indonesia than the coin toss | reading of C10 | S1 | none | interpretation |
| C19 | IFAB's decision was right, possibly for the wrong reason | opinion | S4, S1 | none | interpretation |

Unverified claims:

- C2: no source is given for how often captains choose to kick first. The two 2010 papers were checked only for their win shares, not for any figure on captains' choices. Either cite a figure on toss winners' choices or soften the line.

## How the data was cleaned

1. Read `shootouts.csv` and `results.csv`.
2. First-kicker analysis keeps only shootouts with `first_shooter` filled (268 of 734) and flags a win when `first_shooter == winner`. Split by year: up to 2009 and from 2010.
3. Two-sided exact binomial test against 50% and Clopper-Pearson 95% intervals (scipy `binomtest`).
4. Sample size curve: normal approximation for a two-sided binomial test, alpha 0.05, power 0.8.
5. Home analysis: left join of shootouts to results on date, home team and away team; keeps rows with `neutral == False` (295) and counts `winner == home_team`. One shootout has no matching result row and drops out of both the home and neutral groups.
6. Yearly counts use all 734 shootouts, plotted for 1970 to 2026.
7. The two 2010 study figures are typed into the script by hand.

## Caveats

- Kick order is recorded for only 268 of 734 shootouts, and the recorded ones lean toward big tournaments and recent years, so the sample is not random.
- No kick-by-kick record: the data cannot show whether the second team misses more when behind.
- The 2010 split was chosen because that is when the studies came out; other splits give other numbers (see C13).
- The p-value for the home effect sits right at 0.05, and several splits were tried, so the home result is a hint.
- Men's internationals only; club shootouts (the bulk of S2 and S3's samples) are not here.

## Open questions

- Add club shootouts (the kind of data S2 and S3 used) to reach the 783 needed to detect a 55% edge.
- Split the 2010+ sample by tournament tier (`tournament` in `results.csv`) to see whether the drop is in big finals or small regional cups.
- Run the first-kicker test year by year with a rolling window to see whether 2010 is a break or a slow slide.
- Check whether the home-shootout result holds after removing friendlies and regional tournaments where "home" may be a formality.
- Fill in `first_shooter` for some of the 466 missing shootouts from match reports and see whether the filled ones differ.
