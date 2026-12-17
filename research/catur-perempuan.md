# Anak perempuan berhenti main catur, lalu kita sebut itu bakat

- Site folder: `public/work/catur-perempuan/` · Slug: `anak-perempuan-berhenti-main-catur-lalu-kita-sebut-itu-bakat`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since. Earlier notes record two published rows with this title (one was the probability study's row, overwritten and later restored on 13 Dec 2026).
- Scripts: `studies/fifty-articles/fide_charts.py` (all four charts, the resampling and the federation scatter)
- Note written: 2026-12-17

## The question

There is no woman in the world top 100 of chess, and many read that as proof about talent. The study asks how much of the gap at the top follows from simple arithmetic (far fewer women play, and they stop younger) and how much is left once the number and ages of players are matched.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | FIDE standard rating list, September 2025, via TidyTuesday | `fide_ratings_september.csv`: 203,191 players rated 1400+, with federation, sex, titles, rating, games, birth year | https://github.com/rfordatascience/tidytuesday/tree/main/data/2025/2025-09-23 (original: monthly lists on https://ratings.fide.com) | No licence stated by TidyTuesday or FIDE for the list; FIDE publishes it openly each month. TidyTuesday repo CC0 | September 2025 list; TidyTuesday week of 23 Sep 2025 | 2026-12-17: TidyTuesday CSV downloaded (saved in the script as `data/fide/september.csv`), 203,191 rows as stated |
| S2 | Bilalić, Smallbone, McLeod and Gobet (2009), "Why are (the best) women so good at chess?", Proc. R. Soc. B 276(1659) | German rating data; expected vs observed gap of top 100 men and women | https://pmc.ncbi.nlm.nih.gov/articles/PMC2679077 | © The Royal Society; free full text on PMC | 2009 | 2026-12-17: reachable; abstract says "96 per cent of the observed difference would be expected given the much greater number of men"; method assumes normal ratings |
| S3 | FIDE Rating Regulations (2024), conversion table | Rating difference to expected score | https://handbook.fide.com/chapter/B022024 | FIDE handbook | approved 15 Dec 2023 | 2026-12-17: reachable; row "198-206: .76 / .24" |

## Claims and where they come from

Recomputed from the TidyTuesday September 2025 CSV on 2026-12-17. The resampling was rerun with the script's seed (`default_rng(2)`, 200 draws); results agree within half a point.

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | No woman in the top 100 | 0 women in the top 100 by rating | S1 | not printed by the script | recomputed |
| C2 | Top man 2839, top woman 2609, gap 230 | 2839, 2609, 230 | S1 | `studies/fifty-articles/fide_charts.py`, chart `jarak-teratas` | recomputed |
| C3 | 203.191 players rated 1400+; 21.082 women, about 10% | 203,191 (minimum rating 1400); 21,082 = 10.4% | S1 | `studies/fifty-articles/fide_charts.py` | recomputed |
| C4 | 200 rating points means the stronger player is expected to score about three quarters | FIDE table: 0.76 at 198–206 | S3 | typed in text | checked at source |
| C5 | Women's share by age: 19% at 5–9 and 10–14, 16% at 15–19, 12% at 20–24, 9% at 25–29, 8% at 30–34, 2–5% above 40 | 18.7, 19.5, 16.3, 12.5, 9.3, 7.6; 1.9 to 5.0 above 40 | S1 | `studies/fifty-articles/fide_charts.py`, chart `piramida` | recomputed |
| C6 | Under 15: 19% women (headline "one in five"); 25–34: 8,5% ("one in twelve"); over 50: 2–4% | 19.4%; 8.5%; 1.9 to 3.6% by five-year band (2.8% pooled) | S1 | not printed by the script (pooled bands) | recomputed |
| C7 | Bilalić et al. found 96% of the top-100 gap in Germany expected from participation | 96% (341 expected vs 353 observed) | S2 | typed in text | checked at source |
| C8 | Share of the gap explained by matching number and age: no. 1 33%, rank 10 49%, rank 50 61%, rank 100 65%, rank 500 74%, rank 1000 78% | 32.6, 49.5, 60.7, 65.3, 74.1, 78.1 | S1 | `studies/fifty-articles/fide_charts.py`, chart `jarak-teratas` | recomputed |
| C9 | At rank 100 the raw gap is 288 points; about 100 points remain after matching | 2630 vs 2342 = 288; simulated 2442, so 100 left | S1 | `studies/fifty-articles/fide_charts.py`, chart `jarak-teratas` | recomputed |
| C10 | Median rating by age: gap 6 to 68 up to age 40 (1504 vs 1488 at 8, 1739 vs 1671 at 20, 1813 vs 1807 at 40); 100 to 195 after 40 | all as stated (106 to 194.5 after 40) | S1 | `studies/fifty-articles/fide_charts.py`, chart `median-umur` | recomputed |
| C11 | Ages 8–12: gap 16–30; ages 36–40: under 12 | 16 and 30; 11 | S1 | `studies/fifty-articles/fide_charts.py`, chart `median-umur` | recomputed |
| C12 | 90 federations; correlation −0,43 between women's share and top-10 gap | 90; −0.427 | S1 | `studies/fifty-articles/fide_charts.py`, chart `federasi` | recomputed |
| C13 | Women's share runs from 2% (Denmark) to 29% (Vietnam); Denmark and Norway 2–5% with gaps near 490 | 2.3% DEN, 29.4% VIE; gaps 488 and 490 | S1 | `studies/fifty-articles/fide_charts.py`, chart `federasi` | recomputed |
| C14 | Georgia and China about 26% women, gaps 141 and 186; Georgia, China and Kazakhstan have the smallest gaps | 26.5% and 26.4%; 141.4 and 186.4; smallest three are GEO, KAZ, CHN | S1 | `studies/fifty-articles/fide_charts.py`, chart `federasi` | recomputed |
| C15 | Indonesia: 523 players, 12,6% women, top-10 gap 259, 10th smallest of 90 | 523; 12.6%; 258.9; rank 10 | S1 | `studies/fifty-articles/fide_charts.py` (printed INA row) | recomputed |
| C16 | Indonesia has 19 women with women-only titles: one WGM and nine WIM | 19 (WIM 9, WFM 5, WCM 4, WGM 1) in the `title` column | S1 | not in the script | recomputed |
| C17 | The simplest explanation of the falling share is girls stopping in their teens | reading of C5; a single-month cross-section cannot separate dropout from cohort | S1 | n/a | interpretation |
| C18 | The remaining gap does not support a talent claim; coaching, money, sparring partners and tournament climate could explain it | argument; none of these is in the data | none | n/a | interpretation |

Unverified claims:

- None. Small notes: the "over 50: 2–4%" line holds by five-year band (lowest 1.9% at 70–74); the methods differ from Bilalić et al. (normal-distribution approximation there, resampling here), as the article says.

## How the data was cleaned

1. Read `data/fide/september.csv` (the TidyTuesday `fide_ratings_september.csv` renamed). Age = 2025 − `bday`.
2. Pyramid: five-year age bands (0–4 up to 80+), counts by `sex`; bands with 100 or fewer players are dropped (removes 0–4).
3. Resampling: two-year age groups (`age // 2`). For each women's age group, draw the same number of men's ratings from the same group (with replacement only if the group is too small), pool, sort, and read ranks 1, 10, 50, 100, 500, 1000. Repeat 200 times with seed 2 and average. Share explained = (men's rating − simulated) / (men's rating − women's rating) at each rank.
4. Median-by-age chart: four-year bands from 6 to 70, kept only where both sexes have at least 150 players.
5. Federations: `fed` with at least 300 players and at least 10 women (90 left); gap = mean of top 10 men minus mean of top 10 women; Pearson correlation with women's share.
6. No other filters. Every player in the file is rated 1400 or higher; whether inactive players are included is not stated in the TidyTuesday readme.

## Caveats

- One month's list is a cross-section. The fall in women's share by age mixes girls stopping with older generations where fewer girls started.
- Only players rated 1400+ with FIDE are in the list. Online and club-only players are not.
- Resampling treats the men's ratings at each age as what women "would" have. It holds the age mix fixed but not activity: women who keep playing may play fewer rated games (`games` column) or more women-only events.
- The federation scatter mixes participation with national chess strength and size; a correlation of −0.43 across 90 federations is not a causal estimate.
- Coaching, money, sparring and discrimination are not measured, so the leftover gap cannot be split between them and anything else.

## Open questions

- Use `fide_ratings_august.csv` from the same TidyTuesday week to see how many women leave the list between two months, by age band (match on `id`).
- Add `games` to the resampling: match men and women on age and number of rated games played this period, and see whether the explained share at rank 100 rises above 65%.
- Repeat the resampling with three-year or one-year age groups to see how sensitive C8 is to the group width.
- For Indonesia, list the top 10 men and top 10 women by birth year to see whether the small gap (259) comes from a few young women or a strong older group.
- Look for an older FIDE list (for example September 2015) to follow birth cohorts: is the women's share of people born 2000–2004 lower now than it was ten years ago?
