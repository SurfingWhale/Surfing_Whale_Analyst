# Rumah sakit dekat rumah belum tentu berarti gampang berobat

- Site folder: `public/work/rumah-sakit/` · Slug: `rumah-sakit-dekat-rumah-belum-tentu-berarti-gampang-berobat`
- Article text read for this note: the draft dumped from `app/lib/projectDrafts.ts` on `main` @ ba94890 (title, claim, method, facts, blocks, captions, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/rs_charts.py` (draws `jarang-tapi-dekat.png`, `padat-dibagi.png`, `beban-kepadatan.png`, `kota-indonesia.png`, `peta-bolong.png`), with `studies/fifty-articles/style.py`.
- Note written: 2026-12-17

## The question

Access to health care is often measured by distance: the share of people living near a hospital. The study asks whether that measure hides crowding. In dense cities a hospital is "near" many people at once. If poorer countries' cities score as well on distance but each hospital serves far more neighbours, the distance measure flatters them.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2026-09-29 "Health metrics in urban centres worldwide", `health.csv`, the health theme of the GHS Urban Centre Database R2024A, curated by Gabriela Palomo-Munoz | 11,422 urban centres: area, population 2025, World Bank income group, UN region, hospitals and pharmacies 2024, people within 1 km of a hospital or pharmacy 2025 and their shares | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-09-29 | TidyTuesday repo CC0 1.0; JRC data reusable with acknowledgement (European Commission reuse policy) | GHS-UCDB R2024A | 2026-12-17: CSV downloaded again; every figure recomputed and matched |
| S2 | European Commission JRC, GHS-UCDB R2024A (GHS Urban Centre Database 2025), doi 10.2905/1a338be6-7eaf-480c-9664-3a8ade88cbcd; product page and description PDF | Method, 11,422 urban centres, 15 domains, terms of use | https://human-settlement.emergency.copernicus.eu/ghs_ucdb_2024.php ; https://human-settlement.emergency.copernicus.eu/documents/GHSL_UCDB_R2024.pdf | "Reuse is authorised, provided the source is acknowledged"; the description document is CC BY 4.0 | product page shows v1.1 released 31 July 2025 | 2026-12-17: product page and PDF reachable; JRC data catalogue page (data.jrc.ec.europa.eu) returned "Request Rejected" |
| S3 | World Bank blog, "How do we define cities, towns, and rural areas?" (March 2020), on the Degree of Urbanisation endorsed by the UN Statistical Commission | Definition of a city / urban centre | https://blogs.worldbank.org/en/sustainablecities/how-do-we-define-cities-towns-and-rural-areas | World Bank site terms | March 2020 | 2026-12-17: reachable; definition confirmed |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 11,422 cities worldwide | 11,422 rows | S1, S2 | none | recomputed |
| C2 | An urban centre is contiguous 1 km² cells of at least 1,500 people each, at least 50,000 people in total | ">1,500 inhabitants per km2", "at least 50,000 inhabitants" | S3 | none | checked at source |
| C3 | Jakarta in this data is one continuous urban area of about 40.5 million people | 40,545,126 | S1 | `studies/fifty-articles/rs_charts.py` (Indonesia print) | recomputed |
| C4 | Only cities with at least two recorded hospitals are used: 6,237 cities | 6,237 (the smallest recorded count is 2) | S1 | `studies/fifty-articles/rs_charts.py` | recomputed |
| C5 | Hospitals per 100,000 people: high income 4.2, upper middle 3.5, lower middle 2.4, low 2.2 | 4.19, 3.52, 2.39, 2.20 | S1 | `studies/fifty-articles/rs_charts.py` (chart `jarang-tapi-dekat`) | recomputed |
| C6 | Share living within 1 km of a hospital: 28%, 35%, 33%, 35% | 27.5, 35.1, 32.9, 35.1 | S1 | `studies/fifty-articles/rs_charts.py` (chart `jarang-tapi-dekat`) | recomputed |
| C7 | Median neighbours per hospital: 4,400 (high), 8,000, 11,100, 15,600 (low); three and a half times | 4,441; 8,015; 11,137; 15,582; ratio 3.5 | S1 | not printed by the script; same `ppw` column, median by income group, recomputed for this note | recomputed |
| C8 | 505 cities of one million or more; correlation of log density and log neighbours per hospital 0.73 | 505; 0.732 | S1 | `studies/fifty-articles/rs_charts.py` (chart `padat-dibagi`) | recomputed |
| C9 | Cities with hospital data: 88%, 63%, 40%, 36%; for cities of a million or more 100%, 99%, 92%, 100% | as listed | S1 | `studies/fifty-articles/rs_charts.py` (chart `peta-bolong`) | recomputed |
| C10 | Pharmacy data recorded for only 4% of cities in low-income countries | 4% (high 64, upper middle 21, lower middle 10) | S1 | `studies/fifty-articles/rs_charts.py` (prints `rec`) | recomputed |
| C11 | Big cities: median 7,500 neighbours per hospital in high-income countries, 20,300 in low-income, "almost three times" | 7,496; 20,289; 2.7 times | S1 | `studies/fifty-articles/rs_charts.py` (prints `bm`) | recomputed |
| C12 | Density quartile cut points 3,330, 4,610, 6,580 people per km² | as listed | S1 | `studies/fifty-articles/rs_charts.py` (chart `beban-kepadatan`) | recomputed |
| C13 | Heatmap medians, sparsest to densest: high 3,700 / 5,500 / 8,100 / 11,800; upper middle 4,600 / 6,500 / 9,300 / 14,800; lower middle 5,500 / 7,000 / 10,300 / 18,700; low 3,800 / 9,300 / 13,900 / 20,300 | as listed (rounded to 100) | S1 | `studies/fifty-articles/rs_charts.py` (chart `beban-kepadatan`) | recomputed |
| C14 | 369 Indonesian cities, 211 with hospital data, median 12,700 neighbours per hospital | 369; 211; 12,748 | S1 | not printed by the script; recomputed for this note | recomputed |
| C15 | 14 largest Indonesian cities, neighbours per hospital and share within 1 km: Palembang 29,000 and 50%, Tasikmalaya 27,600 and 11%, Bandung 26,900 and 40%, Cirebon 18,700 and 39%, Tegal 18,400 and 12%, Jakarta 17,600 and 41%, Medan 13,700 and 39%, Surabaya 12,900 and 33%, Semarang 12,800 and 33%, Malang 11,700 and 40%, Makassar 10,800 and 60%, Denpasar 10,200 and 44%, Surakarta 8,200 and 32%, Yogyakarta 7,800 and 40% | as listed | S1 | `studies/fifty-articles/rs_charts.py` (chart `kota-indonesia`) | recomputed |
| C16 | Jakarta has 937 recorded hospitals | 937 | S1 | `studies/fifty-articles/rs_charts.py` | recomputed |
| C17 | Hospital data come from many open data sources; hospitals 2024, population 2025; income group from the World Bank | as listed in the data dictionary and readme | S1, S2 | none | checked at source |
| C18 | Distance is a misleading access measure for dense cities; neighbours per hospital is more honest | argument | C6, C7, C8 | none | interpretation |
| C19 | Rich countries add hospitals as cities densify; poor countries don't keep up; it is about cities growing faster than their hospitals | argument | C13 | none | interpretation |
| C20 | Full hospitals push people to delay care, go to pharmacies first, or go to emergency late | behaviour, not tested (the article says so) | none | none | interpretation |

There are no unverified claims.

Other notes:

- The article's footnote [2] dates the dataset 2026; the Copernicus product page shows version 1.1 released 31 July 2025. The TidyTuesday readme uses the 2026 citation. Both refer to R2024A.
- Nine cities have no income group and drop out of every income comparison.

## How the data was cleaned

1. Rename the GHS columns to short names; density = 2025 population / area in km².
2. Keep cities with a hospital count (`HL_FCL_HOS_2024` not missing). In the TidyTuesday file the smallest recorded count is 2, so this is "at least two recorded". Missing is not read as zero.
3. Neighbours per hospital = people within 1 km of any hospital / number of hospitals (people near two hospitals count once).
4. Per income group: hospitals per 100,000 and the share within 1 km are pooled (sum over cities), not averaged per city; neighbours per hospital is the median across cities.
5. Big cities: population 1 million or more and a positive ratio; correlation on logs.
6. Density bands: quartiles of density over the 6,237 cities; median neighbours per hospital in each band and income group.
7. Recording rates use all 11,422 cities: share with a hospital count (and a pharmacy count) by income group, and for cities of 1 million or more.
8. Indonesia: `country == 'Indonesia'`, 14 largest by population among cities with hospital data.

## Caveats

- A hospital count is not capacity: no beds, doctors or opening hours. One large Jakarta hospital can serve far more people than a small one elsewhere.
- People within 1 km are not patients; people travel further, and most are not sick.
- Hospital locations come from open data whose completeness varies by country; small cities in poor countries are the most likely to be off.
- Puskesmas and clinics are not hospitals here, so Indonesia's first line of care is missing.
- Urban centres are not city administrations: "Jakarta" covers the whole built-up area around it.
- No waiting-time or use data, so crowding is inferred, not observed.

## Open questions

- Run the falsification test the article sets: outpatient waiting times in Bandung versus Yogyakarta hospitals (hospital reports, patient surveys or Ministry of Health service data).
- Bring in bed counts for the 14 Indonesian cities (Ministry of Health or BPS hospital bed statistics by regency, if available) and recompute "neighbours per bed".
- Use `HL_FDE_HOS_2024` (hospitals per km²) against density to separate "few hospitals" from "crowded hospitals" in C13.
- Check the open-data gap directly: compare recorded hospital counts for a few Indonesian cities with the Ministry's registered hospital list.
- Split the low-income group by UN region (`GC_DEV_USR_2025`) to see whether the densest-band gap is a sub-Saharan Africa pattern or wider.
