# Staying aboard the Titanic: the lifeboat seats nobody took

- Site folder: `public/work/titanic-stayed/` · Slug: `staying-aboard-the-titanic-the-lifeboat-seats-nobody-took`. This note also covers the older charts in `public/work/titanic/` and the Indonesian rewrite of 16 December 2026.
- Article text read for this note: the English draft in `app/lib/projectDrafts.ts` and the Indonesian rewrite in `app/lib/projectArguments` on `main` @ ba94890 (dumped as plain text). The published text lives in the site database and may have been edited since; the memory note for the project says the live article still showed the English draft until the owner loads the rewrite in Studio.
- Scripts: `studies/titanic/charts3.py` (the four `public/work/titanic/` charts, including `fare-effect-shrinks`), `studies/titanic/titanic.py` (summary numbers and the logistic regressions), `studies/deep-batch-2/charts.py` (chart `family-size`, not used in the current text). The chart `early-boats-by-side` is drawn by `scripts/charts/titanic-rework/charts.py`, which is on `main` only, not on this branch. No script was found, on this branch or on `main`, for `seats-vs-people`, `boat-fill-by-launch`, `fill-by-window` or `saved-by-class-sex`; their figures were checked by hand against the 1912 report.
- Note written: 2026-12-17

## The question

The Titanic had too few lifeboats, yet 467 of the seats it did have went unused, most of them in the first hour. The study asks who left those seats empty and why: passengers who refused, crew who lowered boats half full, or people who were never near a boat. The rewrite drops the draft's sunk-cost reading and asks whether the warning ever reached the boat deck.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | British Wreck Commissioner's Inquiry report (1912), section "The boats", as transcribed by the Titanic Inquiry Project | Boat capacities, approximate launch times and people per boat (lowest figures taken), with the report's own warning that the figures are unreliable; the "unwilling to leave the ship" passages | https://www.titanicinquiry.org/BOTInq/BOTReport/BOTRepBoats.php | 1912 UK government report, out of copyright; transcription by the Titanic Inquiry Project (site terms not stated on the page) | 1912 report | 2026-12-17: reachable; all boat figures and quotes found |
| S2 | Same report, "Number of persons saved" | People aboard and saved by class, sex and crew | https://www.titanicinquiry.org/BOTInq/BOTReport/botRepSaved.php | as S1 | 1912 report | 2026-12-17: reachable; all counts found |
| S3 | Wormstedt and Fitch, "Titanic Lifeboat Occupancy Totals" | Modern estimate of people aboard each boat as lowered | https://www.wormstedt.com/Titanic/lifeboats/occupancy.pdf | © the authors; no open licence stated | PDF dated 2011, revised 2016 and May 2022 (the article cites 2011) | 2026-12-17: reachable; "as lowered" totals used below |
| S4 | US Senate Inquiry (1912), day 1, testimony of Charles Lightoller, Titanic Inquiry Project transcript | Q1204 (judgment of the tackle) and Q1235 ("I did not know it was urgent then") | https://www.titanicinquiry.org/USInq2/AmInq01Lightoller05.php | 1912 US government record, public domain | 1912 | 2026-12-17: reachable; both answers found |
| S5 | Wikipedia, "Sinking of the Titanic", citing Barczewski, Titanic: A Night Remembered (2006), pp. 20, 21, 148 | Andrews' two-hour estimate, passengers not told, Murdoch's and Lightoller's readings of "women and children first" | https://en.wikipedia.org/wiki/Sinking_of_the_Titanic | CC BY-SA 4.0 | page as read on 2026-12-17 | 2026-12-17: reachable; the three citations found. The book itself was not read (the article says so) |
| S6 | Titanic passenger training set, 891 rows (seaborn-data copy of the Kaggle set) | Survival, class, sex, age, fare, relatives aboard | https://github.com/mwaskom/seaborn-data | no LICENSE file in the repo (404); README says the data came from Kaggle and that datasets "may change or be removed at any time" | master branch on 2026-12-17 | 2026-12-17: downloaded again; regressions matched |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 2,201 people aboard: 1,316 passengers and 885 crew | as stated | S2 | no script found (`seats-vs-people`) | checked at source |
| C2 | Twenty boats with room for 1,178: 14 lifeboats for 65, 2 emergency boats for 40, 4 collapsibles for 47 | 910 + 80 + 188 = 1,178 | S1 | no script found | checked at source |
| C3 | Only 711 saved, so 467 seats were never filled, about four in ten | 711; 1,178 − 711 = 467; 39.6% | S1, S2 | no script found | checked at source |
| C4 | The first six boats, lowered by about 1:10, had 365 seats and carried 197 people by the 1912 count, 54% full | boats 7, 5, 3, 1, 6, 8: 27 + 41 + 50 + 12 + 28 + 39 = 197 of 365 | S1 | no script found (`boat-fill-by-launch`, `fill-by-window`) | checked at source |
| C5 | By the modern estimate the first six carried 158, 43% full | 158 of 365 | S3 | no script found | checked at source |
| C6 | Boat 1, an emergency boat for 40, left with 12; boats 7 and 6, built for 65, left with 27 and 28 (the 27 and 28 are in the draft only) | as stated | S1 | no script found | checked at source |
| C7 | 1:20 to 1:40, nine boats: 91% by the 1912 count, 79% by the modern one | 517 of 567 (91%); 448 of 567 (79%) | S1, S3 | no script found (`fill-by-window`) | checked at source |
| C8 | The last three boats: 92% vs 44%, so they are left out of the argument | 140 of 152 vs 67 of 152 | S1, S3 | no script found | checked at source |
| C9 | Boat 1's row in the 1912 table adds to 17 although its total says 12; the study uses 12 | as stated | S1 | `scripts/charts/titanic-rework/charts.py` on `main` (comment in `BOATS`) | checked at source |
| C10 | Lightoller at the US Senate Inquiry: "I did not know it was urgent then. I had no idea it was urgent." | Q1235 | S4 | none | checked at source |
| C11 | Lightoller said he judged the number of people by his own view of the strength of the tackle (rewrite) | Q1204 | S4 | none | checked at source |
| C12 | Andrews told Captain Smith the ship would last about two hours; passengers were not told it was sinking (rewrite) | Barczewski p. 148 and p. 20, as cited on Wikipedia | S5 | none | checked at source |
| C13 | "Many people thought that the risk in the ship was less than the risk in the boats." (rewrite) | quote found | S1 | none | checked at source |
| C14 | Lightoller (port) read the order as women and children only; Murdoch (starboard) let men in when no women were near (rewrite) | Barczewski p. 21, as cited on Wikipedia | S5 | none | checked at source |
| C15 | First four starboard boats carried more than 20 male passengers and were 130 of 235 full (55%); first two port boats, almost no men, 67 of 130 (52%); a 3-point gap (rewrite) | 23 male passengers (using 3 for boat 1; the report's row reads 8); 130 / 235 and 67 / 130 | S1 | `scripts/charts/titanic-rework/charts.py` on `main` (`early-boats-by-side`, counts typed in) | checked at source |
| C16 | The 1912 report records that some women refused to leave their husbands (rewrite) | "Another explanation is that some women refused to leave their husbands." | S1 | none | checked at source |
| C17 | Saved, by class and sex: first-class women 140 of 144 (97%), second 86%, third 76 of 165 (46%); men 57 of 175 (33%), 14 of 168 (8%), 75 of 462 (16%); crew 212 of 885 (draft) | as stated; second-class women 80 of 93 | S2 | no script found (`saved-by-class-sex`) | checked at source |
| C18 | In the 891-passenger set, the fare's effect on survival is 0.78 alone, 0.50 with class, and 0.01 (−0.23 to 0.25) with class, sex and child | 0.78 (0.61 to 0.94), 0.50 (0.28 to 0.72), 0.01 (−0.23 to 0.25); logit coefficient on log(1 + fare) | S6 | `studies/titanic/titanic.py`, `studies/titanic/charts3.py` (`fare-effect-shrinks`) | recomputed |
| C19 | Draft: "One reading is the sunk cost: people held on to what they already had." Rewrite: sunk cost is the wrong label, because staying aboard could not recover the ticket money | n/a | n/a | n/a | interpretation |
| C20 | Concept table: sunk cost weak, status quo bias possible, normalcy bias fits the timing only if warning signs were visible, loss aversion possible for cabins but not for wives staying with husbands (rewrite) | n/a | n/a | n/a | interpretation |
| C21 | Crew rules do not explain the empty seats of the first hour (rewrite) | based on C15 | S1 | n/a | interpretation |
| C22 | Some of what looks like bias may be a reasonable decision on bad information; the key warning did not reach the deck (rewrite) | based on C10 to C13 | S1, S4, S5 | n/a | interpretation |

Unverified claims:

- None by number. Two points to note:
- C19 : the draft and the rewrite disagree. The draft offers sunk cost as one reading and ends on a life lesson; the rewrite calls sunk cost the wrong label and drops the ending. The live text may still be the draft.
- C4 to C8 and C17 : the numbers match the sources, but no script that draws these four charts was found on either branch, so the charts cannot be rerun. The figures must have been typed in a script that was not committed.

## How the data was cleaned

- 1912 boat table (S1): one row per boat with the report's approximate launch time, capacity and the lowest count given. Boat 1 is used with its stated total of 12, taking 3 male passengers so the parts add up (the report's row reads 7 crew, 8 men, 2 women). Boats are grouped by the 1912 launch times: by 1:10 (7, 5, 3, 1, 6, 8), 1:20 to 1:40 (nine boats), 1:45 and after (2, 4, D).
- Modern counts (S3) use Wormstedt and Fitch's "as lowered" column, grouped by the 1912 times, not by their own launch times (for example they put boat 10 at 1:50).
- Saved by class and sex (S2): adults only; children are excluded from the percentages.
- Fare model (S6): `titanic.py` and `charts3.py` fit three logistic regressions with numpy (IRLS): survived on log(1 + fare); plus class dummies; plus female and child (seaborn's `who == 'child'`). Intervals are ± 1.96 standard errors. Fare 0 rows (15) are kept.
- The older `public/work/titanic/` charts (`survival-class-sex`, `survival-by-fare-band` with fare tertiles within class, `fare-is-family-size`) and the `family-size` chart come from the same 891-row file; the current text uses only `fare-effect-shrinks`.

## Caveats

- The 1912 report itself calls its times and totals unreliable; its table adds up to more people than were saved.
- The records count people in boats, not who was offered a seat, who refused and who never reached the deck. The study says this and does not claim to separate the three.
- The 891-row set is a part of the passenger list, has no crew, and records survival, not who boarded which boat when. Surviving is not the same as boarding early.
- The Barczewski material comes through Wikipedia's citations; the book was not read.
- The Wormstedt and Fitch PDF has been revised twice since the 2011 version the article cites; the numbers used match the current PDF.
- The seaborn copy has no licence file and its maintainer warns it may change.

## Open questions

- Use Encyclopedia Titanica's per-boat passenger lists to test whether the first boats mostly held people whose cabins were near the boat deck (distance rather than refusal), as the rewrite suggests.
- Regroup the modern counts by Wormstedt and Fitch's own launch times and check whether the 1:10 / 1:20 split still holds.
- Commit a script for `seats-vs-people`, `boat-fill-by-launch`, `fill-by-window` and `saved-by-class-sex`, and move `scripts/charts/titanic-rework/charts.py` onto this branch.
- Check the full Senate and British transcripts for other officers' answers on why early boats left part-empty (Pitman, Lowe, Boxhall), to see whether "not urgent" was common.
- Read Barczewski's pages 20, 21 and 148 directly to confirm C12 and C14.
