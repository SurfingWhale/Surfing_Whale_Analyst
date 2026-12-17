# BPJS menyelamatkan dompet, masalahnya kini di tempat lain

- Site folder: `public/work/bpjs-dompet/` · Slug: `bpjs-menyelamatkan-dompet-masalahnya-kini-di-tempat-lain`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/hs_charts.py` (all four charts). It reads `data/hs/financing_schemes.csv` from TidyTuesday and `data/hs/hs_merged.csv`, a per-person table built from the TidyTuesday files and World Bank population by a step that is not on this branch. It also reads `data/oly/gdp.csv` (World Bank GDP, shared with the Olympics study).
- Note written: 2026-12-17

## The question

Many Indonesians treat BPJS as a failure because of queues, rising premiums and deficits. BPJS was built for one job: stop illness from making families poor through medical bills. The study asks whether households now pay less out of pocket, in share and in money, how fast Indonesia moved compared with its neighbours, and what problem is left.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | WHO Global Health Expenditure Database, curated by ONE Data, via TidyTuesday 2026-04-21: `financing_schemes.csv`, `health_spending.csv` | Health spending by country and year, 2000–2023: financing schemes HF.1/HF.2/HF.3 as % of current health expenditure and in constant 2023 US$; total current health expenditure | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-04-21 | TidyTuesday repo CC0 1.0; WHO GHED data under WHO terms (the readme states no separate licence) | Release 2026-04-21; years to 2023 (later years excluded by the curator as provisional) | 2026-12-17: reachable; downloaded and recomputed |
| S2 | World Bank population and GDP (current US$), via datasets/population and datasets/gdp | Country-year values | https://github.com/datasets/population and https://github.com/datasets/gdp | World Bank data CC BY 4.0; repos ODC PDDL | Fetched 2026-12-17 | 2026-12-17: reachable; recomputed |
| S3 | Wikipedia, "Healthcare in Indonesia" | JKN start date and coverage | https://en.wikipedia.org/wiki/Healthcare_in_Indonesia | CC BY-SA 4.0 | Live page | 2026-12-17: reachable; January 2014, 48% at start, 75% (195 million) April 2018, about 83% (223 million) 2020 |
| S4 | Wikipedia, "BPJS Kesehatan" | Deficit and premium rise | https://en.wikipedia.org/wiki/BPJS_Kesehatan | CC BY-SA 4.0 | Live page | 2026-12-17: reachable; deficit "more than six trillion IDR" in 2016, "32 trillion in only three years", premiums up 80% to 100% |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Out-of-pocket share of health spending: 61% in 2010, 51% in 2013, 31% in 2023 | 60.6, 50.9, 31.1% | S1 | `studies/fifty-articles/hs_charts.py` (`siapa-membayar`) | recomputed |
| C2 | Government and compulsory schemes (incl. BPJS): 29% in 2013, 54% in 2023 | 29.1, 53.7% | S1 | `studies/fifty-articles/hs_charts.py` | recomputed |
| C3 | The two lines cross around 2015, a year after JKN began | between 2015 (39.6 vs 42.7) and 2016 (45.6 vs 38.1) | S1 | `studies/fifty-articles/hs_charts.py` | recomputed |
| C4 | Private insurance and voluntary schemes stay at 12% to 20% | 11.8 to 20.0% from 2001; 22.3% in 2000 | S1 | `studies/fifty-articles/hs_charts.py` | recomputed |
| C5 | JKN launched January 2014; covered 48% at start, 75% by April 2018, about 83% in 2020 | as stated | S3 | text only | checked at source |
| C6 | Out-of-pocket per person (constant 2023 US$): peak 55 in 2011, 52 in 2013, 41 in 2023, about a fifth lower | 54.7, 51.9, 41.0 | S1, S2 | `studies/fifty-articles/hs_charts.py` (`per-orang`) | recomputed |
| C7 | Government and compulsory per person: 30 dollars (2013) to 71 (2023), peak 101 in 2021 | 29.7, 70.8, 101.3 | S1, S2 | `studies/fifty-articles/hs_charts.py` | recomputed |
| C8 | WHO counts BPJS premiums as compulsory financing, not out-of-pocket | HF.1 definition | S1 | none | interpretation |
| C9 | 2013 to 2023 out-of-pocket share: Indonesia 51 to 31, India 69 to 44, Philippines 58 to 44, China 38 to 32, Vietnam 42 to 39, Thailand 13 to 10, Malaysia 34 to 37, Cambodia 60 to 61; Indonesia's 20-point fall second only to India | as stated | S1 | `studies/fifty-articles/hs_charts.py` (`tetangga`) | recomputed |
| C10 | India's fall also followed a large health insurance scheme | context, no source named | none | none | unverified |
| C11 | 2023 health spending per person and share of GDP: Indonesia 132 dollars, 2.7%; Thailand 327, 4.5%; Vietnam 197, 4.6%; Philippines 194, 5.1%; Malaysia 450, 4.0%; China 770, 5.9%; only Laos lower as share of GDP (1.3%) | as stated | S1, S2 | `studies/fifty-articles/hs_charts.py` (`terlalu-sedikit`) | recomputed |
| C12 | BPJS deficit rose from more than 6 trillion rupiah (2016) to 32 trillion three years later; premiums then rose 80% to 100% | as stated | S4 | text only | checked at source |
| C13 | Thailand's out-of-pocket share is 10%, and the state pays 262 dollars per person, almost four times Indonesia | 9.9%; 261.9 vs 70.8 (3.7x) | S1, S2 | text only | recomputed |
| C14 | Out-of-pocket per person fell while average income rose | income not computed in the study | S2 | none | interpretation |
| C15 | BPJS succeeded at its main job; queues and shortages are signs of a system short of money | reading of C1, C6, C11 | S1 | none | interpretation |
| C16 | The timing and size of the change make JKN the strongest explanation, though income growth and regional programmes also played a part | reading | S1, S3 | none | interpretation |

Unverified claims:

- C10: the article says India's drop also followed the launch of a large health insurance scheme. That is likely a reference to Ayushman Bharat (2018), but no source is cited and none was checked for this note.
- C4 is a small wording point: the chart starts in 2000, when voluntary schemes were 22.3%; from 2001 on the range is 11.8% to 20.0%.

## How the data was cleaned

1. Shares: `financing_schemes.csv`, indicators `hf1_che` (government and compulsory schemes), `hf2_che` (voluntary schemes), `hf3_che` (household out-of-pocket), as % of current health expenditure.
2. Per person: the scheme amounts in constant 2023 US$ (`hf1_usd2023`, `hf3_usd2023`) and total `che_usd2023` from `health_spending.csv`, divided by World Bank population for the same year. This note rebuilt that table; the original `hs_merged.csv` step is not on the branch.
3. Ten countries compared: Indonesia, Thailand, Vietnam, Philippines, Malaysia, India, China, Cambodia, Laos, Myanmar. The dumbbell keeps countries with both 2013 and 2023 values.
4. Share of GDP: 2023 health spending in constant 2023 US$ over World Bank 2023 GDP in current US$ (same year, so the price bases agree).
5. 2020 to 2022 are affected by pandemic spending, so comparisons use 2013 and 2023.

## Caveats

- National averages per person: they cannot show whether poor families in remote areas saw the same fall as city families.
- No measure of service quality, waiting times or medicine stock-outs.
- JKN is not the only possible cause: income growth and regional schemes also moved in this period.
- GHED figures are revised when countries update their health accounts; a later release may shift recent years.
- Dollar comparisons across countries use exchange rates, not purchasing power.

## Open questions

- Use the HF.3 split by function in `spending_purpose.csv` (same TidyTuesday release) to see whether out-of-pocket spending fell more for hospital care than for medicines.
- Add catastrophic health spending indicators (SDG 3.8.2, share of households spending over 10% or 25% of budget on health) for Indonesia before and after 2014.
- Compare provinces with early and late JKN enrolment using Susenas-based out-of-pocket figures published by BPS.
- Check whether the 2021 peak in government spending was pandemic-only by removing COVID-related lines if the GHED portal splits them.
- Redo the neighbour comparison in purchasing-power terms (GHED also publishes PPP series) to see whether Indonesia's "spends too little" gap holds.
