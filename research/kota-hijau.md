# Kota Indonesia tidak gersang dari sananya, hijaunya hilang cepat

- Site folder: `public/work/kota-hijau/` · Slug: `kota-indonesia-tidak-gersang-dari-sananya-hijaunya-hilang-cepat`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/green_charts.py` (all four charts and the printed numbers)
- Note written: 2026-12-17

## The question

People often say Indonesian cities are hot and bare by nature, while European and North American cities are green because they are rich and planned. The study asks whether that is a starting point or a loss: how green were Indonesian cities in 1990, how fast did they lose it, and is that loss unusual next to other cities in the world.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | UN-Habitat Urban Indicators Database, green area indicators, via TidyTuesday | `urban.csv`: 5,600 rows = 1,112 cities plus 8 regional/global average rows, years 1990, 2000, 2010, 2020, 2025; share of urban area that is green (%) and green area per person (m²) from Landsat/Sentinel imagery and GHS-Pop | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-09-22 (original: https://data.unhabitat.org/pages/open-spaces-and-green-areas) | No licence named in the TidyTuesday readme or the file. The UN-Habitat page is an ArcGIS Hub app and did not render as text, so its terms could not be read. Treat as UN-Habitat data, attribution required | TidyTuesday week of 22 Sep 2026 | 2026-12-17: TidyTuesday CSV downloaded, matches the script's input. UN-Habitat page reachable but content not readable without a browser |

## Claims and where they come from

Values recomputed from the TidyTuesday `urban.csv` on 2026-12-17 with the script's filters.

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | "1.105 kota di 164 negara" (1,105 cities in 164 countries), incl. 15 Indonesian cities | file has 1,112 cities (1,105 distinct names) in 156 countries, plus 8 regional/global rows that the 164 count includes; 15 Indonesian cities is right | S1 | count by hand from the file | unverified |
| C2 | In 1990 the 15 Indonesian cities were "rata-rata 35%" green (headline); body says "median ... 35%" | median 35.3%; mean 36.8% | S1 | `studies/fifty-articles/green_charts.py`, chart `lima-belas-kota` | recomputed |
| C3 | 2020 median share 19% | 19.0% | S1 | `studies/fifty-articles/green_charts.py` | recomputed |
| C4 | 1990 Indonesian share "hampir tiga kali" (almost three times) North America and Europe | 35.3% vs 12.8% (median of 313 cities with 1990 and 2020) = 2.8 times | S1 | not printed by the script; same pivot as chart `dunia` | recomputed |
| C5 | North American and European cities got slightly greener | median change +0.2 points; median share 12.8% to 13.7% | S1 | `studies/fifty-articles/green_charts.py`, chart `dunia` | recomputed |
| C6 | City pairs 1990 to 2020 (Cirebon 51 to 15, Pekalongan 53 to 19, Semarang 46 to 19, Bengkulu 44 to 20, Subang 35 to 15, Medan 38 to 19, Bandar Lampung 34 to 16, Purwakarta 37 to 22, Banjarmasin 35 to 20, Kendari 47 to 33, Pematangsiantar 23 to 10, Banda Aceh 25 to 14, Ambon 34 to 26, Garut Kota 31 to 25, Pemalang 19 to 18) | all match after rounding; Cirebon 50.7 to 15.4 as in the technical note | S1 | `studies/fifty-articles/green_charts.py`, chart `lima-belas-kota` | recomputed |
| C7 | All 15 cities fell; Pemalang only slightly | all 15 negative; Pemalang −0.9 points | S1 | `studies/fifty-articles/green_charts.py` | recomputed |
| C8 | "sebagian besar ... kehilangan sekitar setengah" (most lost about half) | median 2020/1990 ratio 0.49 | S1 | not printed by the script | recomputed |
| C9 | Pekalongan fell from 53% to about 18% between 1990 and 2010; Cirebon still 40% in 2010, then 15% in 2020 | 53.0 to 17.6; Cirebon 40.1 then 15.4 | S1 | `studies/fifty-articles/green_charts.py`, chart `per-kota` | recomputed |
| C10 | Five cities have 2025 data, almost unchanged from 2020 | 5 cities; changes −4.2 (Kendari) to +0.7 | S1 | `studies/fifty-articles/green_charts.py`, chart `per-kota` | recomputed |
| C11 | World comparison covers "sekitar 1.100 kota" (about 1,100 cities) | 1,110 plotted (1,112 with both years minus 2 in other Oceania) | S1 | `studies/fifty-articles/green_charts.py`, chart `dunia` | recomputed |
| C12 | 65% of cities lost green; world median change about −1.7 points | 64.9%; −1.66 | S1 | `studies/fifty-articles/green_charts.py` (printed `global med`) | recomputed |
| C13 | Indonesian cities fell 15 points | median change −15.3 | S1 | `studies/fifty-articles/green_charts.py` | recomputed |
| C14 | 12 of 15 Indonesian cities are in the 16% of cities with the biggest decline | 11 at a strict 16% cut; the 12th sits at the 16.3rd percentile | S1 | not printed by the script; percentile rank of change among 1,110 cities | recomputed |
| C15 | Among countries with at least five cities, only Nigeria, China and Malaysia have a deeper median fall | Nigeria −37.7, China −27.1, Malaysia −18.9, Indonesia −15.3 | S1 | not printed by the script | recomputed |
| C16 | Regional median changes: East and South-East Asia −5.4, Latin America −3.8, Central and South Asia −2.4, Sub-Saharan Africa −2.0, Australia/NZ −1.7, West Asia and North Africa −0.8, North America and Europe +0.2 | all match | S1 | `studies/fifty-articles/green_charts.py`, chart `dunia` | recomputed |
| C17 | Green m² per person, median: Indonesia 37, 36, 33, 28 (1990 to 2020); North America and Europe 12, 13, 14, 14; all cities 11, 11, 10, 10 | 37.0, 35.7, 32.8, 28.2; 11.8, 13.1, 13.6, 13.8; 10.9, 10.6, 10.4, 10.5 | S1 | `studies/fifty-articles/green_charts.py`, chart `per-orang` | recomputed |
| C18 | Jakarta, Surabaya and Bandung are not in the data | none of the three appears | S1 | check by hand | recomputed |
| C19 | "Hijau" means all vegetated land, not only parks; city boundary follows the UN degree-of-urbanisation area, not municipal borders | stated in the file's `footNote` column | S1 | n/a | checked at source |
| C20 | Indonesian cities are not bare by nature; the issue is the speed of loss, not the starting point | reading of C2 to C16 | S1 | n/a | interpretation |
| C21 | Green space for healthy-living habits is shrinking fastest where there used to be most | reading; the article says it makes no health claim | S1 | n/a | interpretation |

Unverified claims:

- C1: `cityName.nunique()` gives 1,105 because some city names repeat across countries and the 8 regional/global average rows have no city name. Counting by `cityCode` gives 1,112 cities. `countryOrTerritoryName` has 164 values, but 8 of them are the regional and global average rows ("Global Average", "Northern America and Europe" and so on), so there are 156 countries. Suggested text: "1.112 kota di 156 negara".

Two smaller notes, not errors: the headline says "rata-rata 35%" (average) where the number is a median (the mean is 36.8%); and C14 holds only if 16.3% is read as 16%.

## How the data was cleaned

1. Read `data/green/urban.csv`. Share column `averageShareOfGreenAreaInCityUrbanAreaPct`, per-person column `greenAreaPerCapitaM2`.
2. Indonesia: rows with `countryOrTerritoryName == "Indonesia"` (15 cities), pivoted to city by year.
3. World comparison: pivot of share by country, city and `sdgRegion`; keep cities with both 1990 and 2020 (1,112). The pivot drops the 8 aggregate rows because their `cityName` is empty. Keep the seven SDG regions with enough cities, which drops the 2 cities in "Oceania excluding Australia and New Zealand" (1,110 left). Changes below −45 are clipped for drawing only.
4. Per-person chart: median of `greenAreaPerCapitaM2` per year for the 15 Indonesian cities, for `sdgRegion == "Northern America and Europe"`, and for all rows. These two medians do not drop the aggregate rows, so the "Northern America and Europe" regional row (84 m² per person in 1990) and the 8 aggregate rows sit inside them. Dropping them moves the "all cities" 2000 median from 10.6 to 10.5, so the article's rounded "11" for 2000 would become 10; no other rounded value changes.

## Caveats

- "Green" is any vegetation seen from the satellite: parks, rice fields, gardens and scrub on empty plots all count. Some of the loss is likely farmland at the edge of the urban area, not parks people use.
- Only 15 Indonesian cities, none of the largest (no Jakarta, Surabaya or Bandung), so the result is about mid-sized and smaller cities.
- The urban area is drawn by UN-Habitat's degree-of-urbanisation method and can grow between years. A city that spreads onto farmland shows a falling green share even if no park was lost. The data does not say whether the boundary was held fixed.
- No cause is in the data: housing, roads, industry and changes in farming cannot be separated.
- 2025 covers five Indonesian cities, so the main comparison is 1990 to 2020.

## Open questions

- Fix the city and country count (C1) and decide whether the per-person medians should exclude the 8 aggregate rows (`cityName` empty).
- Compare `greenAreaPerCapitaM2` with the share column for the same city: a falling per-person figure with a flat share would point to population growth, not lost vegetation. Pekalongan and Cirebon are the first two to check.
- Look for the UN-Habitat urban-extent area per city and year (the metadata for SDG indicator 11.7.1) to test whether boundary growth explains the Pekalongan 1990–2010 drop.
- Compare the 15 Indonesian cities with the 11 Malaysian and 11 Vietnamese cities in the same file, city by city, since those are the nearest peers with similar climate.
- Check whether 1990 green share predicts the size of the fall across all 1,110 cities (a scatter of `1990` against `chg`): if high-start cities everywhere lose more, part of the Indonesian story is a ceiling effect.
