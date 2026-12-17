# Paspor Indonesia lemah bukan hanya karena kita belum kaya

- Site folder: `public/work/paspor/` · Slug: `paspor-indonesia-lemah-bukan-hanya-karena-kita-belum-kaya`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/pass_charts.py` (fits the income line, ranks the gaps and draws `pendapatan.png`, `tetangga.png`, `naik-cepat.png`, `syarat-masuk.png`, `98-tujuan.png`, `pendapatan-sama.png`), with `studies/fifty-articles/style.py`. The script reads a prepared `data/pass/merged.csv` (Henley 2025 joined to GDP per capita, with `pc`, `lpc`, `gap`, `gaprank`); the code that built that file is not on this branch. This note rebuilt it from the public sources (see cleaning) and got the same numbers.
- Note written: 2026-12-17

## The question

A weak passport is usually explained as the price of a country that is not yet rich. The study asks how much of Indonesia's low visa-free count income actually explains, how big the leftover is, and where that leftover sits on the map.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2025-09-09, Henley Passport Index (`rank_by_year.csv`, `country_lists.csv`), curated by Brenden Smith and Jen Richmond from the Henley API | Rank and visa-free count per passport 2006 to 2025; for 2025, the destination list by entry type (visa free, on arrival, ETA, e-visa, visa required) | https://github.com/rfordatascience/tidytuesday/tree/main/data/2025/2025-09-09 | TidyTuesday repo CC0 1.0; Henley site says "All rights reserved" and states no reuse licence for the index | TidyTuesday release 9 Sep 2025 | 2026-12-17: both CSVs downloaded; all Henley numbers recomputed and matched |
| S2 | Henley & Partners, "About the Henley Passport Index" | Scoring rule (visa free, on arrival, visitor permit and ETA count as 1; e-visa and visa required as 0); data from IATA | https://www.henleyglobal.com/passport-index/about | © Henley & Partners, all rights reserved; terms on separate page | page as of December 2026 | 2026-12-17: reachable; scoring rule matches the article's technical note |
| S3 | World Bank WDI GDP (current US$) and population, via the datasets/gdp and datasets/population GitHub mirrors | Country-year GDP and population | https://github.com/datasets/gdp and https://github.com/datasets/population | CC BY 4.0 (datapackage.json) | mirrors now run to 2025; the study used the latest year 2019 to 2024 | 2026-12-17: both downloaded; Indonesia 2024 GDP per capita 4,925 USD |
| S4 | datasets/country-codes | ISO2 to ISO3 lookup used for this note's rebuild of the join | https://github.com/datasets/country-codes | ODC PDDL | as downloaded 2026-12-17 | 2026-12-17: downloaded; used only to rebuild the join (the original used pycountry) |
| S5 | Wikipedia, "Visa policy of the Schengen Area" | Visa-waiver dates, reciprocity rule, the 2020 Indonesia meeting | https://en.wikipedia.org/wiki/Visa_policy_of_the_Schengen_Area | CC BY-SA 4.0 | page as read in December 2026 | 2026-12-17: reachable; all four dates, the reciprocity rule and the 2020 meeting found |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 191 countries have both Henley and GDP data | 191 | S1, S3 | `studies/fifty-articles/pass_charts.py` (reads `merged.csv`) | recomputed |
| C2 | Indonesian GDP per capita about 4,900 dollars | 4,925 (2024) | S3 | upstream of `studies/fifty-articles/pass_charts.py` | recomputed |
| C3 | Income line predicts about 96 destinations for Indonesia; actual 74; short by 22 | 95.9; 74; gap -22 | S1, S3 | `studies/fifty-articles/pass_charts.py` (`np.polyfit` on `lpc`) | recomputed |
| C4 | Malaysia's income is 2.4 times Indonesia's and opens 181 destinations | 2.41x; 181 | S1, S3 | `studies/fifty-articles/pass_charts.py` | recomputed |
| C5 | Each tenfold rise in income adds about 71 destinations; income explains 68% of the variation (32% left) | slope 70.7; R² 0.682 | S1, S3 | `studies/fifty-articles/pass_charts.py` | recomputed |
| C6 | Scatter labels 2025: Timor-Leste 95, Thailand 81, Philippines 65, Vietnam 50, Singapore 193, UAE 184 | as listed | S1 | `studies/fifty-articles/pass_charts.py` | recomputed |
| C7 | Gap from income line, Southeast Asia: Malaysia +58 (rank 2 of 191), Timor-Leste +39 (16), Brunei +10, Singapore +6, Myanmar -12, Indonesia -22 (143), Laos -23, Philippines -24, Cambodia -26, Thailand -27, Vietnam -45 (171) | as listed | S1, S3 | `studies/fifty-articles/pass_charts.py` (chart `tetangga`) | recomputed |
| C8 | Timor-Leste's income per person is about a quarter of Indonesia's, yet its passport opens 95 destinations | 0.27; 95 | S1, S3 | derived | recomputed |
| C9 | Entry types 2025: Indonesia 45 / 25 / 4 / 30 / 122; Timor-Leste 66 / 26 / 3 / 37 / 94; Malaysia 139 / 35 / 7 / 17 / 28 (visa free, on arrival, ETA, e-visa, visa required) | as listed | S1 | `studies/fifty-articles/pass_charts.py` (chart `syarat-masuk`) | recomputed |
| C10 | 98 destinations require a visa for Indonesians but not for Malaysians | 98 | S1 | `studies/fifty-articles/pass_charts.py` (chart `98-tujuan`) | recomputed |
| C11 | Of the 98: 29 Schengen, 20 overseas territories, 11 other Europe, 11 Americas, 8 Africa, 5 Caribbean, 5 Asia, 5 Oceania, 4 Middle East; 60 in Europe or Western overseas territories | as listed; 60 | S1 | `studies/fifty-articles/pass_charts.py` | recomputed |
| C12 | All 29 Schengen states are visa free for Malaysia and visa required for Indonesia | 29 | S1 | `studies/fifty-articles/pass_charts.py` | recomputed |
| C13 | UK, Australia and South Korea give Malaysia an ETA while Indonesians need a visa | ETA for MY; visa required for ID | S1 | computed for this note from `country_lists.csv` | recomputed |
| C14 | Saudi Arabia gives Malaysia visa on arrival; Indonesia visa required; China and South Korea are in the 98 | as stated | S1 | computed for this note | recomputed |
| C15 | UAE rose from 77 (2014) to 113 (2015) and 184 (2025), 36 in a year | 77, 113, 184 | S1 | `studies/fifty-articles/pass_charts.py` (chart `naik-cepat`) | recomputed |
| C16 | Malaysia from 151 to 181, Indonesia from 43 to 74 (2010 to 2025); Timor-Leste 95 in 2025 | 151, 181; 43, 74; 95 | S1 | `studies/fifty-articles/pass_charts.py` | recomputed |
| C17 | Schengen waiver: UAE 6 May 2015, Timor-Leste 26 May 2015, Colombia 3 Dec 2015, Peru 15 Mar 2016 | dates | S5 | none | checked at source |
| C18 | Among 55 countries with GDP per capita 3,000 to 10,000 dollars, 17 with Schengen waiver have median 129; 38 without have median 65 | 55; 17, 129; 38, 65 | S1, S3 | `studies/fifty-articles/pass_charts.py` (chart `pendapatan-sama`; "Schengen" = France in the visa-free, on-arrival or ETA list) | recomputed |
| C19 | Examples: Colombia 132, Peru 143, Ukraine 147 (with); Indonesia 74, Thailand 81, Vietnam 50 (without); Honduras and Guatemala in the first group | as listed | S1 | `studies/fifty-articles/pass_charts.py` | recomputed |
| C20 | The EU requires reciprocity from waived countries | rule | S5 | none | checked at source |
| C21 | Indonesia discussed reciprocal visa-free access with ambassadors of 20 EU states in 2020 | 2020 meeting | S5 | none | checked at source |
| C22 | Indonesia has 280 million people | 283.5 million (2024) | S3 | none | checked at source |
| C23 | Henley changed its method in 2018, so every country jumps that year | median count 80 (2017) to 93 (2018); the method change itself is not documented in S1 or S2 | S1 | computed for this note | unverified |
| C24 | Henley count = visa free + on arrival + ETA; e-visa counts as visa required | rule | S2 | `studies/fifty-articles/pass_charts.py` | checked at source |
| C25 | Most of the gap is about treaties, not income; one EU agreement opens almost 30 destinations | argument | C10, C11, C15, C18 | none | interpretation |
| C26 | The pattern makes "too poor and too risky" an insufficient explanation; correlation, not proof | argument | C18 | none | interpretation |

Unverified claims:

- C23: The jump is real in S1 (median visa-free count goes from 80 in 2017 to 93 in 2018). The TidyTuesday readme and the Henley "About" page do not mention a 2018 method change, so the cause named in the article was not found at a source. It may still be right (Henley has changed its destination list over time); a Henley press release or methodology note from 2018 would settle it.

## How the data was cleaned

1. Henley 2025 visa-free count per passport from `rank_by_year.csv` (S1), ISO2 codes.
2. GDP per capita = World Bank GDP in current US$ / population, latest year between 2019 and 2024 for each country (2024 for almost all). The original join used pycountry for ISO2 to ISO3; this note used S4 and got the same 191 countries.
3. Fit visa-free count on log10 GDP per capita (ordinary least squares, `np.polyfit`). Gap = actual minus fitted; rank 1 = most above the line.
4. Entry-type counts: length of each JSON list in `country_lists.csv` for Indonesia, Timor-Leste, Malaysia. The script unwraps lists stored as a list inside a list.
5. The 98 destinations: Indonesia's visa-required set minus Malaysia's. Grouped as Schengen (a fixed list of 29 codes), "overseas territory" (any code with no region in `rank_by_year.csv`, that is, a destination that issues no passport in the index), else the Henley region.
6. Schengen waiver flag for the 55-country comparison: France appears in the passport's visa-free, on-arrival or ETA list.
7. Time series: drops rows with a count of 0 (Henley left some passport-years blank as 0, for example Timor-Leste before 2017).

## Caveats

- No measure of migration risk, visa refusal rates or overstays, which surely drive destination decisions.
- Henley counts destinations equally; the 29 Schengen states are worth more than 29 points in practice.
- The income line uses income only; colonial ties, regional blocs and politics are not modelled. The leftover is "not income", not "treaties" by proof.
- The Henley series has a level shift in 2018; compare countries within a year rather than one country across distant years.
- Henley lists are a snapshot for 2025; Indonesia's actual access to some destinations (for example China, South Korea) may differ by visa programme and date.
- `merged.csv` is not built by any script on this branch, so the chart script cannot be rerun from raw files alone.

## Open questions

- Add a prep script that builds `merged.csv` from S1 and S3 (the steps above) so the study reruns end to end.
- Add EU visa statistics (Schengen visa refusal rate by nationality, published yearly by the European Commission) as a second predictor next to log income and see how much of Indonesia's -22 it absorbs.
- Use `rank_by_year.csv` to list every country whose count jumped by 25 or more in a single year, and match each jump to a treaty date on Wikipedia.
- Repeat the 98-destination split against Thailand and the Philippines, which have similar incomes, to see if the Schengen block is the whole story.
- Track ASEAN or OIC membership as a dummy variable in the regression to test regional-bloc effects.
