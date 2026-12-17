# Stadion kosong membuktikan penonton adalah pemain ke-12

- Site folder: `public/work/kandang/` · Slug: `stadion-kosong-membuktikan-penonton-adalah-pemain-ke-12`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/home.py` (loads `data/leagues.csv`, defines the empty-stadium windows and periods), `studies/fifty-articles/home_charts.py` (all four charts and printed tests). `home_charts.py` runs `data/home.py`, a copy of `home.py` placed in the data folder. The step that turned football.json into `data/leagues.csv` is not on this branch.
- Note written: 2026-12-17

## The question

Home advantage is usually explained by travel, a familiar pitch and a crowd that lifts the players. These normally come together. The pandemic removed only the crowd for about a season. The study asks how much of the home edge in Europe's five biggest leagues disappeared without fans, whether it came back, and through which channel the crowd works.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | openfootball, football.json | One JSON file per league season (`<season>/<lg>.1.json`): date, teams, full-time score. Used: en, de, es, it, fr, 2014-15 to 2024-25 | https://github.com/openfootball/football.json | Public domain ("dedicated to the public domain", README) | Article says downloaded Dec 2026. Commit 2545208 on 2026-12-15 changed 66 dates in `2019-20/en.1.json` (see below) | 2026-12-17: reachable; 55 files downloaded; recomputed with the current files and with `2019-20/en.1.json` as of commit 74f91de |
| S2 | Leitner and Richlan (2021), "No Fans–No Pressure: Referees in Professional Football During the COVID-19 Pandemic", Frontiers in Sports and Active Living | 1,286 matches in 8 leagues (645 in 2018/19, 641 ghost games 2019/20): fouls, cards | https://pmc.ncbi.nlm.nih.gov/articles/PMC8416626 | CC BY | Aug 2021 | 2026-12-17: reachable; home yellow cards for fouls +26.2%, away +2.8%, home fouls +3.7% |
| S3 | Tilp and Thaller (2020), "Covid-19 Has Turned Home Advantage Into Home Disadvantage in the German Soccer Bundesliga", Frontiers in Sports and Active Living | Bundesliga 2019/20 games with and without spectators | https://pmc.ncbi.nlm.nih.gov/articles/PMC7739793 | CC BY | Nov 2020 | 2026-12-17: reachable; home share of yellow cards 44.85% (405/903) with fans, 51.1% (178/348) without. The paper's Discussion swaps the two numbers; Results match the article |
| S4 | Wikipedia, "Video assistant referee" | Season VAR began per league | https://en.wikipedia.org/wiki/Video_assistant_referee | CC BY-SA 4.0 | Live page | 2026-12-17: Bundesliga and Serie A 2017-18, La Liga 2018-19, Premier League 2019-20; Ligue 1 start not stated |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 16 May 2020: Bundesliga back first, behind closed doors; six matches, home side won 1, drew 2, lost 3 | 1-2-3 of 6 | S1 | text only | recomputed |
| C2 | 19,736 top-flight matches, five leagues, 2014-15 to 2024-25, in the three main periods | 19,736 | S1 | `studies/fifty-articles/home_charts.py` | recomputed |
| C3 | About 2,000 empty-stadium matches in 2020–21 | about 2,000 | S1 | `studies/fifty-articles/home_charts.py` | recomputed |
| C4 | Per-season home-minus-away points: 2014-15 0.48, 2016-17 0.61, 2018-19 0.46, 2019-20 0.38, 2020-21 0.16, 2021-22 0.34, 2022-23 0.47, 2023-24 0.38, 2024-25 0.28 | as stated | S1 | `studies/fifty-articles/home_charts.py` (`per-musim`) | recomputed |
| C5 | Before the pandemic home sides got 0.48 more points per match (95% CI 0.43 to 0.53) | 0.48 | S1 | `studies/fifty-articles/home_charts.py` | recomputed |
| C6 | In 2,079 empty-stadium matches the gap was only 0.13 (CI 0.02 to 0.24); "sekitar tiga perempat" (about three quarters) of the edge gone | 2,079; 0.13 | S1 | `studies/fifty-articles/home_charts.py` | unverified |
| C7 | Results before: home 45.6%, draw 25.0%, away 29.5%; empty: 39.5%, 25.4%, 35.1%; after: 43.5%, 25.4%, 31.2% | as stated | S1 | `studies/fifty-articles/home_charts.py` (`hasil`) | unverified |
| C8 | Premier League 2020-21: away wins 153, home wins 144 | 153 vs 144 | S1 | text only | recomputed |
| C9 | Per league, before / empty / after: Spain 0.55 / 0.34 / 0.49; France 0.53 / −0.14 / 0.31; Germany 0.49 / 0.17 / 0.40; England 0.47 / −0.10 / 0.36; Italy 0.38 / 0.24 / 0.28 | as stated | S1 | `studies/fifty-articles/home_charts.py` (`per-liga`) | unverified |
| C10 | "Di Inggris dan Prancis ... keuntungannya berbalik" (in England and France the edge reversed; away sides got more points) | England and France below 0 | S1 | `studies/fifty-articles/home_charts.py` (`per-liga` title) | unverified |
| C11 | Leitner and Richlan: 1,286 matches, 8 European leagues; home yellow cards for fouls +26.2%, away +2.8%; home fouls only +3.7% | as stated | S2 | typed into `studies/fifty-articles/home_charts.py` (`wasit`) | checked at source |
| C12 | Tilp and Thaller: home teams got 44.85% of yellow cards with fans and 51.1% without | 44.85%, 51.1% | S3 | text only | checked at source |
| C13 | After fans returned: 7,146 matches to 2024-25, gap 0.37 (CI 0.31 to 0.43), lower than 0.48; Welch t test p about 0.004 | 7,146; 0.37; p 0.004 | S1 | `studies/fifty-articles/home_charts.py` | recomputed |
| C14 | VAR came to these leagues between 2017 and 2019 | 2017-18 to 2019-20 | S4 | text only | checked at source |
| C15 | Spain is large, so away travel there is on average longer than in England | geography claim, no travel data | none | none | interpretation |
| C16 | Crowds are the biggest part of home advantage in these leagues, not the only part | reading of C5, C6, C9 | S1 | none | interpretation |
| C17 | The crowd most plausibly works through the referee | reading of C11, C12 | S2, S3 | none | interpretation |
| C18 | VAR may explain why the edge did not fully return (author's guess, untested) | guess | S4 | none | interpretation |
| C19 | Clubs pricing fans out may be selling part of their home advantage | opinion | none | none | interpretation |

Unverified claims:

- C6, C7, C9, C10: these match the football.json files as they were when the study was built, but not the source today. On 2026-12-15 (commit 2545208, "Refresh the 66 July dates from the corrected 2019/20 source") the file `2019-20/en.1.json` changed 66 Premier League match dates from July 2019 to July 2020. Those 66 are restart matches played behind closed doors. In the old file they sat before 10 March 2020 and counted as "before the pandemic". Recomputed with the old file (commit 74f91de) every number in C6, C7 and C9 matches exactly. With the corrected file:
  - empty period: 2,145 matches, gap 0.147 (CI 0.04 to 0.26), so about 70% of the 0.48 edge gone rather than three quarters;
  - results: before 45.5 / 25.0 / 29.5%, empty 39.8 / 25.3 / 34.9%;
  - England empty-stadium gap 0.01 (0.46 before), not −0.10. England's −0.10 is the 2020-21 season alone; adding the June and July 2020 restart (gap +0.46) cancels it out.
  - So C10 no longer holds for England: in the corrected data only France turns negative. The `per-liga` chart title ("Di Inggris dan Prancis, tim tamu malah lebih untung") would need to change.
  - C2, C4, C5, C8, C13 are unchanged or change only in the third decimal (after-period p is 0.004 either way).

## How the data was cleaned

1. The JSON files for en, de, es, it, fr, seasons 2014-15 to 2024-25, are flattened into `data/leagues.csv` (season, league, date, home goals, away goals). This step is not on the branch; the note rebuilt it from the JSON (matches with a full-time score only). `home.py` drops season 2026-27 if present; the chart script keeps 2014-15 to 2024-25, so 2025-26 is out ("data di sumber belum lengkap").
2. Points: 3 for a win, 1 for a draw. Gap = home points minus away points, per match.
3. Empty-stadium window per league, inclusive: Germany 16 May 2020 to 22 May 2021, England 17 Jun 2020 to 20 May 2021, Spain 11 Jun 2020 to 23 May 2021, Italy 20 Jun 2020 to 23 May 2021, France 30 Oct 2020 to 23 May 2021. "Before" is any match before 10 March 2020; "after" starts 1 August 2021. Everything else is "transition" and dropped from period figures (91 matches; the per-season chart keeps them).
4. England's window ends 20 May 2021, so the ten final-day matches on 23 May 2021 fall in "transition".
5. Matches played with a few thousand fans inside the windows stay in the empty period.
6. 95% intervals from the t distribution on the per-match gap; before vs after with Welch's t test (scipy).
7. Yellow-card figures are typed in from S2 and S3.

## Caveats

- The data holds final scores only. The card figures come from two other studies with different samples and years.
- The pandemic also changed schedules, pre-season, and allowed five substitutes. These could affect home and away sides differently.
- France's window starts 30 Oct 2020, after a few early-season matches with some fans; partial crowds are not modelled anywhere.
- The source file changed two days before this note (see unverified list). Any rerun now gives the corrected figures.
- VAR and the pandemic arrive close together, so the post-2021 dip cannot be pinned on either.

## Open questions

- Rerun `home_charts.py` on the corrected football.json and update C6, C7, C9, C10 and the `per-liga` title.
- Add the 2025-26 season once complete and see whether the post-pandemic gap (0.37) keeps sliding toward the 2024-25 value of 0.28.
- Test the VAR guess: compare each league's two seasons before and after its VAR start (S4 dates) using the same gap measure, outside the pandemic years.
- Add travel distance between club cities (from stadium coordinates) and check whether Spain's surviving empty-stadium edge is larger for long trips.
- Pull card data per match (for example from football-data.co.uk files, which carry yellow cards for these leagues) to rebuild the referee result on the same 19,736 matches.
