# Kutukan film game dipatahkan penonton, bukan kritikus

- Site folder: `public/work/film-game/` · Slug: `kutukan-film-game-dipatahkan-penonton-bukan-kritikus`
- Article text read for this note: the draft dumped from `app/lib/projectDrafts.ts` on `main` @ ba94890 (title, claim, method, facts, blocks, captions, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/games_charts.py` (draws `kritikus.png`, `dua-era.png`, `kritikus-vs-penonton.png`, `nilai-penonton.png`), with `studies/fifty-articles/style.py`. The regressions behind the R-squared figures (C10 to C13) are not in any script on this branch.
- Note written: 2026-12-17

## The question

Video game films went from punchline to billion-dollar hits, and critics' scores rose at the same time. The easy story is that the films got better, so they sold. The study asks which score actually lines up with a film earning back its budget: the critics' score or the opening-night audience grade.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2026-06-09 "Films Based on Video Games", `game_films.csv`, scraped from Wikipedia "List of films based on video games", curated by Georgios Karamanis | 439 rows (theatrical, direct-to-video, TV, shorts, documentaries) with release date, worldwide box office, budget low/high, Rotten Tomatoes, Metacritic, CinemaScore, director, distributor | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-06-09 | TidyTuesday repo CC0 1.0; Wikipedia text CC BY-SA 4.0 | Wikipedia as scraped for the June 2026 release | 2026-12-17: CSV downloaded again; all era medians, group medians and the regressions recomputed and matched |
| S2 | Wikipedia, "List of films based on video games" | The live page the data came from | https://en.wikipedia.org/wiki/List_of_films_based_on_video_games | CC BY-SA 4.0 | live page | 2026-12-17: reachable; a few values have changed since the scrape (see notes) |
| S3 | CinemaScore, About page | How grades are collected | https://www.cinemascore.com/about | site terms | live page | 2026-12-17: reachable; says moviegoers are polled on opening night and grade "A to F" |
| S4 | NBC News, "How a YouTuber's self-financed horror film became a surprise hit" | Iron Lung: written and directed by Markiplier, self-financed and self-distributed, reported $3 million budget | https://www.nbcnews.com/pop-culture/viral/markiplier-youtuber-iron-lung-film-box-office-hit-rcna257110 | news article | early 2026 | 2026-12-17: reachable |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 59 theatrical films with dollar box office, dollar budget and a Rotten Tomatoes score, 1993 to 2026; 49 have a CinemaScore | 59; 49 | S1 | `studies/fifty-articles/games_charts.py` | recomputed |
| C2 | Median critics' score 20% for 1993 to 2018 (40 films), 51% for 2019 to 2026 (19 films) | 19.5 (prints as 20) and 51.0 | S1 | `studies/fifty-articles/games_charts.py` (charts `kritikus`, `dua-era`) | recomputed |
| C3 | Median worldwide box office 99 to 236 million dollars | 98.5 and 236.4 | S1 | `studies/fifty-articles/games_charts.py` (chart `dua-era`) | recomputed |
| C4 | Median box office divided by budget 2.4 to 3.3 times | 2.37 and 3.35 | S1 | `studies/fifty-articles/games_charts.py` (chart `dua-era`) | recomputed |
| C5 | Alone in the Dark (2005) 1%, House of the Dead (2003) 3% | 1; 3 | S1, S2 | none | recomputed |
| C6 | Super Mario Bros. Movie (2023) 1.36 billion dollars; A Minecraft Movie (2025) almost 958 million | 1,360.8m; 957.8m | S1 | none | recomputed |
| C7 | Sonic 3 86%, Detective Pikachu 68%, Mario 59%, Minecraft 47%, Borderlands 10% | as listed | S1 | `studies/fifty-articles/games_charts.py` (chart `kritikus`) | recomputed |
| C8 | Five Nights at Freddy's: 33%, A-, budget 20 million, 297 million, almost 15 times | 297.1m / 20m = 14.9 | S1 | `studies/fifty-articles/games_charts.py` (chart `kritikus-vs-penonton`) | recomputed |
| C9 | Borderlands: about 115 million budget, 10%, D+, 33 million | budget 110 to 120m (midpoint 115), 33.0m, 0.29 times | S1 | `studies/fifty-articles/games_charts.py` | recomputed |
| C10 | Critics' score alone explains about 14% of the differences in return | R² 0.137 on the 49 films with a CinemaScore (0.118 on all 59) | S1 | not in a script; recomputed for this note | recomputed |
| C11 | CinemaScore alone explains 44% | R² 0.439 (49 films) | S1 | not in a script; recomputed for this note | recomputed |
| C12 | With both, CinemaScore stays strong and the critics' effect is near zero, not significant | t = 5.0 for CinemaScore, t = -0.6 for critics; R² 0.443 | S1 | not in a script; recomputed for this note | recomputed |
| C13 | Without 13 family films (Pokémon, Sonic, Mario, Angry Birds, Minecraft, Ratchet & Clank), 36 films: CinemaScore about 50%, critics 20%, critics not meaningful together | 13 removed, 36 left; R² 0.502 and 0.204; critics t = 0.4 with both | S1 | not in a script; recomputed for this note | recomputed |
| C14 | Return by audience grade: D+ and below 5 films 0.5 times; C to C+ 8, 2.2; B- to B 15, 2.8; B+ 10, 2.9; A- and up 11, 4.5 | 0.52, 2.20, 2.84, 2.91, 4.46 | S1 | `studies/fifty-articles/games_charts.py` (chart `nilai-penonton`) | recomputed |
| C15 | Scatter labels: Mario about 14 times, Pokémon: The First Movie 17% and about 35 times, Alone in the Dark 0.5 times | 13.6; 34.5; 0.52 | S1 | `studies/fifty-articles/games_charts.py` (chart `kritikus-vs-penonton`) | recomputed |
| C16 | Pokémon: The First Movie listed with a 5 million dollar budget | 5m | S1, S2 | none | recomputed |
| C17 | Iron Lung (2026): 3 million budget, directed and distributed by Markiplier, about 50 million | budget 3m; 50.0m; director Markiplier, distributor Markiplier Studios | S1, S4 | none | checked at source |
| C18 | CinemaScore is a letter grade A+ to F from opening-night audiences in North America | opening night, "A to F", "around the country" | S3 | none | checked at source |
| C19 | The curse was broken by fans, not critics; critics warming is a side effect | argument | C10 to C14 | none | interpretation |
| C20 | Changing the story until fans can't recognise it is riskier than a cold review | argument | C14 | none | interpretation |

There are no unverified claims.

Other notes:

- C10: the 14% is the R-squared on the 49 films that have a CinemaScore, so it can be compared with C11. On all 59 films it is 12%. The article does not say which sample.
- The live Wikipedia page (S2) has moved since the scrape: Five Nights at Freddy's now shows $291.6 million (data: $297.1 million), A Minecraft Movie $960.4 million, Borderlands $33.0 million, Iron Lung a 59% critics' score (data: 61%) and no CinemaScore (data: B+). The article follows the TidyTuesday snapshot.
- The CinemaScore About page says "A to F" and "around the country". A+ is a grade used in the data, and North America is the usual description, but neither is spelled out on that page.

## How the data was cleaned

1. Year from `release_date`.
2. Keep `category == 'Theatrical releases'`, `worldwide_box_office_currency == '$'` and `budget_currency == '$'` (this drops films reported in yen); drop rows missing `rotten_tomatoes`, `budget_high` or `worldwide_box_office`.
3. Budget = midpoint of `budget_low` and `budget_high`; return = worldwide box office / budget.
4. CinemaScore to a number: F = 0 up to A+ = 12.
5. Eras: release year 2019 or later is "new".
6. Grade groups for the strip chart: cut points -1, 4.5, 6.5, 8.5, 9.5, 12 (D+ and below, C to C+, B- to B, B+, A- and up).
7. Regressions (for this note): ordinary least squares of log(return) on Rotten Tomatoes, on CinemaScore, and on both; family films found by title containing Pokémon, Sonic, Mario, Angry Birds, Minecraft or Ratchet.

## Caveats

- Box office divided by budget is not profit: marketing is not counted and cinemas keep a large share of ticket money.
- Budgets are media reports collected on Wikipedia; some are rough or old.
- CinemaScore is taken after people chose to buy a ticket. A film fans were already waiting for can get both a high grade and high takings; the grade does not show cause.
- 59 films (49 with a grade) is a small sample; one or two big hits move the medians.
- The split at 2019 is a choice; the "new era" also has bigger studios and more family films.
- Wikipedia figures keep changing (see notes), so a rerun on a fresh scrape will not match exactly.

## Open questions

- Add budget as a control: regress log(return) on CinemaScore and log(budget) to see whether cheap horror films (FNAF, Iron Lung) drive the audience effect.
- Repeat with `metacritic` in place of Rotten Tomatoes; Metacritic weights reviews and may track return differently.
- Check whether the audience effect holds within the new era alone (19 films) or only across eras.
- Add a "fans of the game" proxy, such as the game's sales or YouTube views of its trailer, to test whether the grade is just pre-existing fandom.
- Compare against non-game franchise films (for example Marvel films with CinemaScore) to see whether audience grades beat critics for all franchise films, not only games.
