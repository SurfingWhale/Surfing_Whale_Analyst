# Naturalisasi membeli satu anak tangga, bukan tiket ke Piala Dunia

- Site folder: `public/work/timnas/` · Slug: `naturalisasi-membeli-satu-anak-tangga-bukan-tiket-ke-piala-dunia`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since. The reading extras (stories, guesses, scenes) and the English version in `app/lib/projectArguments/en/fifty1.ts` were not traced.
- Scripts: `studies/fifty-articles/elo.py` (Elo rating for every team), `studies/fifty-articles/timnas.py` (period tables, printed), `studies/fifty-articles/timnas_charts.py` (all four charts on the page plus `setara-kuat`, which the article does not use)
- Note written: 2026-12-17

## The question

The popular story says the Indonesian men's team got stronger because of naturalised players. The study asks when the team actually improved, against which kind of opponent, and whether that timing lines up with the arrival of naturalised players. It measures strength with a home-made Elo rating so that results can be compared against opponents of similar strength.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Mart Jürisoo, international_results (`results.csv`) | 50,093 men's full international results, 1872-11-30 to 2026-11-17: date, teams, score, tournament, city, country, neutral flag | https://github.com/martj42/international_results | CC0-1.0 (repo sidebar) | Article says downloaded Dec 2026; raw file fetched 2026-12-17 has the same 50,093 rows | 2026-12-17: reachable; downloaded `results.csv` and recomputed (see claims) |
| S2 | Databoks (Katadata), "Rise in Naturalized Players in the Indonesian National Team, Sidelining Local Players" | Share of naturalised players in four squads: July 2011, May 2021, Oct 2024, Mar 2025 | https://databoks.katadata.co.id/en/sport/statistics/67dd03715b6ed/rise-in-naturalized-players-in-the-indonesian-national-team-sidelining-local-players | Katadata site terms; page marked "Single Data Premium" (paid), headline figures readable in the text | Published 2025-03-21 | 2026-12-17: reachable; 8%, 100% local (so 0%), 48%, almost 74% found |
| S3 | Databoks (Katadata), "Indonesia National Team Provisional Squad, March 2025, 63% Naturalized" | Provisional squad list, March 2025 | https://databoks.katadata.co.id/en/sport/statistics/67cfb0427ae59/indonesia-national-team-provisional-squad-march-2025-63-naturalized | Katadata site terms | Published 2025-03-11 | 2026-12-17: reachable; "Nineteen players (63%)" of 30 |
| S4 | Wikipedia, "Indonesia national football team" | Coach list, 2026 World Cup qualifying path and results | https://en.wikipedia.org/wiki/Indonesia_national_football_team | CC BY-SA 4.0 | Live page | 2026-12-17: reachable; Shin Tae-yong Jan 2020 to Jan 2025; round 4 losses 2–3 Saudi Arabia, 0–1 Iraq |
| S5 | World Football Elo Ratings method (eloratings.net), as described on Wikipedia "World Football Elo Ratings" | K weights, home advantage, goal-difference multiplier | https://en.wikipedia.org/wiki/World_Football_Elo_Ratings | CC BY-SA 4.0 (Wikipedia text) | Live page | 2026-12-17: eloratings.net/about returned no readable text; the Wikipedia page gives K 60/50/40/30/20, home +100, G = 1, 1.5, (N+11)/8, which `elo.py` follows |
| S6 | VnExpress International, "Anti-naturalized players movement on the rise in Indonesia" | News report: protest banners against naturalised players in Jakarta | https://e.vnexpress.net/news/sports/football/anti-naturalized-players-movement-on-the-rise-in-indonesia-4799849.html | Publisher's terms | Published 2024-10-02 (the article's footnote says 2025) | 2026-12-17: reachable; matches the claim |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Indonesia beat Saudi Arabia 2–0 in Jakarta on 19 Nov 2024 (World Cup qualifier) | 2–0 | S1, S4 | row in `results.csv` | recomputed |
| C2 | Elo computed for all teams from "50.093 pertandingan internasional sejak 1872" (50,093 matches since 1872) | 50,093 | S1 | `studies/fifty-articles/elo.py` | recomputed |
| C3 | Elo method follows World Football Elo Ratings with simplifications: start 1,500; K 60 World Cup, 50 continental, 40 qualifiers, 30 other, 20 friendly; +100 home unless neutral; goal difference scales the change | method | S5 | `studies/fifty-articles/elo.py` | checked at source |
| C4 | Indonesia's Elo at end of 2019 was 1,297, lowest in two decades | 1,296.8 | S1 | `studies/fifty-articles/timnas.py` (yearly last pre-match rating) | recomputed |
| C5 | End of 2022: 1,458, "naik sekitar 160 poin" (up about 160 points) | 1,457.9; +161 | S1 | `studies/fifty-articles/timnas.py` | recomputed |
| C6 | Chart caption: about 1,270 in mid-2021, about 1,460 end 2022, about 1,500 end 2024, about 1,450 end 2026 | 1,268 (Q2 2021), 1,458, 1,493, 1,453 | S1 | `studies/fifty-articles/timnas_charts.py` (`elo-asean`, quarterly last pre-match rating) | recomputed |
| C7 | Elo falls to 1,452 at the end of 2026 | 1,451.9 after the last match (5 Oct 2026); 1,452.8 before it | S1 | `studies/fifty-articles/timnas.py` (`R[T]`) | recomputed |
| C8 | Naturalised share 0% in May 2021, about 48% Oct 2024, almost 74% Mar 2025; 8% July 2011 (footnote) | 0 / 48 / 74 / 8% | S2 | typed into `studies/fifty-articles/timnas_charts.py` annotations | checked at source |
| C9 | Provisional squad March 2025: 19 of 30 naturalised | 19/30 | S3 | text only | checked at source |
| C10 | Shin Tae-yong coached from January 2020 to January 2025 | Jan 2020 to Jan 2025 | S4 | text only | checked at source |
| C11 | 2021–2022 Elo change by opponent tier: about +178 from 17 matches vs weaker teams, +8 from 10 matches vs equal teams | +178.0 (17); +7.6 (10); one strong-team match −8.5 | S1 | text; method in "Catatan teknis" (rating before this match vs before the next) | recomputed |
| C12 | Wins vs weaker teams: 11 of 24 in 2015–2019, 18 of 24 in 2020–2023 | 11/24, 18/24 | S1 | `studies/fifty-articles/timnas.py` tier table | recomputed |
| C13 | Indonesia reached rounds 3 and 4 of 2026 World Cup qualifying | yes | S4 | text only | checked at source |
| C14 | Matches per period and vs strong teams: 38 (3 strong) 2015–19; 40 (3) 2020–23; 30 (13 strong, 11 equal) 2024–25; 12 (0 strong) 2026 | as stated | S1 | `studies/fifty-articles/timnas_charts.py` (`lawan`) | recomputed |
| C15 | Tier cut-offs 1,450 and 1,650, chosen so Vietnam, Bahrain, China are "equal" and Japan, Australia, Iraq, Saudi Arabia are "strong" | cut-offs | S1 | `studies/fifty-articles/timnas_charts.py` | interpretation |
| C16 | Points per game by tier and period (staircase chart): weaker 1.67 / 2.42 / 1.67 (6 matches) / 2.43; equal 0.91 / 0.92 / 1.64 / 1.40; strong 0.00 (3) / 0.00 (3) / 0.38 (13) / none | as stated | S1 | `studies/fifty-articles/timnas_charts.py` (`tangga`) | recomputed |
| C17 | Goals conceded vs equal teams: 2.45 per match 2015–19, 0.91 in 2024–25 | 2.45, 0.91 | S1 | `studies/fifty-articles/timnas.py` | recomputed |
| C18 | Vs strong teams 2024–25: 1 win, 2 draws, 10 losses; only win Saudi Arabia 2–0 Nov 2024; draws Saudi 1–1 and Australia 0–0; losses include Japan 0–6 (Jun 2025), Australia 1–5 (Mar 2025) | 1-2-10 | S1 | `studies/fifty-articles/timnas_charts.py` (`tim-kuat`) | recomputed |
| C19 | Conceded 2.85 per match vs strong teams in 2024–25, versus 3.67 and 2.67 in the two earlier periods (3 matches each) | 2.85, 3.67, 2.67 | S1 | `studies/fifty-articles/timnas.py` | recomputed |
| C20 | Round 4 ended with 2–3 vs Saudi Arabia and 0–1 vs Iraq in Oct 2025 | 8 and 11 Oct 2025, Jeddah | S1, S4 | text only | recomputed |
| C21 | No senior Indonesia matches in 2020; last match in the data October 2026 | 0 in 2020; 5 Oct 2026 | S1 | `studies/fifty-articles/timnas.py` | recomputed |
| C22 | The Elo line was steepest before the naturalisation wave, when the squad was almost all local | timing | S1, S2 | chart `elo-asean` | interpretation |
| C23 | The 2024–25 drop in Elo reflects a harder schedule, not a weaker team | reading of C14 and C16 | S1 | none | interpretation |
| C24 | Tightened defence vs equal teams fits naturalised defenders playing in Europe; the data has no player positions | reading | S1 | none | interpretation |
| C25 | Buying more players will likely not be enough for the third step (strong Asian teams); needs a stronger domestic league and more locals abroad | reading, author flags it as such | none | none | interpretation |
| C26 | A movement against naturalised players is growing (regional media); Databoks titled its piece "sidelining local players" | report | S6, S2 | text only | checked at source |

Unverified claims:

- None. Two small notes: C7 depends on whether the rating is read before or after the last match (1,452.8 before, 1,451.9 after); the text's 1,452 is the after value, while the yearly table in `timnas.py` prints the before value. C26: the VnExpress piece is dated 2 October 2024, while footnote [6] says 2025. The claim holds; the footnote year should read 2024.

## How the data was cleaned

1. `elo.py` reads `results.csv`, drops rows with no score (future fixtures), sorts by date.
2. Every team starts at 1,500. K is 60 for the World Cup, 50 for a fixed list of continental finals (Asian Cup, Euro, Copa América, AFCON, Gold Cup, AFF/ASEAN Championship), 40 for anything with "qualification" in the name, 20 for friendlies, 30 for everything else. The home team gets +100 unless the match is neutral. Goal difference multiplier: 1, 1.5, then (11+N)/8. The rating before each match is stored with the match.
3. `timnas.py` and `timnas_charts.py` keep Indonesia's matches from 2015-01-01, split them into four periods (2015–19, 2020–23, 2024–25, 2026) and three opponent tiers by the opponent's pre-match Elo: below 1,450, 1,450 to 1,650, above 1,650.
4. Yearly and quarterly ratings are the last pre-match rating in each year or quarter (so a year's figure is the rating going into its last match).
5. Naturalised shares (0%, 48%, 74%) are typed into the chart annotations by hand from Databoks.

## Caveats

- No line-ups in the data: the effect of naturalised players cannot be separated from the coach, tactics or schedule.
- The tier cut-offs were picked so that named teams land in the expected group; other cut-offs move matches between tiers.
- Small samples: 3 strong-team matches per period before 2024, 6 weaker-team matches in 2024–25.
- The naturalised share is known for four squads only, not per match.
- The home-made Elo differs from eloratings.net in level; only direction and comparisons are used.
- The raw file keeps growing. A rerun after more 2026 matches changes the end-2026 figure.

## Open questions

- Rerun the staircase with cut-offs at 1,400/1,600 and 1,500/1,700 and see whether the 2024–25 jump against "equal" teams survives.
- Use `goalscorers.csv` in the same repo to see who scored Indonesia's goals in 2024–25 and whether naturalised players account for them.
- Compare Vietnam and Malaysia (Malaysia also naturalised heavily) with the same tier table in `timnas.py` by changing `T`.
- Build a per-match naturalised share from published squad lists for each FIFA window and regress points per game on it with opponent Elo as a control.
- Check whether expected score (`exp`) versus actual score (`over` in `timnas.py`) tells the same story as points per game.
