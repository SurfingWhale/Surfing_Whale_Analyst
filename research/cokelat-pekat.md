# Cokelat makin pekat tidak makin enak

- Site folder: `public/work/cokelat-pekat/` · Slug: `cokelat-makin-pekat-tidak-makin-enak`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/choc_charts.py` (bins cocoa percent, fits the raw and same-maker models, and draws `rapor.png`, `produsen-sama.png`, `pahit-manis.png`, `produsen.png`), with `studies/fifty-articles/style.py`
- Note written: 2026-12-17

## The question

Very dark chocolate (85%, 90%) carries an image of taste and health: the higher the number, the more serious the bar. The study asks a narrower question the data can answer: does a professional taster rate darker bars higher, and does any drop survive when each maker is compared only with its own bars?

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2022-01-18, "Chocolate Bar Ratings" (`chocolate.csv`), from Flavors of Cacao | 2,530 reviews 2006 to 2021: maker, maker location, review year, bean origin, bar name, cocoa percent, ingredients, most memorable characteristics, rating | https://github.com/rfordatascience/tidytuesday/tree/main/data/2022/2022-01-18 | TidyTuesday repo CC0 1.0; Flavors of Cacao states no licence ("FoC Content by: Brady Brelinski © 2011-2026") | release 18 Jan 2022 | 2026-12-17: raw CSV downloaded, 2,530 rows; all numbers recomputed and matched |
| S2 | Flavors of Cacao, review guide and chocolate database | Rating bands and categories | http://flavorsofcacao.com/review_guide.html ; http://flavorsofcacao.com/chocolate_database.html | © Brady Brelinski 2011-2026, no reuse terms | database page says updated 19 April 2026 | 2026-12-17: both pages reachable; scale found; the live database table did not render for the fetcher |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 2,530 reviews, 580 makers in 67 countries, beans from 62 origins, 2006 to 2021 | 2,530; 580; 67; 62; 2006 to 2021 | S1 | `studies/fifty-articles/choc_charts.py` | recomputed |
| C2 | 20 bars made from Indonesian beans | 20 | S1 | computed for this note | recomputed |
| C3 | Flavors of Cacao is run by one rater since 2006 | data starts 2006; the guide is written in the first person | S1, S2 | none | unverified |
| C4 | Scale 1 to 5 with Outstanding, Highly Recommended, Recommended, Disappointing, Unpleasant; highest score in the data is 4 | bands 4.0-5.0, 3.5-3.9, 3.0-3.49, 2.0-2.9, 1.0-1.9; max 4.0 | S2, S1 | none | checked at source |
| C5 | Share rated 3.5+: ≤65% 30, 66 to 69% 53, 70% 44, 71 to 74% 38, 75 to 79% 34, 80 to 89% 25, 90 to 100% 6 | as listed | S1 | `studies/fifty-articles/choc_charts.py` (chart `rapor`) | recomputed |
| C6 | Share rated below 3: 28, 15, 17, 22, 27, 35, 60 | as listed | S1 | `studies/fifty-articles/choc_charts.py` | recomputed |
| C7 | 70% is the most common level with 1,046 reviews; 35 bars at 90 to 100% | 1,046; 35 | S1 | `studies/fifty-articles/choc_charts.py` | recomputed |
| C8 | Almost one in four 90 to 100% bars (23%) rated "Unpleasant" | 22.9% | S1 | `studies/fifty-articles/choc_charts.py` | recomputed |
| C9 | Difference vs 70%, no comparison group: ≤65 -0.15, 66 to 69 +0.07, 71 to 74 -0.07, 75 to 79 -0.11, 80 to 89 -0.22, 90 to 100 -0.79 | -0.149, +0.065, -0.071, -0.108, -0.215, -0.792 | S1 | `studies/fifty-articles/choc_charts.py` (`m0`) | recomputed |
| C10 | Within the same maker: -0.04, +0.07, -0.04, -0.08, -0.13, -0.72 | -0.043, +0.073, -0.037, -0.082, -0.134, -0.720 | S1 | `studies/fifty-articles/choc_charts.py` (`m`, maker fixed effects) | recomputed |
| C11 | The 95% interval for 80 to 89% does not touch zero | -0.208 to -0.060 | S1 | recomputed for this note (within-maker OLS, plain standard errors) | recomputed |
| C12 | 110 makers made both a ~70% (68 to 72%) bar and an 80%+ bar; 57 rate the ~70% higher, 41 the dark one, 12 equal | 110; 57; 41; 12 | S1 | `studies/fifty-articles/choc_charts.py` (chart `produsen`) | recomputed |
| C13 | "bitter" mentions: near 0% up to 71 to 74%, 5% at 75 to 79, 38% at 80 to 89, 89% at 90 to 100 | 0.0 to 1.0; 5.1; 37.9; 88.6 | S1 | `studies/fifty-articles/choc_charts.py` (chart `pahit-manis`) | recomputed |
| C14 | "sweet": 53% at ≤65, 19% at 66 to 69, 9% at 70, down to 0% at 90 to 100 | 53.1; 19.0; 9.1; 0.0 | S1 | `studies/fifty-articles/choc_charts.py` | recomputed |
| C15 | Indonesian beans from Bali, Java, Sumba and Gorontalo, made by makers in the UK, USA, Belgium, Italy and Singapore | origins match (Gorontalo spelled "Goranulo" in the data); maker countries also include Canada, France, Netherlands, Switzerland | S1 | computed for this note | unverified |
| C16 | Indonesian-bean bars average 3.11 vs 3.20 for all bars | 3.11; 3.20 | S1 | computed for this note | recomputed |
| C17 | The best scores sit around 66 to 70%; above 80% scores fall, also within the same maker | argument | C5, C9, C10 | none | interpretation |
| C18 | Too sweet and too bitter both hide the bean's other flavours, which explains the middle peak | argument | C13, C14 | none | interpretation |

Unverified claims:

- C3: The data begins in 2006 and the review guide speaks in the first person ("my evaluation"), and the site credits one author. Neither page says outright that one person rated every bar since 2006. The TidyTuesday readme does not say either. Likely true but not stated at a source opened for this note.
- C15: The bean origins match. The list of maker countries is incomplete: the 20 Indonesian-bean bars come from makers in Belgium, Canada, France, Italy, the Netherlands, Singapore, Switzerland, the UK and the USA. Suggest "makers in nine countries, from the UK and the USA to Singapore".

## How the data was cleaned

1. `cocoa_percent` stripped of "%" and read as a number.
2. Bins: ≤65, 66 to 69, exactly 70, 71 to 74, 75 to 79, 80 to 89, 90 to 100 (`pd.cut` with edges 65, 69.9, 70, 74.9, 79.9, 89.9). 70% is the reference.
3. Rating categories follow the guide's bands: below 2 Unpleasant, 2 to 2.99 Disappointing, 3 to 3.49 Recommended, 3.5 to 3.99 Highly Recommended, 4+ Outstanding.
4. Models: OLS of rating on bin dummies (raw), and the same with a dummy for each `company_manufacturer` (same-maker comparison). 95% intervals use the model's plain standard errors (no clustering).
5. Maker scatter: makers with at least one bar between 68% and 72% and at least one at 80% or more; points are each maker's mean rating in the two groups. Small random jitter is added for display only.
6. Flavour words: case-insensitive substring match for "bitter" and "sweet" in `most_memorable_characteristics` (so "very bitter" counts; "bittersweet" would count for both).

## Caveats

- One review source. Other tasters, including readers, may differ.
- Taste only; nothing here speaks to health effects.
- Only 35 bars at 90 to 100%, so that group's estimate is less certain.
- Craft bars sent to or bought by the reviewer, not supermarket best-sellers.
- Standard errors are not clustered by maker, so the intervals are probably a little too narrow.
- Cocoa percent is confounded with sugar content and ingredients (the `ingredients` column is not used).

## Open questions

- Add `ingredients` (B, S, S*, C, V, L, Sa) to the model to see whether sugar type or added cocoa butter explains part of the drop above 80%.
- Re-estimate with standard errors clustered by `company_manufacturer` and see whether the 80 to 89% interval still excludes zero.
- Split by `review_date` (2006 to 2013 vs 2014 to 2021) to test whether the reviewer's view of dark bars changed over time.
- Use `country_of_bean_origin` as a second fixed effect: are some origins rated better at high percentages?
- Count other flavour words ("earthy", "fruit", "roasty") by bin to test the claim that bitterness hides fruit and nut notes.
