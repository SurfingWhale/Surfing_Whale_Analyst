# Cappuccino Indonesia murah bagi turis, mahal bagi baristanya

- Site folder: `public/work/cappuccino-barista/` · Slug: `cappuccino-indonesia-murah-bagi-turis-mahal-bagi-baristanya`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/cap_charts.py` (computes every number and draws `menit-kerja.png`, `harga-upah.png`, `dua-cara.png`), with `studies/fifty-articles/style.py` for colours and saving
- Note written: 2026-12-17

## The question

Coffee in Indonesian cafés feels cheap to visitors paid in pounds or dollars. The study asks how the same cup looks to the person who makes it: how many minutes of a barista's wage one small cappuccino costs, and why that gap is so much wider in low-wage countries than in rich ones.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2026-09-08, "The Cappuccino Index", `cafe.csv` (curated by Filip Reierson) | 2,594 cafés in 87 countries: city, urban/suburban/rural, small cappuccino price and barista hourly wage in local currency and in GBP | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-09-08 | TidyTuesday repo is CC0 1.0; the underlying data was shared by James Hoffmann in a public Google Sheet with no licence stated | TidyTuesday week 36, 2026 | 2026-12-17: raw CSV downloaded, 2,594 rows, 87 countries; all headline numbers recomputed and matched |
| S2 | Same week, `cappuccino_index.csv` | One row per country: index (minutes), n cafés | same folder | as S1 | as S1 | 2026-12-17: downloaded, 87 rows; the per-country index equals what the script computes |
| S3 | James Hoffmann, "The Surprising Things We Discovered In The Cost Of A Cappuccino", YouTube | The video that introduced the index and the crowd-sourced sheet | https://www.youtube.com/watch?v=WtlE3BW9Nqs | YouTube standard terms | uploaded 6 August 2026 | 2026-12-17: page reachable; title and channel match; upload date 6 Aug 2026 (the article says 2025) |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Survey covers "2.594 kafe di 87 negara" (2,594 cafés in 87 countries) | 2,594 / 87 | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C2 | Indonesian barista works about 78 minutes for one small cappuccino | 77.8 min | S1, S2 | `studies/fifty-articles/cap_charts.py` (`idx()`, chart `menit-kerja`) | recomputed |
| C3 | Australian barista needs 10 minutes | 10.1 min | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C4 | Chart values: Italy 12, Switzerland 14, UK 17, USA 18, Japan 30, China 40, Malaysia 67, Philippines 111, Vietnam 162, India 172 | 11.9, 14.4, 17.5, 17.9, 29.7, 40.3, 67.1, 110.6, 162.4, 172.2 | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C5 | Bar chart shows 28 countries with at least 5 cafés | 28 (46 countries have 5 or more cafés; the chart keeps the 28 in its name list) | S1 | `studies/fifty-articles/cap_charts.py` (`NM` dict) | recomputed |
| C6 | Indonesia has only 8 cafés in the survey | 8 | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C7 | Uncertainty range for Indonesia 46 to 130 minutes (bootstrap 2,000 draws, 5th to 95th percentile) | 46.1 to 129.9 | S1 | `studies/fifty-articles/cap_charts.py` (seed 7, same country order) | recomputed |
| C8 | Even the lower bound is four times Australia's | 46 / 10.1 = 4.6 | S1 | derived from C3, C7 | recomputed |
| C9 | Opening example: Surabaya café, 35 thousand rupiah per cup, wage 13,500 rupiah an hour, more than two and a half hours of work per cup | 156 min | S1 (one row) | `studies/fifty-articles/cap_charts.py` (prints the Indonesian rows) | recomputed |
| C10 | For a UK tourist, Indonesia is the cheapest of the 12 countries in the two-panel chart; median price about 1.2 pounds | 1.185 GBP | S1 | `studies/fifty-articles/cap_charts.py` (chart `dua-cara`) | recomputed |
| C11 | Vietnam, Philippines and Italy about 1.7 pounds; Switzerland most expensive at 5.2 | 1.70, 1.71, 1.71, 5.185 | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C12 | Indonesia has the lowest median price of the 46 countries | 1.185 GBP, lowest | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C13 | Median wages differ 35-fold between Vietnam and Switzerland; prices only about 4-fold | 35.3x wage; 4.4x price (Switzerland vs Indonesia) | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C14 | When wages rise 10%, price rises about 2.8% (log-log slope 0.28, R² 0.67, 46 countries) | slope 0.275, R² 0.67 | S1 | `studies/fifty-articles/cap_charts.py` (OLS on country medians) | recomputed |
| C15 | Of 8 Indonesian cafés, 7 need more than 70 minutes per cup | 7 of 8 | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C16 | One Jakarta café reports 70 thousand rupiah an hour; without it Indonesia looks worse | 17 min for that café; index without it 116.6 min | S1 | computed for this note from `cafe.csv` | recomputed |
| C17 | City table: Surabaya 156, Jakarta 140, Sleman 140, Bali 135, Makassar 107, Samarinda 92, Bandung 71, Jakarta 17 minutes, with the prices and wages shown | as listed | S1 | `studies/fifty-articles/cap_charts.py` | recomputed |
| C18 | "Pada 2025" (in 2025) Hoffmann collected the reports; facts row "87 negara, 2025" | 2025 | S3 | none | unverified |
| C19 | Index method follows Hoffmann: sum of prices over sum of hourly wages, times 60 | formula | S1 readme cleaning script | `studies/fifty-articles/cap_charts.py` (`idx()`) | checked at source |
| C20 | Prices and wages were converted to pounds in the original data | GBP columns | S1 data dictionary | none | checked at source |
| C21 | Cup prices follow world prices (machines, beans, milk, rent) while wages follow the country, so price cannot fall as far as wages | argument | C13, C14 | none | interpretation |
| C22 | In Indonesia the café is a space served by people who can hardly be its customers; cafés read as class markers | argument | C2, C15 | none | interpretation |
| C23 | The industry's success is built on wages that are very low relative to the product price | argument | C2, C13 | none | interpretation |

Unverified claims:

- C18: The TidyTuesday readme and the YouTube page both date the video to 6 August 2026. Neither says when the crowd survey ran. The article's "2025" may be the survey year or a slip; no source for 2025 was found. Safer wording: "in a video published in August 2026".

## How the data was cleaned

1. Read `cafe.csv`; replace the non-breaking space in country names (New Zealand, South Africa), as the TidyTuesday readme advises.
2. Country index = sum of `price_gbp` / sum of `hourly_wage_gbp` x 60, over all cafés in the country (a ratio of sums, not a median of café ratios).
3. Bar chart: keep countries with at least 5 cafés that are also in the script's Indonesian name list (28 countries). Bootstrap: resample cafés within a country 2,000 times with seed 7; take the 5th and 95th percentiles.
4. Scatter and regression: per-country median price and median wage, countries with at least 5 cafés (46). OLS of log median price on log median wage.
5. Two-panel chart: 12 hand-picked countries, median price in GBP beside the index from step 2.
6. Nothing else is dropped. No outlier removal, so the Jakarta café with a 70,000 rupiah wage stays in.

## Caveats

- Volunteer reports from viewers of one coffee channel, not a random sample. Specialty cafés in big cities are likely over-represented.
- Indonesia has 8 cafés, Vietnam 6. One unusual café moves the index a lot (C16 shows 78 vs 117 minutes).
- Wages exclude tips, meals, bonuses and other pay. In tipping countries this understates take-home pay.
- The exchange rate used for GBP conversion and its date are not documented in the dataset.
- The data cannot compare baristas with other workers in the same country, or with local minimum wages.
- The country index is a ratio of sums, so big-sample cafés with high prices weigh more than in a median.

## Open questions

- Compare the Indonesian barista wages in `hourly_wage` with the provincial minimum wage (UMP/UMK) for the same cities, to see whether the reports are plausible.
- Use the `urban`/`suburban`/`rural` flags: does the price-to-wage slope differ between urban and non-urban cafés across countries?
- Rank stability: bootstrap the full ranking of the 46 countries and report how often Indonesia lands in the bottom ten.
- Swap the sum-ratio index for the median of café-level minutes and see which countries move most.
- Add a local yardstick: the price of a cheaper drink (es kopi susu) is not in the data, but a small hand survey of 10 cafés would test the "barista is not the buyer" objection.
