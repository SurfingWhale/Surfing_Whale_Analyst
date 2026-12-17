# Penonton sepak bola perempuan Inggris bukan sekadar euforia

- Site folder: `public/work/penonton-wsl/` · Slug: `penonton-sepak-bola-perempuan-inggris-bukan-sekadar-euforia`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists for this study). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/ewf_charts.py` (all four charts and the printed numbers)
- Note written: 2026-12-17

## The question

When 60,000 people fill a stadium for a women's league match, sceptics call it a one-off: ordinary matches stay empty. The study asks whether the ordinary match in England's top women's league (WSL) really got busier after 2021–22, or whether the growth sits in a handful of big-stadium games.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Rob Clapp, The English Women's Football (EWF) Database, via TidyTuesday | `ewf_matches.csv`: 2,298 matches, tiers 1 and 2, 2011 to 2023–24, with date, teams, score, attendance | https://github.com/rfordatascience/tidytuesday/tree/main/data/2024/2024-07-16 (original: https://github.com/probjects/ewf-database) | CC BY-SA 4.0 (stated in the upstream README); TidyTuesday repo itself CC0 | "May 2024" release, TidyTuesday week of 16 July 2024; last match 18 May 2024 | 2026-12-17: TidyTuesday CSV downloaded, matches the script's input. Upstream repo now also holds 2024–25 (2,540 rows) and stores attendance as text with thousands commas |
| S2 | ESPN, report of Arsenal v Manchester United, 17 Feb 2024 | Record WSL crowd; Arsenal's Emirates schedule | https://global.espn.com/football/story/_/id/39538917/arsenal-vs-man-united-sets-new-wsl-attendance-record | News article, all rights reserved | 17 Feb 2024 | 2026-12-17: reachable; says 60,160 and "six of their 11 home league matches at the Emirates" |
| S3 | NPR, report of the Women's Euro 2022 final, 31 Jul 2022 | England 2-1 Germany at Wembley, crowd | https://www.npr.org/2022/07/31/1114792604/euro-2022-england-beats-germany-women-title | News article, all rights reserved | 31 Jul 2022 | 2026-12-17: reachable; says "tournament-record crowd of more than 87,000" |

## Claims and where they come from

Values below were recomputed from the TidyTuesday `ewf_matches.csv` on 2026-12-17 with the script's filters (tier 1, attendance present).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | "Data 1.000 lebih pertandingan liga teratas Inggris sejak 2011" (more than 1,000 top-tier matches since 2011) | 1,025 tier-1 matches with attendance | S1 | `studies/fifty-articles/ewf_charts.py` (filter at top) | recomputed |
| C2 | Median 2023–24 match attendance 3.414, "lebih dari dua kali lipat dua musim sebelumnya" (more than double two seasons earlier) | 3,413.5 (2023–24) vs 1,349 (2021–22) | S1 | `studies/fifty-articles/ewf_charts.py`, chart `tren` | recomputed |
| C3 | Median path: 479 (2011), 1.349 (2021–22), 2.966 (2022–23), 3.414 (2023–24) | 479, 1,349, 2,966, 3,413.5 | S1 | `studies/fifty-articles/ewf_charts.py`, chart `tren` | recomputed |
| C4 | Mean rose to 7.366 in 2023–24 | 7,366 | S1 | `studies/fifty-articles/ewf_charts.py`, chart `tren` | recomputed |
| C5 | 2011–2019 median "sekitar 430 sampai 950" (about 430 to 950) | range 434 (2012) to 950 (2015) | S1 | `studies/fifty-articles/ewf_charts.py` | recomputed |
| C6 | Share of matches under 1,000: 52% (2015), 72% (2017–18), 63% (2018–19), 38% (2019–20), 33% (2021–22), 8% (2022–23), 4% (2023–24) | 52.0, 72.3, 63.0, 38.4, 33.3, 7.6, 3.8% | S1 | `studies/fifty-articles/ewf_charts.py`, chart `kelompok` | recomputed |
| C7 | 4% in 2023–24 is "5 dari 132 pertandingan" (5 of 132 matches) | 5 of 132 | S1 | `studies/fifty-articles/ewf_charts.py` | recomputed |
| C8 | Matches of 10,000+ were 14% in 2023–24; biggest group now 3,000–9,999 | 14.4%; 3,000–9,999 is 42.4% | S1 | `studies/fifty-articles/ewf_charts.py`, chart `kelompok` | recomputed |
| C9 | Club home medians 2021–22 to 2023–24 (Arsenal 2.061 to 35.829, Man. United 2.111 to 4.903, Aston Villa 496 to 4.086, Man. City 1.298 to 3.789, Chelsea 2.704 to 3.647, Brighton 1.371 to 3.444, Leicester 2.137 to 2.447, Tottenham 1.303 to 2.152, West Ham 1.411 to 1.406, Everton 574 to 1.262) | all ten pairs match | S1 | `studies/fifty-articles/ewf_charts.py`, chart `klub` | recomputed |
| C10 | "Sembilan dari sepuluh klub" in both seasons raised their home median; only West Ham flat | 9 of 10 up; West Ham 1,411 to 1,406 | S1 | `studies/fifty-articles/ewf_charts.py`, chart `klub` | recomputed |
| C11 | Top 13 matches (10%) made 54% of 972.306 total spectators in 2023–24 | 53.5%; total 972,306 | S1 | `studies/fifty-articles/ewf_charts.py` (printed `top13 share`) | recomputed |
| C12 | Arsenal alone made 34% of league attendance in 2023–24 | 33.9% | S1 | `studies/fifty-articles/ewf_charts.py` (printed `arsenal share`) | recomputed |
| C13 | Arsenal home games split: five at about 3.400–3.700, six at 35.000–60.000 | 3,453 to 3,713 (five) and 35,829 to 60,160 (six) | S1 | `studies/fifty-articles/ewf_charts.py`, chart `per-laga` | recomputed |
| C14 | Without Arsenal home games, median rose from 1.242 (2021–22) to 3.171 (2023–24) | 1,242 and 3,171 | S1 | `studies/fifty-articles/ewf_charts.py` (printed `median no arsenal`) | recomputed |
| C15 | Record WSL crowd 60.160, Arsenal v Man. United, Emirates, 17 Feb 2024 | 60,160 | S2 (also the max row in S1) | typed in text; S1 max matches | checked at source |
| C16 | Arsenal played six of eleven home league games at the Emirates | 6 of 11 | S2 | typed in text | checked at source |
| C17 | More than 87.000 at Wembley when England won Euro 2022 (2-1 v Germany) | more than 87,000 | S3 | typed in text | checked at source |
| C18 | 2020–21 has no attendance figures because of the pandemic | no tier-1 attendance rows for 2020–21 | S1 | `studies/fifty-articles/ewf_charts.py` (season absent after filter) | recomputed |
| C19 | If it were only euphoria we would see one spike then a fall; instead the second post-Euro season was busier than the first | reading of C3 | S1 | n/a | interpretation |
| C20 | Sceptics are right about the total (half rests on a dozen giant-stadium games) but wrong about the ordinary match | reading of C11 to C14 | S1 | n/a | interpretation |
| C21 | English women's football is moving from euphoria to habit (season tickets, sponsors, rights) | argument, no data on tickets or sponsors | none | n/a | interpretation |

Unverified claims:

- None. All numbers matched the TidyTuesday file. One rounding note: the 2023–24 median is 3,413.5, which the article rounds to 3.414.

## How the data was cleaned

1. Read `data/ewf/ewf_matches.csv` (the TidyTuesday `ewf_matches.csv`).
2. Keep `tier == 1` and rows with an `attendance` value. This drops tier 2, all 132 matches of 2020–21 (no crowds), and a few early matches with no figure (12 in 2011, 7 in 2017–18).
3. Season labels: one calendar year when the season sat in one year (2011 to 2017 Spring Series), otherwise `2017–18` style. Seasons are ordered by match date.
4. Per season: median, mean, 25th and 75th percentile of attendance.
5. Attendance buckets: under 1,000, 1,000–2,999, 3,000–9,999, 10,000 and up; shares per season from 2015.
6. Club chart: median home attendance per `home_team_name` for 2021–22 and 2023–24, keeping only clubs present in both seasons (ten clubs). " Women" is stripped from names.
7. 2023–24 strip chart and the concentration numbers use all 132 matches of that season; "top 10%" is the 13 largest crowds.

## Caveats

- Attendance is what clubs report. Free or cheap tickets, and how a club counts tickets issued versus people present, are not in the data.
- Euro 2022 cannot be separated from other changes at the same time, such as league promotion, broadcast schedules and clubs moving games to men's stadiums (the article lists the same ones).
- League size and format changed several times (summer league to winter league in 2017; 8 clubs in 2011 to 12 from 2019–20 in the data), so early-2010s seasons are not strictly comparable.
- Some early seasons have matches with no attendance recorded (2011: 44 of 56 matches have a figure; 2017–18: 83 of 90). Medians for those seasons rest on the recorded matches only.
- The data stops at 2023–24. The upstream database now includes 2024–25, where the tier-1 median is 3,070 and the mean 6,665 (computed for this note from the upstream CSV, not used in the article). The article's "the rise held" sentence would need that season checked.

## Open questions

- Add 2024–25 from https://github.com/probjects/ewf-database (attendance is now text with commas; strip them before converting) and see whether the median drop to about 3,070 comes from a few clubs or is league-wide.
- Recompute C14 excluding every match played at a men's main stadium, not only Arsenal's, by flagging crowds above, say, 15,000 per club and season.
- Use `ewf_matches.csv` tier 2 (Championship) to test whether the post-2022 rise reached the second division too.
- Compare home medians by kick-off weekday or month (`date`) to see whether ordinary Sunday fixtures grew as much as international-break or holiday games.
- Join `ewf_standings.csv` to check whether a club's home crowd tracks its league position that season.
