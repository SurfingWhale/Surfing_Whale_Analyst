# Marathons got slower because more of us started running

- Site folder: `public/work/marathon/` · Slug: `marathons-got-slower-because-more-of-us-started-running`
- Article text read for this note: the English draft and the Indonesian argument rewrite ("Maraton makin lambat, dan itu kabar baik bagi olahraga lari"), as held in the site repo on `main` @ ba94890. The published text lives in the site database and may have been edited since.
- Scripts: `studies/five-life-studies/ch_marathon.py` (charts nyc-boom, who-runs-now, age-curve, four-hour-wall, london-ballot), `studies/deep-batch-2/charts.py` (section 4, chart races-and-runners, and the women / over-50 / median-age table), `studies/reading-data/reading_data.py` (New York series for the scrolling chart)
- Note written: 2026-12-17

## The question

As the marathon boom grew, average finishing times got much slower. The study asks whether that means runners got worse, or whether the field changed: more women, older runners, more people running to finish. It also looks at how age relates to speed for ordinary runners, at the bunching of finishes just before round numbers, and at how much demand there is for places in big races.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | data4marathons R package (BYU-Idaho data science), built from the data of Allen, Dechow, Pope and Wu, "Reference-dependent preferences: evidence from marathon runners", Management Science 2017 | `race_info` (one row per race and year, 1970 to 2013: finishers, mean time); `marathon_nyc` (50% random sample of New York finishers per year where gender is recorded, 1999 to 2013 without 2010 and 2012; 239,094 rows); `marathon_2010` (all finishers of 641 races in 2010; 821,303 rows) | https://github.com/byuidatascience/data4marathons | No licence: the package DESCRIPTION still has the template text "What license it uses". Academic data shared for research; cite the paper | last commit 61f0ef2, 12 Jul 2021 | 2026-12-17: cloned, files present, numbers recomputed (see table) |
| S2 | Original data page of the paper (George Wu, Chicago Booth) | Full sample of 9.8 million finishes, split-time sample, Stata code | http://faculty.chicagobooth.edu/george.wu/research/marathon/data.htm | No terms stated on the page | page says 2016/2017 | 2026-12-17: page reachable (fetched copy), data files not downloaded |
| S3 | London Marathon Events, "New ballot world record for 2026 TCS London Marathon" | 1,133,813 applications for 2026; 840,318 for 2025 | https://www.londonmarathonevents.co.uk/london-marathon/article/new-ballot-world-record-2026-tcs-london-marathon | Press release, all rights reserved | May 2025 | 2026-12-17: reachable, both figures match |
| S4 | London Marathon Events, "Record 1.33 million people apply for 2027 TCS London Marathon" | 1,338,544 applications for 2027; 59,830 finishers in 2026 | https://www.londonmarathonevents.co.uk/london-marathon/article/record-133-million-people-apply-2027-tcs-london-marathon | Press release, all rights reserved | May 2026 (no date on page) | 2026-12-17: reachable, both figures match |
| S5 | Dawn, "London Marathon draws record 1.33m entries" (wire story) | Same 1,338,544 and 59,830 | https://www.dawn.com/news/1997865 | News article | 6 May 2026 | 2026-12-17: reachable, figures match; credited to Reuters, not AFP |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | New York finishers 1980 and 2013 ("12,507 ... 50,062", "four times bigger") | 12,507 → 50,062 (x4.0) | S1 race_info | `studies/five-life-studies/ch_marathon.py` (nyc-boom) | recomputed |
| C2 | New York average time 1980 and 2013, "43 minutes slower" | 225.97 → 268.99 min (3:46 → 4:29), +43.0 min | S1 race_info | `studies/five-life-studies/ch_marathon.py` (nyc-boom) | recomputed |
| C3 | The 2012 New York race was cancelled (Hurricane Sandy); no 2012 row | no 2012 row in race_info | S1 | `studies/five-life-studies/ch_marathon.py` | recomputed |
| C4 | 1999 and 2013 are "the two years with the fullest runner records" (15,828 and 25,031 runners) | 15,828 and 25,031 rows | S1 marathon_nyc | `studies/five-life-studies/ch_marathon.py` (who-runs-now) | unverified |
| C5 | Share of women 1999 → 2013 | 28.9% → 39.0% | S1 marathon_nyc | `studies/deep-batch-2/charts.py` (section 4 table) | recomputed |
| C6 | Median runner age 1999 → 2013 | 38 → 40 | S1 marathon_nyc | `studies/deep-batch-2/charts.py` | recomputed |
| C7 | Runners aged 50+ 1999 → 2013 (rewrite only) | 18.3% → 20.5% | S1 marathon_nyc | `studies/deep-batch-2/charts.py` | recomputed |
| C8 | New York sample mean 1999 → 2013, "5.6 minutes slower" | 263.4 → 269.0 min, +5.6 | S1 marathon_nyc | `studies/five-life-studies/ch_marathon.py` | recomputed |
| C9 | 2013 reweighted to the 1999 mix of gender x five age bands | 265.1 min | S1 marathon_nyc | `studies/five-life-studies/ch_marathon.py` | recomputed |
| C10 | Split: 3.9 min from who runs, 1.7 min from slower runners within groups, "roughly 70%" from mix | 3.87 / 1.72 min, 69% | S1 marathon_nyc | `studies/five-life-studies/ch_marathon.py` (who-runs-now) | recomputed |
| C11 | 2013 median time, women and men in the New York sample (rewrite only) | 4:38 and 4:11 (277.8 and 251.4 min) | S1 marathon_nyc | none (no script prints it; recomputed for this note) | recomputed |
| C12 | 2010 file: "462,463 finishes from 399 races ... each with an age and a gender"; "30.7% women" | see note | S1 marathon_2010 | `studies/five-life-studies/ch_marathon.py` (age-curve filter) | unverified |
| C13 | Median finish flat from 25 to 45: men about 4:07 to 4:12, women about 4:39 to 4:42 | men 245.8 to 252.7 min (4:06 to 4:13), women 278.2 to 283.1 (4:38 to 4:43) | S1 marathon_2010 | `studies/five-life-studies/ch_marathon.py` (age-curve) | recomputed |
| C14 | Times climb clearly after 50 | men median 255, 267, 281 min at 50, 55, 60 | S1 marathon_2010 | `studies/five-life-studies/ch_marathon.py` (age-curve) | recomputed |
| C15 | Fastest 10% peak at about 25 for men, 33 for women | 25 and 33 | S1 marathon_2010 | `studies/five-life-studies/ch_marathon.py` (age-curve) | recomputed |
| C16 | Finishers in the five minutes before / after 4:00 | 22,138 / 15,896 (article) | S1 marathon_2010 | `studies/five-life-studies/ch_marathon.py` (four-hour-wall) | unverified |
| C17 | Bunching ratios: 1.39x at 4:00, 1.34x at 5:00, 1.13x at 3:00 | 1.39, 1.34, 1.13 | S1 marathon_2010 | not printed by the script; recomputed for this note with the script's filter | recomputed |
| C18 | London ballot applications: 840,318 (2025 race), 1,133,813 (2026), 1,338,544 (2027) | as stated | S3, S4, S5 | typed into `studies/five-life-studies/ch_marathon.py` (london-ballot) | checked at source |
| C19 | 2026 London race had 59,830 finishers, a record | 59,830 | S4, S5 | text only | checked at source |
| C20 | The London figures for 2027 "as reported by AFP" | Dawn credits Reuters | S5 | text only | unverified |
| C21 | Races in the file 2000 → 2013; median race size | 192 → 775 races; median 329.5 (2000), 195 (2013), 180 to 250 in 2001 to 2013 | S1 race_info | `studies/deep-batch-2/charts.py` (races-and-runners) | recomputed |
| C22 | 627 of 775 races in 2013 (81%) had fewer than 1,000 finishers; New York equals more than 250 median races | 627, 80.9%; 50,062 / 195 = 257 | S1 race_info | none (recomputed for this note) | recomputed |
| C23 | New York average "rose most sharply in 2003 to 2005, then eased" | see note | S1 race_info | `studies/five-life-studies/ch_marathon.py` | unverified |
| C24 | Results cover 1970 to 2013 and are mostly American | race_info 1970 to 2013; 79% of 2010 filtered rows are US | S1 | none | recomputed |
| C25 | The slowdown is mostly about who runs, not runners getting worse | reading of C8 to C10 | S1 | none | interpretation |
| C26 | The remaining 1.7 minutes fits more people "running to finish rather than to race" | the article flags this as its own reading | none | none | interpretation |
| C27 | The four-hour wall is a reference-point effect (round number as goal), as in the source paper | reading of C16, C17; the paper's thesis | S2 | none | interpretation |
| C28 | Slower averages are what success looks like for a sport; demand exceeds capacity is "the business model of modern running" | argument | none | none | interpretation |

Unverified claims:

- C4: In the New York sample every year is a 50% sample of that year's finishers. 1999 and 2013 are the first and last years of the file, not the years with the fullest records. 2013 has the most rows; 1999 (15,828) has fewer rows than every year from 2003 on. The comparison itself is fine; the reason given for picking the two years is not.
- C12: With the script's filter (chip time 120 to 600 min, age 18 to 75) the 2010 file has 460,196 rows in 399 races, not 462,463. No simple age filter gave 462,463 (age 16 to 80 gives 462,613). Also, 78,602 of those 460,196 rows have no gender, so "each with an age and a gender" is wrong: about 381,600 have both. The "30.7% women" is women over all rows including those without gender; among rows with a gender it is 37.0%.
- C16: With the script's filter the counts are 22,105 (235 to 239 min) and 15,858 (240 to 244 min). The ratio still rounds to 1.39. The article's counts are 33 and 38 higher, so the first run likely used a slightly different filter. Rerun `ch_marathon.py` and print the counts to settle it.
- C20: The 2027 ballot and 59,830 figures are on the organiser's own page (S4) and in the Dawn wire story, which credits Reuters. No AFP version was found. The numbers are right; the credit should say the organiser or Reuters.
- C23: The biggest year-on-year rises in the New York mean since 1976 are 1984 (+33.4 min), 1978 (+20.7) and 1993 (+13.8). Around 2003 the mean jumped once (269.0 in 2002 to 276.8 in 2003), stayed near 277 to 2005, then fell back to 267.1 in 2006. So the 2003 to 2005 period is a plateau after one jump, not the sharpest rise. A hot race day is one possible cause for single-year jumps; the data has no weather.

## How the data was cleaned

- `race_info`: whitespace in race names collapsed; New York rows from 1976 on, sorted by year. 2012 has no row. For races-and-runners, rows from 2000 to 2013, counted and the median of `finishers` taken per year.
- `marathon_nyc`: ages cut into five bands (under 30, 30-39, 40-49, 50-59, 60+). The 1999 share of each gender x band cell is used as weights on the 2013 cell means of `chiptime` (minutes). Mean of 1999, mean of 2013 and the reweighted 2013 give the three bars.
- `marathon_2010`: rows kept when 120 < chiptime < 600 and 18 <= age <= 75 (460,196 rows). For the age curve, ages with at least 200 runners of that gender only; median and 10th percentile per age. For the four-hour wall, chip time floored to whole minutes and counted per minute from 150 to 390; this count includes rows without gender.
- London ballot numbers are typed into the script by hand.

## Caveats

- Finishers only: runners who started and did not finish are missing, so a hot day can make a race look faster than its field was.
- The age curve is a cross-section of different people in one year, not the same runners ageing. Older marathon runners are a selected, fitter group.
- The race table is the set of races the researchers collected, and its coverage grows over time, so the count of races is not a count of all marathons.
- The decomposition uses only gender and five age bands. Anything else that changed in the field (experience, charity entrants, weather on the day) sits in the "within group" 1.7 minutes.
- Data stops in 2013 and is mostly US and European. Nothing here is about Indonesian races.

## Open questions

- Rerun the decomposition for every pair of years in `marathon_nyc` (1999 against each later year) to see whether the 70% share holds or depends on the 2013 end point.
- Add finer age bands (five-year bands) and see whether the mix share grows: coarse bands can hide composition inside a band.
- Use race-day weather (NOAA daily maximum for Central Park) against the New York `mean_time` per year to test whether 1984 and 2003 were hot-day years.
- Check the four-hour bunching by gender and by age band in `marathon_2010`, and against the median time of each race, to see whether the wall is strongest for runners whose expected time is near 4:00.
- Find public runner-level results for a large Indonesian race (for example Jakarta or Borobudur marathon result pages) to repeat the age curve and the round-number test.
