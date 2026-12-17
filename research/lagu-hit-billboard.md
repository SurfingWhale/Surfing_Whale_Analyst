# Lagu hit tidak dipendekkan TikTok, pembukanya yang hilang duluan

- Site folder: `public/work/lagu-hit-billboard/` · Slug: `lagu-hit-tidak-dipendekkan-tiktok-pembukanya-yang-hilang-duluan`
- Article text read for this note: the draft dumped from the site repo (title, claim, method, facts, blocks, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/bb_charts.py` (computes every number and draws `durasi.png`, `pembuka.png`, `fade-out.png`, `patahan.png`), with `studies/fifty-articles/style.py`. (`studies/fifty-articles/prep.py` belongs to a different study, lagu jadul, and is not used here.)
- Note written: 2026-12-17

## The question

A common story says TikTok made hit songs shorter. The study asks when number-one songs actually started getting shorter, which parts of a song shrank first (the intro, the fade-out, the whole length), and whether the drop around 2019 starts the change or comes late in it.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2025-08-26, Billboard Hot 100 Number Ones Database by Chris Dalla Riva (`billboard.csv`) | Every Hot 100 number one, 4 Aug 1958 to 11 Jan 2025 (1,177 songs), with over 100 hand-coded fields including `length_sec`, `intro_length_sec`, `fade_out` | https://github.com/rfordatascience/tidytuesday/tree/main/data/2025/2025-08-26 | TidyTuesday repo CC0 1.0; the original is a public Google Sheet by the author with no licence stated | release 26 Aug 2025 | 2026-12-17: raw CSV downloaded, 1,177 rows (1,176 through 2024); every figure recomputed and matched |
| S2 | Spotify for Artists, "How your streams are counted" | The 30-second rule for a stream | https://support.spotify.com/ie/artists/article/how-your-streams-are-counted/ | © Spotify | page as read in 2026 | 2026-12-17: the Irish-English copy loads and says "Counted when a listener plays your song for at least 30 seconds"; the US copy returned an error page |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 1,176 number-one songs, 1958 to 2024 (one January 2025 song dropped) | 1,176 (1,177 in the file) | S1 | `studies/fifty-articles/bb_charts.py` | recomputed |
| C2 | Dalla Riva listened to every Hot 100 number one from August 1958 to January 2025 and coded length, intro and fade-out | 4 Aug 1958 to 11 Jan 2025 | S1 readme | none | checked at source |
| C3 | Five-year median length: 2:34 around 1958 to 1960, peak 4:17 around 1995, 3:20 around 2022 | 2:34 (1958 window); peak 1995 at 4:17; 3:20 (2022) | S1 | `studies/fifty-articles/bb_charts.py` (chart `durasi`) | recomputed |
| C4 | Median intro by period: 1958 to 64 8 s, 1965 to 74 10, 1975 to 84 17, 1985 to 94 20, 1995 to 04 20, 2005 to 13 14, 2014 to 18 10, 2019 to 24 12 | as listed | S1 | `studies/fifty-articles/bb_charts.py` (chart `pembuka`) | recomputed |
| C5 | Intros over 30 seconds: 23% (1985 to 94), 22% (1995 to 04), about 5 to 6% after 2005 | 22.8; 22.2; 5.0, 6.1, 5.2 | S1 | `studies/fifty-articles/bb_charts.py` | recomputed |
| C6 | Median length 4:03 (1995 to 2004) to 3:50 (2005 to 2013), about 5%; median intro fell 30% | 4:03, 3:50, 5.3%; 20 to 14 s, 30% | S1 | `studies/fifty-articles/bb_charts.py` | recomputed |
| C7 | Fade-out share: 54, 71, 73, 59, 54, 15, 16, 17% across the eight periods | 54.4, 70.9, 72.8, 59.5, 53.8, 14.9, 16.3, 16.7 | S1 | `studies/fifty-articles/bb_charts.py` (chart `fade-out`) | recomputed |
| C8 | 2014 to 2018: 49 songs, 6% under 3 minutes, median 3:43; 2019 to 2024: 96 songs, 29%, median 3:18 | 49, 6.1%, 3:43; 96, 29.2%, 3:18 | S1 | `studies/fifty-articles/bb_charts.py` (chart `patahan`) | recomputed |
| C9 | MONTERO, Lovin On Me and Mood run about 2 minutes 20 seconds | 2:17, 2:18, 2:20 | S1 | computed for this note | recomputed |
| C10 | All Too Well (10 Minute Version), 2021, runs 10:13 | 613 s | S1 | `studies/fifty-articles/bb_charts.py` | recomputed |
| C11 | About 8 to 20 number ones a year after 2015 | 8 to 20 | S1 | computed for this note | recomputed |
| C12 | Intro defined as time before the first verse or chorus; repeating hooks count as intro | definition | S1 data dictionary | none | checked at source |
| C13 | Spotify counts a stream after at least 30 seconds of play | 30 s | S2 | none | checked at source |
| C14 | Number ones have been getting shorter since the mid-1990s; the 2019 break is real but is the last chapter, not the start | argument | C3, C4, C7, C8 | none | interpretation |
| C15 | The 30-second rule is a plausible economic reason for shorter intros; the data cannot prove it | argument | C5, C13 | none | interpretation |
| C16 | The timing of the 2019 break fits the rise of short video; TikTok may have sped up an old trend rather than started it | argument; timing only | C8 | none | interpretation |

There are no unverified claims in this study.

## How the data was cleaned

1. Year from `date`; keep songs dated 2024 or earlier (drops the one January 2025 song).
2. Rolling median: for each year, the median `length_sec` of all number ones from two years before to two years after (a five-year window by year, not by song).
3. Periods: 1958 to 64, 1965 to 74, 1975 to 84, 1985 to 94, 1995 to 2004, 2005 to 13, 2014 to 18, 2019 to 24. The last two are split to test the 2019 break.
4. Intro bands: 5 s or less, 6 to 15, 16 to 30, over 30 (`pd.cut` on `intro_length_sec`).
5. Fade-out share = mean of the 0/1 `fade_out` field per period.
6. In the scatter chart, lengths above 6.6 minutes are drawn at the top edge (only All Too Well); small random horizontal jitter is for display only.

## Caveats

- US number ones only, a small and unusual slice of popular music; not all hits, not Indonesian charts.
- Few songs per year after 2015 (8 to 20), so single songs move yearly figures.
- The data cannot separate TikTok, streaming payout rules, Billboard's chart method changes (streaming counted from 2012 onward) or producer taste; only timing is visible.
- Length, intro and fade-out were coded by one listener; where an intro ends is a judgement call.
- Number ones are counted once each regardless of weeks at the top.

## Open questions

- Weight each song by `weeks_at_number_one` and redraw the five-year median to see whether long-running hits change the picture.
- Use `vocal_introduction` and `free_time_vocal_introduction` to test whether songs that open with the voice drive the post-2005 intro drop.
- Mark Billboard's methodology changes (digital sales 2005, streaming 2012, YouTube 2013) on the fade-out and intro charts and check which period break lines up best.
- Compare `length_sec` with `bpm` and `song_structure` after 2019: are shorter songs dropping a second chorus or a bridge?
- Repeat the intro and fade-out measures on a wider chart, such as the full Hot 100 (TidyTuesday 2021-09-14 has every charting song, with Spotify duration from `audio_features.csv`).
