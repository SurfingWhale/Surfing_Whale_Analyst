# Mapping Indonesia's power plants, and where the map goes wrong

- Site folder: `public/work/power-plants/` · Slug: `mapping-indonesia-s-power-plants-and-where-the-map-goes-wrong`
- Article text read for this note: the English draft in `app/lib/projectDrafts.ts` and the Indonesian rewrite in `app/lib/projectArguments` on `main` @ ba94890 (dumped as plain text). The published text lives in the site database and may have been edited since.
- Scripts: `studies/titanic/numbers3.py` (filters the Indonesian rows, assigns regions, prints totals and the top-10 share, writes `idn_plants.csv`), `studies/titanic/charts2.py` (flags the shared-coordinate stack, charts `capacity-by-region` and `capacity-by-fuel`, writes `plants.json`), `studies/titanic/map.py` (the Leaflet `plant-map.html`), `studies/deep-batch-1/charts.py` (chart `placed-by-name`, rewrite only; its region totals are typed in). The duplicate-coordinate count and the source split are not printed by any script.
- Note written: 2026-12-17

## The question

A public database puts three quarters of Indonesia's listed generating capacity on Java, which most people would expect. The study asks how far a dataset that looks complete can be trusted, especially for the smaller islands, once its coordinates and coverage are checked.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | World Resources Institute, Global Power Plant Database v1.3.0 (`global_power_plant_database.csv`) | One row per plant: name, fuel, capacity (MW), latitude, longitude, commissioning year, owner, source and geolocation source; 178 rows for Indonesia | https://github.com/wri/global-power-plant-database | data CC BY 4.0; code MIT. README: "not currently maintained by WRI", no planned updates as of early 2022, last version 1.3.0 | v1.3.0 (2021) | 2026-12-17: downloaded again; every number matched |
| S2 | Katadata Databoks, Indonesia's installed generating capacity 2021 | 73,736 MW total, 36.98 GW coal | https://databoks.katadata.co.id/en/utilities/statistics/d4bb2d6260da45d/indonesias-electricity-generation-capacity-reached-7374-gw-in-2021-dominated-by-coal-fired-power-plants | Katadata terms; figure shown, source not named on the page | as of November 2021 per the page | 2026-12-17: reachable; figures found; no source named |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 178 plants with 48,751 MW | 178; 48,751.4 MW | S1 | `studies/titanic/numbers3.py` | recomputed |
| C2 | Coal 70 plants, 29,333 MW, 60.2%; gas 41 plants, 26.3% | as listed (gas 12,810 MW) | S1 | `studies/titanic/numbers3.py`, `studies/titanic/charts2.py` (`capacity-by-fuel`) | recomputed |
| C3 | Hydro and geothermal together 51 plants but only 12.1% | 51 plants; 5,901.6 MW; 12.11% | S1 | `studies/titanic/numbers3.py` | recomputed |
| C4 | Fuel chart: hydro 4.6 GW from 41 plants, geothermal 1.3 GW from 10, oil 0.7 GW from 16 | 4,559.6 / 1,342 / 706.8 MW | S1 | `studies/titanic/charts2.py` (`capacity-by-fuel`) | recomputed |
| C5 | Java 81 plants, 36,580 MW, 75.0%; Sumatra 15.2% | 36,579.8 MW (75.0%); Sumatra 7,424 MW (15.2%) | S1 | `studies/titanic/numbers3.py`, `studies/titanic/charts2.py` (`capacity-by-region`) | recomputed |
| C6 | Sulawesi, Kalimantan, Bali and Nusa Tenggara, Maluku and Papua together hold under 9% | 4,296.7 MW, 8.8% | S1 | `studies/titanic/charts2.py` | recomputed |
| C7 | Region chart: Sulawesi 2.1 GW, Bali and Nusa Tenggara 1.2, Kalimantan 0.8, location unreliable 0.5, Maluku and Papua 0.2 | 2,075.8 / 1,194.8 / 810 / 451 / 216.1 MW | S1 | `studies/titanic/charts2.py` (`capacity-by-region`) | recomputed |
| C8 | The ten biggest plants hold 38.0%; Paiton 5,355 MW, Suralaya 3,400 MW | 38.0%; 5,355 and 3,400 | S1 | `studies/titanic/numbers3.py` | recomputed |
| C9 | 13 plants share one wrong coordinate; together 451 MW (0.9% of the list) | 13 plants at about −2.5213, 121.357 (Sulawesi), 451 MW, 0.93% | S1 | `studies/titanic/charts2.py` | recomputed |
| C10 | All 13 are coal plants and all have the geolocation source CARMA (rewrite) | true | S1 | no script prints this; recomputed for this note | recomputed |
| C11 | PLTU Kupang is in the stack; Tenau Kupang (oil) has correct coordinates and is placed in Bali and Nusa Tenggara by name | true; `charts2.py` assigns Tenau Kupang by name | S1 | `studies/titanic/charts2.py` | recomputed |
| C12 | Five of the 13 can be placed by place name: Sumatra 7,424 to 7,649 MW (+3.0%), Bali and Nusa Tenggara +2.5%, Kalimantan 810 to 884 MW (+9.1%, two plants); eight plants, 122 MW, left unplaced (rewrite) | Kaur 200 + Keramasan 25 to Sumatra; Kupang 30 to Bali and Nusa Tenggara; Tabalong 60 + Sanggau 14 to Kalimantan; 3.0 / 2.5 / 9.1%; 122 MW left | S1 | `studies/deep-batch-1/charts.py` (`placed-by-name`, totals typed in) | recomputed |
| C13 | 21 coordinates are used by more than one plant; for example the three Muara Karang PLTGU blocks (rewrite) | 21 points; Muara Karang blocks share one point; five Saguling rows share another | S1 | no script prints this; recomputed for this note | recomputed |
| C14 | Sengkang, 315 MW, appears on the map as part of Makassar (rewrite) | Sengkang PLTG 180 + PLTGU 135 MW share the Tello (Makassar) point | S1 | no script prints this; recomputed for this note | recomputed |
| C15 | Only 20 of the 70 coal plants have a commissioning year; in the rewrite, 20 of 178 plants, all coal | 20 rows with a year, all coal | S1 | `studies/titanic/numbers3.py` | recomputed |
| C16 | 158 Indonesian rows come from "Indonesia Power Generation" and 20 from the Global Coal Plant Tracker | 158 and 20 | S1 | no script prints this; recomputed for this note | recomputed |
| C17 | Databoks reported 73,736 MW installed as of November 2021, with 36.98 GW coal, and names no source | found as stated | S2 | none | checked at source |
| C18 | If so, the list covers about two thirds of capacity and about 79% of coal | 66.1% and 79.3% | S1, S2 | no script; recomputed for this note | recomputed |
| C19 | Java is a box from longitude 105 to 114.42 and latitude −8.9 to −5.8, which includes Madura and leaves out Bali | matches the code | S1 | `studies/titanic/numbers3.py` | recomputed |
| C20 | The national picture survives the error, but for islands with small totals the same error can shift the figure by almost a tenth | n/a | S1 | n/a | interpretation |
| C21 | A public dataset that looks complete misleads most for the islands outside Java (rewrite claim line) | n/a | S1, S2 | n/a | interpretation |

Unverified claims:

- None by number. One wording point: the rewrite says both "Saya tidak memindahkan titik-titik itu" and, near the end, "saya tidak tahu di mana seharusnya ketiga belas pembangkit itu berada" (I did not move them; I do not know where the thirteen should be), while a middle section places five of the 13 by name in the `placed-by-name` chart. The text should say that five were placed only in that test chart and not on the map.

## How the data was cleaned

1. `numbers3.py` keeps rows with `country` IDN (178).
2. Each plant gets a region from rough latitude and longitude boxes: Java (lon 105 to 114.42, lat −8.9 to −5.8); Sumatra (lon below 106.2 and lat above −6); Kalimantan (lon 108 to 119.5, lat −4.3 to 7.5); Sulawesi (lon 118.7 to 125.5, lat −6 to 2); Bali and Nusa Tenggara (lon 114.42 to 119.5, lat below −7.9); Maluku and Papua (lon above 125.5). It writes `idn_plants.csv`.
3. `charts2.py` marks the stack as "Location unreliable": latitude rounded to 4 places equal to −2.5213 and longitude rounded to 3 places equal to 121.357, excluding the real Balambano hydro plant at that point. It puts Tenau Kupang in Bali and Nusa Tenggara by name.
4. `deep-batch-1/charts.py` types in the before and after region totals for the five plants placed by name; no new coordinates are made.
5. The duplicate-coordinate count (C13), CARMA check (C10) and source split (C16) were recomputed for this note with pandas; no committed script does them.

## Caveats

- The database is from 2021 and WRI no longer maintains it. Plants built or retired since then are missing.
- It covers about two thirds of capacity by the Databoks total, so shares describe the list, not the grid. Captive industrial plants are likely under-covered.
- The Databoks comparison figure names no source. Ministry of Energy (ESDM) electricity statistics for 2021 would be a better anchor.
- Region boxes are rough and were spot-checked by hand; a plant near a box edge can fall in the wrong region.
- Commissioning year is missing for most rows, so the data says nothing about fleet age.
- "Paiton" in C8 is a single GPPD row covering several units; how WRI aggregated units varies by source.

## Open questions

- Replace the Databoks figure with the ESDM (Ditjen Gatrik) Statistik Ketenagalistrikan 2021 total and coal capacity, and redo C18.
- Look up the eight unplaced stacked plants (122 MW) in Global Energy Monitor's Global Coal Plant Tracker to find their real locations.
- Rebuild the map from Global Energy Monitor's current trackers (coal, gas, solar, wind) to see how much has changed since 2021, especially outside Java.
- Check whether other countries in the GPPD have the same CARMA coordinate stacks, which would show whether this is a systematic geocoding fault.
- Add a script to this branch for C10, C13, C14 and C16 so they can be rerun.
