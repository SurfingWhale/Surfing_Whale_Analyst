# How many years of your life go to the commute?

- Site folder: `public/work/commute/` · Slug: `how-many-years-of-your-life-go-to-the-commute`
- Article text read for this note: the English draft and the Indonesian argument rewrite ("Rumah murah di pinggir kota dibayar dengan tiga tahun hidupmu"), as held in the site repo on `main` @ ba94890. The published text lives in the site database and may have been edited since.
- Scripts: `studies/five-life-studies/ch_others.py` (COMMUTE block: cities, commute-time, lifetime), `studies/deep-batch-3/charts.py` (section 2: an-hour-a-day)
- Note written: 2026-12-17

## The question

People in Jabodetabek accept a long commute as the price of a cheaper house further out. The study asks what that commute costs when it is added up in waking years, rupiah and mood, and whether the "cheaper" house is still cheaper once those costs are counted.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | BPS, Statistik Komuter Jabodetabek: Hasil Survei Komuter Jabodetabek 2023 | The survey report itself | https://www.bps.go.id/id/publication/2024/03/28/33b6bef825944e576e7ea3ba/commuter-statistics-of-jabodetabek-results-of-jabodetabek-commuter-surveys-2023.html | BPS terms of use (linked "S&K" on the page) | released 28 Mar 2024 | 2026-12-17: page reachable; the PDF was not opened, travel-time table not seen directly |
| S2 | Tirto, "Komuter Bekasi dan Depok: Gaji Tekor, Tua di Jalan" | 38.7% need 30 to under 60 min, 35.5% need at least one hour (BPS 2023); UI stress study (0.8 to 1.8% per extra 10 min) | https://tirto.id/komuter-bekasi-dan-depok-gaji-tekor-tua-di-jalan-hfkG | News, all rights reserved | 5 Aug 2025 | 2026-12-17: reachable, figures match |
| S3 | GoodStats, "4,1 Juta Orang Jabodetabek Melakukan Pergerakan Harian" | 14.9% of 29.6 million aged 5+ commute; 81.87% for work, about 3.6 million | https://goodstats.id/article/4-1-juta-orang-jabodetabek-melakukan-pergerakan-harian-penduduk-di-wilayah-jabodetabek-Klzeu | News, all rights reserved | 20 Apr 2024 | 2026-12-17: reachable, 3.6 million matches |
| S4 | Databoks, "Tangsel and Depok residents pay the highest daily commuter costs" | Share spending over Rp25,000 a day by area; 19,050 households, October 2023 | https://databoks.katadata.co.id/en/transportation-logistics/statistics/6894aa092c08e/tangsel-and-depok-residents-pay-the-highest-daily-commuter-costs | News/statistics site, all rights reserved | 7 Aug 2025 | 2026-12-17: reachable, figures match |
| S5 | TomTom Traffic Index 2025, city pages | Time per 10 km, rush-hour hours lost, rush-hour speed | https://www.tomtom.com/traffic-index/jakarta-traffic/ (and the same path for other cities) | TomTom terms of use; figures quoted, not redistributed as data | 2025 edition | 2026-12-17: Jakarta, Bandung, Medan, Manila, Kuala Lumpur opened, all match; Surabaya, Tokyo, Bangkok, Singapore not opened |
| S6 | Kahneman, Krueger, Schkade, Schwarz, Stone, "A survey method for characterizing daily life experience: the day reconstruction method", Science 306, 2004 | Affect by activity for 909 employed women | https://pubmed.ncbi.nlm.nih.gov/15576620/ | Journal article | 2004 | 2026-12-17: abstract and a full-text copy read; Table 1 has "Commuting" with the lowest positive and net affect, below "Working" |
| S7 | Stutzer and Frey, "Stress that doesn't pay: the commuting paradox", Scandinavian Journal of Economics 110(2), 339-366, 2008 | Commuting time and life satisfaction, German panel | https://econpapers.repec.org/RePEc:bla:scandj:v:110:y:2008:i:2:p:339-366 | Journal article | 2008 | 2026-12-17: abstract read; finding matches |
| S8 | Marchetti, "Anthropological invariants in travel behavior", Technological Forecasting and Social Change 47, 1994, 75-88 | The one-hour-a-day travel budget idea | https://pure.iiasa.ac.at/3895 | Journal article; IIASA report RR-95-04 is open | 1994 | 2026-12-17: citation found |
| S9 | Multinational Time Use Study (Gershuny and Fisher 2013), via owid/owid-datasets on GitHub | Minutes a day per activity, 16 countries, adults 21-65, 1961 to 2012 | https://github.com/owid/owid-datasets | Repo archived 14 Apr 2025, no licence file; MTUS terms apply | MTUS 2013 release | 2026-12-17: CSV downloaded, recomputed |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | BPS surveyed 19,050 households in October 2023 | 19,050, Oct 2023 | S4 | text only | checked at source |
| C2 | About 3.6 million people commute to another city for work every day | 3.6 million (81.87% of commuters) | S3 | text only | checked at source |
| C3 | 38.7% need 30 to 59 minutes, 35.5% an hour or more, "only about a quarter" under 30 minutes | 38.7, 35.5; 25.8 is the remainder | S2 | typed into `studies/five-life-studies/ch_others.py` (commute-time) | checked at source |
| C4 | Jakarta 2025: 26 min 19 s per 10 km, 125 rush-hour hours lost, 2.5 hours more than 2024, rush-hour speed 17.8 km/h | as stated (+2 h 33 min) | S5 | typed into `studies/five-life-studies/ch_others.py` (cities) | checked at source |
| C5 | Bandung 32:26 and 129 h, Medan 31:55 and 132 h, Manila 31:45 and 143 h, Kuala Lumpur 17:55 and 84 h | as stated | S5 | typed into `studies/five-life-studies/ch_others.py` (cities) | checked at source |
| C6 | Surabaya 27:54 and 94 h, Tokyo 27:31 and 100 h, Bangkok 22:59 and 115 h, Singapore 21:21 and 81 h | as stated | S5 | typed into `studies/five-life-studies/ch_others.py` (cities) | from script |
| C7 | Bandung and Medan are now slower than Jakarta | follows from C4, C5 | S5 | none | checked at source |
| C8 | Waking years over a 35-year career: 1.4 (30 min each way), 2.2 (45), 2.9 (60), 4.3 (90); 480 hours a year at one hour each way | 1.44, 2.16, 2.88, 4.32; 480 h | own scenario | `studies/five-life-studies/ch_others.py` (lifetime) | recomputed |
| C9 | TomTom's 125 hours a year over 35 years is about 0.75 waking years | 0.749 | S5 and scenario | none (recomputed for this note) | recomputed |
| C10 | Share of commuters spending over Rp25,000 a day: South Tangerang 43.99%, Depok 37.86%, Bogor city 34.74% | as stated | S4 | text only | checked at source |
| C11 | Rp25,000 a day over 240 working days is Rp6 million a year | 6,000,000 | arithmetic | none | recomputed |
| C12 | In the day reconstruction study, commuting came last of all rated activities, below work | Table 1: commuting positive affect 3.45, working 3.62 | S6 | text only | checked at source |
| C13 | The 909 women were "in Texas" and it was the "morning" commute that came last | see note | S6 | text only | unverified |
| C14 | Stutzer and Frey: longer commutes go with lower life satisfaction, not fully paid back by pay or housing (the commuting paradox) | paper's main finding | S7 | text only | checked at source |
| C15 | UI study: each extra 10 minutes linked with a 0.8 to 1.8% higher tendency to stress | 0.8 to 1.8% | S2 | text only | checked at source |
| C16 | Marchetti: people across eras spend about an hour a day travelling | idea from the paper | S8 | text only | checked at source |
| C17 | MTUS covers 16 countries, adults 21 to 65, since the 1960s | 16 countries with travel data, 1961 to 2012 | S9 | `studies/deep-batch-3/charts.py` (an-hour-a-day) | recomputed |
| C18 | US 64 min (1965) and 59 (2012); UK 55 (1961) and 69 (2005); Netherlands 69 (1975) and 79 (2005); Canada 58 (1971) and 64 (1999); Norway 59 (1971) and 68 (2001); South Korea 81 (2009), of which 42 commuting | 64.1/59.5; 55.4/69.4; 69.3/79.4; 58.2/64.3; 58.7/67.6; 81.5 and 42.5 | S9 | `studies/deep-batch-3/charts.py` (an-hour-a-day) | recomputed |
| C19 | Travel time held "about one hour a day" (band 55 to 70 minutes) for fifty years in rich countries | most points in the band; US 2000 (74.8), UK 2000 (78.2) and 2001 (73.5), Netherlands 2005 (79.4) and Korea 2009 (81.5) are above it | S9 | `studies/deep-batch-3/charts.py` | interpretation |
| C20 | A third of Jabodetabek commuters use about twice the rich-country daily travel "budget" | reading of C3 against C18; commute only, both ways | S2, S9 | none | interpretation |
| C21 | A long commute is the most often forgotten cost of a house; a cheaper house is only cheaper if those years are worth less than the price gap | argument; no house-price data used | none | none | interpretation |
| C22 | Cities that built rail early still have traffic but give people another way to work | argument; no transit data used | none | none | interpretation |

Unverified claims:

- C13: The Science paper describes "a convenience sample of 1018 employed women", 909 of whom worked on the reference day. Its Table 1 has one row for "Commuting", not a separate morning commute, and the paper copy read for this note does not name Texas. The "morning commute" ranking and the Texas location appear in later write-ups (for example Kahneman and Krueger, Journal of Economic Perspectives 2006), which were not opened here. The direction of the claim holds; the two details need a second source.

## How the data was cleaned

- All BPS, Databoks and TomTom figures are typed into `ch_others.py` by hand. The "under 30 minutes" share is 100 minus the two reported shares.
- TomTom minutes per 10 km are stored as decimal minutes (26.32 for 26:19) and printed back as mm:ss.
- Lifetime scenario: two trips a day, 240 working days, 35 years, divided by 16 waking hours x 365 days (5,840 waking hours a year).
- MTUS: commuting minutes plus other travel minutes per country-year, rows with both present only. The OWID file reports averages among people who logged the activity, so the values lean high.

## Caveats

- TomTom measures cars only. Motorbike riders and KRL, MRT and TransJakarta riders, most of the people who actually move in Jabodetabek, are not in its numbers.
- BPS gives travel time in bands, so no exact mean commute can be computed. The lifetime figures are round-number scenarios, not anyone's measured commute.
- The BPS figures come through news reports, not the report table itself.
- Wellbeing studies show associations across people who chose where to live; they do not show that a commute causes stress for a given person.
- No house-price data is used, so the trade-off between price gap and commute cost cannot be worked out here.

## Open questions

- Open the BPS report PDF (S1) and copy the travel-time table by origin city, so the one-hour share can be shown for Bekasi, Bogor, Depok and Tangerang separately.
- Join the S4 cost shares to a house price index by city (for example Bank Indonesia's residential property price survey) to sketch a break-even between price gap and commute cost.
- Pull TomTom 2024 and 2023 values for the nine cities to see whether Bandung and Medan overtook Jakarta recently or were slower all along.
- Split MTUS travel into commuting and other travel by year for the US and UK to test whether commuting itself stayed flat while other travel grew.
- Check whether the Jabodetabek commuter survey of 2019 (BPS publication of 4 Dec 2019) used the same time bands, and compare the one-hour share across the two rounds.
