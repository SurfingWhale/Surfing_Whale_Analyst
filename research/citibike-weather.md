# Orang New York tidak takut panas, mereka takut basah

- Site folder: `public/work/citibike-weather/` · Slug: `orang-new-york-tidak-takut-panas-mereka-takut-basah`
- Article text read for this note: the Indonesian draft in `app/lib/projectDrafts.ts` and the hand-written English version in `app/lib/projectArguments/en/catalog.ts`, both on `main` @ ba94890. The two versions carry the same numbers. The published text lives in the site database and may have been edited since.
- Scripts: `studies/catalog-five-studies/bike_aggregate.py` (downloads the monthly trip files and keeps hourly and station-day counts), `studies/catalog-five-studies/bike_analysis.py` (weather join, negative binomial models, station comparison, all five charts)
- Note written: 2026-12-17

## The question

The first objection to bike lanes in hot cities is the heat. Indonesia has no open bike-share trip data, so the study uses New York's Citi Bike trips for 2024 and hourly weather to ask which weather actually keeps riders away (heat, cold, rain, wind), and whether trips people must make (commuting) hold up better than leisure trips.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Citi Bike, "System Data", monthly trip files `2024MM-citibike-tripdata.zip` | One row per trip: start and end time, stations, coordinates, bike type, member or casual | https://citibikenyc.com/system-data ; files at https://s3.amazonaws.com/tripdata/ | Citi Bike Data License Agreement (https://ride.citibikenyc.com/data-sharing-policy): use and publish analyses for non-commercial purposes; no redistribution of the data as a standalone dataset; no claim of endorsement; no date or version shown | 12 files for 2024, 369 MB to 1,006 MB each | 2026-12-17: all 12 downloaded, aggregated with a pandas copy of the aggregation step, then deleted; not committed |
| S2 | NOAA NCEI, Integrated Surface Database, ISD-Lite, station 725053-94728 (Central Park), 2024 | Hourly temperature, wind, one-hour precipitation (UTC) | https://noaa-isd-pds.s3.amazonaws.com/isd-lite/data/2024/725053-94728-2024.gz ; registry https://registry.opendata.aws/noaa-isd | NOAA open data, "can be used as desired"; attribution requested; no endorsement | ISD superseded; NOAA says no updates after 24 Aug 2025 and NCEI download service retired 31 Jul 2026 (files stay on AWS) | 2026-12-17: downloaded from S3, recomputed |
| S3 | NOAA GHCN-Daily, station USW00094728 (Central Park) | Daily precipitation | https://noaa-ghcn-pds.s3.amazonaws.com/csv/by_station/USW00094728.csv ; registry https://registry.opendata.aws/noaa-ghcn/ | CC0 1.0 per the AWS registry page | updated daily | 2026-12-17: downloaded, recomputed |
| S4 | NOAA GHCN-Daily, station IDM00096749 (Soekarno-Hatta) | Daily maximum temperature | https://noaa-ghcn-pds.s3.amazonaws.com/csv/by_station/IDM00096749.csv | as S3 | updated daily | 2026-12-17: downloaded, recomputed |
| S5 | NOAA NESDIS, "Service location change: Integrated Surface Data (Global Hourly)" | Retirement notice for ISD downloads from NCEI | https://www.nesdis.noaa.gov/news/service-location-change-integrated-surface-data-global-hourly | US government website | retirement date 31 Jul 2026 | 2026-12-17: reachable |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Indonesia has no open bike-share trip data | not checked for this note | none | none | interpretation |
| C2 | Citi Bike publishes every trip each month with start time, station and member type | as stated | S1 | none | checked at source |
| C3 | 44,302,799 trips in 2024 | 44,302,799 (410 rows in the files start outside 2024 and are dropped) | S1 | `studies/catalog-five-studies/bike_analysis.py` (trips_total) | recomputed |
| C4 | Members made 35.7 million trips, casual riders 8.6 million | 35,746,089 and 8,556,710 | S1 | `studies/catalog-five-studies/bike_analysis.py` | recomputed |
| C5 | Members peak around 08:00 and 17:00 on weekdays; casual riders on Saturday and Sunday afternoons, about 13:00 to 16:00 | weekday member peaks at 17:00, 18:00, 08:00; weekend casual peaks 13:00 to 16:00 | S1 | `studies/catalog-five-studies/bike_analysis.py` (week) | recomputed |
| C6 | Casual share rises from 16.7% of trips on weekdays to 26.0% at weekends (US federal holidays counted as weekend) | as stated | S1 | `studies/catalog-five-studies/bike_analysis.py` (casual_share_weekday/weekend) | recomputed |
| C7 | Member versus casual is roughly "must" trips versus "choice" trips | a reading of C5 and C6 | none | none | interpretation |
| C8 | Trips relative to 22 °C: at 0 °C members 52%, casual 29%; at 30 °C 96% and 100%; at 32 °C 93% and 95% | as stated | S1, S2 | `studies/catalog-five-studies/bike_analysis.py` (temp_curve, negative binomial) | from script |
| C9 | In 2024 Central Park had 194 hours at 30 °C or more, 58 at 32 °C or more, 589 at 0 °C or below | as stated | S2 | text only | recomputed |
| C10 | Rain categories: drizzle (under 1 mm/h) cuts members 25% and casual 35%; moderate (1 to 4 mm) 54% and 63%; heavy (4 mm or more) 69% and 80% | as stated | S1, S2 | `studies/catalog-five-studies/bike_analysis.py` (effects) | from script |
| C11 | Rain of 1 mm or more in the previous three hours cuts trips 27% (members) and 37% (casual) even in a dry hour | as stated | S1, S2 | `studies/catalog-five-studies/bike_analysis.py` (effects, prev_wet) | from script |
| C12 | Of 5,730 modelled hours, 4,996 dry, 563 drizzle, 132 moderate, 39 heavy | as stated | S2 | `studies/catalog-five-studies/bike_analysis.py` (hours_used, rain_hours) | recomputed |
| C13 | Rainy days (5 mm or more) against dry days of the same weekday and month: members −27.2%, casual −37.2% | as stated | S1, S3 | `studies/catalog-five-studies/bike_analysis.py` (wetday_change) | recomputed |
| C14 | Wind has no clear effect after temperature and rain | model output | S1, S2 | `studies/catalog-five-studies/bike_analysis.py` (effects, wind) | from script |
| C15 | Station map covers 1,474 stations | 1,474 | S1, S3 | `studies/catalog-five-studies/bike_analysis.py` (stations) | recomputed |
| C16 | Median station change on rainy days −27.7%; eight in ten stations between −34.8% and −21.5% | as stated | S1, S3 | `studies/catalog-five-studies/bike_analysis.py` | recomputed |
| C17 | Picnic Point (Governors Island) −59.3%, 55.4% casual; Soissons Landing and Yankee Ferry Terminal about −54%; near Astoria Park −49.4%; Troy Ave & Park Pl only −4.5% | −59.3 / 55.4; −53.9; −53.8; Shore Blvd & Astoria Park −49.4; −4.5 | S1, S3 | `studies/catalog-five-studies/bike_analysis.py` (most_drop, least_drop) | recomputed |
| C18 | The most resilient stations are in residential Brooklyn and the Bronx | the five least-affected are in those areas by name; "residential" is a reading | S1 | `studies/catalog-five-studies/bike_analysis.py` (least_drop) | interpretation |
| C19 | By station casual share: under 15% −27% (268 stations), 15 to 20% −28% (578), 20 to 25% −28% (363), 25 to 30% −27% (181), 30 to 40% −30% (65), 40% and above −42% (19); text says the 19 fell "to 41.5%" | −26.7, −27.9, −28.1, −26.9, −29.7, −41.5; counts as stated | S1, S3 | `studies/catalog-five-studies/bike_analysis.py` (change_by_casual_bin) | recomputed |
| C20 | Soekarno-Hatta 2024: median daily maximum 32.9 °C; 94% of recorded days at 30 °C or more; 181 days have data | 32.9; 93.9%; 181 | S4 | text only | recomputed |
| C21 | Operator removes staff trips, test stations and trips under 60 seconds | as stated | S1 | none | checked at source |
| C22 | Raw data and aggregates are not republished, per the Citi Bike data policy | licence bars standalone redistribution | S1 | none | checked at source |
| C23 | ISD records 915.2 mm of rain in 2024, against 1,178.0 mm in GHCN-Daily for the same station | as stated | S2, S3 | `studies/catalog-five-studies/bike_analysis.py` (annual_rain_mm, ghcn_rain_mm) | recomputed |
| C24 | 55 rainy days (5 mm or more) and 241 dry days | as stated | S3 | `studies/catalog-five-studies/bike_analysis.py` (wet_days, dry_days) | recomputed |
| C25 | Members may differ as people (self-selection); the data cannot separate that from membership | the article's own counter-argument | none | none | interpretation |
| C26 | Jakarta afternoons sit in the thinnest part of the New York curve, and humidity adds a further difference | a reading of C9 and C20 | none | none | interpretation |
| C27 | Footnote 5: the code is in the site repo under `scripts/charts/catalog-five-studies` | folder exists on `main` @ ba94890 with both bike scripts; also on the data branch | none | none | checked at source |

No claim is unverified. The model results (C8, C10, C11, C14) could not be rerun for this note because statsmodels is not installed in this environment; every input to the model (hours, rain categories, temperatures, trip totals) was recomputed and matches.

Points found while checking:

- C19: the chart caption rounds the top bin to −42%, the text gives −41.5%. Same number.
- The NOAA notice (S5) says ISD is superseded by GHCN-hourly and the NCEI download service ended 31 Jul 2026. The 2024 file used here is still on the AWS bucket.
- 410 trips in the 2024 files start before 1 Jan 2024 or after 31 Dec 2024 and are dropped by the script's date filter.

## How the data was cleaned

1. `bike_aggregate.py`: for each 2024 month, download the zip, read `started_at`, start station name and coordinates and `member_casual` in 1-million-row chunks, count trips per clock hour and type, and per station, date and type; keep median station coordinates; delete the zip.
2. `bike_analysis.py`: keep trip hours inside 2024 and reindex to all 8,784 hours (missing hours = 0).
3. ISD-Lite: timestamps shifted back one hour (the report at about h:51 covers clock hour h), converted from UTC to New York time; temperature and wind ÷ 10; precipitation ÷ 10 mm, trace (−1) set to 0.01 mm; missing values (−9999) dropped.
4. Previous-rain flag: rain summed over the three hours before, flag if 1 mm or more. Rain categories: 0, under 1, 1 to under 4, 4 mm or more.
5. Weekend flag includes 11 US federal holidays typed into the script.
6. Model sample: hours from 06:00 with temperature, wind and rain present (5,730 hours). Negative binomial per rider type with hour × day type, month, rain category, previous-rain flag, a natural spline of temperature (5 df) and wind; standard errors clustered by date. Temperature curve predicted for a dry weekday at 17:00 in June, relative to 22 °C.
7. Stations: GHCN daily rain; rainy day = 5 mm or more, dry = 0. For each station, rainy-day trips compared with the mean of dry days of the same weekday and month; keep stations with 5,000 trips or more and at least 15 rainy days, and coordinates inside the New York box.

## Caveats

- One weather station stands for the whole city.
- ISD shows less rain than GHCN for the same station, so some wet hours may be recorded as dry and the hourly rain effects may be understated.
- Station-days with no trips are missing from the files, which biases the change for very quiet stations.
- Casual share is a property of stations, not people. The member/casual contrast is a correlation, and membership is chosen.
- Few hours above 30 °C (194) and 32 °C (58), so the hot end of the curve is thin. Nothing here speaks to humid tropical heat.
- Citi Bike's licence limits publication to non-commercial analyses.

## Open questions

- Rerun the model with GHCN-hourly (the ISD successor) for Central Park and check whether the rain effects grow when fewer wet hours are missed.
- Repeat the hourly analysis for a hot and humid bike-share city with open data (for example Taipei YouBike or Washington DC Capital Bikeshare in summer) to test the heat side of the curve.
- Fill zero-trip station-days for active station-months and recompute C16 and C19 to measure the quiet-station bias.
- Split the 2024 station results by borough to test whether the residential reading in C18 holds beyond the top five.
- Ask Jakarta's bike-share operators or Dinas Perhubungan whether trip data exists that could be shared under similar terms.
