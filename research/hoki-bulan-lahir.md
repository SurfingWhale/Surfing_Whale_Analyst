# Bulan lahir ikut memilih siapa yang jadi atlet hoki

- Site folder: `public/work/hoki-bulan-lahir/` · Slug: `bulan-lahir-ikut-memilih-siapa-yang-jadi-atlet-hoki`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/nhl_charts.py` (computes the shares and draws `bulan-lahir.png`, `per-generasi.png`, `per-negara.png`, `setelah-lolos.png`), with `studies/fifty-articles/style.py`. The chi-square test (p = 0.27) is not in the script.
- Note written: 2026-12-17

## The question

The NHL is taken as a league of the best, picked on talent. Youth hockey in Canada groups children by birth year, so a January child plays against a December child who is almost a year younger. The study asks how strongly NHL players cluster early in the year, whether that pattern has always existed, and whether early-born players are still better once both groups have made it.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2024-01-09, "Canadian NHL Player Birth Dates": `nhl_player_births.csv`, `nhl_rosters.csv`, `canada_births_1991_2022.csv` | 8,474 player rows (8,472 unique ids) with birth date and country; 54,883 roster rows (team, season, height, weight); Canadian births by month 1991 to 2022 | https://github.com/rfordatascience/tidytuesday/tree/main/data/2024/2024-01-09 | TidyTuesday repo CC0 1.0; player data from the NHL web API (NHL terms, not an open licence); births from Statistics Canada table 13-10-0415-01 (Statistics Canada Open Licence) | release 9 Jan 2024 | 2026-12-17: the three CSVs downloaded; every figure recomputed and matched |
| S2 | Hockey Canada, "Age divisions" | Divisions by year of birth and age on 31 December, 2025-26 chart | https://hockeycanada.ca/en-ca/hockey-programs/players/essentials/age-divisions | © Hockey Canada | 2025-26 season | 2026-12-17: reachable; confirms birth-year grouping and the 31 December cut-off |
| S3 | Lemoyne, Trudeau and Grondin, "The Relative Age Effect in Ice Hockey: Analysis of Its Presence, Its Fading and of a Reversal Effect among Junior and Professional Leagues", Journal of Human Kinetics 87 (2023) 119 to 131 | Review and analysis of RAE in junior and pro leagues | https://johk.pl/?p=6670 | page states no licence | 2023 | 2026-12-17: reachable; title, authors, year match |
| S4 | Fumarco, Gibbs, Jarvis and Rossi, "The relative age effect reversal among the National Hockey League elite", PLOS One 2017 | Points and salaries by birth quarter, NHL 2008-09 to 2015-16 | https://pmc.ncbi.nlm.nih.gov/articles/PMC5555707 | CC BY 4.0 | 2017 | 2026-12-17: reachable; seasons, reversal finding and the 9-point gap found |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 8,474 NHL players and 54,883 roster rows | 8,474 rows (8,472 unique player ids); 54,883 | S1 | `studies/fifty-articles/nhl_charts.py` | recomputed |
| C2 | Canadian births 1991 to 2022 spread at 7.5% to 8.9% per month | 7.5 to 8.9 | S1 | `studies/fifty-articles/nhl_charts.py` (chart `bulan-lahir`) | recomputed |
| C3 | 3,696 Canadian-born players born 1950 or later: January 10.3%, February 10.7, March 9.7, April 10.4, May 10.3, June 8.7, July 7.6, August 6.8, September 7.4, October 6.4, November 6.0, December 5.7 | as listed | S1 | `studies/fifty-articles/nhl_charts.py` | recomputed |
| C4 | January-born almost twice December-born | 1.80x | S1 | derived from C3 | recomputed |
| C5 | By quarter 31% born January to March and 18% October to December; each quarter about 24% of Canadian births | 30.7 and 18.2; births Q1 24.0, Q2 25.7, Q3 26.3, Q4 24.0 | S1 | `studies/fifty-articles/nhl_charts.py` and this note | recomputed |
| C6 | Quarter shares 1950+: Canada 31/29/22/18, USA 32/26/23/19, Sweden 29/23/25/23, Finland 28/29/25/17, Russia 34/27/20/19, Czechia 31/24/23/22 | as listed | S1 | `studies/fifty-articles/nhl_charts.py` (chart `per-negara`) | recomputed |
| C7 | Q1 minus Q4 for Canadian-born, by birth decade: +7, +8, +4, 0, -2, -5, +6, +16, +12, +10, +17 (1890s to 1990s) | 7.4, 8.0, 3.5, -0.3, -2.2, -5.2, 6.0, 15.8, 11.5, 9.7, 17.4 | S1 | `studies/fifty-articles/nhl_charts.py` (chart `per-generasi`) | recomputed |
| C8 | 1990s generation: 32% born January to March, 15% October to December | 32.5; 15.1 | S1 | `studies/fifty-articles/nhl_charts.py` | recomputed |
| C9 | Adult height by quarter (born 1950 to 1985): 183.8, 184.0, 183.6, 184.0 cm | as listed | S1 | `studies/fifty-articles/nhl_charts.py` (chart `setelah-lolos`) | recomputed |
| C10 | Share playing 10 or more seasons: 27% (833 players), 30% (813), 31% (606), 31% (530) | 27.0, 30.4, 31.2, 30.6 | S1 | `studies/fifty-articles/nhl_charts.py` | recomputed |
| C11 | Chi-square test for 10+ seasons across quarters: p = 0.27 | chi² 3.89, df 3, p 0.274 | S1 | not in a script; recomputed for this note | recomputed |
| C12 | Canadian minor hockey groups by year of birth and age on 31 December | as stated | S2 | none | checked at source |
| C13 | Relative age effect is long studied (Lemoyne, Trudeau, Grondin 2023) | citation | S3 | none | checked at source |
| C14 | Fumarco et al.: NHL 2008-09 to 2015-16, October to December births score more points and earn more than January to March; among the elite about 9 more points a season | 9.2 points at the 90th percentile of points | S4 | none | checked at source |
| C15 | Height is the median recorded height on the rosters | per-player median across roster rows, then the mean per quarter | S1 | `studies/fifty-articles/nhl_charts.py` | from script |
| C16 | Birth month helps decide who reaches the NHL and the filter throws away talent | argument | C3, C9, C10, C14 | none | interpretation |
| C17 | The widening since the 1950s generation reflects more organised youth selection, not biology; stated in the text as a guess | argument; the article says no source dates the birth-year grouping | C7 | none | interpretation |

There are no unverified claims in this study.

Notes:

- The facts row says "8.474 pemain" (8,474 players). The file has 8,474 rows but two player ids appear twice, so 8,472 distinct players.
- C5: "each quarter about 24%" is exact only for Q1 and Q4, which are the two being compared; Q2 and Q3 are near 26%.
- C15: the technical note says "median"; the chart shows the mean of each player's median height. The numbers are the same to a millimetre in practice, but the wording could say "average".

## How the data was cleaned

1. Birth quarter from `birth_month`: Q1 = January to March, and so on.
2. Main comparison: players with `birth_country == 'CAN'` and `birth_year >= 1950` (3,696). Monthly share of players vs monthly share of all Canadian births 1991 to 2022 summed over years.
3. Country panels: same filter (born 1950 or later) for USA, SWE, FIN, RUS, CZE.
4. Decades: Canadian-born, decades 1890s to 1990s; other decades dropped for small counts.
5. Career and height: Canadian-born, born 1950 to 1985 (so most careers are over). Seasons = number of distinct `season` values per `player_id` in the rosters; height = median of `height_in_centimeters` per player. Players with no roster row are dropped. 95% intervals are normal approximations for a proportion.
6. Chi-square: 4 x 2 table of quarter by "10+ seasons", computed for this note (scipy was used originally).

## Caveats

- Only players who made the NHL are in the data. Players filtered out along the way are invisible, so lost talent cannot be counted directly.
- Canadian births by month are only available for 1991 to 2022, while most players were born earlier. The study assumes the monthly pattern changed little.
- Career length reflects injuries, contracts and retirement choices, not only ability.
- The decade pattern is a timing pattern; the cause is not tested.
- Country of birth is not the country where a player trained; some US-born players grew up in Canadian systems.
- The NHL API data carries the NHL's own terms; only derived counts are shown.

## Open questions

- `nhl_rosters.csv` has no points; join NHL stats (goals, assists by season from the same API) to test the Fumarco reversal on this full player list.
- Split the career analysis by `position_type` (forwards, defence, goalies): goalies may show a weaker effect.
- Compare `weight_in_kilograms` by quarter the same way as height, to see if any adult size gap remains.
- Find the year Hockey Canada (or the CAHA before it) adopted 1 January cut-offs and test whether the jump between the 1940s and 1950s birth decades lines up with it.
- Repeat the month-of-birth chart for Indonesian youth football using birth dates from a public U-17 or U-20 squad list, compared with BPS monthly births.
