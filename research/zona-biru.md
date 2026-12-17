# Zona biru lebih banyak dijual daripada dibuktikan

- Site folder: `public/work/zona-biru/` · Slug: `zona-biru-lebih-banyak-dijual-daripada-dibuktikan`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` and the English rewrite in `app/lib/projectArguments/en/fifty2.ts` on `main` @ ba94890. Both carry the same numbers. The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/old_charts.py` (fits the income model, ranks the residuals, counts the verified oldest people per country, draws all three charts)
- Note written: 2026-12-17

## The question

Wellness media sells "blue zones" as places that found the secret to a long life. The study asks whether the countries that hold a blue zone actually live longer than their income would predict, and whether those countries show up on the list of people whose extreme age has been checked with documents.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Our World in Data, life expectancy (UN World Population Prospects 2022 and others), via TidyTuesday 2023-12-05, `life_expectancy.csv` | Entity, code, year, life expectancy at birth; data to 2021 | https://github.com/rfordatascience/tidytuesday/tree/main/data/2023/2023-12-05 | TidyTuesday repo CC0 1.0; Our World in Data publishes its data under CC BY 4.0 (OWID page not opened for this note) | Release 2023-12-05, data to 2021 | 2026-12-17: reachable; downloaded and recomputed |
| S2 | Wikipedia, "List of the verified oldest people", via frankiethull/centenarians and TidyTuesday 2023-05-30, `centenarians.csv` | 200 rows: 100 women, 100 men; birth and death dates, age, place of death or residence, still alive | https://github.com/rfordatascience/tidytuesday/tree/main/data/2023/2023-05-30 | TidyTuesday repo CC0 1.0; frankiethull/centenarians MIT; Wikipedia text CC BY-SA 4.0 | Snapshot of the Wikipedia list, May 2023 (12 people still alive then) | 2026-12-17: reachable; downloaded and recomputed |
| S3 | World Bank GDP (current US$) and population, via datasets/gdp and datasets/population on GitHub | Country-year values; 2019 GDP and population for the model, 2000 population for the rate per 10 million | https://github.com/datasets/gdp and https://github.com/datasets/population | ODC PDDL on the repackaged files; World Bank data CC BY 4.0 | Fetched 2026-12-17 (same files as the Olympic medals note) | 2026-12-17: reachable; downloaded and recomputed |
| S4 | Wikipedia, "Blue Zone" | Which places are called blue zones, criticism, the Okinawa family register, the 2024 review | https://en.wikipedia.org/wiki/Blue_Zone | CC BY-SA 4.0 | Live page | 2026-12-17: reachable; names four zones (Okinawa, Sardinia, Nicoya, Ikaria), Loma Linda only as a later possibility |
| S5 | Wikipedia, "Sogen Kato" | The 2010 Tokyo case and the national check that followed | https://en.wikipedia.org/wiki/Sogen_Kato | CC BY-SA 4.0 | Live page | 2026-12-17: reachable; figures match |
| S6 | UCL Institute of Education news, 13 September 2024, "UCL demographer's work debunking Blue Zone regions of exceptional lifespans wins Ig Nobel prize" | Newman's award and his finding on poverty and birth certificates | https://www.ucl.ac.uk/ioe/news/2024/sep/ucl-demographers-work-debunking-blue-zone-regions-exceptional-lifespans-wins-ig-nobel-prize | UCL website terms | Published 2024-09-13 | 2026-12-17: reachable; figures match |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | "Zona biru" is five places: Okinawa, Sardinia, Ikaria, Nicoya and Loma Linda | five places | S4 | text only | unverified |
| C2 | The idea has become books, diets, a multimillion-dollar company and a Netflix series | as quoted | S4 (quoting a 2024 review) | text only | checked at source |
| C3 | Expected life expectancy computed for 155 countries from income per person in 2019, population over 1 million | 155 | S1, S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C4 | Gap from the income estimate and rank: Chile +3.5 (29 of 155), Spain +3.3 (30), Costa Rica +3.1 (33), Greece +3.1 (35), South Korea +2.9 (39), Italy +2.8 (42), Japan +2.7 (46), Indonesia −0.4 (90), United States −4.7 (139) | +3.51, +3.33, +3.14, +3.08, +2.86, +2.75, +2.67, −0.38, −4.75; same ranks | S1, S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C5 | Blue zone countries live about 3 years longer than their income predicts | Japan, Italy, Greece, Costa Rica: +2.7 to +3.1, mean +2.9 | S1, S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C6 | Japan ranks 46th; 45 countries sit further above their income estimate | 46; 45 | S1, S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C7 | South Korea's life expectancy was 54 in 1960, 13 years behind Japan | 54.3 vs 67.7 (gap 13.4) | S1 | `studies/fifty-articles/old_charts.py` | recomputed |
| C8 | By 2021 South Korea and Japan were almost the same, about 84 | 83.7 and 84.8 | S1 | `studies/fifty-articles/old_charts.py` | recomputed |
| C9 | Chile rose from 57 to about 79 | 57.0 (1960), 78.9 (2021) | S1 | `studies/fifty-articles/old_charts.py` | recomputed |
| C10 | Costa Rica fell to 77 in 2021, below Chile | 77.0 (79.4 in 2019) | S1 | `studies/fifty-articles/old_charts.py` | recomputed |
| C11 | Korea's gain came from rising income, health care for everyone and falling infant deaths | no figure | none cited | text only | interpretation |
| C12 | The verified list holds the 100 oldest women and 100 oldest men | 100 + 100 | S2 | `studies/fifty-articles/old_charts.py` | recomputed |
| C13 | The 200 were born 1856 to 1911; mean age 115.6 for women, 112.5 for men | 1856-06-15 to 1911-12-05; 115.6; 112.5 | S2 | text only (this note recomputed it) | recomputed |
| C14 | Count and rate per 10 million (2000 population): Japan 46 (3.6), United States 66 (2.3), Spain 9 (2.2), France 12 (2.0), Italy 9 (1.6), United Kingdom 9 (1.5), Brazil 6, China 2, Indonesia, Costa Rica and Greece 0 | 3.63, 2.34, 2.22, 1.97, 1.58, 1.53; Brazil 0.34, China 0.02 | S2, S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C15 | France's 12 include two people from its overseas territories | three in the file | S2 | `studies/fifty-articles/old_charts.py` | unverified |
| C16 | Italy sits below Spain and France on the rate per 10 million | 1.58 vs 2.22 and 1.97 | S2, S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C17 | The list is dominated by rich countries with tidy birth records since the 19th century | no figure | S2 | text only | interpretation |
| C18 | Greece has about 11 million people and Costa Rica about 4 million | 10.8m and 3.9m in 2000 (Costa Rica 5.0m in 2019) | S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C19 | At Spain's rate one would expect about 2 people from Greece and 1 from Costa Rica | 2.4 and 0.9 | S2, S3 | text only (this note recomputed it) | recomputed |
| C20 | Okinawa's family records were largely destroyed in 1945 and rebuilt after the war | as stated | S4 | text only | checked at source |
| C21 | In 2010 police in Tokyo found the body of a man recorded as 111 who had most likely died in 1978, more than 30 years earlier | found 27 July 2010; likely died November 1978 | S5 | text only | checked at source |
| C22 | A national check found 234,354 people over 100 whose status was unknown; more than 77,000 would be over 120 | 234,354; 77,000 | S5 | text only | checked at source |
| C23 | Saul Justin Newman (UK) found extreme-age rates are higher where poverty is high and birth certificates are few | as stated | S6 | text only | checked at source |
| C24 | That work won the first Ig Nobel in demography, 12 September 2024 | 12 Sep 2024 | S6 | text only | checked at source |
| C25 | The income estimate explains about 74% of the difference between countries | R² 0.738 | S1, S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C26 | 2019 was used so the pandemic does not affect the numbers | year 2019 | none | `studies/fifty-articles/old_charts.py` | from script |
| C27 | The rate per 10 million uses World Bank population for 2000 | year 2000 | S3 | `studies/fifty-articles/old_charts.py` | recomputed |
| C28 | Life expectancy data covers 155 countries, 1960 to 2021 | last year 2021 | S1 | `studies/fifty-articles/old_charts.py` | recomputed |
| C29 | Quitting smoking, affordable health care and blood pressure checks are clearly proven, unlike blue zone recipes | no figure | none cited | text only | interpretation |

Unverified claims:

- C1: the article's footnote [1] cites Wikipedia "Blue Zone" for the list of regions. That page names four suggested zones (Okinawa, Sardinia, Nicoya, Ikaria). It mentions Martinique as a possible zone added in 2019, and Loma Linda and Singapore only as possibilities discussed later. The five-place list with Loma Linda is the common one in popular books, but the cited source does not give it.
- C15: the file has three entries under France with a territory in brackets: French Guiana, Saint Barthélemy and Martinique. With nine plain "France" rows that makes 12, so the count of 12 is right, but the technical note should say three, not two.

Notes on checked claims:

- C5: the four countries in the sentence are Japan, Italy, Greece and Costa Rica. The United States, home of Loma Linda, sits at −4.7. If the article keeps Loma Linda as a blue zone (C1), the sentence should say it means four of the five host countries.
- C18: "about 4 million" for Costa Rica is the 2000 population used for the rate. In 2019 it was 5.0 million. The sentence reads as present tense.
- C21: the Wikipedia body text gives the find date, the place (Adachi, Tokyo; police and ward officials) and the likely death in November 1978 at 79. The age 111 appears only in the titles of the cited news reports.
- C23: the UCL page describes Newman as a UCL researcher (Centre for Longitudinal Studies). It does not state his nationality. "Dari Inggris" works as "based in the UK"; the English rewrite says "British researcher", which the source does not support.

## How the data was cleaned

1. Life expectancy (S1): keep rows whose code is exactly three letters. This drops Our World in Data's own aggregates (codes starting `OWID_`) and regions with no code.
2. Take 2019 and join World Bank GDP (current US$) and population (S3) on the three-letter code. Countries missing from either World Bank file drop out.
3. GDP per person = GDP / population. Keep countries with population over 1 million. This leaves 155.
4. Fit ordinary least squares: life expectancy on a constant and log GDP per person (statsmodels in the script; numpy least squares in this note's check, same result). The residual is actual minus fitted. Rank residuals from largest to smallest.
5. The time chart uses S1 from 1960 for seven countries; no other filtering.
6. Verified oldest people (S2): strip any text in brackets from the place field, so "France (Martinique)" counts as France. Count people per country. Divide by World Bank 2000 population for 11 hand-picked countries and multiply by 10 million.
7. No numbers are typed in by hand.

## Caveats

- GDP is in current US dollars, not adjusted for prices (PPP). A PPP version would move some countries' residuals and ranks.
- The model is one line on one variable. A residual of +3 years mixes health systems, smoking, diet, inequality and data quality. It does not isolate any of them.
- Life expectancy is national. Okinawa, Sardinia, Ikaria and Nicoya are small regions inside larger countries and cannot be seen in this data.
- The oldest list records the country of death or residence, not the region, and not where the person was born.
- The list is a May 2023 snapshot of a Wikipedia page. Twelve people were still alive then, so ages and the membership of the list have changed since.
- A verified list only includes people with full documents. It is biased toward countries with old, reliable birth registration, which the article says itself. A zero for Greece or Costa Rica fits both "no extreme ages there" and "ages there cannot be verified".
- With 200 people, small countries are expected to have one or two at most. The zero for Costa Rica is well within chance (expected 0.9 at Spain's rate).

## Open questions

- Refit the 2019 model with GDP per person in PPP terms and see whether Japan, Italy, Greece and Costa Rica still sit in the same band as Spain, Chile and South Korea.
- Use regional life expectancy (for example Japan's prefectures or Italy's regions from national statistics offices) to compare Okinawa and Sardinia with the rest of their own countries, over time.
- Check the live Wikipedia verified-oldest list against the 2023 snapshot and see whether the country counts shift.
- Look at where people on the list were born, not where they died, using the Gerontology Research Group or LongeviQuest records, to test the "tidy records" explanation directly.
- Test the Korea explanation (C11) with infant mortality and health spending series instead of leaving it as a reading.
