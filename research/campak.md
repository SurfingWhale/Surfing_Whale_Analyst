# Campak kembali karena anak yang terlewat saat pandemi

- Site folder: `public/work/campak/` · Slug: `campak-kembali-karena-anak-yang-terlewat-saat-pandemi`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/mea_charts.py` (draws `garis-waktu.png`, `cakupan.png`, `pengawasan.png`, `tetangga.png`; the coverage figures are typed in), with `studies/fifty-articles/style.py`. The "1.3 million children" estimate is not in any script.
- Note written: 2026-12-17

## The question

Indonesia's 2023 measles outbreak was quickly blamed on anti-vaccine sentiment. The study asks whether the timing points instead to children who missed routine doses when services paused in 2020 and 2021, and how far that explanation holds when neighbouring countries are compared.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2025-06-24, WHO provisional monthly and yearly measles and rubella data (`cases_month.csv`, `cases_year.csv`) | Cases by country and month/year 2012 to 2025: confirmed measles (lab, epi-linked, clinical), suspected measles/rubella, incidence per million | https://github.com/rfordatascience/tidytuesday/tree/main/data/2025/2025-06-24 | TidyTuesday repo CC0 1.0; WHO asks that provisional figures be cited with a date ("as of June 2025") | WHO provisional data as of June 2025 | 2026-12-17: both CSVs downloaded; all case numbers recomputed and matched |
| S2 | CDC MMWR, "Progress Toward Measles and Rubella Elimination: Indonesia, 2013–2022", Vol. 72 No. 42 | WUENIC coverage 2019 to 2022 (as of 2023), reasons for the drop, BIAN 2022 campaign, 2022 case count | https://www.cdc.gov/mmwr/volumes/72/wr/mm7242a2.htm | US government work, public domain | issue dated 20 Oct 2023 | 2026-12-17: reachable; all figures found |
| S3 | WHO/UNICEF estimates of national immunization coverage (WUENIC), country profiles 2026 revision; same series as World Bank SH.IMM.MEAS | MCV1 and MCV2 by year | https://data.unicef.org/wp-content/uploads/cp-local/wuenic-2026/wuenic_idn.pdf ; https://data.worldbank.org/indicator/SH.IMM.MEAS | World Bank page: CC BY 4.0 | revision of 7 July 2026 | 2026-12-17: Indonesia, Philippines, Malaysia, Thailand profiles reachable; Vietnam profile failed to load; World Bank page loads with no table |
| S4 | World Bank, crude birth rate SP.DYN.CBRT.IN | Births per 1,000 people | https://data.worldbank.org/indicator/SP.DYN.CBRT.IN?locations=ID | CC BY 4.0 | not read | 2026-12-17: page loads but shows no values; rates not re-found |
| S5 | World Bank population via datasets/population GitHub mirror | Indonesia population 2020 and 2021 | https://github.com/datasets/population | CC BY 4.0 | mirror to 2025 | 2026-12-17: downloaded; used to check the 1.3 million arithmetic |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Peak of 3,206 cases in March 2023, the highest month in a decade | 3,206 (highest month in the 2012 to 2025 series) | S1 | `studies/fifty-articles/mea_charts.py` (chart `garis-waktu`) | recomputed |
| C2 | Yearly confirmed cases: 1,822 (2019), 290 (2021), 5,362 (2022), 19,879 (2023) | as listed (2020: 393) | S1 | `studies/fifty-articles/mea_charts.py` | recomputed |
| C3 | Monthly series January 2012 to March 2025 | 2012-01 to 2025-03 | S1 | `studies/fifty-articles/mea_charts.py` | recomputed |
| C4 | MR first-dose coverage 88% (2019), 76% (2020), 72% (2021), 84% (2022) | as listed | S2 | `studies/fifty-articles/mea_charts.py` (typed in, `cov`) | checked at source |
| C5 | Second dose 71%, 60%, 50%, 67% | as listed | S2 | `studies/fifty-articles/mea_charts.py` (typed in) | checked at source |
| C6 | Causes named by CDC: immunization posts temporarily closed, movement restrictions, staff moved to COVID-19 work | quoted | S2 | none | checked at source |
| C7 | About 4.5 million births a year; at 2019 coverage about 1.3 million more children would have had dose 1 in 2020 and 2021 | 4.59m and 4.54m births; 1.28 million | S4, S5, C4 | not in a script; arithmetic redone for this note | unverified |
| C8 | Crude birth rate 16.7 per 1,000 (2020) and 16.4 (2021) | as listed | S4 | none | unverified |
| C9 | Suspected cases reported: 8,427 (2019), 3,356 (2020), 2,689 (2021), 17,671 (2022), 38,407 (2023), 23,972 (2024) | as listed | S1 | `studies/fifty-articles/mea_charts.py` (chart `pengawasan`) | recomputed |
| C10 | Dose-1 coverage stable at 86% to 90% between 2013 and 2019 | 86 to 90 | S2 (also S3 for 2014 to 2019) | none | checked at source |
| C11 | BIAN 2022 reached about 26 million children in 32 provinces | about 26 million; 32 of 34 provinces | S2 | none | checked at source |
| C12 | Dose-1 coverage 2019 to 2021: Indonesia 88 to 72, Philippines 83 to 64, Vietnam 95 to 89, Malaysia 97 to 96, Thailand 96 to 93 | as listed | S3 | `studies/fifty-articles/mea_charts.py` (typed in, `COV`) | checked at source |
| C13 | All five countries very low in 2021, then a rise | 2021 incidence 1.0 to 3.7 per million | S1 | `studies/fifty-articles/mea_charts.py` (chart `tetangga`) | recomputed |
| C14 | Malaysia and Thailand 2024: 107 and 114 cases per million | 106.6; 114.3 | S1 | `studies/fifty-articles/mea_charts.py` | recomputed |
| C15 | CDC reports 7,704 cases for 2022 under a different definition | 7,704 | S2 | none | checked at source |
| C16 | The latest WHO/UNICEF revision puts Indonesia's 2022 coverage at 92% | 92 | S3 | none | checked at source |
| C17 | The 2023 outbreak is mainly an immunization debt from the pandemic, not mainly anti-vaccine sentiment | argument | C2, C4, C10, C11 | none | interpretation |
| C18 | Missed children explain a lot but not all; stable-coverage neighbours also rebounded | argument | C12, C14 | none | interpretation |
| C19 | The quiet years were partly years of weaker surveillance | argument | C9 | none | interpretation |

Unverified claims:

- C7: No script holds this estimate. Using the article's birth rates (C8) and World Bank population (S5), 2020 births come to 4.59 million and 2021 to 4.54 million; 12 and 16 points of lost coverage give 1.28 million, so the arithmetic holds. It stays unverified because the birth rates themselves (C8) were not re-found.
- C8: The World Bank indicator page loaded with an empty table and the API was not reachable from here. The rates look plausible for Indonesia but were not seen at the source.
- C12 (partial): the Vietnam figures (95 to 89) were not checked; its WUENIC profile failed to load. The other four countries matched the 2026 revision.

Other notes:

- The CDC report (C5) gives 50% for second-dose coverage in 2021; the 2026 WUENIC revision now gives 53%. The article's chart labels its source as CDC, so it is consistent, but the two series differ.
- The article attributes C10 to footnote [3] (World Bank). The sentence "stable (86%–90%)" is in the CDC report (S2); WUENIC 2026 starts at 2014 (86%).

## How the data was cleaned

1. Monthly cases: keep `iso3 == 'IDN'`, sort by year and month; x-axis at mid-month.
2. Yearly cases and suspected cases: `cases_year.csv`, Indonesia, 2016 to 2024; confirmed = `measles_total` (lab + epi-linked + clinical), suspected = `total_suspected_measles_rubella_cases`.
3. Small multiples: `measles_incidence_rate_per_1000000_total_population`, 2015 to 2024, five countries, symlog scale.
4. Coverage figures typed in: Indonesia 2019 to 2022 from the CDC report; 2019 and 2021 dose-1 for five countries from WUENIC via the World Bank.
5. The 1.3 million estimate: crude birth rate x population x drop in dose-1 coverage versus 2019 (12 points in 2020, 16 in 2021). Done by hand, not in a script.

## Caveats

- WHO case data is provisional; 2024 and 2025 can still change.
- Coverage data does not separate missed doses due to access from refusals by parents.
- Case counts depend on surveillance; part of the 2023 spike may reflect more active testing after the campaign.
- Births are a rough stand-in for the cohort due for a dose; the estimate ignores infant deaths and migration.
- The link between the coverage drop and the outbreak is a timing pattern, not a tested causal model.
- Two coverage series (CDC 2023 and WUENIC 2026) are mixed across charts.

## Open questions

- Split `cases_month.csv` for Indonesia by `measles_lab_confirmed` vs `measles_clinical` to see how much of the 2023 peak is lab-confirmed.
- Add the age breakdown of 2023 cases (Indonesia Ministry of Health or WHO SEARO bulletins) to test whether cases cluster in children born 2019 to 2021.
- Compute a cumulative "unvaccinated cohort" for each of the five countries from WUENIC MCV1 and births, and compare it with the size of each country's rebound.
- Use the vaccine-hesitancy items in the Indonesian DHS or the UNICEF/Kemenkes 2020 acceptance survey to measure refusal directly.
- Replace the hand calculation with a script that reads SP.DYN.CBRT.IN and SP.POP.TOTL and writes the 1.3 million figure.
