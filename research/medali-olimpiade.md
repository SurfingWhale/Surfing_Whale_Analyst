# Medali Olimpiade Indonesia terjebak di kolam yang terlalu kecil

- Site folder: `public/work/medali-olimpiade/` · Slug: `medali-olimpiade-indonesia-terjebak-di-kolam-yang-terlalu-kecil`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/oly.py` (joins the Paris 2024 medal table to World Bank GDP and population, fits the Poisson models, writes `data/oly/model.csv`), `studies/fifty-articles/oly_charts.py` (refits without Russia and Belarus, draws all four charts). The medal table file `data/oly/paris2024.csv` was made from Wikipedia by a step that is not on this branch.
- Note written: 2026-12-17

## The question

Every four years Indonesia asks why a country of 281 million brings home only a handful of Olympic medals. The usual answers are money and population. The study asks how far GDP and population predict Paris 2024 medals, where Indonesia sits against that, and whether the sports Indonesia wins in limit how many medals it can win.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Wikipedia, "2024 Summer Olympics medal table" | 92 rows (NOCs plus AIN and Refugee team), gold/silver/bronze; totals 329/330/385 = 1,044 | https://en.wikipedia.org/wiki/2024_Summer_Olympics_medal_table | CC BY-SA 4.0 | Article says accessed Dec 2026 | 2026-12-17: reachable; full table read and retyped for the recompute; 92 rows, 1,044 medals |
| S2 | World Bank GDP (current US$) and population, via datasets/gdp and datasets/population on GitHub | Country-year values; 2023 used | https://github.com/datasets/gdp and https://github.com/datasets/population | ODC PDDL per the article; World Bank data CC BY 4.0 | Fetched 2026-12-17 | 2026-12-17: reachable; downloaded `data/gdp.csv`, `data/population.csv` and recomputed |
| S3 | ISO 3166 country codes (datasets/country-codes) | Used by this note in place of `pycountry` to drop World Bank region rows | https://github.com/datasets/country-codes | ODC PDDL | Fetched 2026-12-17 | 2026-12-17: reachable |
| S4 | Wikipedia, "Indonesia at the Olympics" | Indonesia's medals per Games and per sport | https://en.wikipedia.org/wiki/Indonesia_at_the_Olympics | CC BY-SA 4.0 | Live page | 2026-12-17: reachable; 40 Summer medals: badminton 22, weightlifting 16, archery 1, sport climbing 1 |
| S5 | KeithGalli, Olympics-Dataset (`clean-data/results.csv`), scraped from Olympedia | Every Olympic result with medal, discipline, NOC; Summer Games to 2020 | https://github.com/KeithGalli/Olympics-Dataset | Repo licence MIT (code); results come from Olympedia, whose terms apply to the data | Last commit 2024-07-27 | 2026-12-17: reachable; downloaded and recomputed Indonesia, Iran and Uzbekistan breakdowns |
| S6 | Wikipedia, "2024 Summer Olympics" | Events per sport, 329 medal events | https://en.wikipedia.org/wiki/2024_Summer_Olympics | CC BY-SA 4.0 | Live page | 2026-12-17: reachable; event counts match the script |
| S7 | Wikipedia, "Indonesia at the 2024 Summer Olympics" and "Uzbekistan at the 2024 Summer Olympics" | Medallists and dates; Uzbekistan team size and medals by sport | https://en.wikipedia.org/wiki/Indonesia_at_the_2024_Summer_Olympics and https://en.wikipedia.org/wiki/Uzbekistan_at_the_2024_Summer_Olympics | CC BY-SA 4.0 | Live pages | 2026-12-17: reachable; facts match |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 8 Aug 2024: Veddriq Leonardo (speed climbing) and Rizki Juniansyah (weightlifting 73 kg) won gold; Indonesia left Paris with two golds and one bronze | 2-0-1 | S7 | text only | checked at source |
| C2 | Indonesia: 281 million people, largest economy in Southeast Asia; GDP about 1,371 billion dollars | 281.2 m; 1,371.2 bn (2023) | S2 | `studies/fifty-articles/oly.py` | recomputed |
| C3 | Medals matched to 2023 GDP for 183 countries (population over 100,000, Russia and Belarus out) | 183 | S1, S2 | `studies/fifty-articles/oly.py`, `studies/fifty-articles/oly_charts.py` | recomputed |
| C4 | GDP alone explains about 76% of the variation (Poisson pseudo R² 0.76); with log population 0.78 | 0.763; 0.782 | S1, S2 | `studies/fifty-articles/oly_charts.py` | recomputed |
| C5 | Model predicts about 16 medals for Indonesia; it won 3 | 16.2 | S1, S2 | `studies/fifty-articles/oly_charts.py` (`pdb-medali`) | recomputed |
| C6 | Population alone explains about 37%; with GDP in the model, more people slightly lowers the prediction | pseudo R² 0.373; log-pop coefficient −0.24 | S1, S2 | `studies/fifty-articles/oly.py` | recomputed |
| C7 | Big-country chart (17 of the countries over 50 million): Kenya 11 vs 3 predicted, France 64 vs 29, Great Britain 65 vs 31, Mexico 5 vs 20, India 6 vs 32, Indonesia 3 vs 16, Pakistan 1 vs 6, Nigeria 0 vs 8, Vietnam 0 vs 7 | as stated | S1, S2 | `studies/fifty-articles/oly_charts.py` (`negara-besar`) | recomputed |
| C8 | Indonesia's 40 Summer medals: 22 badminton, 16 weightlifting, 1 archery, 1 sport climbing; 38 of 40 (95%) from two sports | as stated | S4 | text only | checked at source |
| C9 | Per Games: 1988 1 (archery), 1992 5, 1996 4, 2000 and 2008 6, 2012 3 (weightlifting), 2016 3, 2020 5, 2024 3 (one each badminton, weightlifting, climbing) | as stated | S4, S5 | `studies/fifty-articles/oly_charts.py` (`sejarah-indonesia`) | recomputed |
| C10 | One Tokyo 2020 badminton bronze is missing from the KeithGalli data and was added by hand | data has 1 badminton medal for 2020; S4 total 5 | S4, S5 | `studies/fifty-articles/oly_charts.py` | recomputed |
| C11 | Paris events per sport (athletics 48, swimming 35, wrestling 18, judo 15, shooting 15, artistic gymnastics 14, rowing 14, boxing 13, fencing 12, track cycling 12, weightlifting 10, canoe sprint 10, sailing 10, taekwondo 8, badminton 5, climbing 4); 329 events | as stated | S6 | typed into `studies/fifty-articles/oly_charts.py` (`EV`) | checked at source |
| C12 | Medal pools: athletics 144, swimming 105, wrestling 72, judo 60, boxing 52, shooting 45, weightlifting 30, badminton 15, climbing 12; four combat sports about 216 | events x3, or x4 for combat sports | S6 | `studies/fifty-articles/oly_charts.py` (`kolam-medali`) | recomputed |
| C13 | Badminton plus weightlifting about 45 of 1,044 medals, about 4% | 45/1,044 = 4.3% | S1, S6 | text only | recomputed |
| C14 | Uzbekistan: economy about 13 times smaller, population eight times smaller; 13 medals, 8 gold, all from boxing, judo, taekwondo, wrestling and weightlifting; 85 athletes in 16 sports | GDP ratio 12.8, population ratio 7.9 | S2, S7 | text only | checked at source |
| C15 | Indonesia's income per person about 4,900 dollars | 4,876 | S2 | text only | recomputed |
| C16 | With GDP and population together, Indonesia's prediction falls from 16 to about 11 | 11.2 | S1, S2 | `studies/fifty-articles/oly_charts.py` | recomputed |
| C17 | Among countries over 20 million people with income 3,000 to 8,000 dollars per person, Indonesia is in the middle; top are Uzbekistan 13, Iran 12, Ukraine 12 | Indonesia 10th of 16 (3 medals, tied with Egypt and Algeria) | S1, S2 | text only | recomputed |
| C18 | 2000 to 2020, Iran's medals mostly wrestling, weightlifting, taekwondo; Uzbekistan's boxing, wrestling, judo | Iran 19/11/6 of 39; Uzbekistan 14/8/6 of 33 | S5 | text only | recomputed |
| C19 | Only Refugee team, Individual Neutral Athletes and Chinese Taipei lack World Bank GDP and stay out of the model | three named | S1, S2 | `studies/fifty-articles/oly.py` | unverified |
| C20 | Indonesia's problem is not money; its medals are fished from pools that are too small | reading of C5, C8, C12 | S1 to S6 | none | interpretation |
| C21 | Population is raw material, not a result; narrow pathways send talent into few sports | reading of C6, C7 | none | none | interpretation |
| C22 | Indonesia should pick two or three big-pool sports, such as combat sports with two bronzes per event | opinion | S6 | none | interpretation |

Unverified claims:

- C19: Cuba (9 medals) and North Korea (6 medals) also have no 2023 GDP in the World Bank file, so they drop out of the 183 countries as well. The model therefore covers 1,015 of the 1,044 medals, not 1,044 minus the three named teams. The fitted numbers are not affected by this note's finding (they match), but the technical note should name all five.

## How the data was cleaned

1. The Paris 2024 medal table (92 rows) is mapped to ISO-3 codes with `pycountry` plus a hand list of fixes (Great Britain, Korea, Iran, Kosovo and others). Chinese Taipei, AIN and the Refugee team get no code. This note did the same mapping by World Bank country names.
2. World Bank GDP and population for 2023 are joined; rows that are not ISO countries (regions, income groups) are dropped. Countries with no 2023 GDP or population drop out (Cuba, North Korea among medal winners).
3. Countries with population of 100,000 or less are dropped; countries without medals count as zero. 185 countries; Russia and Belarus (no medals, athletes competed as neutrals) are then removed: 183.
4. Poisson regression of total medals on log GDP; a second model adds log population. Pseudo R² = 1 − deviance / null deviance (statsmodels GLM; this note refit with a numpy IRLS and got the same values).
5. Indonesia's history: KeithGalli results, Summer Games, medals only, Youth Olympic events out, one row per event and medal (team medals counted once). Tokyo 2020 badminton set to 2 by hand; 2024 typed in from Wikipedia.
6. Medal pools: events per sport typed in from Wikipedia, times 3, or times 4 for boxing, judo, wrestling and taekwondo.

## Caveats

- One Games only; one edition carries chance (injuries, draws).
- GDP stands in for sport spending, which is not measured.
- Medal pools are estimates from event counts; ties and special rules change them slightly. Judo's mixed team event is counted with four medals like the individual events.
- Medal counts treat a team gold the same as an individual bronze.
- Per-country limits on entries per event cap how much any country can take from a pool; the data does not model them.
- The article cannot show Indonesia would succeed in combat sports, only that countries with similar income do.

## Open questions

- Refit with Tokyo 2020 and Rio 2016 medal tables from the KeithGalli data to see whether Indonesia's gap (actual vs predicted) is stable across Games.
- Add a "pool access" variable: for each country, the medal pool of the sports it won in, and test whether it explains residuals beyond GDP.
- Compare Asian Games medal tables, where pencak silat and other sports Indonesia contests are on the programme, to see whether the pool story holds there.
- Count Indonesian entries per sport at Paris (Wikipedia team page) to separate "few entries" from "entries that did not medal".
- Model gold medals or a points score (3/2/1) instead of total medals to see whether the ranking of under-performers changes.
