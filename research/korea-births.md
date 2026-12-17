# Korea's missing babies: shorter hours, later weddings

- Site folder: `public/work/korea-births/` · Slug: `korea-s-missing-babies-shorter-hours-later-weddings`
- Article text read for this note: the English draft and the Indonesian argument rewrite ("Bayi Korea yang hilang: masalahnya ada di pernikahan, bukan jam kerja"), as held in the site repo on `main` @ ba94890. The published text lives in the site database and may have been edited since.
- Scripts: `studies/five-life-studies/ch_others.py` (KOREA block: tfr, hours-and-births, outside-marriage, bok-levers), `studies/deep-batch-3/charts.py` (section 4: marriage-age-asia). The crude marriage rates in the rewrite are typed into the site's scrolling-story file, not into a script on this branch.
- Note written: 2026-12-17

## The question

South Korea has the lowest fertility rate in the world, and the usual explanation is long working hours and house prices. The study asks whether those fit the data, and argues that the decline runs mainly through marriage: Korean babies are almost all born to married couples, so fewer and later weddings mean fewer births.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | World Bank fertility rate for Korea (SP.DYN.TFRT.IN), via FRED; underlying data from Statistics Korea | TFR by year | https://fred.stlouisfed.org/data/SPDYNTFRTINKOR | World Bank CC BY 4.0 | to 2023 | 2026-12-17: values for 1970, 1983, 2000, 2010, 2015, 2023 match. The article cites index.go.kr, which was not opened |
| S2 | Korea Herald, 26 Feb 2025 (Statistics Korea preliminary 2024 births) | Births 238,343 (+3.6%), TFR 0.75 (2024) and 0.72 (2023), marriages 222,422 (+14.9%, biggest rise since 1970), about 95% of babies to married couples | https://www.koreaherald.com/article/10429076 | News, all rights reserved | Feb 2025 | 2026-12-17: reachable, figures match |
| S3 | Korea Times, "Korea's births rise 6.7% to 254,300 in 2025" | Births 2025, TFR 0.80, mothers' average age 33.8 | https://koreatimes.co.kr/southkorea/society/20260826/koreas-births-rise-67-to-254300-in-2025 | News, all rights reserved | 26 Aug 2026 | 2026-12-17: reachable |
| S4 | Korea Herald, 16 Mar 2023, "Amid changing social norms, more Koreans tie the knot at older age" | 2022 marriages 192,000, lowest since 1970; 1996 435,000 | https://www.koreaherald.com/view.php?ud=20230316000657 | News, all rights reserved | Mar 2023 | 2026-12-17: reachable |
| S5 | Korea Times, "Marriages in Korea rise for first time in 12 years in 2023" | First-marriage age 34.0 (men), 31.5 (women), 2023 | https://www.koreatimes.co.kr/amp/southkorea/society/20240319/marriages-in-korea-rise-for-first-time-in-12-years-in-2023 | News, all rights reserved | Mar 2024 | 2026-12-17: reachable, match |
| S6 | Asia Business Daily, "Increase in births outside of marriage driven by changing social attitudes" | 5.8% of 2024 births outside marriage | https://www.asiae.co.kr/en/article/2025082712020265364 | News, all rights reserved | 27 Aug 2025 | 2026-12-17: reachable, matches |
| S7 | Asia Business Daily, "BOK report on 'Causes, impacts, and measures of ultra-low fertility and ultra-aged society'" | Bank of Korea model levers and Gallup survey | https://view.asiae.co.kr/en/article/2023120310223566631 | News, all rights reserved | 3 Dec 2023 | 2026-12-17: reachable, all figures match |
| S8 | Penn World Table 10.0 (Feenstra, Inklaar, Timmer), via owid/owid-datasets on GitHub | Annual hours worked per person engaged, to 2019 | https://github.com/owid/owid-datasets | PWT is CC BY 4.0; repo archived 14 Apr 2025 | PWT 10.0 | 2026-12-17: CSV downloaded, recomputed |
| S9 | OECD Family Database, births outside marriage, via owid/owid-datasets | Share of births outside marriage by country, latest 2012 to 2014 | https://github.com/owid/owid-datasets | OECD terms; repo archived | to 2014 | 2026-12-17: CSV downloaded, recomputed |
| S10 | UN World Marriage Data (estimated mean age at marriage) and UN WPP 2015 fertility, via owid/owid-datasets | Age at marriage by sex; TFR by five-year period | https://github.com/owid/owid-datasets | UN DESA terms; repo archived | WMD to 2017; WPP 2015 | 2026-12-17: both CSVs downloaded, recomputed |
| S11 | Our World in Data, "Marriage rate per 1,000 inhabitants" (OECD Family Database) | Crude marriage rate by country and year | https://ourworldindata.org/grapher/marriage-rate-per-1000-inhabitants | CC BY 4.0 (OWID), OECD terms for the data | page updated Oct 2026, data to 2022 | 2026-12-17: current CSV read; the article used an older owid-datasets copy that was not located |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | TFR 4.53 (1970), 2.06 (1983), 1.48 (2000), 1.23 (2010), 1.24 (2015), 0.72 (2023) | as stated | S1 | typed into `studies/five-life-studies/ch_others.py` (tfr) | checked at source |
| C2 | TFR 0.75 (2024) and 0.80 (2025) | as stated | S2, S3 | typed into `studies/five-life-studies/ch_others.py` | checked at source |
| C3 | 0.72 is the lowest in the world; Korea under replacement (2.1) since the early 1980s | 2.06 in 1983 | S1 | text only | checked at source |
| C4 | 100 adults at 0.72 make 36 children and about 13 grandchildren | 36, 12.96 | arithmetic | none | recomputed |
| C5 | Hours per worker fell from 2,919 (1970) to 1,980 (2019), "about a third" | 2,918.9, 1,979.5, -32% | S8 | `studies/five-life-studies/ch_others.py` (hours-and-births) | recomputed |
| C6 | Japan 1,691 and Germany 1,386 hours in 2019 | 1,691.1, 1,386.2 | S8 | none (recomputed for this note) | recomputed |
| C7 | Births outside marriage around 2014: Chile 71.1, France 56.7, Sweden 54.6, UK 47.6, US 40.2, Germany 35.0, Italy 28.8, Japan 2.3, Korea 1.9% | as stated (France and UK 2012, Chile 2013, others 2014) | S9 | `studies/five-life-studies/ch_others.py` (outside-marriage) | recomputed |
| C8 | 5.8% of Korean births outside marriage in 2024 | 5.8% | S6 | chart note in `studies/five-life-studies/ch_others.py` | checked at source |
| C9 | About 94% of Korean babies born to married couples, on average two and a half years after the wedding | see note | S2, S6 | text only | unverified |
| C10 | Marriages fell from about 400,000 in 1996 | see note | S4 | text only | unverified |
| C11 | About 193,000 marriages in 2021 and about 192,000 in 2022, the lowest since records began in 1970 | 192,000 (2022), down 0.4% | S4 | text only | checked at source |
| C12 | First-marriage age 2023: men 34.0, women 31.5 | as stated | S5 | text only | checked at source |
| C13 | Marriages 222,422 in 2024, +14.9%, biggest jump since 1970; officials point to pandemic-delayed weddings and new incentives | as stated; the pandemic rebound is in S2 and the Korea Times; incentives not checked | S2 | text only | checked at source |
| C14 | Births +3.6% in 2024, first rise in nine years; +6.7% in 2025 to about 254,300 | as stated | S2, S3 | text only | checked at source |
| C15 | Mothers' average age 33.7 in 2024 (footnote) | see note | S3 | text only | unverified |
| C16 | Bank of Korea model: less urban crowding +0.41, more births outside marriage +0.16, more young people in work +0.12, parental leave +0.10, family spending +0.06, house prices to 2015 +0.002; combined up to 0.85 | as stated | S7 | typed into `studies/five-life-studies/ch_others.py` (bok-levers) | checked at source |
| C17 | Gallup survey in the same report: desired children 0.73 under high competition pressure vs 0.87 under low | as stated (2,000 adults aged 25 to 39) | S7 | text only | checked at source |
| C18 | Crude marriage rate: Korea 10.6 (1980), 9.4 (1996), 5.2 (2017); Japan 10.0 (1970), 6.7 (1980), 4.9 (2017) | as stated in the current OWID series | S11 | no script on this branch | checked at source |
| C19 | UN age at marriage, Korea: women 23.3 (1970) to 31.5 (2015), men 27.2 to 33.9 | as stated | S10 | none (recomputed for this note) | recomputed |
| C20 | 19 Asian countries, women's age at marriage and TFR 2010-2015 (Bangladesh 18.8 / 2.23 ... Korea 31.5 / 1.26; Indonesia 22.4 / 2.50) | all 13 named pairs match | S10 | `studies/deep-batch-3/charts.py` (marriage-age-asia) | recomputed |
| C21 | Every country in the chart with women marrying at 25 or older has under 2 children per woman | China 1.55, Malaysia 1.97, Singapore 1.23, Japan 1.40, Hong Kong 1.20, Korea 1.26 | S10 | `studies/deep-batch-3/charts.py` | recomputed |
| C22 | Across 179 countries with both figures, correlation is -0.62 | 179, -0.625 | S10 | `studies/deep-batch-3/charts.py` (printed) | recomputed |
| C23 | Hours fell while births fell, so "they work too much" cannot be the whole story | reading of C5 | S8 | none | interpretation |
| C24 | Korean births fall mainly through marriage; pressure works by making marriage feel out of reach | argument from C7 to C14 | none | none | interpretation |
| C25 | The 2024 to 2025 rise in births after the 2024 marriage jump fits the marriage story | reading of C13, C14; two years only | S2, S3 | none | interpretation |
| C26 | The share of young unmarried Indonesians is rising fast | no source given in the article | none | none | unverified |

Unverified claims:

- C9: The Korea Herald (S2) says about 95% of 2024 babies were born to married couples, and S6 gives 5.8% outside marriage, so "about 94%" is the 2024 complement and fine. The "two and a half years after the wedding" figure was not found. S6 instead says 35.0% of births came within two years of marriage (52.6% of first births). The average gap needs a Statistics Korea birth statistics table.
- C10: The Korea Herald (S4) gives 435,000 marriages in 1996, not about 400,000. Either the article rounded down hard or it used another year (marriages were near 400,000 in the late 1990s). Use 435,000 for 1996 or name the year that had about 400,000.
- C15: The Korea Times (S3) gives 33.8 for 2025, "up 0.2 years", which implies 33.6 for 2024, not 33.7. The 2024 figure may have been revised from a preliminary 33.7. Check the Statistics Korea final 2024 birth statistics.
- C26: The rewrite says the share of young unmarried Indonesians is rising fast, with no number or source. A sibling study on the site (what waiting costs) may hold the figure; this note did not trace it.

## How the data was cleaned

- TFR points, BOK levers and the Korea 2024 outside-marriage share are typed into `ch_others.py`. The tfr chart draws only the listed years joined by a dashed line, so gaps between them are not data.
- hours-and-births reads PWT 10.0 "Annual working hours per worker" for South Korea from 1970; the series ends in 2019.
- outside-marriage takes each country's latest year in the OECD file (2012 to 2014).
- marriage-age-asia: for each country, the latest UN estimate of women's mean age at marriage from 2005 on, joined to the WPP 2015 TFR value labelled 2015 (the 2010-2015 period). "South Korea" in the fertility file is renamed "Korea" to match. Correlation over all 179 joined countries; the chart shows 19 Asian countries.
- The UN age at marriage is the singulate mean age at marriage, estimated from the share never married. It differs from the registered first-marriage age used in C12.

## Caveats

- Every chart is a trend or a comparison, not a cause. Hours, housing, marriage and births moved together for fifty years along with education, women's work and urbanisation.
- The BOK figures are model estimates, read through a news report; the report itself was not opened.
- No long series of Korean house prices was used.
- Hours are an average over all workers and say nothing about the hours of young couples.
- Two years of rising births after a marriage rebound driven partly by pandemic-delayed weddings may not last.

## Open questions

- Plot Korean marriages (year t) against births (year t+1 and t+2) from KOSIS vital statistics, 1990 to 2025, to test the lag the article relies on.
- Pull births by marriage duration from Statistics Korea's birth statistics to replace the unsourced "two and a half years" with a real distribution.
- Add a Korean house price index (KB Kookmin or Korea Real Estate Board, from 1986) next to the marriage rate to test the housing story directly, not only through the BOK model.
- Repeat the marriage-age-asia chart with UN World Marriage Data 2019 and WPP 2024 to see whether the -0.62 correlation holds on newer data.
- For Indonesia, compute the share of never-married women aged 25 to 29 from BPS Susenas or the 2020 census to back the closing claim.
