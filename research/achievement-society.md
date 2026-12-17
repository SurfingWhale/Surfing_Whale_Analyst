# You can, so you must: the achievement society in public data

- Site folder: `public/work/achievement-society/` · Slug: `you-can-so-you-must-the-achievement-society-in-public-data`
- Article text read for this note: the English draft in `app/lib/projectDrafts.ts` and the Indonesian rewrite in `app/lib/projectArguments` on `main` @ ba94890 (dumped as plain text). The published text lives in the site database and may have been edited since.
- Scripts: `studies/achievement-society/charts.py` (charts `hours-vs-productivity`, `hours-over-time`, `business-intent-vs-income`, `gymnastics-age`, `who-gets-a-medal`, `hours-and-wellbeing`), with its printed outputs in `studies/achievement-society/ach-numbers.json`; `studies/deep-batch-2/charts.py` (chart `how-many-games` and the Indonesia medal counts, rewrite only).
- Note written: 2026-12-17

## The question

Byung-Chul Han argues that pressure now comes from "you can" rather than "you should": people drive themselves. The study takes a few of his ideas that public data can touch (long hours, everyone an entrepreneur, a winner-take-all scoreboard, achievement starting in childhood, wellbeing) and asks which fit, and which are better explained by income.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Penn World Table 10.0 (Feenstra, Inklaar and Timmer), via Our World in Data's owid-datasets repo | Average annual hours per worker, output per hour and GDP per person (2017 US$ PPP), by country and year | https://github.com/owid/owid-datasets | repo archived; no licence statement in its README; PWT keeps its publisher's terms (not checked for this note) | PWT 10.0, data to 2019 | 2026-12-17: downloaded again; all figures matched |
| S2 | Global Entrepreneurship Monitor adult population survey, "Share of people who report having intentions to start business", via owid-datasets | Share of adults planning to start a business within three years | https://github.com/owid/owid-datasets | as S1; GEM data keeps GEM's terms | survey years used: 2013 to 2017 | 2026-12-17: downloaded again; all figures matched |
| S3 | World Happiness Report 2022, via owid-datasets | Life evaluation (Cantril ladder, 0 to 10) | https://github.com/owid/owid-datasets | as S1; WHR terms | years used: 2017 to 2019 | 2026-12-17: downloaded again; all figures matched |
| S4 | IHME Global Burden of Disease, "Mental and substance use disorder disaggregated", via owid-datasets | Age-standardised prevalence of any mental disorder | https://github.com/owid/owid-datasets | as S1; IHME terms | 2016 used | 2026-12-17: downloaded again; all figures matched |
| S5 | "120 years of Olympic history" (`athlete_events.csv`), scraped from sports-reference.com by Randi Griffin | One row per athlete per event, 1896 to 2016 | https://github.com/rgriff23/Olympic_history | no LICENSE file in the repo (404); data scraped from sports-reference.com | 2016 is the last Games | 2026-12-17: downloaded again; all figures matched |
| S6 | TidyTuesday 2021-07-27, `olympics.csv` (same data republished) | As S5 | https://github.com/rfordatascience/tidytuesday/tree/main/data/2021/2021-07-27 | repo CC0 1.0; underlying data as S5 | 2016 is the last Games | 2026-12-17: downloaded again; all figures matched |
| S7 | Wikipedia, "Age requirements in gymnastics" | FIG minimum ages over time | https://en.wikipedia.org/wiki/Age_requirements_in_gymnastics | CC BY-SA 4.0 | page as read on 2026-12-17 | 2026-12-17: reachable; 14 (1970), 15 (from 1981), 16 (from 1997) found |
| S8 | WHO news release, 28 May 2019, "Burn-out an 'occupational phenomenon': International Classification of Diseases" | ICD-11 describes burnout as an occupational phenomenon, not a medical condition | https://www.who.int/news-room/detail/28-05-2019-burn-out-an-occupational-phenomenon-international-classification-of-diseases | WHO terms | 2019 | 2026-12-17: found in search results; title matches the claim; page body not reread |
| S9 | Byung-Chul Han, The Burnout Society (Müdigkeitsgesellschaft, 2010; English edition Stanford University Press, 2015) | The framing | none (book) | copyrighted book | 2010 / 2015 | 2026-12-17: publication details confirmed in search results; the book was not read for this note |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Penn World Table has hours and output per hour for 66 countries in 2019 | 66 | S1 | `studies/achievement-society/charts.py` | recomputed |
| C2 | Denmark about 1,381 hours and 76 dollars an hour; Indonesia about 2,020 hours and 12; Cambodia nearly 2,475 hours (the longest) for about 3.4 | 1,381 / 76.0; 2,020 / 11.8; 2,475 / 3.4 | S1 | `studies/achievement-society/charts.py` (`hours-vs-productivity`) | recomputed |
| C3 | Rank correlation across 66 countries −0.70; about −0.33 once income is taken out | Spearman −0.70; partial −0.33 | S1 | `studies/achievement-society/charts.py`, `studies/achievement-society/ach-numbers.json` | recomputed |
| C4 | Hours 1970 to 2019: South Korea about 2,900 to 1,980; Germany about 1,970 to 1,390; Indonesia about 1,890 to 2,020 while output per hour grew about five times | 2,919 to 1,980; 1,973 to 1,386; 1,893 to 2,020; ×5.04 | S1 | `studies/achievement-society/charts.py` (`hours-over-time`) | recomputed |
| C5 | Indonesia's hours series has jumps, for example between 1985 and 1986 | 2,029 to 1,888 | S1 | `studies/achievement-society/charts.py` | recomputed |
| C6 | About 28% of Indonesian adults plan to start a business (2013 to 2017 average; 35% in 2013, 23% in 2016); Japan about 3%, Germany about 7%; Malawi and Senegal two in three | 28.2; 35.06 and 23.17; 3.4; 6.7; 66.7 and 66.6 | S2 | `studies/achievement-society/charts.py` (`business-intent-vs-income`) | recomputed |
| C7 | Across 90 countries the correlation with income is −0.65 | n = 90; r = −0.65 (against log GDP per person) | S1, S2 | `studies/achievement-society/charts.py` | recomputed |
| C8 | Rio 2016: 11,179 athletes, 83.4% without a medal; 85.0% in 1960, 82.7% in 2000 | as listed (gold 5.5%, other medal 11.1% in 2016) | S5 | `studies/achievement-society/charts.py` (`who-gets-a-medal`) | recomputed |
| C9 | Indonesia: 15 Summer Games since 1952, 352 appearances, 41 with a medal, all from badminton, weightlifting or archery | 15 Games; 352; 41 (11 gold, 30 other) | S5 | `studies/achievement-society/charts.py` | recomputed |
| C10 | Gymnastics medallists' median age: 25 in 1948, 16 in 1984 | 25 and 16 | S5 | `studies/achievement-society/charts.py` (`gymnastics-age`) | recomputed |
| C11 | Even after the age rules the median stayed around 16 to 17 for years before rising to 19 in 2016 (rewrite) | 18 (2000), 17 (2004), 16.5 (2008), 17 (2012), 19 (2016) | S5 | `studies/achievement-society/charts.py` | recomputed |
| C12 | About 20 medallists per Games in this event | 18 to 23 since 1960 | S5 | `studies/achievement-society/charts.py` | recomputed |
| C13 | FIG age limits: 14 in 1970, 15 from 1981, 16 from 1997 | as stated | S7 | `studies/achievement-society/charts.py` (typed in) | checked at source |
| C14 | Life satisfaction: correlation −0.68 with hours, −0.38 after income; Indonesia 5.35, Denmark 7.61 | n = 66; −0.68; −0.38; 5.35; 7.61 | S1, S3 | `studies/achievement-society/charts.py` (`hours-and-wellbeing`) | recomputed |
| C15 | Mental disorders: −0.54, and −0.29 after income; Indonesia 11.5%, below the world's 13.2%, almost unchanged since 1990 (11.8%) | n = 64; −0.54; −0.29; 11.5; 13.2; 11.8 | S1, S4 | `studies/achievement-society/charts.py` | recomputed |
| C16 | 114,985 athletes in 1896 to 2016; 73.7% came to one Games, 2.0% to four or more (rewrite) | 114,985; 73.7% / 18.7% / 5.6% / 2.0% | S6 | `studies/deep-batch-2/charts.py` (`how-many-games`) | recomputed |
| C17 | Of one-time athletes 16.1% ever won a medal; of those at four or more Games 60.4% (rewrite) | 16.1 / 30.2 / 46.1 / 60.4% | S6 | `studies/deep-batch-2/charts.py` | recomputed |
| C18 | 1952 to 2016 Indonesia sent 275 athletes; 35 came home with a medal (rewrite) | 275 and 35 | S6 | `studies/deep-batch-2/charts.py` | recomputed |
| C19 | Indonesia's medals (each event once): badminton 7 gold, 6 silver, 6 bronze; weightlifting 0, 5, 5; archery 0, 1, 0; 30 in all; first medal 1988, women's team archery (rewrite) | as listed; the 1988 medal is silver | S6 | `studies/deep-batch-2/charts.py` | recomputed |
| C20 | WHO's ICD-11 (2019) describes burnout as an occupational phenomenon, not a medical condition | title found | S8 | none | checked at source |
| C21 | Han, The Burnout Society (2010; English 2015), "you should" vs "you can" (paraphrase) | publication details found | S9 | none | checked at source |
| C22 | Long hours do not make a country rich; the arrow more likely runs from income to hours | n/a | S1 | n/a | interpretation |
| C23 | Business plans fit a story of need better than a story of freedom | n/a | S2 | n/a | interpretation |
| C24 | Scorecard: achievement reaching into childhood "Fits"; winner-take-all scoreboard "Fits"; other rows as in the article's table | n/a | n/a | n/a | interpretation |
| C25 | Two things income cannot explain: Indonesia adding hours while productivity rose fivefold, and lower life satisfaction after income (rewrite) | n/a | S1, S3 | n/a | interpretation |

Unverified claims:

- None by number. One point to note: the draft counts 352 Indonesian appearances with 41 medals (athlete-Games pairs, from S5), while the rewrite counts 275 distinct athletes with 35 medallists (from S6). Both are correct for their own unit; a reader may take them as conflicting, so the text should name the unit each time.

## How the data was cleaned

- Penn World Table rows for 2019 with hours, output per hour and GDP per person present (66 countries). Spearman rank correlation for hours vs output per hour. "Taking income out" is a partial correlation: both variables are regressed on log GDP per person and the residuals are correlated (Pearson).
- GEM: each country's average over the years it was surveyed in 2013 to 2017, matched to its 2013 to 2017 average GDP per person; Pearson correlation with log GDP (90 countries).
- Life satisfaction: WHR averaged over 2017 to 2019, matched to 2019 hours (66 countries). Mental disorders: IHME 2016 matched to 2016 hours (64 countries). Both report Pearson r and the same partial correlation.
- Olympics (S5): Summer Games only, art competitions removed. Each athlete counted once per Games; any gold counts as gold. Gymnastics is the Sport value "Gymnastics" (artistic), women only, each medallist once per Games.
- Olympics (S6): the TidyTuesday copy; athletes counted by ID across Games. Indonesia's medals counted once per event, so a doubles badminton medal counts once.
- The FIG age limits are typed into the chart from Wikipedia.

## Caveats

- Correlations across countries say nothing about individuals and cannot show cause. The article says the hours chart is not a cause.
- Hours data are national averages and change method over time; Indonesia's 1985 to 1986 jump looks like a survey change.
- IHME mental-disorder prevalence is modelled and depends on diagnosis and reporting; lower recorded rates in long-hour countries may reflect less diagnosis.
- Some Olympic ages are known to be falsified, and each Games has only about 20 gymnastics medallists, so single points move a lot.
- The Olympic data stop at 2016, so Tokyo 2020 and Paris 2024 medals are missing. The rgriff23 copy has no licence file.
- owid-datasets is archived, so these exact files will not be updated.
- Han's book was not read for this note; the framing is the article's own paraphrase.

## Open questions

- Replace PWT 10.0 with PWT 11.0 (if released) or the ILO's hours series and check whether C3 and C4 hold with newer data.
- Use Indonesia's Sakernas hours-worked series to check whether the 1985 to 1986 jump is a survey break.
- Extend the Olympic data to Tokyo 2020 and Paris 2024 (Olympedia) and update C9, C18 and C19.
- Test the "you can" idea within Indonesia using BPS data on own-account workers by income decile, rather than across countries.
- Make the draft and rewrite use one unit for Indonesian Olympians (appearances or athletes).
