# Kolesterol baik juga punya batas

- Site folder: `public/work/kolesterol-baik/` · Slug: `kolesterol-baik-juga-punya-batas`
- Article text read for this note: the draft dumped from `app/lib/projectDrafts.ts` on `main` @ ba94890 (title, claim, method, facts, blocks, captions, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/chol_charts.py` (draws `sebaran.png`, `senyum.png`, `irisan.png`, `penyebab.png` and fits every Poisson model quoted), with `studies/fifty-articles/style.py`. The script needs `statsmodels`.
- Note written: 2026-12-17

## The question

HDL is sold as the "good" cholesterol: the higher, the better. The study asks whether death rates keep falling as HDL rises, or whether the very top looks bad too, and if so whether that is just sick people being measured, and which deaths make up the excess.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2026-11-17 "Cholesterol and Mortality in US Adults", `cholesterol_mortality.csv`, built from NHANES 1999 to 2018 and the NCHS Public-Use Linked Mortality Files, curated by Tony Galvan | 52,678 adults, one row each: lipids, age, sex, died, follow-up months to death or 31 Dec 2019, NCHS cause-of-death group, survey design columns | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-11-17 | TidyTuesday repo CC0 1.0; readme states both NHANES and NCHS sources are US public domain | mortality follow-up to 31 Dec 2019 | 2026-12-17: CSV downloaded again; all counts and every rate ratio recomputed and matched (see cleaning note on the model) |
| S2 | Yi SW, Yi JJ, Ohrr H, "Total cholesterol and all-cause mortality by sex and age: a prospective cohort study among 12.8 million adults", Scientific Reports 9:1596 (2019) | 12,815,006 Korean adults, U-shaped link of total cholesterol with death | https://pubmed.ncbi.nlm.nih.gov/30733566/ | journal article (open access) | 2019 | 2026-12-17: abstract reachable; 12.8 million and U-curve confirmed |
| S3 | Madsen CM, Varbo A, Nordestgaard BG, "Extreme high high-density lipoprotein cholesterol is paradoxically associated with high mortality in men and women: two prospective cohort studies", European Heart Journal (2017) | About 116,000 people in two Copenhagen cohorts | https://www.sciencedaily.com/releases/2017/08/170823094124.htm (press release); full text read at https://scispace.com/pdf/extreme-high-high-density-lipoprotein-cholesterol-is-3gdxh9u1fo.pdf | journal article | 2017 | 2026-12-17: press release and full text reachable; PubMed page did not load |
| S4 | Barter PJ et al., "Effects of torcetrapib in patients at high risk for coronary events", NEJM 357:2109 (2007), ILLUMINATE | Torcetrapib raised HDL; deaths higher | https://www.acc.org/Latest-in-Cardiology/Clinical-Trials/2010/02/23/19/09/ILLUMINATE--Presented-at-AHA-2007 | trial summary page | 2007 | 2026-12-17: ACC summary reachable; PubMed page blocked by a browser check |
| S5 | AIM-HIGH Investigators, "Niacin in patients with low HDL cholesterol levels receiving intensive statin therapy", NEJM (2011) | Niacin raised HDL with no drop in events | https://www.acc.org/Latest-in-Cardiology/Clinical-Trials/2011/11/21/16/27/AIM-HIGH | trial summary page | 2011 | 2026-12-17: ACC summary reachable |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 49,041 adults aged 20 and over with HDL and total cholesterol; 7,580 died | 49,041; 7,580 | S1 | `studies/fifty-articles/chol_charts.py` (last prints) | recomputed |
| C2 | Followed on average about nine years | mean 9.6 years, median 9.2 | S1 | `studies/fifty-articles/chol_charts.py` (prints the median) | recomputed |
| C3 | Ten NHANES cycles 1999 to 2018, deaths to end of 2019 | 10 cycles; censoring 31 Dec 2019 | S1 | none | checked at source |
| C4 | Median HDL 50 mg/dL; about 19% below 40 | 50; 19.2% | S1 | `studies/fifty-articles/chol_charts.py` (chart `sebaran`) | recomputed |
| C5 | 591 people with HDL 100 or more, 1.2%, about 1 in 80 | 591; 1.21% | S1 | `studies/fifty-articles/chol_charts.py` (chart `sebaran`) | recomputed |
| C6 | Fine bins vs HDL 55 to 59: below 30 1.51, 30 to 34 1.44, 35 to 89 around 0.9 to 1.1, 90 to 99 1.11, 100+ 1.38 | as listed (35 to 89 range 0.91 to 1.09) | S1 | `studies/fifty-articles/chol_charts.py` (chart `senyum`) | recomputed |
| C7 | Coarse bins vs HDL 50 to 59: below 40 1.31 ("31% lebih tinggi"), 100+ 1.45 ("45% lebih tinggi") | 1.31 (1.22 to 1.40); 1.45 (1.21 to 1.74) | S1 | `studies/fifty-articles/chol_charts.py` (chart `irisan`) | recomputed |
| C8 | Total cholesterol vs 160 to 199: below 160 1.19, 280+ 1.18 | 1.19; 1.18 | S1 | `studies/fifty-articles/chol_charts.py` (last print) | recomputed |
| C9 | Dropping the first three years: HDL 100+ 1.57; below 40 1.30 | 1.57 (1.29 to 1.92); 1.30 | S1 | `studies/fifty-articles/chol_charts.py` (chart `irisan`) | recomputed |
| C10 | Men 1.93, women 1.25 with lower CI at 1.00; below 40: 1.28 men, 1.46 women | 1.93; 1.25 (1.00 to 1.56); 1.28; 1.46 | S1 | `studies/fifty-articles/chol_charts.py` (chart `irisan`) | recomputed |
| C11 | Age under 60: 1.96 and 1.62; age 60+: 1.34 and 1.23 | as listed | S1 | `studies/fifty-articles/chol_charts.py` (chart `irisan`) | recomputed |
| C12 | Heart and stroke deaths: below 40 1.36, 40 to 49 1.09, 60 to 79 0.92, 80 to 99 0.98, 100+ 1.03 | as listed | S1 | `studies/fifty-articles/chol_charts.py` (chart `penyebab`) | recomputed |
| C13 | Other deaths: below 40 1.28, 40 to 49 1.14, 60 to 79 1.04, 80 to 99 1.15, 100+ 1.66 | as listed | S1 | `studies/fifty-articles/chol_charts.py` (chart `penyebab`) | recomputed |
| C14 | The Korean study of 12.8 million adults found a similar U-shape for total cholesterol | 12,815,006; U-curve | S2 | none | checked at source |
| C15 | Copenhagen study of about 116,000 people: men with very high HDL 106% higher mortality, women 68% | HR 2.06 men (HDL 116+ mg/dL), 1.68 women (135+ mg/dL) | S3 | none | checked at source |
| C16 | Other research names heavy alcohol use, or genetic defects that make HDL high but not functional, as possible reasons [3] | S3 names genetic variants (CETP, ABCA1, LIPC, SCARB1) and dysfunctional HDL; alcohol appears only as an adjustment variable | S3 | none | unverified |
| C17 | Torcetrapib raised HDL a lot, but more people died on the drug | HDL +34.2 mg/dL; all-cause death 1.2% vs 0.8%, HR 1.58 | S4 | none | checked at source |
| C18 | Niacin raised HDL without lowering heart disease events | primary endpoint 16.4% vs 16.2% | S5 | none | checked at source |
| C19 | The curve is a smile, not a staircase; HDL is a marker, not a score to push up | argument | C6, C7 | none | interpretation |
| C20 | The pattern is not explained by people already sick at the exam | argument | C9 | none | interpretation |
| C21 | The excess at very high HDL is not heart deaths | argument | C12, C13 | none | interpretation |
| C22 | Above about 90 no benefit is seen; above 100 a danger signal, mainly in men | argument | C6, C10 | none | interpretation |

Unverified claims:

- C16: The article cites [3] (Madsen 2017) for both explanations. The full text discusses genetic variants and HDL that no longer works normally, but it does not put forward heavy drinking as an explanation; alcohol intake is one of the covariates the models adjust for. The alcohol part needs another source or should be dropped from the [3] attribution.

Other notes:

- The Copenhagen thresholds for "extreme high" are higher than this study's top group (116+ mg/dL for men, 135+ for women, against 100+ here), and its reference groups are higher too (58 to 76 men, 77 to 96 women). The direction matches; the cut points do not.
- The Korean study's lowest-risk range was 210 to 249 mg/dL total cholesterol, while this study uses 160 to 199 as the reference. Both are U-shaped, but the bottoms are in different places.
- The TidyTuesday readme mentions a 2025 study of the same NHANES cycles that also found a U-shape for HDL. The article does not cite it; it could be a closer comparison than S2.

## How the data was cleaned

1. Keep rows with `age >= 20` and `followup_months > 0`; drop rows missing `total_chol` or `hdl`. 52,678 rows become 49,041.
2. Person-years = `followup_months / 12`; `male` = 1 for Male.
3. Heart deaths = `cause_of_death` in {Heart disease, Cerebrovascular (stroke)}; other deaths = died and not heart.
4. HDL bands with `pd.cut(..., right=False)`: fine bands 0, 30, 35, 40, 45, 50, 55, 60, 65, 70, 80, 90, 100, 400 (reference 55 to 59); coarse bands below 40, 40 to 49, 50 to 59, 60 to 79, 80 to 99, 100+ (reference 50 to 59). Total cholesterol bands below 160, 160 to 199 (reference), 200 to 239, 240 to 279, 280+.
5. Model: Poisson GLM, deaths ~ band + age + age squared + male, offset log person-years; rate ratios are exp(coefficient), 95% CI from the Wald interval. Survey weights not used.
6. Lag test: keep people followed more than 36 months; person-years counted from month 37.
7. Subgroups refit the same model on men, women, age under 60, age 60+ (the sex term drops out for single-sex fits).

For this note `statsmodels` was not available, so the same model was refit with a short Newton (IRLS) loop in numpy. Every rate ratio and interval in C6 to C13 came out the same to two decimals.

## Caveats

- Observational data: association, not cause. The models adjust only for age and sex.
- No information on statins, alcohol, smoking or existing disease, all of which move HDL and death risk.
- Cholesterol measured once at the exam; it can change over the follow-up.
- Ages are top-coded (80 in 1999 to 2006, 85 from 2007), which leaves some age confounding in the oldest group.
- The 100+ group is small (591 people), so its intervals are wide; the women-only result touches 1.00.
- No survey weights: results describe the sample, not the US population.
- US adults only; the article's link to Indonesia is a guess.

## Open questions

- Rerun the coarse model with `race` added (S1 has it) and with survey weights (`survey_weight`, `psu`, `strata`) to see whether 1.45 for HDL 100+ moves.
- Split "other deaths" in HDL 100+ by `cause_of_death` (cancer, accidents, liver-related in "All other causes") to see what the 1.66 is made of.
- Use the fasting subsample (`ldl`, `triglycerides` present) to test whether very high HDL people also have very low triglycerides, a pattern linked to heavy drinking.
- Fit HDL as a spline instead of bands to find where the curve's bottom sits for men and for women separately.
- Compare with the 2025 NHANES HDL study the TidyTuesday readme mentions, cut point for cut point.
