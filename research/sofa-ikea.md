# Sofa IKEA murah cuma di negara kaya

- Site folder: `public/work/sofa-ikea/` · Slug: `sofa-ikea-murah-cuma-di-negara-kaya`
- Article text read for this note: the draft dumped from `app/lib/projectDrafts.ts` on `main` @ ba94890 (title, claim, method, facts, blocks, captions, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/ikea_charts.py` (draws `harga-dolar.png`, `indeks-pendapatan.png`, `hari-pendapatan.png`, `peringkat.png` and prints the Indonesia estimate), with `studies/fifty-articles/style.py`.
- Note written: 2026-12-17

## The question

IKEA sells itself as good furniture at prices many people can afford. The study asks whose "affordable" that is: does IKEA set lower prices where incomes are lower, or does a similar dollar price land as a very different burden from one country to the next?

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2026-10-27 "IKEA Sofas and Their Swedish Places", `ikea_seating.csv`, compiled by Georgios Karamanis from ikea.com, with USD conversion from the fawazahmed0 currency API | Every sofa and armchair on ikea.com in 50 countries, local and USD price, item number | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-10-27 | TidyTuesday repo CC0 1.0; exchange rates CC0; product listings from ikea.com (no licence stated); place names ODbL (not used here) | prices of 28 September 2026 | 2026-12-17: CSV downloaded again; every price, index, day count and rank recomputed and matched |
| S2 | World Bank GDP (current US$, NY.GDP.MKTP.CD) via the `datasets/gdp` GitHub mirror | GDP by country and year | https://github.com/datasets/gdp | CC BY 4.0 (datapackage); World Bank data CC BY 4.0 | mirror version 2026, year 2024 used | 2026-12-17: `data/gdp.csv` downloaded; 2024 values reproduce every per-capita figure |
| S3 | World Bank population (SP.POP.TOTL) via the `datasets/population` GitHub mirror | Population by country and year | https://github.com/datasets/population | datapackage says ODC-PDDL 1.0; World Bank source CC BY 4.0 | year 2024 used | 2026-12-17: `data/population.csv` downloaded; matched |
| S4 | IKEA Singapore, "One brand, many companies" | Who runs IKEA in each market | https://www.ikea.com/sg/en/this-is-ikea/about-us/one-brand-many-companies-pubfbf7692a | ikea.com terms | live page | 2026-12-17: reachable; Singapore, Malaysia, Thailand listed under IKANO Group, Indonesia under Dairy Farm Group |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | All sofas and armchairs on ikea.com in 50 countries on 28 September 2026, in local currency and US dollars | 50 countries | S1 | none | checked at source |
| C2 | KLIPPAN two-seater (item 403.993.14) sold in 49 of 50 countries; Indonesia not in the data | 49 (India has none); no Indonesia | S1 | `studies/fifty-articles/ikea_charts.py` | recomputed |
| C3 | KLIPPAN from 285 dollars (Japan) to 677 (Mexico), median 413; "about two times" apart | 285.22; 676.58; 412.74; 2.4 times | S1 | `studies/fifty-articles/ikea_charts.py` (chart `harga-dolar`) | recomputed |
| C4 | Thailand 298, Philippines 304, Singapore 359, Switzerland 361, US 449, Malaysia 489, Egypt 580, Israel 654 | as listed (Switzerland 360.5) | S1 | `studies/fifty-articles/ikea_charts.py` | recomputed |
| C5 | Price index from 111 products sold in at least 30 countries; correlation with log GDP per capita -0.07 | 111; -0.067 | S1, S2, S3 | `studies/fifty-articles/ikea_charts.py` (chart `indeks-pendapatan`) | recomputed |
| C6 | Index: Thailand 76, Philippines 79, Malaysia 87; Mexico 165, Morocco 145, Egypt 120, Switzerland 120 (Thailand 24% and Philippines 21% below median; Mexico 65%, Morocco 45%, Egypt 20% above) | as listed; Japan 78, South Korea 83 | S1 | `studies/fifty-articles/ikea_charts.py` | recomputed |
| C7 | KLIPPAN in days of average income: Switzerland 1.2, Singapore 1.4, US 1.9, Japan 3.1, Thailand 14.7, Malaysia 15.0, Mexico 17.7, Philippines 27.9, Jordan 43.5, Morocco 54.1, Egypt 63.4 | as listed | S1, S2, S3 | `studies/fifty-articles/ikea_charts.py` (chart `hari-pendapatan`) | recomputed |
| C8 | The burden gap is more than fifty times | 63.4 / 1.22 = 51.9 | S1, S2, S3 | `studies/fifty-articles/ikea_charts.py` | recomputed |
| C9 | Rank by dollars vs by days: Thailand 3 to 42, Philippines 4 to 46, Japan 1 to 17, Switzerland 11 to 1, US 31 to 5 (of 49) | as listed | S1, S2, S3 | `studies/fifty-articles/ikea_charts.py` (chart `peringkat`) | recomputed |
| C10 | Indonesia GDP per capita 2024 about 4,925 dollars, about 13.5 a day; median KLIPPAN price of four Southeast Asian neighbours about 332; about 25 days | 4,925.4; 13.49; 331.71; 24.6 | S2, S3, S1 | `studies/fifty-articles/ikea_charts.py` (last print) | recomputed |
| C11 | Stores in Singapore, Malaysia and Thailand are run by Ikano Group; Indonesia's by the Dairy Farm group | as listed | S4 | none | checked at source |
| C12 | KLIPPAN is named after a small town in southern Sweden | TidyTuesday readme: "KLIPPAN is a town in Skåne" | S1 | none | checked at source |
| C13 | IKEA does not price lower for poorer countries; price follows costs and business set-up per market, not purchasing power | argument | C5, C6, C11 | none | interpretation |
| C14 | In Indonesia, IKEA is closer to an upper-middle-class lifestyle shop | argument | C10 | none | interpretation |
| C15 | Import duty, shipping, rent and tax shape the price | mechanism, not tested | none | none | interpretation |

There are no unverified claims.

Other notes:

- The day counts use the GDP values in the `datasets/gdp` mirror as downloaded on 2026-12-17. World Bank figures get revised; the 2024 values still match the article, but a later rerun may shift the decimals.
- Ikano also runs IKEA in the Philippines and Mexico (Wikipedia, Ikano page). The article does not say so; it would strengthen the point that one franchisee can set very different price levels (Thailand cheap, Mexico expensive).

## How the data was cleaned

1. Read `ikea_seating.csv` with `item_no` as text; drop duplicate (country, item_no) rows.
2. GDP per capita 2024 = World Bank GDP 2024 / population 2024, matched by a hand-typed map from the two-letter ikea.com country code to ISO3.
3. KLIPPAN: `item_no == '40399314'`; join to GDP per capita; days = USD price / (GDP per capita / 365).
4. Price index: items sold in 30 or more countries (111 items); each price divided by that item's median USD price across countries; country index = median of those ratios. Correlation with log GDP per capita over 50 countries.
5. Ranks: `rank()` of USD price and of days, 1 = cheapest.
6. Indonesia: median KLIPPAN USD price of Singapore, Malaysia, Thailand and Philippines, divided by Indonesia's GDP per capita per day.

## Caveats

- GDP per capita is not typical household income. In unequal countries most people earn less, so the real burden is heavier than shown.
- One day's prices and exchange rates; currency moves can swap countries that sit close together.
- No promotions, delivery, assembly or checkout taxes; product quality assumed equal.
- Indonesia is not in the data; its number is a what-if.
- The index weighs every product the same, whether it sells a lot or not.

## Open questions

- Check the falsification test the article proposes: record the KLIPPAN two-seater price on ikea.co.id and convert with the 28 September 2026 rate from the same fawazahmed0 API.
- Replace GDP per capita with a median income or a minimum wage series (ILO) for the 49 countries and redo the days chart.
- Group the index by franchisee (Ikano, Dairy Farm, Ingka and others) using S4 to test whether the operator explains more of the price level than income does.
- Compare local-currency prices with each country's purchasing power parity factor (World Bank PA.NUS.PPP) instead of market exchange rates.
- Split the index by the `category` column in S1 (sofas vs armchairs): do the cheap markets (Japan, Korea, Thailand) stay cheap in both, or is it driven by one category?
