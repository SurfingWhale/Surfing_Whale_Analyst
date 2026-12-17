# Belanja besar di Liga Inggris membeli gengsi, bukan lompatan

- Site folder: `public/work/belanja-liga-inggris/` · Slug: `belanja-besar-di-liga-inggris-membeli-gengsi-bukan-lompatan`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/money.py` (joins transfer fees to season points, builds the club-season table), `studies/fifty-articles/money_charts.py` (all five charts, regressions, top-spender table). `money_charts.py` runs `data/money.py`, a copy of `money.py` in the data folder. It also reads `data/leagues.csv`, built from football.json by a step that is not on this branch (see `kandang.md`).
- Note written: 2026-12-17

## The question

Fans judge a transfer window by how much their club spent. The study separates two questions that usually get mixed: do clubs that spend a lot finish high, and does a big spend in one season make a club better than it was last season?

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | ewenme, transfers: `data/premier-league.csv` | 23,675 Premier League transfer rows 1992 to 2022 scraped from Transfermarkt: club, player, fee, `fee_cleaned` (million euro), in/out, window, year | https://github.com/ewenme/transfers | No licence file or licence text in the repo; data scraped from Transfermarkt, whose terms apply to the underlying figures | Last commit 2023-04-11 (b531325); article says downloaded Dec 2026 | 2026-12-17: reachable; downloaded and recomputed |
| S2 | openfootball, football.json: `en.1.json`, seasons 2010-11 to 2022-23 | Premier League results per season | https://github.com/openfootball/football.json | Public domain | Article says downloaded Dec 2026. The 2026-12-15 date fix in `2019-20/en.1.json` does not change season points | 2026-12-17: reachable; downloaded and recomputed |
| S3 | Stefan Szymanski, "Stefan Szymanski on the business of football", OpenLearn (The Open University) | Wage spending vs league position, top two English divisions, 2003–2012 | https://www.open.edu/openlearn/money-management/management/business-studies/stefan-szymanski-on-the-business-football | Text CC BY-NC-SA 4.0; figure copyright the author | Page undated in the fetch | 2026-12-17: reachable; says wage spending is "highly correlated with league position over time", figure covers 2003–2012 |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Chelsea 2022-23 bought players for about 611 million euro; net spend about 541 million; the most by any Premier League club in one season in this data | 611.5; 541.4 | S1 | `studies/fifty-articles/money.py` | recomputed |
| C2 | Chelsea finished 12th with 44 points; the season before, with net spend near zero, 74 points | 12th, 44; 74, net −2.0 | S1, S2 | `studies/fifty-articles/money.py` | recomputed |
| C3 | League transfer spending rose from about 0.7 billion euro (2010-11) to 3.1 billion (2022-23); 1.2 billion 2014-15, 2.2 billion 2017-18; "naik empat kali lipat" (four times) | 0.70, 1.23, 2.18, 3.08 | S1 | `studies/fifty-articles/money_charts.py` (`total`) | recomputed |
| C4 | 260 club seasons, 2010-11 to 2022-23 | 260 | S1, S2 | `studies/fifty-articles/money.py` | recomputed |
| C5 | Correlation between relative spend and final points about 0.50 | 0.505 | S1, S2 | `studies/fifty-articles/money_charts.py` (`belanja-poin`) | recomputed |
| C6 | Man City 2017-18 spent about three times the league average and won with 100 points; Leicester 2015-16 won (81 points) spending below average; Chelsea 2022-23 about four times average, 44 points | 2.92x, 100; 0.68x, 81; 3.97x, 44 | S1, S2 | `studies/fifty-articles/money_charts.py` | recomputed |
| C7 | 204 club seasons that were also in the Premier League the season before | 204 | S1, S2 | `studies/fifty-articles/money_charts.py` (`belanja-lompatan`) | recomputed |
| C8 | Correlation between net spend and change in points 0.07, p 0.30, not distinguishable from zero | r 0.073 (season z-score of net spend), t 1.03 | S1, S2 | `studies/fifty-articles/money_charts.py` | recomputed |
| C9 | Man City 2017-18 net spend about 226 million, +22 points; Chelsea 2022-23 −30 points | 226.2, +22; −30 | S1, S2 | `studies/fifty-articles/money_charts.py` | recomputed |
| C10 | R²: spend alone 26%, last season's points alone 53%, both 56% | 0.260, 0.533, 0.555 | S1, S2 | `studies/fifty-articles/money_charts.py` (`ramalan`) | recomputed |
| C11 | One standard deviation more spend goes with about 3 extra points, 95% CI 1 to 5 (coefficient 3.1, CI 1.2 to 5.0) | 3.06 (1.16 to 4.95) | S1, S2 | `studies/fifty-articles/money_charts.py` (statsmodels OLS) | recomputed |
| C12 | Top three net spenders each season: 36 cases, 23 up (64%), 2 same (6%), 11 down (31%), median +3.5 points; other clubs 168 cases, 42% up, 3% same, 55% down | as stated | S1, S2 | `studies/fifty-articles/money_charts.py` (`pembelanja-terbesar`) | recomputed |
| C13 | Clubs in the top quarter last season lose about 5 points on average the next season | −4.9 (top quarter of last-season points, pooled over all years); −4.1 if the quarter is taken within each season | S2 | text only | recomputed |
| C14 | Szymanski: wage spending is strongly linked to league position over the long run | "highly correlated", 2003–2012 | S3 | text only | checked at source |
| C15 | Transfermarkt fees are media estimates, not club figures | data note | S1 | none | interpretation |
| C16 | Money buys position mostly through wages paid over years, not one loud window | reading of C5, C8, C14 | S1, S3 | none | interpretation |
| C17 | Part of top spenders' outlay buys not falling, given regression to the mean | reading of C12, C13 | S2 | none | interpretation |
| C18 | Spend rankings ("transfer window winners") are almost useless for guessing next season | reading of C8, C10 | none | none | interpretation |

Unverified claims:

- None. C13 is reproduced only with a pooled top quarter; the article does not say which definition it used.

## How the data was cleaned

1. Club names in both sources are normalised by dropping a leading "AFC " and trailing " AFC" or " FC".
2. Transfer fees: `fee_cleaned` (million euro), missing fees counted as 0. Summed per club and `year` into money in, money out and net (in minus out). `year` is the season's start year, so January buys count in the season they join.
3. Points per club season from football.json results (3/1/0). Only club seasons with 38 matches are kept.
4. Clubs with no transfer rows in a season get 0 spend.
5. Previous-season points are kept only if the club played the season directly before; newly promoted clubs drop out of the change analysis.
6. Kept seasons 2010-11 to 2022-23 (start year 2010 to 2022). Relative spend = club's gross spend over the league mean that season; z-scores of gross and net spend are within each season.
7. Correlations: Pearson. Regressions: OLS of points on previous points and the spend z-score (statsmodels).
8. Top spenders: the three highest net spenders per season, among the 204 club seasons with a previous season.

## Caveats

- Transfer fees only. Wages, bonuses and agent fees are missing, and some transfers have no fee.
- Fees are Transfermarkt estimates. The ewenme data stops at 2022, so 2023 onward is out.
- Spending is causally tangled with revenue and existing squad strength; the level correlation (C5) is not an effect of spending.
- One season's change is noisy; any spending effect that shows up two or three seasons later is not tested.
- Gross spend in the regression versus net spend in the change chart: the two measures answer slightly different questions.

## Open questions

- Add lagged spend (one and two seasons back) to the regression in `money_charts.py` and see whether the effect grows with time.
- Add wage bills from club accounts (published in Deloitte or the clubs' filed accounts) for a subset of clubs and compare R² with transfer spend.
- Rerun with ewenme's other league files (Bundesliga, La Liga, Serie A) to see whether the "levels yes, jumps no" pattern holds outside England.
- Use net spend as a share of revenue instead of the season z-score, for clubs where revenue is public.
- Split the top-spender group into clubs that finished top-four last season and the rest, to separate "spending to rise" from "spending not to fall".
