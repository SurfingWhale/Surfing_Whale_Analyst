# Lagu jadul terasa lebih bagus karena yang biasa sudah dilupakan

- Site folder: `public/work/lagu-jadul/` · Slug: `lagu-jadul-terasa-lebih-bagus-karena-yang-biasa-sudah-dilupakan`
- Article text read for this note: the draft dumped from `app/lib/projectDrafts.ts` on `main` @ ba94890 (title, claim, method, facts, blocks, captions, footnotes). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/prep.py` (joins the weekly chart to Spotify features and writes `songs.pkl`), `studies/fifty-articles/jadul_charts.py` (draws `1965.png`, `semua-lagu.png`, `kuburan.png`, `puncak-vs-tengah.png`, `nomor-satu.png`), with `studies/fifty-articles/style.py`. The bomber illustration on the page is built by `studies/fifty-articles/wald2/flat.py` and `studies/fifty-articles/wald2/gen.py` (and the older `studies/fifty-articles/wald/geom.py`, `studies/fifty-articles/wald/ts.py`, `studies/fifty-articles/wald/png.py`); it is a drawing, not data.
- Note written: 2026-12-17

## The question

Many people feel older music was better. The study asks whether that feeling comes from the music or from what time has filtered out: we hear the few old songs that survived decades of selection and compare them with all of today's songs. If the best songs of each decade are about equally alive today and only the ordinary songs differ, survivorship bias explains the feeling.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2021-09-14 "Top 100 Billboard": `billboard.csv` (weekly Hot 100 positions) and `audio_features.csv` (Spotify match per song, incl. `spotify_track_popularity`) | Weekly chart 2 Aug 1958 to 29 May 2021; one Spotify row per matched song | https://github.com/rfordatascience/tidytuesday/tree/main/data/2021/2021-09-14 | TidyTuesday repo CC0 1.0; underlying chart data from Billboard.com and Spotify, no licence stated | September 2021 release | 2026-12-17: both CSVs downloaded again; every number recomputed and matched |
| S2 | data.world, "billboard-hot-100-1958-2017" by Sean Miller (TidyTuesday's upstream) | Original compiled dataset | https://data.world/kcmillersean/billboard-hot-100-1958-2017 | none stated | unknown | 2026-12-17: page loads but says the data.world community was retired on 13 July 2026 and its datasets can no longer be downloaded. The TidyTuesday copy (S1) is now the only reachable copy |
| S3 | Spotify for Developers, Web API reference, Get Track, `popularity` field | Definition of the popularity score | https://developer.spotify.com/business/documentation/web-api/reference/get-track | Spotify developer terms | live page | 2026-12-17: reachable; definition confirmed (see C11) |
| S4 | Bill Casselman, "The Legend of Abraham Wald", AMS Feature Column (June 2016) | History of the Wald bomber story, what is documented and what is embellished | https://www.ams.org/samplings/feature-column/fc-2016-06 | AMS site terms | 2016 | 2026-12-17: reachable |
| S5 | Mangel M., Samaniego F. J., "Abraham Wald's Work on Aircraft Survivability", JASA vol. 79 (1984), doi 10.1080/01621459.1984.10478040; Wald's 1943 Statistical Research Group memos, reprinted by the Center for Naval Analyses | Primary account of Wald's method | (cited through S4; journal page not opened) | journal copyright | 1984; memos 1943 | 2026-12-17: not opened directly; volume and topic confirmed through S4 |
| S6 | Wikimedia Commons, "Survivorship-bias.svg" (Martin Grandjean, McGeddon and others) | Plane outline used for the interactive drawing | named in `studies/fifty-articles/wald2/gen.py` | CC BY-SA 4.0 | as fetched in Dec 2026 | 2026-12-17: not reopened (Commons is blocked from here); licence as recorded in the script |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | 28,122 distinct songs that first entered the Hot 100 between 1959 and 2019 | 28,122 | S1 | `studies/fifty-articles/prep.py`, `studies/fifty-articles/jadul_charts.py` | recomputed |
| C2 | 1965: 706 songs; 29 still often played (4.1%), 181 sometimes (25.6%), 360 near silent (51.0%), 136 not found on Spotify (19.3%) | as listed | S1 | `studies/fifty-articles/jadul_charts.py` (chart `1965`) | recomputed |
| C3 | My Girl, Yesterday, Satisfaction, The Sound of Silence all score about 76 to 79 | 79, 79, 78, 76 | S1 | none | recomputed |
| C4 | I'm Henry VIII, I Am (Herman's Hermits) was number one in 1965 and now scores 26 | peak 1; 26 | S1 | none | recomputed |
| C5 | Share still often played: under 2% (1960), 10% (1980), 17% (2000), 64% (2015) | 1.6, 9.8, 17.4, 64.3 | S1 | `studies/fifty-articles/jadul_charts.py` (chart `kuburan`) | recomputed |
| C6 | 23,471 songs found on Spotify; yearly median rises from about 17 (1959) to about 55 (2010) and 77 (2019) | 23,471; 17, 55, 77 | S1 | `studies/fifty-articles/jadul_charts.py` (chart `semua-lagu`) | recomputed |
| C7 | Top-5 line moves around 75 to 80 from the 1960s to the 2000s | yearly values 1960 to 2009: median 77.4, 10th to 90th percentile 73.2 to 80.2, full range 66.6 to 83.8 | S1 | `studies/fifty-articles/jadul_charts.py` (chart `semua-lagu`) | recomputed |
| C8 | Top-10 average per decade 81, 82, 83, 81, 84 (1960s to 2000s), 98 (2010s); medians 20, 31, 40, 43, 53, 65 | 81.1, 81.5, 83.3, 80.7, 84.1, 97.5; 20, 31, 40, 43, 53, 65 | S1 | `studies/fifty-articles/jadul_charts.py` (chart `puncak-vs-tengah`) | recomputed |
| C9 | Number-one songs still often played: 36%, 42%, 59%, 57%, 79%, 91% by decade; peak 41 to 100: 1%, 2%, 3%, 7%, 16%, 52% | 36.5, 42.1, 59.4, 56.6, 78.7, 91.4; 0.7, 2.1, 2.7, 6.8, 15.9, 52.3 | S1 | `studies/fifty-articles/jadul_charts.py` (chart `nomor-satu`) | recomputed |
| C10 | 203 number-one songs in the 1960s; 0.7% for songs peaking 41 to 100 | 203; 0.7 | S1 | `studies/fifty-articles/jadul_charts.py` | recomputed |
| C11 | Spotify popularity is 0 to 100 and is mainly based on total plays and how recent they are | "based, in the most part, on the total number of plays ... and how recent those plays are" | S3 | none | checked at source |
| C12 | The scores were taken around 2021 | not stated in S1 | S1, S2 | none | unverified |
| C13 | Sensitivity: with a cut-off of 50, 68 of 706 songs from 1965 survive; with 70, 8 | 68; 8 | S1 | not in a script; recomputed for this note | recomputed |
| C14 | Billboard Hot 100 published weekly since 1958 | first week in data 2 Aug 1958 | S1 | none | checked at source |
| C15 | Wald worked in the Statistical Research Group at Columbia; read the surviving planes in reverse; footnote says parts of the story are embellished | SRG membership confirmed; S4 says the best parts of the popular story have little evidence | S4, S5 | none | checked at source |
| C16 | Wald's memo is reprinted by the Center for Naval Analyses, 1980; Mangel and Samaniego in JASA vol. 79 (1984) | S4: eight papers published under Wald's name in July 1980, memoranda issued by the CNA Document Center in 1981; JASA vol. 79 | S4 | none | checked at source |
| C17 | Every era has a similar number of great songs; the past only threw away more ordinary ones | argument | C7, C8 | none | interpretation |
| C18 | Success helps survival but does not guarantee it; time still filters more than half of number ones | argument | C9 | none | interpretation |
| C19 | In twenty years people will miss 2010s songs and forget most ordinary ones | prediction | C5 | none | interpretation |

Unverified claims:

- C12: Neither the TidyTuesday readme nor the data dictionary says when `spotify_track_popularity` was pulled. The chart data runs to May 2021 and the release is September 2021, so "around 2021" is plausible, but the date is not stated. The upstream page (S2) can no longer be read, so it cannot be confirmed there.

Other notes:

- C7: "around 75 to 80" fits most years (78% of yearly values 1960 to 2009 fall between 74.5 and 80.5), but single years go as low as 66.6.
- C16: Casselman dates the CNA publication of Wald's memoranda to 1981 and a set of eight papers to July 1980; the article's "1980" matches the second. Close enough, but worth a precise citation if the footnote is reworked.

## How the data was cleaned

1. `billboard.csv`: parse `week_id` (month/day/year). Per `song_id`: first chart week, best (lowest) `peak_position`, max weeks on chart, first performer and title.
2. Year = year of the first chart week.
3. `audio_features.csv`: drop duplicate `song_id` rows (keep the first), then left-join `spotify_track_popularity`.
4. Keep first-chart years 1959 to 2020 in `prep.py`; `jadul_charts.py` then drops 2020 so the range is 1959 to 2019. 1958 is excluded because the chart starts in August.
5. Categories: popularity 60+ "still often played", 30 to 59 "sometimes", under 30 "near silent", missing "not found on Spotify".
6. Decade = floor(year / 10) x 10. Top-10 per decade and median per decade use only songs found on Spotify; the number-one heatmap uses all songs (missing counts as not still played).

## Caveats

- Spotify popularity measures current listening, not quality. It is pushed by films, ads, TikTok and Spotify's younger audience.
- "Not found" can mean a failed title and artist match, not a missing song.
- A cut-off of 60 is a choice (see C13).
- Whether today's songs will last like 1960s songs can't be answered for decades.
- US chart only; the article's Indonesian 1990s example is not tested.
- The score was read once; a song's popularity moves with its own revivals.
- The upstream data.world page is retired, so the pipeline from Billboard to TidyTuesday can no longer be checked.

## Open questions

- Use `weeks_on_chart` instead of peak: do songs that stayed long survive better than number ones that dropped fast?
- Repeat the decade test with the top 1% of each decade instead of the top 10, since decades have different numbers of songs (more in the 1960s).
- Check the "not found" songs from 1965 by hand for 20 titles to measure how many are match failures.
- Use `spotify_genre` to see whether survival differs by genre within the same decade.
- Look for an Indonesian chart source (for example archived radio top-40 lists from the 1990s) to test the same pattern locally.
