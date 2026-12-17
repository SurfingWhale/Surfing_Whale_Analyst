# Kejutan besar di UFC lebih jarang daripada harga taruhannya

- Site folder: `public/work/ufc-kejutan/` · Slug: `kejutan-besar-di-ufc-lebih-jarang-daripada-harga-taruhannya`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/ufc_charts.py` (all four charts and the printed numbers)
- Note written: 2026-12-17

## The question

UFC fans say anything can happen in the octagon. Betting odds turn that belief into a price. The study asks whether underdogs win as often as their odds say, and whether the gap is the same for close fights, big upsets and the dramatic ways to win (KO, submission). It uses odds only as a measure of belief, not as betting advice.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Ultimate UFC Dataset (mdabbert, Kaggle), as packaged by the `fightr` R package, via TidyTuesday | `ultimate_ufc_dataset.csv`: 7,177 bouts, 21 Mar 2010 to 28 Mar 2026, 118 columns incl. moneyline odds per corner (`r_odds`, `b_odds`), method-of-victory odds (`r_ko_odds` and so on), winner and finish | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-07-07 (original: https://www.kaggle.com/datasets/mdabbert/ultimate-ufc-dataset; package: https://github.com/benyamindsmith/fightr) | Kaggle licence not readable (page did not render as text); `fightr` package carries an MIT-style licence file; TidyTuesday repo CC0 | TidyTuesday week of 7 Jul 2026; last bout 28 Mar 2026 | 2026-12-17: TidyTuesday CSV downloaded, matches the script's input. Kaggle page reachable, content not readable without a browser |
| S2 | JSTOR Daily, "Betting on the Longshot" | History and explanations of the favourite-longshot bias | https://daily.jstor.org/betting-on-the-longshot | Magazine article, all rights reserved | published 7 May 2022, updated 3 Dec 2025 | 2026-12-17: reachable; names Griffith 1949, American Journal of Psychology 62(2), and three explanations (risk-seeking, preference for skewness, misjudging small probabilities) |

## Claims and where they come from

Recomputed from the TidyTuesday CSV on 2026-12-17 with the script's filters.

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 6.796 fights to March 2026 after dropping fights with no odds or no winner | 7,177 rows; 6,924 with both odds; 6,916 with a Red/Blue winner; minus 120 dead-even prices = 6,796; last date 28 Mar 2026 | S1 | `studies/fifty-articles/ufc_charts.py` (filters at top) | recomputed |
| C2 | Overall underdogs win 33,4% vs 34,0% implied | 33.4% vs 34.0% | S1 | `studies/fifty-articles/ufc_charts.py` | recomputed |
| C3 | Big underdogs (25% or less) priced about 19,5%, win 14,6% | 19.49% vs 14.59% | S1 | `studies/fifty-articles/ufc_charts.py` (printed `big`) | recomputed |
| C4 | 1.309 big-underdog fights; expected about 255 wins, actual 191 | 1,309; 255.1; 191 | S1 | `studies/fifty-articles/ufc_charts.py`, chart `per-seratus` | recomputed |
| C5 | "Selisih ini terlalu besar untuk dianggap kebetulan" (too large to be chance) | z = −4.5 under independent Bernoulli wins at the implied probabilities (computed for this note) | S1 | not in the script | recomputed |
| C6 | Calibration bins: 13% to 9%, 18% to 14%, 23% to 17%; 25–50% close to the line | 12.5 to 8.7 (n 196), 17.7 to 13.7 (422), 22.5 to 16.8 (691); 25–50% bins within 2 points | S1 | `studies/fifty-articles/ufc_charts.py`, chart `kalibrasi` | recomputed |
| C7 | Per 100 big-underdog fights: 19 promised, 15 happened ("hampir lima" missing) | 19.5 and 14.6, a gap of 4.9 | S1 | `studies/fifty-articles/ufc_charts.py`, chart `per-seratus` | recomputed |
| C8 | Two periods: big underdogs 19,6% to 16,7% (2010–2017) and 19,4% to 12,6% (2018–2026); close fights 44,2% to 46,5% and 44,4% to 45,0% | 19.58/16.72 (n 634), 19.40/12.59 (n 675); 44.23/46.52 (n 948), 44.42/45.04 (n 1,259) | S1 | `studies/fifty-articles/ufc_charts.py`, chart `dua-periode` | recomputed |
| C9 | Method-of-victory odds: decision 26,7% vs 24,8% (93 of 100), KO/TKO 20,6% vs 16,5% (80), submission 12,8% vs 8,7% (68) | 26.69/24.76 (0.93), 20.62/16.46 (0.80), 12.79/8.69 (0.68) | S1 | `studies/fifty-articles/ufc_charts.py`, chart `cara-menang` | recomputed |
| C10 | Median bookmaker margin on the winner market about 3,7% | 3.70% | S1 | not printed by the script | recomputed |
| C11 | Median combined margin of the six method bets about 22% | 21.8% (5,485 bouts with all six prices) | S1 | not printed by the script | recomputed |
| C12 | Every 100 dollars on all big underdogs returns about 72; other fights lose only a few dollars | mean return −0.281 per unit (72 back); rest: underdogs −2.7, favourites −4.2 | S1 | `studies/fifty-articles/ufc_charts.py` (printed `ret dog`) | recomputed |
| C13 | Griffith first recorded the favourite-longshot bias in 1949 at American horse races, in The American Journal of Psychology; explanations include risk-seeking, liking small chances of big wins, misjudging small probabilities | as stated | S2 | typed in text | checked at source |
| C14 | Gambling is illegal in Indonesia (context line) | not checked against a legal source for this note | none | typed in text | unverified |
| C15 | The market prices the story of an upset, not the chance of winning; fans remember upsets because they are replayed | reading of C3, C6, C9 plus a memory argument the data does not test | S1, S2 | n/a | interpretation |
| C16 | The gap is not just the bookmaker margin, since close fights would miss too | reading of C6 and C8 after margin removal | S1 | n/a | interpretation |

Unverified claims:

- C14: the article states gambling is banned in Indonesia. No source is cited and none was opened for this note. It is a context line, not a data claim; a footnote to the Criminal Code article on gambling would close it.

## How the data was cleaned

1. Read `data/ufc/ultimate_ufc_dataset.csv`.
2. Drop rows missing `r_odds` or `b_odds` (7,177 to 6,924), keep `winner` in Red or Blue (6,916).
3. Convert American moneyline to implied probability (`-o/(-o+100)` for negative odds, `100/(o+100)` for positive), then divide each by the pair's sum to remove the margin.
4. Drop dead-even fights (normalised probability exactly 0.5): 120 rows, leaving 6,796.
5. Underdog = the fighter below 0.5. Big underdog: 0.25 or less. "Close" in the two-period chart: underdog above 0.40. Periods split by calendar year of `date`.
6. Returns: flat one-unit stake; a win pays `100/-o` (favourite) or `o/100` (underdog), a loss is −1.
7. Method chart: start again from all rows, drop `finish` empty, CNC and Overturned; for each corner and method use rows where that method's odds exist; a hit is that corner winning with `finish` containing KO/TKO, SUB or DEC (decision includes unanimous, split and majority). The method odds keep their margin.

## Caveats

- The dataset does not say which bookmaker the odds come from or whether they are opening or closing lines. Other books would give slightly different prices.
- No data on stakes or who bets. The prices are an outcome of the market, not a survey of fans.
- Removing the margin proportionally assumes the bookmaker spreads it evenly over both sides. If books load more margin onto longshots, part of the big-underdog gap is margin, not belief. That is the main alternative explanation, and the method chart cannot rule it out because its margin is left in.
- The 2018–2026 widening (16.7% to 12.6%) rests on about 650 fights per period; the period cut at 2018 was chosen after looking.
- Explanations of the bias come from other research (S2), not from this data.

## Open questions

- Remove the margin with Shin's method or the power method instead of proportional scaling and recompute C3 and C8; the bias literature shows these give longshots less margin.
- Check the gap by weight class and by gender (columns `weight_class`, `gender` in S1): is it the same in women's divisions?
- Use title fights only (`title_bout`) to see if the market prices big events differently.
- Compare `r_ev`/`b_ev` in S1 with returns computed from the odds, to confirm what those columns hold.
- Look at year by year big-underdog win rates (`yr`) rather than two periods, to see whether 2018 is a break or a slow drift.
