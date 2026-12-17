# Kopi fruity bukan kopi terbaik, hanya favorit para ahli

- Site folder: `public/work/uji-rasa-kopi/` · Slug: `kopi-fruity-bukan-kopi-terbaik-hanya-favorit-para-ahli`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/cof_charts.py` (computes every number and draws `juara.png`, `asam-dan-suka.png`, `sangrai.png`, `pengakuan.png`, `hitam-atau-susu.png`), with `studies/fifty-articles/style.py`
- Note written: 2026-12-17

## The question

Specialty cafés often treat light, fruity coffee as the better coffee. A blind tasting of four coffees by over 4,000 people crowned the fruity one. The study asks whether that win holds across tasters, and whether people who dislike it taste it differently or simply like it less.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2024-05-14, Great American Coffee Taste Test (`coffee_survey.csv`), survey by James Hoffmann and Cometeer, October 2023 | 4,042 respondents: demographics, habits, self-rated expertise 1 to 10, ratings (bitterness, acidity, liking) for coffees A to D, favourite overall and among A/B/C | https://github.com/rfordatascience/tidytuesday/tree/main/data/2024/2024-05-14 | TidyTuesday repo CC0 1.0; underlying survey data shared publicly by the organisers, no licence stated | survey October 2023; TidyTuesday release 14 May 2024 | 2026-12-17: raw CSV downloaded, 4,042 rows; every number recomputed and matched |
| S2 | Robert McKeon Aloe, "Great American Coffee Taste Test Breakdown", Medium | What coffees A to D were | https://rmckeon.medium.com/great-american-coffee-taste-test-breakdown-7f3fdcc3c41d | Medium standard terms | 28 November 2023 | 2026-12-17: reachable; descriptions match the article |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 4,042 coffee fans tasted four unlabelled coffees in October 2023 | 4,042 | S1 | `studies/fifty-articles/cof_charts.py` | recomputed |
| C2 | A, B, C are the same Kenyan beans roasted light, medium, dark; D is a Colombian bean with experimental fermentation, very fruity | as stated | S2 | none | checked at source |
| C3 | 37% of 3,770 who answered chose D; A, B, C about 21% each | D 36.7%; A 21.7, B 20.8, C 20.8; 3,770 answered | S1 | computed for this note (`prefer_overall`) | recomputed |
| C4 | Mean liking for D 3.4 of 5, almost the same as A 3.3 | D 3.38; A 3.31 | S1 | computed for this note | recomputed |
| C5 | Favourite by self-rated expertise: 8 to 10 (594 people) D 51, A 24, B 12, C 13; 6 to 7 (1,706) D 40, A 23, B 18, C 19; 4 to 5 (897) D 30, A 20, B 24, C 26; 1 to 3 (569) D 22, A 19, B 33, C 25 | as listed | S1 | `studies/fifty-articles/cof_charts.py` (chart `juara`) | recomputed |
| C6 | Respondents are 72% men and half are aged 25 to 34 | 72%; 50% | S1 | computed for this note (`gender`, `age`, share of those who answered) | recomputed |
| C7 | Perceived acidity of D: 3.8 (1 to 3 and 4 to 5), 3.9 (6 to 7 and 8 to 10) | 3.77, 3.84, 3.88, 3.91 | S1 | `studies/fifty-articles/cof_charts.py` (chart `asam-dan-suka`) | recomputed |
| C8 | Liking of D: 2.7, 3.0, 3.6, 4.0 by expertise group | 2.66, 3.05, 3.58, 3.96 | S1 | `studies/fifty-articles/cof_charts.py` | recomputed |
| C9 | Liking of A, B, C by stated favourite roast: light fans (1,930) 3.7 / 2.8 / 2.7; medium (1,557) 3.0 / 3.3 / 3.3; dark (453) 2.6 / 3.5 / 3.5 | 3.68/2.75/2.74; 3.05/3.34/3.34; 2.64/3.49/3.48 | S1 | `studies/fifty-articles/cof_charts.py` (chart `sangrai`) | recomputed |
| C10 | Blind pick among A, B, C by stated roast: light 63/17/19; medium 30/35/35; dark 15/45/40 | as listed | S1 | `studies/fifty-articles/cof_charts.py` (chart `pengakuan`) | recomputed |
| C11 | Black-only drinkers: 69% in expertise 8 to 10, 31% in 1 to 3 | 68.7% and 31.1% among those who named a favourite (67.6% and 31.1% of everyone) | S1 | computed for this note | recomputed |
| C12 | Share choosing D, with additions vs black only: 1 to 3 20 vs 27; 4 to 5 24 vs 37; 6 to 7 29 vs 48; 8 to 10 44 vs 53 | as listed | S1 | `studies/fifty-articles/cof_charts.py` (chart `hitam-atau-susu`) | recomputed |
| C13 | Groups taste the acidity the same and differ only in liking; that is taste, not palate | argument | C7, C8 | none | interpretation |
| C14 | No single roast level is objectively better for this bean; the lines cross | argument | C9 | none | interpretation |
| C15 | Much of D's "win" follows drinking habit (black vs with milk); experts' choice reflects how they drink, not a neutral quality measure | argument; correlation only | C11, C12 | none | interpretation |
| C16 | D won because its fans are concentrated among heavy, black-coffee drinking enthusiasts | argument | C5, C12 | none | interpretation |

There are no unverified claims in this study.

## How the data was cleaned

1. Read `coffee_survey.csv` (4,042 rows). No rows dropped up front.
2. Expertise grouped with `pd.cut` into 1 to 3, 4 to 5, 6 to 7, 8 to 10 (people with no expertise answer fall out of group charts).
3. Stated roast: Nordic and Blonde merged into Light; Italian and French into Dark.
4. Favourite shares are row percentages of those who answered `prefer_overall` (3,770) or `prefer_abc`.
5. "Black" = the `additions` answer is exactly "No - just black". People who ticked black and milk count as "with additions"; people who skipped the question also count as "with additions" (they are a small group).
6. Means of 1 to 5 ratings ignore missing values.

## Caveats

- Self-selected viewers of one coffee YouTube channel; not representative of US coffee drinkers, let alone Indonesian ones.
- Expertise is self-rated, not tested; people who see themselves as experts may also want to like the "right" coffee.
- Coffees were Cometeer frozen concentrates prepared at home in different ways, so tasting conditions vary.
- Drinking black and liking D are correlated; the direction is unknown (people who like acidity may choose to drink black).
- Respondents who skipped the additions question are counted with milk drinkers.

## Open questions

- Fit a logistic regression of choosing D on expertise, black-only, age and gender together to see how much each holds once the others are fixed.
- Use `coffee_d_bitterness` and `coffee_a_acidity` to test whether perception also matches across groups for the light Kenyan (A), not only for D.
- Compare `favorite` drink (espresso, pour over, latte) with the D pick; pour-over drinkers may drive the win more than "black" drinkers in general.
- Check whether people who `know_source` or spend more (`total_spend`) behave like experts after controlling for expertise.
- Run the same split on another blind test, for example Hoffmann's later European taste test if its data is released, to see if the pattern holds outside the US.
