# The third-place economy: what it takes to keep a coffee shop open

- Site folder: `public/work/third-places/` · Slug: `the-third-place-economy-what-it-takes-to-keep-a-coffee-shop-open`
- Article text read for this note: the English draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (dumped as plain text). There is no rewrite for this study. The published text lives in the site database and may have been edited since.
- Scripts: none on this branch. The inputs and charts live on `main` only: `docs/analysis/third-places/data.py` (every input typed in, with a source comment), `docs/analysis/third-places/charts.py` (the eight charts) and the calculator `public/work/third-places/break-even.html` (plain JavaScript). The arithmetic below was recomputed from `data.py` and from the calculator's formulas for this note.
- Note written: 2026-12-17

## The question

People usually say cafés close because there are too many of them or the coffee is not good enough. The study asks whether the numbers point elsewhere: that a café is a bet on time, with the build cost paid on day one and the money coming back over years, so most closures are cafés that run out of cash first. It also asks whether padel courts are making the same bet.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | BPS, Statistik Penyediaan Makanan dan Minuman 2023 (publication page and abstract) | Number of food and drink businesses (2023 and 2016), sales, expenses, workers | https://www.bps.go.id/id/publication/2024/12/23/f2c7743c4712aaeaa4abf694/statistik-penyediaan-makanan-dan-minuman-2023.html | BPS terms of use | published 23 Dec 2024 | 2026-12-17: Indonesian page reachable (English page failed); all national figures found |
| S2 | BPS, Food and Beverage Service Activities Statistics 2024 | Number of businesses in 2024 | https://www.bps.go.id/id/publication/2025/12/31/e46a55af756331ede8016b91/food-and-beverage-service-activities-statistics-2024.html | BPS terms of use | published 31 Dec 2025 | 2026-12-17: reachable; 5.28 million found |
| S3 | PT Fore Kopi Indonesia Tbk, abridged prospectus (March 2025) | Sales, cost of goods sold, operating and net profit 2021 to 9M 2024; outlet counts; lease liability payments (cash flow) | https://fore.coffee/wp-content/uploads/2025/03/Abridged-Prospectus.pdf | company disclosure | FY2021 to 30 Sep 2024 | 2026-12-17: read via web fetch (direct download blocked); every figure in `data.py` found |
| S4 | Bisnis.com, 25 Feb 2026, "FORE Mau Ekspansi 100 Titik di 2026, Guyur Rp2 Miliar per Gerai" | Capex per new outlet; 9M 2025 sales and net profit | https://market.bisnis.com/read/20260225/192/1955787/fore-mau-ekspansi-100-titik-di-2026-guyur-rp2-miliar-per-gerai | news article; publisher's terms | 25 Feb 2026 | 2026-12-17: reachable; figures found |
| S5 | BCA Sekuritas news, 27 Jan 2026, "Grup Kopi Kenangan catat laba tahunan pertamanya" | Kopi Kenangan 2025 profit, revenue, outlets, countries, founding year | https://bcasekuritas.co.id/en/latest-news/news/grup-kopi-kenangan-catat-laba-tahunan-pertamanya | publisher's terms | unaudited 2025 results | 2026-12-17: reachable; all figures found |
| S6 | US Bureau of Labor Statistics, Business Employment Dynamics, Table 7, survival of private sector establishments by opening year, accommodation and food services (NAICS 72) | Survival since birth (%) by cohort, through March 2026 | https://www.bls.gov/bdm/us_age_naics_72_table7.txt | US government work, public domain | through March 2026 | 2026-12-17: reachable; year-1 and latest values for the four cohorts match. The total-private table (`us_age_naics_00_table7.txt`) was not opened |
| S7 | VOI, "Coffee Shops In Indonesia Nearly Reach 3,000 Stores" (TOFFIN figures) | Chain coffee outlets Aug 2019; 200 cups a day at 22,500 rupiah | https://voi.id/en/amp/925 | publisher's terms | August 2019 data | 2026-12-17: reachable; figures found |
| S8 | GoodStats, "Indonesia Kedatangan 3,8 Lapangan Padel Baru per Hari" (Growell figures) | Padel courts in Indonesia 2024 and 2025 | https://data.goodstats.id/statistic/indonesia-kedatangan-38-lapangan-padel-baru-per-hari-WdInr | publisher's terms | page dated 4 March 2026 | 2026-12-17: reachable; 240 and 947 found |
| S9 | IDX Channel, "Rincian Biaya Pembangunan Lapangan Padel, Butuh Modal Segini" | Court build cost and session rent | https://www.idxchannel.com/milenomic/rincian-biaya-pembangunan-lapangan-padel-butuh-modal-segini/all | publisher's terms | 10 Sep 2025 | 2026-12-17: reachable; figures found, attribution differs (see C25) |
| S10 | Katadata, "Popularitas Padel Melejit di Indonesia, Bangkrut di Swedia" | Swedish court counts, 2023 bankruptcies (Creditsafe via Bloomberg and The Straits Times), club closures | https://katadata.co.id/amp/berita/nasional/68d366ad1e1dd/popularitas-padel-melejit-di-indonesia-bangkrut-di-swedia | publisher's terms | 24 Sep 2025 | 2026-12-17: reachable; figures found |
| S11 | Databoks (Katadata): top-10 provinces by number of food and drink businesses (BPS 2023) and food and drink GRDP by province (BPS 2025) | Province counts and GRDP typed into `data.py` | not opened for this note | publisher's terms | 2023 and 2025 | not opened |
| S12 | BPS mid-2025 population by province, as listed on Wikipedia "Provinces of Indonesia" | Population per province typed into `data.py` | not opened for this note | CC BY-SA 4.0 (Wikipedia) | mid-2025 | not opened |
| S13 | GapMaps (July 2023) and SEAsia (November 2025) counts | 3,800 locations of 12 café chains; 461,991 coffee-related places | not opened for this note | unknown | 2023 and 2025 | not opened |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | BPS counted 4.85 million food and drink businesses in 2023 (4.01 million in 2016), 998.37 trillion rupiah of sales, 601.21 trillion of spending, 9.80 million workers | all found | S1 | `docs/analysis/third-places/data.py` on `main` (typed in) | checked at source |
| C2 | 5.28 million businesses in 2024 | found | S2 | `docs/analysis/third-places/data.py` on `main` | checked at source |
| C3 | Fore had 217 outlets in September 2024 | 217 (216 in Indonesia, 1 in Singapore) | S3 | `docs/analysis/third-places/data.py` on `main` | checked at source |
| C4 | Kopi Kenangan: 1,324 outlets in six countries at end 2025; founded 2017; first full-year profit in 2025, about 17 million US dollars (unaudited) on about 184 million of sales | all found | S5 | `docs/analysis/third-places/data.py` on `main` | checked at source |
| C5 | TOFFIN counted about 2,950 chain coffee outlets in big cities in 2019; market assumption 200 cups a day at 22,500 rupiah | "more than 2,950" in August 2019; 200 cups; 22,500 | S7 | calculator defaults | checked at source |
| C6 | GapMaps tracked about 3,800 locations of 12 café chains in 2023 | not opened | S13 | n/a | unverified |
| C7 | A map-based count found 461,991 coffee-related places in November 2025 (SEAsia) | not opened | S13 | n/a | unverified |
| C8 | The biggest count is about 24,000 times the smallest | 5.28 million / 217 = 24,332 | S2, S3 | `docs/analysis/third-places/charts.py` on `main` | recomputed |
| C9 | Residents per business: Jakarta 30, West Java 41, East Java 53, Central Java 55, Banten 56, Riau 66, West Sumatra 66, North Sumatra 67, other 28 provinces 88, South Sulawesi 101, Lampung 110; national 59 | arithmetic matches the typed inputs; national population 284,438,600 | S1, S11, S12 | `docs/analysis/third-places/data.py` on `main` | from script |
| C10 | Food and drink output per resident 2025: Jakarta 16.7 million, Bali 7.1, Yogyakarta 5.0, East Java 4.5, East Kalimantan 2.3, Banten 1.8, West Java 1.7, Central Java 1.7, North Sumatra 1.6, South Sumatra 1.5, West Kalimantan 0.9, Highland Papua about 41 thousand; national about 2.5 million; Jakarta almost seven times | arithmetic matches (Jakarta / national 6.7) | S11, S12 | `docs/analysis/third-places/data.py` on `main` | from script |
| C11 | About 206 million rupiah a year per business, roughly 560 thousand a day | 205.8 million; 564 thousand | S1 | `docs/analysis/third-places/charts.py` on `main` | recomputed |
| C12 | Fore listed on the Indonesia Stock Exchange in April 2025 | a 14 April listing appears in news headlines found in search; not opened | none | n/a | unverified |
| C13 | Fore's average outlet sold at about 5 billion rupiah a year in 9M 2024, about 13.7 million a day, about 24 times the typical business | 13.66 million a day; 4.99 billion a year; 24.2× | S1, S3 | `docs/analysis/third-places/charts.py` on `main` | recomputed |
| C14 | Fore outlets 96, 122, 172, 217; sales 107, 287, 482 billion and 727 billion in 9M 2024 | all found | S3 | `docs/analysis/third-places/data.py` on `main` | checked at source |
| C15 | Net profit per 100 rupiah of sales: −31.5 (2021), −20.9 (2022), +0.2 (2023), +5.8 (9M 2024) | −31.5 / −20.9 / +0.2 / +5.8 | S3 | `docs/analysis/third-places/charts.py` on `main` | recomputed |
| C16 | By 2025: about 1.04 trillion rupiah of sales in nine months and about 60 billion of profit | 1.04 trillion found; 60.10 billion found, labelled "kuartal III/2025" (cumulative to September, compared with 42.34 billion, which is Fore's 9M 2024 net) | S4 | `docs/analysis/third-places/data.py` on `main` | checked at source |
| C17 | Eight years of growth before Kenangan's first profitable year | 2017 to 2025 | S5 | n/a | checked at source |
| C18 | Per 100 rupiah of Fore's sales: ingredients 43, 41, 37, 39; running the business 88, 68, 63, 55; 31 short, 9 short, break even, 7 left over | ingredients 43 / 41 / 37 / 39; other costs 88 / 68 / 63 / 55; operating −31 / −9 / 0 / +6.6 | S3 | `docs/analysis/third-places/charts.py` on `main` (`where-100-rupiah-goes`) | recomputed |
| C19 | Fore's lease payments were still about 10 to 13% of sales | 13.5% (2021), 8.9% (2022), 13.1% (2023), 9.9% (9M 2024); these are cash payments of lease liabilities | S3 | `docs/analysis/third-places/charts.py` on `main` | recomputed |
| C20 | One new outlet costs about 2 billion rupiah to open (Fore's director, Bisnis.com, Feb 2026) | "FORE akan mengalokasikan Rp2 miliar" in the article's narration; interview with Fahmi Rachmattulah | S4 | `docs/analysis/third-places/data.py` on `main` | checked at source |
| C21 | Payback model at 13.7 million a day: about 4.0 years at 10% kept, 2.7 at 15%, 2.0 at 20%, 1.6 at 25% | 4.0 / 2.7 / 2.0 / 1.6 (2 billion ÷ (daily sales × 365 × share)) | S3, S4 | `docs/analysis/third-places/charts.py` on `main` (`payback`) | recomputed |
| C22 | Calculator with the example values: about 119 cups a day to cover costs; at 200 cups the 500 million build comes back in about 23 months; at 120 cups it barely breaks even and never pays back; at 80 cups the 150 million reserve runs out in month five | 119.5 cups exactly (the calculator shows 120, rounding up); 23 months; +0.22 million a month at 120, no payback in 60 months; month 5 | model | `public/work/third-places/break-even.html` on `main` | recomputed |
| C23 | BLS: 80 to 87% of restaurants, cafés and hotels still open after one year; 49% of the 2019 group after seven years, 36% of the 2014 group after twelve, 21% of the 2004 group after 22, 14% of the 1994 group after 32 | year 1: 79.9 (1994), 80.5 (2004), 87.0 (2014), 82.6 (2019); latest: 48.9, 36.3, 20.8, 14.1 | S6 | `docs/analysis/third-places/data.py` on `main` (typed in) | checked at source |
| C24 | Food businesses' survival curve sits almost on top of the curve for all US businesses | typed-in all-private values (for example 12.0% vs 14.1% for the 1994 group) not checked at source | S6 | `docs/analysis/third-places/data.py` on `main` | from script |
| C25 | A padel court costs about 700 million to 1.4 billion rupiah to build, "according to an asset manager quoted by IDX Channel", and rents for 250 to 500 thousand a session | 700 million to 1.4 billion and 250 to 500 thousand found; the build breakdown is attributed to Ragasport, and Avrist Asset Management is cited only for padel vs tennis | S9 | n/a | unverified |
| C26 | Growell counted 240 padel courts in 2024 and 947 in 2025, almost four times | 240 and 947; ×3.95 | S8 | `docs/analysis/third-places/data.py` on `main` | checked at source |
| C27 | Sweden: about 300 courts before the boom, about 3,500 at the peak, "according to Bloomberg"; 90 padel operators bankrupt in 2023 (Creditsafe); one large chain closed about 50 clubs | figures found; Katadata attributes the 300 and 3,500 to Swedish sports veteran Andreas Ehrnvall; the chain is We Are Padel | S10 | `docs/analysis/third-places/data.py` on `main` | checked at source |
| C28 | Ray Oldenburg named the third place in The Great Good Place (1989) | not opened | none | n/a | unverified |
| C29 | Most cafés close because the cash runs out before sales catch up with fixed costs, not because of the coffee or the competition | n/a | n/a | n/a | interpretation |
| C30 | Crowding alone is not enough to explain closures: the most crowded province is also where businesses produce the most per resident | n/a | S11 | n/a | interpretation |
| C31 | Scale did not let the chains skip the waiting; it let them afford it | n/a | S3, S5 | n/a | interpretation |

Unverified claims:

- C6 : the GapMaps figure was not opened for this note; no link is recorded in `data.py`.
- C7 : the SEAsia figure was not opened; the article itself says its method is not public.
- C12 : the April 2025 listing date was seen only in search-result headlines, not opened.
- C25 : the numbers are in the IDX Channel piece, but the build-cost range is attributed there to Ragasport; Avrist Asset Management is cited only for the padel vs tennis comparison. The article's attribution should change.
- C28 : the Oldenburg citation was not opened for this note.

## How the data was cleaned

- All inputs are typed into `docs/analysis/third-places/data.py` on `main`, each with a source comment. Nothing is downloaded by a script.
- Residents per business: the ten largest provinces use their own 2023 counts (S11); the other 28 provinces are the national total minus those ten. Population is mid-2025 (S12), so counts and population are two years apart.
- Output per resident: 2025 food and drink GRDP (S11) divided by mid-2025 population, only for provinces Databoks lists. The national figure is the average province value (18,620 billion) × 38 ÷ 284.4 million.
- Fore per outlet: sales ÷ the average of opening and closing outlet counts; the 9M 2024 figure is scaled to a full year. "Per 100 rupiah" rounds the prospectus figures; "other costs" is sales − cost of goods sold − operating profit.
- Payback: build cost ÷ (daily sales × 365 × share kept).
- Calculator: fixed costs = rent + staff + other (million a month); full revenue = cups × price × 30; margin = 1 − ingredient share; break-even cups = fixed ÷ (30 × price × margin); sales ramp in a straight line from the first-month share (50%) to full by month 12; payback month is the first month cumulative profit covers the build; cash-out month is the first month the reserve goes below zero. Example values: build 500, reserve 150, rent 15, staff 25, other 10 (million rupiah), 200 cups at 22,500, ingredients 38%.

## Caveats

- No script for this study is on the data branch, so the data branch cannot rerun these charts.
- Survival data are American. Indonesia publishes no business survival figures; the article uses the US curve for shape only and says so.
- The Databoks province figures and the population figures were not reopened for this note.
- Fore and Kenangan are two chains with investors behind them; neither is a typical café. Kenangan's 2025 figures are unaudited.
- Fore's "lease" share uses cash payments of lease liabilities from the cash flow statement, not rent expense in the income statement, so it can swing from year to year (8.9% to 13.5%).
- Growell's padel counts are an industry tracker's, not official.
- The calculator and the payback chart are models with example inputs. Rent, staff and other costs are guesses, as the article says.

## Open questions

- Copy `docs/analysis/third-places/data.py` and `charts.py` onto this branch as a new third-places study folder, with a README, so the study can be rerun here.
- Open the BLS total-private Table 7 (`us_age_naics_00_table7.txt`) and check the typed-in all-private values behind C24.
- Find the original GapMaps and SEAsia figures (C6, C7) or drop them from the count chart.
- Rebuild C9 and C10 from BPS tables directly (BPS province food and drink counts, BPS GRDP by industry) instead of Databoks.
- Fix the attribution in C25 and the Swedish court count source in C27.
- Use Fore's FY2025 annual report (when published) to see whether other costs per 100 rupiah kept falling below 55.
