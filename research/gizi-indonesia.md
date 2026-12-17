# Indonesia sudah cukup makan, tapi anaknya belum cukup tumbuh

- Site folder: `public/work/gizi-indonesia/` · Slug: `indonesia-sudah-cukup-makan-tapi-anaknya-belum-cukup-tumbuh`
- Article text read for this note: the draft dumped from `app/lib/projectDrafts.ts` on `main` @ ba94890 (title, claim, method, facts, blocks, captions, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/food_charts.py` (draws `bersilang.png`, `perubahan.png`, `piring.png`, `antarnegara.png` and prints every number below), with `studies/fifty-articles/style.py`.
- Note written: 2026-12-17

## The question

Stunting in Indonesia is usually framed as children not eating enough. The study asks whether that still fits: calories per person went up and undernourishment fell fast, yet one in five toddlers is still short for their age. If quantity of food were the problem, stunting should sit where other countries with the same undernourishment sit. Does it?

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2025-10-14 "World Food Day", `food_security.csv`, from FAO Suite of Food Security Indicators (FAOSTAT domain FS), curated by Jon Harmon | 69 indicators for 249 areas (countries and regional groups), years 2005 to 2024; three-year averages carry the end year in `Year_End` | https://github.com/rfordatascience/tidytuesday/tree/main/data/2025/2025-10-14 | TidyTuesday repo CC0 1.0; FAO statistical databases are CC BY 4.0 (FAO Statistical Database Terms of Use) | FAOSTAT bulk download as pulled for TidyTuesday, October 2025 | 2026-12-17: CSV downloaded again; every Indonesia figure and the 136-country comparison recomputed and matched |
| S2 | FAO Statistical Database Terms of Use | Licence for FAOSTAT data | https://www.fao.org/contact-us/terms/db-terms-of-use | states CC BY 4.0 | page as read | 2026-12-17: reachable; licence sentence found |
| S3 | WHO, "World Health Organization releases new Child Growth Standards", 27 April 2006 (Multicentre Growth Reference Study) | Which six countries the standard is built on; children under good conditions grow alike | https://www.who.int/news/item/27-04-2006-world-health-organization-releases-new-child-growth-standards | WHO website terms | 2006 release | 2026-12-17: reachable; six countries and the "similar growth" finding confirmed |

The TidyTuesday readme thanks a user "for reporting the major error in the dataset", so the file was corrected at some point after release. The date of that fix could not be read (GitHub API not reachable from here). The current file gives exactly the numbers in the article, so the article used a version with the same Indonesia values.

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Undernourishment fell from 18% (2005 to 2007) to 6.3% (2022 to 2024); "dari 18% ke 6%" in the claim | 18.1% to 6.3% | S1 | `studies/fifty-articles/food_charts.py` (chart `bersilang`) | recomputed |
| C2 | Undernourishment 6.0% in 2018, then flat around 6.3 to 6.6% | 6.0 (2018, 2019); 6.4 to 6.6 (2020 to 2023); 6.3 (2024) | S1 | `studies/fifty-articles/food_charts.py` | recomputed |
| C3 | Calorie supply per person rose from 2,474 to 2,910 kcal a day, +18% | 2,474 (2007), 2,910 (2024), +17.6% | S1 | `studies/fifty-articles/food_charts.py` (chart `perubahan`) | recomputed |
| C4 | Adult obesity rose from 3.6% (2005) to 11.2% (2022), +211%, "naik tiga kali lipat" | 3.6 to 11.2, +211.1% | S1 | `studies/fifty-articles/food_charts.py` | recomputed |
| C5 | The two lines cross around 2016 | 2015: undernourishment 7.8, obesity 7.3; 2016: 7.1 vs 7.8 | S1 | `studies/fifty-articles/food_charts.py` (chart `bersilang`) | recomputed |
| C6 | Stunting fell 43%, from 39.6% (2005) to 22.6% (2024); "satu dari lima balita masih pendek" | 39.6 to 22.6, -42.9% | S1 | `studies/fifty-articles/food_charts.py` | recomputed |
| C7 | Anaemia in women 15 to 49 only fell from 30.9% to 26.7% (2005 to 2023), -14% | -13.6% | S1 | `studies/fifty-articles/food_charts.py` | recomputed |
| C8 | Undernourishment -65% (2007 to 2024) | -65.2% | S1 | `studies/fifty-articles/food_charts.py` | recomputed |
| C9 | Animal protein per person +99%, fat +55% (2007 to 2022) | 14.3 to 28.5 g (+99.3%); 50.3 to 78.1 g (+55.3%) | S1 | `studies/fifty-articles/food_charts.py` | recomputed |
| C10 | Share of energy from cereals, roots and tubers fell from 69% (2007) to 54% (2022); 2,885 kcal and 78 g fat in 2022, 50 g fat in 2007 | 69 to 54; 2,885 kcal; 78.1 and 50.3 g | S1 | `studies/fifty-articles/food_charts.py` (chart `piring`) | recomputed |
| C11 | 136 countries in the scatter; correlation of undernourishment and stunting 0.69 | n = 136, r = 0.694 | S1 | `studies/fifty-articles/food_charts.py` (chart `antarnegara`) | recomputed |
| C12 | The trend line predicts about 12% stunting at 6.3% undernourishment; Indonesia has 22.6%, "hampir dua kali" | 12.2% predicted (1.85 times) | S1 | `studies/fifty-articles/food_charts.py` | recomputed |
| C13 | 23 countries with 5 to 8% undernourished have median stunting 11.7%; only Myanmar, Nepal and Vanuatu are higher than Indonesia (Indonesia fourth highest) | 23 countries, median 11.7; Myanmar 24.5, Nepal 26.0, Vanuatu 31.0 | S1 | `studies/fifty-articles/food_charts.py` (last print) | recomputed |
| C14 | Country points: Vietnam 5.3/19.2, Philippines 3.0/27.7, Malaysia 2.5/24.3, Thailand 4.6/12.3, Ghana 6.3/15.6, Peru 6.9/10.6, Sri Lanka 7.4/10.1 | as listed (Malaysia stored as 2.49) | S1 | `studies/fifty-articles/food_charts.py` | recomputed |
| C15 | Stunting 2024: China 4.5%, Sri Lanka 10.1%, Thailand 12.3% | as listed | S1 | not drawn; read from the same table | recomputed |
| C16 | Safely managed drinking water 2022: Indonesia 30%, Vietnam 58%, Sri Lanka 47% | as listed | S1 | not in the script; read from the same table for this note | recomputed |
| C17 | FAO gathers dozens of indicators for more than 200 countries; stunting comes from UNICEF, WHO and World Bank estimates | 69 indicators, 249 areas incl. regions; stunting rows flagged "Figure from external organization" | S1 | none | checked at source |
| C18 | WHO growth standard built from children in Brazil, Ghana, India, Norway, Oman and the US raised in good conditions, who grow in very similar ways | six countries; "similar growth patterns" | S3 | none | checked at source |
| C19 | Technical note: FAO records values below 2.5% as 2.5 | stored as 2.49 in S1 | S1 | none | unverified |
| C20 | Calories are mostly solved; what remains is food quality, mothers' nutrition, water and sanitation | argument | C1, C3, C6, C13, C16 | none | interpretation |
| C21 | Part of what replaced rice is energy-dense food, given rising obesity | argument | C4, C10 | none | interpretation |
| C22 | Unsafe water causes diarrhoea and worms, so nutrients are poorly absorbed | mechanism, no source cited | none | none | interpretation |

Unverified claims:

- C19: In the TidyTuesday file the FAO value "<2.5" is stored as 2.49 (the readme says so), not 2.5. The script uses the stored 2.49, so the scatter and trend line are drawn with 2.49 for those countries. The effect is tiny, but the note in the article is not exact.

## How the data was cleaned

1. Read `food_security.csv`; Indonesia rows by `Area == 'Indonesia'`; each indicator indexed by `Year_End` (for three-year averages this is the last year of the window).
2. Change bars: for each indicator, value at the end year divided by value at the start year, minus 1. Start and end years are picked by hand per indicator (2005 or 2007 to 2022, 2023 or 2024) to use the first and last year each series has.
3. Plate chart: cereal-roots-tubers share for 2007 and 2022; the rest is drawn as "other". A fat share of energy (fat x 9 / kcal) is computed but not shown.
4. Scatter: for each area, stunting in 2024 and undernourishment with `Year_End == 2024`, rows without a value dropped; the last value per area kept.
5. Regional and income groups removed with a name filter (Africa, Asia, World, income, Least, Small, Land, Net, region and others), keeping South Africa and Central African Republic. Countries with undernourishment at 45% or more dropped so the axis reads. 136 countries remain.
6. Trend line: ordinary least squares of stunting on undernourishment (`np.polyfit`, degree 1). Comparison group: undernourishment between 5 and 8 inclusive.

## Caveats

- Stunting is a model estimate (UNICEF/WHO/World Bank joint estimates). Indonesia's own surveys (SKI, SSGI) use other methods and give other numbers.
- Country level only. Provinces differ a lot, and the scatter mixes very different countries.
- Undernourishment covers the whole population, obesity only adults 18 and over, stunting only under-fives. The "crossing" in C5 compares different groups.
- Calorie supply is food available, not food eaten.
- The water link (C16, C22) is one cross-country contrast with three countries; it is not evidence of cause.
- The scatter uses one year; the trend line is a simple straight line that the 2.49 floor values pull on at the left.

## Open questions

- Add a second control to the scatter: regress 2024 stunting on undernourishment plus `Percentage of population using safely managed drinking water services` and the sanitation indicator in S1, and see how far above the line Indonesia still sits.
- Track Indonesia's stunting against Vietnam's year by year (S1, 2005 to 2024): both had similar undernourishment; when did the gap open?
- Compare with Indonesia's own survey figures (SSGI 2022 and SKI 2023, Ministry of Health), national and by province, to see how far they sit from the modelled 22.6% and which provinces drive the national number.
- Use the anaemia series for women 15 to 49 across the 23 peer countries: is Indonesia's slow fall typical or an outlier?
- The plate chart: split the non-cereal energy into sugar, oils and animal products with FAOSTAT Food Balance Sheets for Indonesia 2010 to 2022.
