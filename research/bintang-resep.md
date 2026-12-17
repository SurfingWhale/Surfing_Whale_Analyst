# Bintang 5,0 biasanya berarti belum banyak yang mencoba

- Site folder: `public/work/bintang-resep/` · Slug: `bintang-5-0-biasanya-berarti-belum-banyak-yang-mencoba`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/recipe_charts.py` (all four charts: `sebaran`, `corong`, `lima-bintang`, `resep-indonesia`)
- Note written: 2026-12-17

## The question

People pick recipes, food stalls and products by their star rating. On a recipe site, almost every recipe scores between 4 and 5 stars. The study asks whether the star average tells good recipes from ordinary ones at all, or whether the extreme scores (5.0 and below 4.0) mostly come from having very few raters.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2025-09-16 "Allrecipes", from the R package tastyR (Brian Mubia) | `all_recipes.csv` (14,426 recipes: name, average rating, number of ratings, times, nutrition) and `cuisines.csv` (2,218 recipes with a `country` column) | https://github.com/rfordatascience/tidytuesday/tree/main/data/2025/2025-09-16 | TidyTuesday repo CC0. tastyR DESCRIPTION says `License: CC0` and the repo has a CC0 1.0 LICENSE.md. The recipes were scraped from allrecipes.com; Allrecipes' own terms were not checked | tastyR 0.1.0, dated 2025-08-01; TidyTuesday week 16 Sep 2025 | 2026-12-17: both CSVs and the readme downloaded from raw.githubusercontent.com. tastyR DESCRIPTION and LICENSE.md read from https://github.com/owlzyseyes/tastyR. The CRAN page (https://cran.r-project.org/package=tastyR) was not reachable from this session |
| S2 | Hu, Zhang and Pavlou, "Overcoming the J-shaped distribution of product reviews", Communications of the ACM 52(10): 144-147, 2009. DOI 10.1145/1562764.1562800 | Amazon books, DVDs and videos, Feb to Jul 2005: 72% to 78% of ratings are 4 stars or higher. Names two biases: purchasing bias and under-reporting bias | https://cacm.acm.org/magazines/2009/10/42353-overcoming-the-j-shaped-distribution-of-product-reviews (also https://ink.library.smu.edu.sg/sis_research/780) | ACM journal article; no open licence stated on either page | October 2009 issue | 2026-12-17: reachable (CACM mirror and SMU repository record). Printed author order is Nan Hu, Jie (Jennifer) Zhang, Paul A. Pavlou |
| S3 | Evan Miller, "How Not To Sort By Average Rating" | Argues against sorting by raw average; proposes the lower bound of the Wilson score interval | https://www.evanmiller.org/how-not-to-sort-by-average-rating.html | Personal web page; no licence stated | Published 6 Feb 2009; updates April 2012 and March 2016 | 2026-12-17: reachable, matches the citation's main point |
| S4 | Meredith Corporation press release, 22 Jan 2020 (PR Newswire) | Calls Allrecipes "the largest U.S. food media brand"; 60.3 million monthly unique visitors (Comscore, Dec 2019) | https://www.prnewswire.com/news-releases/allrecipes-americas-largest-digital-food-media-brand-hits-traffic-milestone-and-debuts-new-look-as-home-cooking-habits-and-preferences-continue-to-evolve-300991328.html | Press release | 22 Jan 2020 | 2026-12-17: reachable. Not cited in the article; found while checking C1 |

## Claims and where they come from

Recomputed from the TidyTuesday CSVs on 2026-12-17 with pandas (my own script, not the study script, since the study script needs matplotlib).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | "Allrecipes, situs resep terbesar di Amerika Serikat" (the biggest recipe site in the US) | not cited; S4 is the owner's own 2020 claim of "largest U.S. food media brand" | S4 | none | interpretation |
| C2 | 14.426 recipes in tastyR; 2.218 recipes grouped by country; 24 Indonesian | 14,426; 2,218; 24 with `country == "Indonesian"` | S1 | `studies/fifty-articles/recipe_charts.py` | recomputed |
| C3 | 13.454 recipes with a rating are used (also in the CLAIM and METHOD lines) | 13,454 (972 have no rating) | S1 | `studies/fifty-articles/recipe_charts.py` | recomputed |
| C4 | 94% of recipes at 4,0 or higher; 69% at 4,5 or higher; only 6% below 4,0 | 94.1%; 68.6%; 5.9% | S1 | `studies/fifty-articles/recipe_charts.py`, chart `sebaran` | recomputed |
| C5 | Only 79 recipes average below 3,0 | 79 | S1 | `studies/fifty-articles/recipe_charts.py`, chart `sebaran` | recomputed |
| C6 | Tallest bar at 4,7 with about 2.080 recipes; spike at 5,0 with about 1.520, higher than 4,9 at about 550 | 4.7: 2,081; 5.0: 1,517; 4.9: 553 | S1 | `studies/fifty-articles/recipe_charts.py`, chart `sebaran` | recomputed |
| C7 | Median about 4,6 whether a recipe has three raters or three hundred; median line flat from 1 to 1.000 ratings | Median by rating-count bin is 4.6 everywhere, except 4.7 for exactly 1 rating and for 3 to 4 ratings | S1 | `studies/fifty-articles/recipe_charts.py`, chart `corong` | recomputed |
| C8 | Middle 90% band runs 3,0 to 5,0 for 1 to 2 ratings and narrows to 4,3 to 4,8 at 600 or more | 5th to 95th percentile: 3.0 to 5.0 for 1 and for 2 ratings; 4.3 to 4.8 for 610 to 999 | S1 | `studies/fifty-articles/recipe_charts.py`, chart `corong` | recomputed |
| C9 | By rating-count group, share at exactly 5,0 and share below 4,0: 1-4: 38% and 10% (median 4,7); 5-9: 17% and 10%; 10-24: 3% and 7%; 25-49: 1% and 5%; 50-99: 0% and 4%; 100-249: 0% and 2%; 250+: 0% and 1%; median 4,6 elsewhere | 37.6/10.0 (median 4.7); 16.6/9.6; 3.25/7.45; 0.86/5.03; 0.12/3.75; 0.05/2.25; 0.0/0.9; other medians 4.6 | S1 | `studies/fifty-articles/recipe_charts.py`, chart `lima-bintang` | recomputed |
| C10 | No recipe with 250 or more raters has exactly 5,0 | 0 of 1,769 | S1 | `studies/fifty-articles/recipe_charts.py`, chart `lima-bintang` | recomputed |
| C11 | Of 1.517 recipes at 5,0, 95% have fewer than 10 raters | 94.8% | S1 | `studies/fifty-articles/recipe_charts.py` (summary print) | recomputed |
| C12 | Average star of recipes with 250+ raters is 4,59 vs 4,51 for fewer than 5 raters; gap 0,08 | 4.586 vs 4.511; gap 0.075 | S1 | not in the script | recomputed |
| C13 | Correlation between log number of raters and stars is only 0,05 | 0.046 | S1 | not in the script | recomputed |
| C14 | 87% of popular recipes sit in 4,4 to 4,8 | 87.5% of the 1,769 recipes with 250+ ratings ("popular" = 250+ here) | S1 | not in the script | recomputed |
| C15 | Data has no recipe with more than 997 ratings | max 997 | S1 | `studies/fifty-articles/recipe_charts.py` | recomputed |
| C16 | Shrinkage: 25 phantom raters at the site-wide mean 4,53; 25 is about the median number of ratings (26) | mean 4.5256; median 26 | S1 | `studies/fifty-articles/recipe_charts.py`, chart `resep-indonesia` | recomputed |
| C17 | 22 Indonesian recipes after dropping two without a rating | 24 minus 2 = 22 | S1 | `studies/fifty-articles/recipe_charts.py`, chart `resep-indonesia` | recomputed |
| C18 | Raw order: sop buntut #1 (5,0 from 1 rating), ayam bakar #2 (5,0 from 2), Indonesian Satay #10 (4,6 from 465) | 5.0/1, 5.0/2, 4.6/465; ranks 1, 2, 10 with ties broken by row order | S1 | `studies/fifty-articles/recipe_charts.py`, chart `resep-indonesia` | recomputed |
| C19 | Adjusted order: sop buntut falls to #11 (4,54); ayam bakar to #8 (4,56); Indonesian Satay rises to #5 (4,60); beef satay #1 (4,74; 4,8 from 85 raters); nasi goreng #2 (4,67; 4,8 from 26 raters) | 11 (4.54), 8 (4.56), 5 (4.60), 1 (4.74; 4.8/85), 2 (4.67; 4.8/26) | S1 | `studies/fifty-articles/recipe_charts.py`, chart `resep-indonesia` | recomputed |
| C20 | Online reviews pile up at high values because raters are not a random sample of buyers [2] | S2 finds 72% to 78% of Amazon ratings at 4+ stars and names purchasing bias and under-reporting bias | S2 | none | checked at source |
| C21 | Sorting by raw average pushes items with few raters to the top; the number of raters must be taken into account [3] | S3 says this | S3 | none | checked at source |
| C22 | The phantom-rater idea "dipakai banyak situs untuk mengurutkan rating" (used by many sites), citing [3] | S3 proposes the Wilson lower bound, not a prior with phantom raters; no source given for "many sites" | S3 | none | unverified |
| C23 | Bias in reviews: people who fail or are disappointed more often stay silent; the 5,0 spike exists because one rater is enough for 5,0 | reading of C6 and S2 | S1, S2 | none | interpretation |
| C24 | Practical rule: ignore stars from fewer than 25 raters; above that, treat 4,4 to 4,8 as roughly equal | follows from C9 and C14; 25 is a rounded cut, not a tested threshold | S1 | none | interpretation |
| C25 | Most raters of Indonesian recipes on Allrecipes are not Indonesian | no rater data in the files | none | none | unverified |

Unverified claims:

- C22: the cited page (S3, 2009) argues for the lower bound of the Wilson score interval, which is a different method from the "25 phantom raters at the site mean" used in the article. Evan Miller's separate page "Bayesian Average Ratings" (https://evanmiller.org/bayesian-average-ratings.html, found in search, not opened) may fit the method better. No source was found for "used by many sites".
- C25: the dataset has no information about who rated. The claim is plausible for a US site but has no source.

Other notes on claims:

- C1 is marked interpretation because the article gives no source. S4 supports "largest" only as the owner's own 2020 press claim about a "food media brand", measured by Comscore unique visitors.
- Footnote [2] names the authors as "Hu, Pavlou dan Zhang". The printed order is Hu, Zhang, Pavlou. The year and title match.
- C18 and C19: several Indonesian recipes tie. At raw 4.6 there are four recipes (Satay Sauce, the satay ayam skewers, Indonesian Satay, Indonesian Spiced Rice), so "Indonesian Satay is #10" depends on row order (pandas `rank(method="first")`). Sop buntut and ayam bakar both have 5.0, so which is #1 also depends on row order. After adjustment, sop buntut (4.54) ties at two decimals with ayam penyet and ayam masak merah, and ayam bakar (4.56) ties with the satay ayam skewers. The direction of the moves is solid; the exact rank numbers are not.
- C7: the CLAIM line says the median is about 4.6 "for three raters or three hundred". At exactly 3 raters the bin median is 4.7, so "about 4.6" is a fair rounding.

## How the data was cleaned

1. `all_recipes.csv`: drop rows with no `avg_rating` or `total_ratings` (14,426 to 13,454).
2. Histogram (`sebaran`): average rounded to one decimal, shown from 3.0 to 5.0.
3. Funnel (`corong`): rating counts grouped in bins with edges 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233, 377, 610, 1000 (left-closed). The 5th, 50th and 95th percentile per bin are drawn. Points get a small random jitter for display only.
4. Bucket chart (`lima-bintang`): bins (0,4], (4,9], (9,24], (24,49], (49,99], (99,249], (249,999].
5. Indonesian chart (`resep-indonesia`): `cuisines.csv` filtered to `country == "Indonesian"` (24), unrated rows dropped (22). Adjusted score = (rating × n + prior × 25) / (n + 25), with prior = mean of `avg_rating` over the 13,454 rated recipes in `all_recipes.csv` (4.5256). The prior comes from one file and is applied to the other. Recipe names are translated by hand in a dictionary in the script.
6. No number is typed in by hand apart from m = 25.

## Caveats

- The site's averages are stored to one decimal. A 5.0 may be a 4.95 rounded up, so "exactly 5.0" means "shown as 5.0".
- The two files overlap: 1,056 of the 2,218 `cuisines` names also appear in `all_recipes`. The article treats the 2,218 as an extra set, which is fine for the Indonesian chart but the two counts should not be added.
- The maximum of 997 ratings suggests the scrape did not reach the most rated recipes, or capped them. The funnel's right end may therefore be incomplete, as the article says.
- Only averages are available, not the spread of individual stars, so the J-shape from S2 cannot be checked directly on this data.
- The comparison 4.59 vs 4.51 is a small difference between groups of very different size (1,769 vs the low-count group). No test of significance was run, and the article does not claim one.
- The adjusted ranking depends on the choice m = 25. A different m would change the exact ranks, though not the direction.
- Allrecipes' terms of use for scraped content were not checked. The tastyR package states CC0 for its data.

## Open questions

- Rerun the Indonesian ranking with m = 10 and m = 50 and report which ranks stay the same.
- Find out why no recipe has more than 997 ratings: check tastyR's scraping code in https://github.com/owlzyseyes/tastyR for a cap or a page limit.
- Replace footnote [3] or add Evan Miller's "Bayesian Average Ratings" page if it matches the phantom-rater method, after opening it.
- Check whether the 5.0 spike survives when only recipes with at least 5 ratings are kept.
- Look for a rating dataset with individual star counts (not just averages) to test the J-shape directly.
