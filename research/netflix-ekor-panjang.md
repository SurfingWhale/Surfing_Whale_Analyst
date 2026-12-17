# Katalog Netflix tidak membuat selera kita makin beragam

- Site folder: `public/work/netflix-ekor-panjang/` · Slug: `katalog-netflix-tidak-membuat-selera-kita-makin-beragam`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/nfx_explore.py` (loads and stacks `movies.csv` and `shows.csv`; its language tagging is not used in the article), `studies/fifty-articles/nfx_charts.py` (computes the shares and draws `kurva.png`, `seratus-tontonan.png`, `rilisan-baru.png`, `potongan.png`), with `studies/fifty-articles/style.py`
- Note written: 2026-12-17

## The question

The "long tail" idea says that once shelf space is unlimited, demand spreads across many small titles and hits lose their grip. Netflix looks like the ideal test. The study asks how concentrated viewing actually is across the whole reported catalogue, whether that holds for films, series, new and older titles, and whether it is loosening over time.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2025-07-29, Netflix "What We Watched" engagement reports (`movies.csv`, `shows.csv`) | Four half-year reports, July to December 2023 through January to June 2025: title, global availability, Netflix release date, hours viewed, runtime, views; about 15,600 to 16,200 titles per report | https://github.com/rfordatascience/tidytuesday/tree/main/data/2025/2025-07-29 | TidyTuesday repo CC0 1.0; Netflix publishes the spreadsheets with no reuse licence stated | release 29 Jul 2025 | 2026-12-17: both CSVs downloaded; all shares recomputed and matched |
| S2 | Netflix, "What We Watched: A Netflix Engagement Report" (announcement of the first report) | Inclusion threshold, coverage, rounding, frequency | https://about.netflix.com/en/news/what-we-watched-a-netflix-engagement-report | © Netflix; no reuse terms on the page | 12 Dec 2023, updated 23 May 2024 | 2026-12-17: reachable; 50,000-hour threshold, 99% coverage and twice-yearly schedule found |
| S3 | Chris Anderson, "The Long Tail", Wired 12.10 | The original long-tail argument | https://webarchive.library.unt.edu/eot2008/20090116003244/http://www.wired.com/wired/archive/12.10/tail.html | © Wired | October 2004 | 2026-12-17: found in search as Wired issue 12.10, October 2004 (archived copy); page not opened |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Jan to Jun 2025: 16,182 films and series | 16,182 | S1 | `studies/fifty-articles/nfx_charts.py` | recomputed |
| C2 | Top 1% (161 titles) took 24% of all views | 23.6% | S1 | `studies/fifty-articles/nfx_charts.py` (chart `kurva`) | recomputed |
| C3 | Top 10% took 65%; the top half 95%; the bottom half (about 8,000 titles) 5% | 64.6; 95.0; 5.0 (8,091 titles) | S1 | `studies/fifty-articles/nfx_charts.py` | recomputed |
| C4 | Waffle: 24 of 100 views to the top 1% (161), 41 to the next 9% (1,457), 30 to the next 40% (6,473), 5 to the bottom 50% (8,091) | 23.6, 41.0, 30.4, 5.0 | S1 | `studies/fifty-articles/nfx_charts.py` (chart `seratus-tontonan`) | recomputed |
| C5 | Titles premiering Jan to Jun 2025: 3% of titles, 20% of views; earlier premieres 31% and 30%; no Netflix release date 66% and 49% | 3.1/20.4; 30.7/30.3; 66.2/49.3 | S1 | `studies/fifty-articles/nfx_charts.py` (chart `rilisan-baru`) | recomputed |
| C6 | Most-watched undated titles: The Secret Life of Pets 2, Despicable Me 4, The Secret Life of Pets, The Boss Baby, Minions, Shrek | same order | S1 | computed for this note | recomputed |
| C7 | Top 1% and bottom 50% shares over time: 21/5 (Jul to Dec 2023), 22/5 (Jan to Jun 2024), 23/5 (Jul to Dec 2024), 24/5 (Jan to Jun 2025) | 21.4/4.9; 22.5/4.9; 22.7/4.8; 23.6/5.0 | S1 | `studies/fifty-articles/nfx_charts.py` (chart `potongan`) | recomputed |
| C8 | Jan to Jun 2025 by group: films 25/4, series 22/6, with Netflix date 23/6, without 21/6 | 24.8/4.1; 21.6/6.4; 23.4/5.8; 21.1/5.6 | S1 | `studies/fifty-articles/nfx_charts.py` | recomputed |
| C9 | Reports list every title watched more than 50,000 hours, together about 99% of all viewing; published twice a year since 2023 | as stated | S2 | none | checked at source |
| C10 | Views = hours viewed / runtime; values rounded to the nearest 100,000, so the smallest title shows 100,000 views | minimum views 100,000 in every report | S1, S2 | computed for this note | checked at source |
| C11 | Percentiles use titles with a views figure, about 15,600 to 16,200 per report | 15,563 to 16,182 | S1 | `studies/fifty-articles/nfx_charts.py` | recomputed |
| C12 | Chris Anderson's long-tail theory, Wired, 2004 | October 2004 | S3 | none | checked at source |
| C13 | A near-unlimited catalogue does not make viewing more diverse; it keeps piling onto a few titles, and slightly more so each year | argument | C2, C7, C8 | none | interpretation |
| C14 | Undated titles are mostly licensed from other studios; their pull comes from box-office hits rewatched, likely by children | argument; the report has no original/licensed flag | C5, C6 | none | interpretation |

There are no unverified claims in this study.

Note: S2 says Netflix rounds hours viewed to 100,000. The views column in S1 is also in steps of 100,000 (minimum 100,000), which matches the article's wording.

## How the data was cleaned

1. Stack `shows.csv` (kind = show) and `movies.csv` (kind = movie). Each season of a series is one row, as in Netflix's report.
2. Drop rows with no `views` (a handful per report).
3. Parse `release_date`; a missing date means the title did not premiere on Netflix (used as a proxy for licensed titles).
4. Concentration: sort views descending; top 1% = first `n // 100` titles; bottom 50% = titles from `n // 2` on; shares of the group's total views.
5. New releases: premiere on or after 1 January 2025 within the Jan to Jun 2025 report.
6. The language tagging in `nfx_explore.py` (based on the script after "//" in the title) is not used in the article.

## Caveats

- Titles under 50,000 hours are left out, so the true tail is a little longer (about 1% of viewing).
- Global totals only; Indonesia can look different.
- No original vs licensed flag; "no Netflix release date" is a proxy.
- The data shows where viewing goes, not why; recommendation, promotion and habit cannot be separated.
- Views are hours divided by runtime, so long series seasons and short films are made comparable only roughly.
- Four half-year reports are a short window for a "trend" of 21% to 24%.

## Open questions

- Compute a Gini coefficient per report and test whether the 2023 to 2025 rise is larger than what the 100,000 rounding alone can produce.
- Use `available_globally` to split titles available everywhere from regional ones and compare their concentration.
- Follow series that appear in several reports and compare views for later seasons, to see whether the head is made of returning hits.
- Use the language tag from `nfx_explore.py` to check whether non-English titles (Korean, Spanish) sit in the head or the tail.
- Compare with a second platform's public charts (for example the weekly Netflix Top 10 by country for Indonesia) to see whether local viewing is even more concentrated.
