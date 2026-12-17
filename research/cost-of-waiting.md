# What waiting costs: putting life off, in healthy years and rupiah

- Site folder: `public/work/cost-of-waiting/` · Slug: `what-waiting-costs-putting-life-off-in-healthy-years-and-rupiah`
- Article text read for this note: the English draft in `app/lib/projectDrafts.ts` and the Indonesian rewrite in `app/lib/projectArguments` on `main` @ ba94890 (dumped as plain text). The published text lives in the site database and may have been edited since.
- Scripts: `studies/titanic/delay.py` (charts `healthy-years-share`, `start-25-vs-35`, `house-years`, `unmarried-youth`; WHO, wage, house-price and youth figures are typed in), `studies/deep-batch-2/charts.py` (chart `healthy-and-sick-years`, rewrite only). The UN marriage-age table (rewrite only) is not computed in any script on this branch.
- Note written: 2026-12-17

## The question

Many people put saving, a house or marriage off "until ready". The study prices that wait in two units: the share of remaining healthy years each year of waiting uses, and the rupiah lost by starting to save later. The rewrite separates saving, where waiting is costly, from houses and marriage, where it argues against rushing.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | WHO Global Health Observatory, healthy life expectancy (HALE) at birth (WHOSIS_000002), HALE at 60 (WHOSIS_000007), life expectancy at birth (WHOSIS_000001), Indonesia, both sexes | Years, 2000 to 2023 | https://ghoapi.azureedge.net/api/WHOSIS_000007?$filter=SpatialDim eq 'IDN' (same pattern for the other two codes) | WHO data policy; no licence in the API response | 2023 is the latest year | 2026-12-17: reachable; all figures found |
| S2 | Bisnis.com, 5 November 2025, "BPS: Rata-rata Upah Buruh Rp3,33 Juta per Agustus 2025" (BPS labour force release of the same day) | Average employee wage Aug 2025 and Aug 2024, change | https://ekonomi.bisnis.com/read/20251105/12/1926390/bps-rata-rata-upah-buruh-rp333-juta-per-agustus-2025 | news article; publisher's terms | August 2025 | 2026-12-17: reachable; 3.33 and 3.27 million and +1.94% found |
| S3 | Bisnis.com, 22 June 2023, "Harga Baru Rumah Subsidi di Jabodetabek, Jawa, dan Bali Tahun 2023-2024" (under PMK 60/2023) | Subsidised-house price ceilings by zone, 2023 and 2024 | https://ekonomi.bisnis.com/read/20230622/47/1668018/harga-baru-rumah-subsidi-di-jabodetabek-jawa-dan-bali-tahun-2023-2024 | news article; publisher's terms | ceilings for 2023 and 2024 | 2026-12-17: reachable; 162 and 166 million for Java outside Jabodetabek found |
| S4 | Bank Indonesia press release sp_2726625, residential property price survey, Q3 2025 | Primary-market residential price index, yearly change | https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_2726625.aspx | BI public release | Q3 2025 | 2026-12-17: reachable; 0.84% yoy found |
| S5 | GoodStats, "71% Pemuda Indonesia Belum Kawin pada 2025" and "Pemuda Indonesia yang Belum Kawin Terus Naik", compiling BPS Statistik Pemuda Indonesia 2024 and 2025 | Share of 16 to 30 year olds not yet married, 2015, 2016, 2020 to 2025 | https://data.goodstats.id/statistic/71-pemuda-indonesia-belum-kawin-pada-2025-cF2p4 ; https://data.goodstats.id/statistic/pemuda-indonesia-yang-belum-kawin-terus-naik-kRdZf | publisher's terms | March 2025 survey | 2026-12-17: reachable; 2020 to 2025 on the first page, 2015 and 2016 on the second |
| S6 | Our World in Data, owid-datasets, "Healthy Life Expectancy - IHME" (IHME Global Burden of Disease) | Life expectancy, HALE and years lived with disability by country, 1990 to 2016 | https://github.com/owid/owid-datasets | repo archived ("has not been update in some time"); no licence statement in its README; data keeps IHME's terms | 2016 is the latest year | 2026-12-17: downloaded again; all figures matched |
| S7 | Our World in Data, owid-datasets, "Estimated average age at marriage, by gender (UN)" (UN World Marriage Data 2019) | Mean age at first marriage by sex, survey years | https://github.com/owid/owid-datasets | as S6; data keeps UN DESA terms | Indonesia's latest year 2017 | 2026-12-17: downloaded again; all figures matched |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Life expectancy at birth 72.7 years, 63.7 of them healthy (2023) | 72.7 and 63.7 | S1 | `studies/titanic/delay.py` (typed in) | checked at source |
| C2 | At 60, about 14.6 more healthy years, so about 74.6 in total | 14.6 (range 11.9 to 17.6) | S1 | `studies/titanic/delay.py` (typed in) | checked at source |
| C3 | At 25, roughly 39 to 50 healthy years ahead; each year of waiting uses 2.0 to 2.6% | 38.7 to 49.6 years; 2.0 to 2.6% | S1 | `studies/titanic/delay.py` (`healthy-years-share`) | recomputed |
| C4 | At 35, 2.5 to 3.5%; at 45, above 5% on the shorter assumption (45 in the rewrite only) | 2.5 to 3.5%; 3.4 to 5.3% | S1 | `studies/titanic/delay.py` | recomputed |
| C5 | Waiting ten years from 25 spends about a fifth to a quarter of the healthy years left | 20.2 to 25.8% | S1 | `studies/titanic/delay.py` | recomputed |
| C6 | HALE fell from 63.4 (2019) to 58.9 (2021) before recovering; 62.3 (2020), 62.4 (2022) | as listed | S1 | none | checked at source |
| C7 | IHME: life expectancy 63.6 (1990) to 71.7 (2016); of the 8.0 years gained, about 6.8 healthy and 1.2 sick; sick years 7.5 to 8.7 (rewrite) | 63.62 to 71.66; +8.0, +6.8, +1.2; YLD 7.48 to 8.71 | S6 | `studies/deep-batch-2/charts.py` | recomputed |
| C8 | 2016 healthy + sick years: Indonesia 63.0 + 8.7 = 71.7; Philippines 61.6 + 8.5; Vietnam 65.9 + 8.6; Malaysia 66.4 + 9.1; Japan 83.9 with 10.8 sick; in every country about 11 to 13% of life is sick (rewrite) | as listed; sick share 11.1 to 12.9% | S6 | `studies/deep-batch-2/charts.py` (`healthy-and-sick-years`) | recomputed |
| C9 | Average employee wage 3.33 million rupiah a month (Aug 2025); 3.27 million (Aug 2024) | as stated | S2 | `studies/titanic/delay.py` (typed in) | checked at source |
| C10 | Saving 10% (about 333 thousand a month) to 60: start at 25 vs 35 gives 202 vs 129 million (2%), 300 vs 169 (4%), 457 vs 225 (6%) | 201.6 / 129.2, 299.7 / 169.4, 457.4 / 225.2 million | S2 | `studies/titanic/delay.py` (`start-25-vs-35`) | recomputed |
| C11 | Monthly saving needed from 35 to catch up: about 520, 589 and 676 thousand | 520k, 589k, 676k | S2 | `studies/titanic/delay.py` | recomputed |
| C12 | Starting ten years later ends with about half to two thirds of the money (claim line); "a third to a half left on the table" (draft body) | kept 0.49 to 0.64 | S2 | `studies/titanic/delay.py` | recomputed |
| C13 | Subsidised-house ceiling, Java outside Jabodetabek: 166 million (2024), 162 million (2023) | as stated | S3 | `studies/titanic/delay.py` (typed in) | checked at source |
| C14 | That house costs about 4.2 years of full wages at 3.27 million; 10% down payment in about 4.2 years, 20% in 8.5, the whole house in cash 42.3 years | 4.23; 4.2 / 8.5 / 42.3 | S2, S3 | `studies/titanic/delay.py` (`house-years`) | recomputed |
| C15 | BI residential price index up 0.84% in the year to Q3 2025 | 0.84% (primary market, large cities) | S4 | none | checked at source |
| C16 | The average wage rose 1.94% between Aug 2024 and Aug 2025 | 1.94% as reported; 3.33 / 3.27 from the rounded figures gives 1.83% | S2 | none | checked at source |
| C17 | Share of 16 to 30 year olds not yet married: 55.8% (2015), 59.8% (2020), 64.6% (2022), 71.0% (March 2025); about 15 points in ten years | 55.79, 59.82, 64.56, 71.04; +15.25 points | S5 | `studies/titanic/delay.py` (`unmarried-youth`, typed in) | checked at source |
| C18 | UN mean age at first marriage, women / men: Indonesia 1995 22.2 / 25.8, 2017 22.4 / 27.1; Vietnam 2015 22.8 / 26.9; Thailand 2010 24.9 / 28.5; Malaysia 2010 25.7 / 28.0; Singapore 2010 27.9 / 30.4; Japan 2015 29.2 / 30.5 (rewrite) | all match | S7 | no script on this branch; recomputed for this note | recomputed |
| C19 | Lately house prices are not running away from wages (draft); the two measures cover different things | n/a | S2, S4 | n/a | interpretation |
| C20 | The BPS jump is likely a new change, mostly after 2020, not yet visible in UN estimates that stop in 2017 (rewrite) | n/a | S5, S7 | n/a | interpretation |
| C21 | For saving, waiting until ready is costly; for houses and marriage, the rewrite does not advise rushing | n/a | n/a | n/a | interpretation |

Unverified claims:

- None. One point to watch: C16 is the reported BPS change; recomputing from the rounded wages in the same article gives 1.83%, so the 1.94% must come from unrounded BPS values. The article quotes it as reported.

## How the data was cleaned

- `delay.py` types in the WHO values (HALE at birth 63.7, end age 74.6 from HALE at 60), the wage (3.33 million for saving, 3.27 million for the house), the house price (166 million) and the youth shares by year (55.79, 58.10, 59.82, 61.09, 64.56, 68.29, 69.75, 71.04 for 2015, 2016 and 2020 to 2025).
- Share of healthy years per year of waiting = 1 / (end age − current age), with end age 63.7 or 74.6, for ages 25 to 45.
- Saving = 10% of 3.33 million each month from the start age to 60, compounded monthly at 2%, 4% or 6% a year after inflation; the catch-up amount solves for the monthly saving from 35 that reaches the 25-start total.
- House years = price / (12 × wage) for the whole house, and 10% or 20% of the price / (12 × 10% of wage) for the down payments; no interest, fees or price changes.
- `deep-batch-2/charts.py` reads the IHME file for 2016 and computes sick years = life expectancy − HALE.
- The UN marriage table was read off the owid-datasets file for this note; no committed script makes it.

## Caveats

- Using HALE at birth for a 25-year-old understates the years left, and using HALE at 60 overstates it for most; the study uses both as a range rather than a life table.
- IHME and WHO measure healthy years differently, and the IHME file stops in 2016.
- The saving scenarios assume a flat wage and steady real returns; wages usually rise over a career. The rewrite says so.
- The house ceiling is a policy cap for one zone, taken from news reporting; the regulation itself was not opened. The BI index covers new homes in large cities, not the whole market.
- The youth series has no values for 2017 to 2019 in the GoodStats compilation, and "not yet married" at 16 to 30 is not the same as age at first marriage.
- The UN estimates stop at Indonesia's 2017 survey, before most of the BPS rise.

## Open questions

- Replace the HALE range with an Indonesian life table: WHO GHO gives HALE by age group, so compute healthy years left at exactly 25, 35 and 45.
- Redo the saving scenario with a rising wage path from BPS wage-by-age tables (Sakernas) to see how much of the catch-up gap closes.
- Open PMK 60/2023 and the 2025 subsidised-house rules to confirm the ceilings and check whether they changed after 2024.
- Find BPS age-at-first-marriage figures (Susenas) after 2017 to test whether the youth-share jump shows up as later marriage.
- Commit a script for the UN marriage table (C18).
