# Ledakan maraton lebih ramai di formulir daripada di garis start

- Site folder: `public/work/london-marathon/` · Slug: `ledakan-maraton-lebih-ramai-di-formulir-daripada-di-garis-start`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/lm_charts.py` (types in the 2021 to 2027 rows, computes the ratios and draws `pendaftar-pelari.png`, `peluang.png`, `donasi.png`, `sejak-2015.png`, `tidak-datang.png`), with `studies/fifty-articles/style.py`
- Note written: 2026-12-17

## The question

London Marathon ballot entries are often used as proof of a running boom. The study asks whether entries and actual runners grew together, or whether the thing that exploded is the wish to hold a place rather than the number of people running the race.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2023-04-25, `london_marathon.csv`, from Nicola Rennie's LondonMarathon R package | One row per race 1981 to 2022: applicants, accepted, starters, finishers, money raised (GBP million), official charity | https://github.com/rfordatascience/tidytuesday/tree/main/data/2023/2023-04-25 | TidyTuesday repo CC0 1.0; the R package is CC0; the figures were scraped from Wikipedia (CC BY-SA 4.0) on 1 November 2022 | scraped 1 Nov 2022 | 2026-12-17: raw CSV downloaded, 42 rows; every 1981 to 2019 figure used in the article recomputed and matched |
| S2 | Wikipedia, "London Marathon" (edition table and text) | Applicants, accepted, finishers and money raised for 2021 to 2025; 2026 and 2027 ballot entries; place split estimate; 2024 ballot odds; total raised | https://en.wikipedia.org/wiki/London_Marathon | CC BY-SA 4.0 | page as read in December 2026 | 2026-12-17: reachable; all typed-in figures found |
| S3 | nrennie/LondonMarathon package | Source of S1; documents the scrape | https://github.com/nrennie/LondonMarathon | CC0 (DESCRIPTION and LICENSE.md) | as S1 | 2026-12-17: DESCRIPTION and LICENSE.md fetched |

Note on naming: the article's footnote [2] and the chart source line call S1 "London Marathon Events" data. S1 is a scrape of Wikipedia packaged by Nicola Rennie, not a release by London Marathon Events. The figures themselves match.

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Ballot for the 2027 race received 1,338,544 entries | 1,338,544 | S2 | `studies/fifty-articles/lm_charts.py` (typed in, `extra`) | checked at source |
| C2 | "Lebih banyak dari penduduk kota Semarang" (more than the population of Semarang city) | about 1.65 to 1.7 million people in Semarang | none named | none | unverified |
| C3 | Entries rose 67-fold, from 20 thousand (1981) to 1.34 million (2027) | 66.9x | S1, S2 | `studies/fifty-articles/lm_charts.py` | recomputed |
| C4 | Finishers rose only about 9-fold (6 thousand in 1981 to 57 thousand in 2025) | 6,255 to 56,640, 9.06x | S1, S2 | `studies/fifty-articles/lm_charts.py` | recomputed |
| C5 | Entries 414 thousand in 2019; finishers 43 thousand in 2019 | 414,168; 42,549 | S1 | `studies/fifty-articles/lm_charts.py` | recomputed |
| C6 | "Selama 30 tahun pertama" (first 30 years) entries about 70 to 170 thousand, finishers 25 to 37 thousand | 1981 to 2010: entries 20,000 to 163,000, finishers 6,255 to 36,666 | S1 | `studies/fifty-articles/lm_charts.py` | unverified |
| C7 | Entries 173 thousand (2015) to 414 thousand (2019); then 578 thousand (2024), 840 thousand (2025), 1.13 million (2026), 1.34 million (2027) | 172,888; 414,168; 578,304; 840,318; 1,133,813; 1,338,544 | S1 (2015, 2019), S2 (rest) | `studies/fifty-articles/lm_charts.py` | checked at source |
| C8 | Finishers per 100 entries: about 31 in 1981, peak 39 in 1996, 34 in 2000, 22 in 2010, 10 in 2019, 9 in 2024, 7 in 2025 | 31.3, 39.4, 34.1, 22.5, 10.3, 9.2, 6.7 | S1, S2 | `studies/fifty-articles/lm_charts.py` (chart `peluang`) | recomputed |
| C9 | In the 1990s about 34 finishers per 100 entries ("1 kursi untuk 3 pendaftar"); 2025 about 1 in 15 | 1990 to 1999 mean 33.9; 2025 1 in 14.8 | S1, S2 | `studies/fifty-articles/lm_charts.py` | recomputed |
| C10 | About 25 thousand places go to charity and about 17 thousand to the general ballot | 25,000; about 17,000 (estimated) | S2 | none | checked at source |
| C11 | 2024 ballot odds estimated below 3% | "below 3%" | S2 | none | checked at source |
| C12 | 2025: 56,640 finishers, a record | 56,640 | S2 | `studies/fifty-articles/lm_charts.py` | checked at source |
| C13 | Index 2015 = 100: entries 240 (2019) and 486 (2025); finishers 113 (2019) and 150 (2025) | 239.6, 486.0; 112.6, 149.9 | S1, S2 | `studies/fifty-articles/lm_charts.py` (chart `sejak-2015`) | recomputed |
| C14 | 2015 to 2019 entries +140%, finishers +13%; 2019 to 2025 entries doubled, finishers +33% | +140%, +13%; 2.03x, +33.1% | S1, S2 | derived from C13 | recomputed |
| C15 | 2019: 56,398 accepted, 42,906 started; almost 24% did not start | 23.9% | S1 | `studies/fifty-articles/lm_charts.py` (chart `tidak-datang`) | recomputed |
| C16 | Waffle for 2019: 75 finished, 1 stopped on course, 24 did not start, per 100 accepted | 75 / 1 / 24 | S1 | `studies/fifty-articles/lm_charts.py` | recomputed |
| C17 | No-show share about 9% in 1981 and between 23% and 31% every year since 1986 | 8.9%; 23.0% to 30.9% | S1 | `studies/fifty-articles/lm_charts.py` | recomputed |
| C18 | Almost everyone who starts finishes: 99% (2019) | 99.2% | S1 | derived | recomputed |
| C19 | Charity money 46.5 million pounds (2007), 66.4 million (2019), 87.3 million (2025) | 46.5; 66.4; 87.3 | S1 (2007, 2019), S2 (2025) | `studies/fifty-articles/lm_charts.py` (chart `donasi`) | recomputed |
| C20 | About 1,540 pounds per finisher in 2025 | 1,541 | S2 | `studies/fifty-articles/lm_charts.py` | recomputed |
| C21 | About 1.4 billion pounds raised since the first race | 1.4 billion | S2 | none | checked at source |
| C22 | 2020 skipped because the mass race was cancelled | S1 row for 2020 shows 77 accepted, 61 finishers (elite-only race) | S1 | `studies/fifty-articles/lm_charts.py` (`d.Year<=2019`) | checked at source |
| C23 | Typed-in rows for 2021 to 2024 used in charts (2021 finishers 35,596; 2022 entries 350,000 and finishers 40,619; 2023 accepted 49,675, finishers 43,965, raised 63.0; 2024 accepted 65,725, finishers 53,000, raised 67.0) | as listed | S2 | `studies/fifty-articles/lm_charts.py` (`extra`) | checked at source |
| C24 | What exploded is the wish to hold a place, not the number of marathon runners; scarcity is part of the appeal | argument | C3, C4, C13 | none | interpretation |
| C25 | The intention-action gap sits in the training months before race day, not on the course | argument; causes (injury, work, feeling unready) are not in the data | C15, C17, C18 | none | interpretation |
| C26 | Scarcity of places is turned into a fundraising engine | argument | C10, C19 | none | interpretation |

Unverified claims:

- C2: No source for Semarang's population is named in the article or scripts. BPS figures for Kota Semarang are roughly 1.65 to 1.7 million, which would support the comparison, but no BPS table was opened for this note.
- C6: The text says entries ran "about 70 to 170 thousand" and finishers "25 to 37 thousand" during the first 30 years. In S1, 1981 to 2010 runs 20,000 to 163,000 entries and 6,255 to 36,666 finishers; even from 1986, finishers start at 18,067. The ranges fit only the later part of that period (roughly the 1990s and 2000s). Suggest "from the mid-1990s to 2010" or the full ranges.

## How the data was cleaned

1. Read `london_marathon.csv` (S1), keep Year, Applicants, Accepted, Finishers, Raised, and drop years after 2019. 2020 is dropped because the mass race was cancelled.
2. Append hand-typed rows for 2021 to 2027 from Wikipedia (S2). Gaps stay empty: 2021 and 2023 have no applicant figure; 2026 and 2027 have entries only.
3. Finishers per 100 entries is computed only for years with both numbers.
4. Money raised per finisher: raised x 1,000,000 / finishers, years with both.
5. No-show share: 1 - starters / accepted, 1981 to 2019 only (S1). Starters after 2019 are not in the data.
6. The 2015 = 100 slope chart uses typed-in values for 2015, 2019, 2025 (the same values as S1 and S2).

## Caveats

- One race in one city. Races with looser caps can behave differently.
- Entries count applications, not people; the same person can apply year after year, and the data does not separate first-time from repeat applicants.
- "Accepted" covers every entry route (ballot, charity, good-for-age, overseas), so finishers per 100 ballot entries is an upper bound on ballot odds, not the odds themselves.
- The charity and ballot split is an estimate; the organisers do not publish it.
- Money raised is in nominal pounds, not adjusted for UK inflation.
- Deferrals are not tracked: part of each year's no-shows may run the following year.
- 2024 finishers on Wikipedia is a rounded 53,000.

## Open questions

- Add another big-city race with a lottery (Berlin, New York) from their published entry and finisher counts and see if the same gap opens after 2015.
- Use S1 `Official charity` with Wikipedia's charity list to test whether the charity's size matches the money raised per year.
- Deflate `Raised` with the UK CPI (ONS series D7BT) and redraw the donations chart in 2025 pounds.
- Compare no-show rates before and after the deferral policy changes: find the year London allowed deferrals and split the 1986 to 2019 series there.
- For an Indonesian angle, collect registration counts and finisher counts for Jakarta Marathon or Borobudur Marathon from organiser press releases and draw the same two lines.
