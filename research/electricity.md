# Where Indonesia's new electricity came from

- Site folder: `public/work/electricity/` · Slug: `where-indonesia-s-new-electricity-came-from`
- Article text read for this note: the English draft in `app/lib/projectDrafts.ts` and the Indonesian rewrite in `app/lib/projectArguments` on `main` @ ba94890 (dumped as plain text). The published text lives in the site database and may have been edited since.
- Scripts: `studies/titanic/charts.py` (charts `mix-2000-2024`, `where-growth-came-from`, `coal-share-asean`, `solar-wind-2024`), `studies/titanic/numbers.py` (shares and additions), `studies/deep-batch-1/charts.py` (charts `carbon-per-kwh`, `kwh-per-person`). The table of additions for five regions (rewrite only) is not computed in any script on this branch.
- Note written: 2026-12-17

## The question

Indonesia makes almost four times the electricity it made in 2000. The study asks which sources supplied the extra, and whether the last ten years look like a transition away from coal or more of the same. The rewrite adds two tests: generation per person and carbon per kWh.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Our World in Data, energy dataset (`owid-energy-data.csv`), compiled from the Energy Institute Statistical Review of World Energy and Ember | Electricity generation by source (TWh), shares, generation per person, carbon intensity of electricity (g CO2e/kWh), by country and year, to 2024 | https://github.com/owid/energy-data | CC BY 4.0 for OWID's work; third-party data keeps its own terms (Energy Institute, Ember) | repo README says last updated 27 April 2026; the article says it was downloaded 12 December 2026 | 2026-12-17: downloaded again; every number below matched |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Generation 98.0 TWh (2000), 243.3 (2015), 371.5 (2024); "almost four times" | 98.04 / 243.28 / 371.54 TWh; ratio 3.79 | S1 | `studies/titanic/numbers.py` | recomputed |
| C2 | Coal share 34.7% (2000), 51.2% (2015), 61.5% (2024) | 34.68 / 51.24 / 61.48% | S1 | `studies/titanic/numbers.py` | recomputed |
| C3 | Coal band grew from about 34 TWh to 228 TWh; in 2024 gas 69, hydro 27, oil 7, geothermal + bioenergy + solar + wind 40 TWh | 34.0 to 228.4; gas 68.8, hydro 27.3, oil 7.1, other 39.9 | S1 | `studies/titanic/charts.py` (`mix-2000-2024`) | recomputed |
| C4 | Of 273.5 TWh added 2000 to 2024, coal supplied 71.1% | +273.5 TWh; coal +194.4 (71.1%) | S1 | `studies/titanic/numbers.py` | recomputed |
| C5 | Of 128.3 TWh added 2015 to 2024, coal supplied 103.8 TWh (80.9%) | +128.3; coal +103.8 (80.9%) | S1 | `studies/titanic/numbers.py` | recomputed |
| C6 | Change 2015 to 2024 by source: bioenergy + geothermal +18.3, gas +14.6, hydro +13.5, solar + wind +1.8, oil −23.8 TWh | as listed; hydro is +13.55 (rounds to 13.5 or 13.6) | S1 | `studies/titanic/charts.py` (`where-growth-came-from`) | recomputed |
| C7 | Renewables share 20.0% (2000), 13.8% (2015), 18.1% (2024) | 19.99 / 13.80 / 18.09% | S1 | `studies/titanic/numbers.py` | recomputed |
| C8 | The recovery came mostly from bioenergy, geothermal and hydro; solar and wind were 0.5% of 2024 electricity | solar + wind 0.49% in 2024; they added 1.8 of the renewable gain | S1 | `studies/titanic/numbers.py` | recomputed |
| C9 | Renewables share in 2024 is still below 2000, so "pemulihan, belum lompatan" (a recovery, not yet a leap) | 18.1% vs 20.0% | S1 | `studies/titanic/numbers.py` | interpretation |
| C10 | Coal share has sat at about 61 to 62% since 2020 | 61.98, 61.40, 61.56, 61.83, 61.48 (2020 to 2024) | S1 | `studies/titanic/charts.py` (`coal-share-asean`) | recomputed |
| C11 | Coal share 2015 to 2024: Philippines 44.5 to 63.9, Vietnam 34.9 to 50.3, Thailand 19.4 to 16.7, Malaysia 42.3 to 43.1 | as listed | S1 | `studies/titanic/charts.py` (`coal-share-asean`) | recomputed |
| C12 | Solar + wind share 2024: Vietnam 12.7, Thailand 4.4, Philippines 2.9, Malaysia 2.1, Indonesia 0.5% | 12.72 / 4.42 / 2.88 / 2.08 / 0.49% | S1 | `studies/titanic/charts.py` (`solar-wind-2024`) | recomputed |
| C13 | Generation per person in Indonesia about 1,311 kWh in 2024, almost three times 454 kWh in 2000 (rewrite) | 1,311 and 454 kWh | S1 | `studies/deep-batch-1/charts.py` (`kwh-per-person`) | recomputed |
| C14 | kWh per person 2024: Malaysia 5,572, world 3,790, Vietnam 3,006, Thailand 2,784, India 1,404, Philippines 1,072; Malaysia more than four times Indonesia (rewrite) | as listed | S1 | `studies/deep-batch-1/charts.py` (`kwh-per-person`) | recomputed |
| C15 | To match Thailand today, generation per person would need to rise about 2.1 times (rewrite) | 2,784 / 1,311 = 2.12 | S1 | `studies/deep-batch-1/charts.py` | recomputed |
| C16 | Carbon intensity, Indonesia 631 g (2000), 696 (2015), 680 (2024); world 527 to 471; India 751 (2015) to 705; Vietnam 484 (rewrite) | as listed | S1 | `studies/deep-batch-1/charts.py` (`carbon-per-kwh`) | recomputed |
| C17 | A kWh in Indonesia is about 44% more carbon-intensive than the world average (rewrite) | 680 / 471 = 1.444 | S1 | `studies/deep-batch-1/charts.py` | recomputed |
| C18 | Table of additions 2015 to 2024 (total, coal share, solar + wind share): Indonesia +128.3 / 80.9 / 1.4; Vietnam +141.6 / 68.0 / 27.2; India +726 / 70.4 / 25.5; China +4,272 / 41.7 / 37.7; world +6,928 / 18.1 / 51.5 (rewrite) | all match (world total 6,927.9) | S1 | no script on this branch; recomputed for this note | recomputed |
| C19 | The flat coal share since 2020 is "jeda, belum belokan" (a pause, not yet a turn) | n/a | S1 | n/a | interpretation |
| C20 | Vietnam shows that coal and solar + wind can grow together | n/a | S1 | n/a | interpretation |

Unverified claims:

- None. Every number was found again in the current OWID energy file.

## How the data was cleaned

- Rows kept: country names Indonesia, Vietnam, Thailand, Philippines, Malaysia, India, China and World, years 2000 to 2024.
- Generation by source uses the OWID columns `coal_electricity`, `gas_electricity`, `oil_electricity`, `hydro_electricity`, `solar_electricity`, `wind_electricity`, `biofuel_electricity` and `other_renewable_exc_biofuel_electricity` (mostly geothermal for Indonesia). Bioenergy and the "other renewables" column are summed into one group; solar and wind into another.
- Shares are OWID's own share columns (`coal_share_elec`, `renewables_share_elec` and so on). Additions are the 2024 value minus the 2000 or 2015 value, per source; the coal share of additions is coal's change over the change in `electricity_generation`.
- Per person is `per_capita_electricity`; carbon intensity is `carbon_intensity_elec`. Nothing is typed in by hand.
- The five-region additions table was computed for this note in the same way; no committed script produces it.

## Caveats

- 2024 values are the latest in the file and can still be revised by Ember or the Energy Institute.
- Generation is not capacity. A plant can be built and run at low load; this data cannot say what was built or planned.
- The "other renewables" column (excluding bioenergy) mixes geothermal with smaller sources, so the bioenergy + geothermal line is not a clean geothermal figure.
- Carbon intensity is per kWh generated, not consumed, and comes from Ember's lifecycle factors via OWID.
- The data cannot say why coal grew (captive plants for smelters, contracts, prices). The article says so.

## Open questions

- Split the 2015 to 2024 coal growth into on-grid (PLN) and captive industrial plants, using Ember's or Global Energy Monitor's captive-coal tracker for Indonesia.
- Re-run C10 when 2025 data lands in the OWID file, to see whether the 61 to 62% plateau holds or breaks.
- Separate geothermal from the "other renewables" column using the Energy Institute workbook, and redo C6 and C8 with geothermal on its own.
- Compare additions in installed capacity (GW, from IRENA or Global Energy Monitor) with additions in generation (TWh), to see whether new solar is being built but not yet showing in output.
- Add a script to this branch that produces the C18 table so it can be rerun.
