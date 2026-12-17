# Indonesia's economy and its emissions grew in step

- Site folder: `public/work/emissions/` · Slug: `indonesia-s-economy-and-its-emissions-grew-in-step`
- Article text read for this note: the English draft in `app/lib/projectDrafts.ts` and the Indonesian rewrite in `app/lib/projectArguments` on `main` @ ba94890 (dumped as plain text). The published text lives in the site database and may have been edited since.
- Scripts: `studies/titanic/charts.py` (charts `gdp-vs-co2-index`, `co2-per-gdp-asean`, `fossil-vs-land-use`, `coal-co2`), `studies/titanic/numbers2.py` (CO2 per dollar of GDP), `studies/deep-batch-1/charts.py` (charts `land-use-spikes`, `co2-per-person`). The world-share figures and the consumption-based comparison (rewrite only) are not computed in any script on this branch.
- Note written: 2026-12-17

## The question

From 1990 to 2022 Indonesia's GDP and its fossil CO2 grew by almost the same factor. The study asks whether each unit of output got any cleaner, and what happens to the picture when emissions from land use (forest clearing, peat fires) are added. The rewrite asks whether the fall in total emissions since 2015 is a sign of an economy changing or of fewer fires.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Our World in Data, CO2 dataset (`owid-co2-data.csv`); emissions from the Global Carbon Budget, GDP from the Maddison Project Database | CO2 by fuel, land-use change CO2, per person, consumption-based CO2, GDP (2011 international $ per the article and scripts), by country and year | https://github.com/owid/co2-data | CC BY 4.0 for OWID's work; third-party data keeps its own terms | repo README: last updated 10 November 2026 (Global Carbon Budget 2026; Maddison snapshot of 26 April 2024); GDP ends 2022, CO2 ends 2025 | 2026-12-17: downloaded again; numbers matched except C14 wording |
| S2 | Field, van der Werf et al. (2016), "Indonesian fire activity and smoke pollution in 2015 show persistent nonlinear sensitivity to El Niño-induced drought", PNAS 113(33), 9204 to 9209 | Fire and smoke response to drought in 2015 | https://pmc.ncbi.nlm.nih.gov/articles/PMC4995960/ | journal article; open access copy in PubMed Central | published 2016 | 2026-12-17: reachable; title, volume and pages match |
| S3 | NOAA Climate Prediction Center, Oceanic Niño Index (ONI) | Seasonal ONI values and El Niño / La Niña episodes since 1950 | https://www.cpc.ncep.noaa.gov/products/analysis_monitoring/enso/oni/v6/index.php | US government work, public domain | page live on 2026-12-17; the page now names the relative index (RONI) as the official one | 2026-12-17: reachable; 1997-98, 2006-07, 2015-16 and 2023-24 are El Niño episodes |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | With 1990 = 100, GDP stands at 487 and fossil CO2 at 478 in 2022; the economy grew 4.87 times and fossil CO2 4.78 times | 4.871 and 4.777 | S1 | `studies/titanic/charts.py` (`gdp-vs-co2-index`) | recomputed |
| C2 | Carbon per dollar of output 0.219 kg (1990) and 0.215 kg (2022) | 0.219 / 0.215 | S1 | `studies/titanic/numbers2.py` | recomputed |
| C3 | A dip to about 0.19 kg in 2021, then 2022 jumped back | 0.190 (2021); 0.194 (2020) | S1 | `studies/titanic/numbers2.py` | recomputed |
| C4 | 2022 kg per dollar: Vietnam 0.388 (from 0.195 in 1990), Malaysia 0.324, Thailand 0.238, Philippines 0.147 | as listed (Malaysia 0.382, Thailand 0.209, Philippines 0.181 in 1990) | S1 | `studies/titanic/charts.py` (`co2-per-gdp-asean`) | recomputed |
| C5 | Fossil CO2 549 Mt (2015) to 822 Mt (2025); "rose by half" | 548.8 to 821.8; ratio 1.50 | S1 | `studies/titanic/charts.py` (`coal-co2`) | recomputed |
| C6 | Coal CO2 198 to 463 Mt, from about 36% to about 56% of fossil CO2 | 197.8 to 462.8; 36.0% to 56.3% | S1 | `studies/titanic/charts.py` (`coal-co2`) | recomputed |
| C7 | Land-use change CO2 1,765 Mt in 2015 and 470 Mt in 2025 | 1,765.5 and 469.5 | S1 | `studies/titanic/charts.py` (`fossil-vs-land-use`) | recomputed |
| C8 | Fossil plus land use fell from 2,314 Mt (2015) to 1,291 Mt (2025) | 2,314.3 and 1,291.3 | S1 | `studies/titanic/charts.py` (`fossil-vs-land-use`) | recomputed |
| C9 | In some years land use releases more than all fossil fuels together | true for 2015 (1,765 vs 549) and 1997 | S1 | `studies/titanic/charts.py` | recomputed |
| C10 | Land-use peaks: 2,662 Mt (1997), 1,498 (2006), 1,765 (2015) (rewrite) | as listed | S1 | `studies/deep-batch-1/charts.py` (`land-use-spikes`) | recomputed |
| C11 | Ordinary years around the peaks are roughly 800 to 1,100 Mt (rewrite) | holds around 1997 and 2006; near 2015 the years 2011, 2012 and 2014 are 1,130, 1,149 and 1,405 | S1 | `studies/deep-batch-1/charts.py` | recomputed |
| C12 | All three peak years are El Niño years; 2023 was the next one (rewrite) | 1997-98, 2006-07 (weak, peak 0.9), 2015-16, 2023-24 are El Niño episodes | S3 | none | checked at source |
| C13 | Research on 2015 found fire and smoke rise sharply once drought passes a threshold (rewrite) | paper found; title states the nonlinear sensitivity | S2 | none | checked at source |
| C14 | "CO₂ dari lahan Indonesia sekitar 9,0% dari seluruh CO₂ dunia, termasuk lahan" (Indonesia's land-use CO2 about 9.0% of world CO2 including land use) in 1997, 5.5% in 2015, 3.0% in 2025 (rewrite) | 9.0 / 5.5 / 3.0% is Indonesia's total CO2 including land use; land use alone is 8.2 / 4.2 / 1.1% | S1 | no script on this branch; recomputed for this note | unverified |
| C15 | In 2023 land-use CO2 rose only to 637 Mt, far below 2015 (rewrite) | 637 | S1 | `studies/deep-batch-1/charts.py` | recomputed |
| C16 | Fossil CO2 per person 2024: Indonesia 2.79 t; world 4.74, Vietnam 3.54, Thailand 3.69, Malaysia 8.44, US 14.22 (rewrite) | as listed (China 8.74, India 2.19, Philippines 1.51 also on the chart) | S1 | `studies/deep-batch-1/charts.py` (`co2-per-person`) | recomputed |
| C17 | Consumption-based CO2 2024 about 761 Mt vs 792 Mt production-based; gap about 4% (rewrite) | 760.7 vs 791.9; 3.9% | S1 | no script on this branch; recomputed for this note | recomputed |
| C18 | Each dollar of output carries almost the same carbon as in 1990; the economy has not decoupled from fossil carbon up to 2022 | n/a | S1 | n/a | interpretation |
| C19 | The fall in total emissions since 2015 comes from land, not chimneys; calling it a green economy is a misreading (rewrite) | n/a | S1 | n/a | interpretation |
| C20 | The data cannot say whether fire prevention improved or the 2023 drought was milder (rewrite) | n/a | S1, S3 | n/a | interpretation |

Unverified claims:

- C14 : the sentence says land-use CO2, but the three percentages match Indonesia's total CO2 including land use (`co2_including_luc`) over the world's total including land use. Land-use CO2 alone over the same world total gives 8.2% (1997), 4.2% (2015) and 1.1% (2025). The footnote ("Porsi dunia dihitung dari CO₂ termasuk lahan") does not settle which numerator was meant. Either the wording or the numbers need to change.

## How the data was cleaned

- Rows kept: Indonesia, Vietnam, Thailand, Malaysia, Philippines, and for the per-person chart also China, India, the United States and World.
- CO2 per dollar is `co2` (fossil, Mt) divided by `gdp`, in kg per dollar; it stops in 2022 because GDP stops there.
- The index chart sets both GDP and `co2` to 100 in 1990.
- Coal share is `coal_co2` over `co2`. Land use is `land_use_change_co2`; the total is `co2` plus `land_use_change_co2` (the same as `co2_including_luc`).
- Per person is `co2_per_capita` (fossil only). Consumption is `consumption_co2`.
- El Niño years are typed into the text from NOAA's episode table; no data from S3 is read by a script.

## Caveats

- Land-use change CO2 is a bookkeeping-model estimate with wide uncertainty and is revised from one Global Carbon Budget to the next. The article says so.
- 2015 is an extreme fire year, so any comparison starting in 2015 will show a fall in totals.
- GDP comes from the Maddison Project and ends in 2022; the price base (2011 international dollars) is as stated in the article and the scripts and was not checked separately for this note.
- Only CO2 is counted. Methane from peat, rice and coal mining is left out.
- Consumption-based CO2 has a lag and depends on trade models; a 4% gap is within its uncertainty.
- NOAA now names a relative index (RONI) as the official ENSO measure. Episode years could shift slightly under RONI.

## Open questions

- Fix C14: decide whether the sentence should use land-use CO2 alone (8.2 / 4.2 / 1.1%) or say "total CO2 including land use".
- Recompute CO2 per dollar for 2023 to 2025 using World Bank or IMF GDP in constant PPP dollars, and check whether the 2022 level holds.
- Compare the OWID land-use series with an independent fire-emission estimate (for example the Global Fire Emissions Database) for 1997, 2006, 2015 and 2023, to see whether the 2023 surprise appears there too.
- Check the El Niño years against RONI instead of ONI and note any change.
- Add methane from the Global Carbon Budget methane data or Climate Watch to see whether including it changes the 2015 to 2025 direction.
