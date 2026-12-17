# Tuan rumah Olimpiade menang lewat jumlah atlet, bukan lebih hebat

- Site folder: `public/work/olimpiade-tuan-rumah/` · Slug: `tuan-rumah-olimpiade-menang-lewat-jumlah-atlet-bukan-lebih-hebat`
- Article text read for this note: the Indonesian draft in `app/lib/projectDrafts.ts` and the hand-written English version in `app/lib/projectArguments/en/catalog.ts`, both on `main` @ ba94890. The two versions carry the same numbers. The published text lives in the site database and may have been edited since.
- Scripts: `studies/catalog-five-studies/olympics_analysis.py` (Olympic numbers, the Indonesia figures typed in, and all five charts)
- Note written: 2026-12-17

## The question

Hosts of big games win more medals, and the usual explanation is home crowds and familiar venues. The study asks how much of the host bump comes from simply fielding many more athletes, and whether a host's athletes win more often per start in the events they usually enter. Indonesia's 2018 Asian Games is the opening case.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | TidyTuesday 2021-07-27, `olympics.csv` ("120 years of Olympic history", heesoo37 on Kaggle, scraped from sports-reference.com in May 2018) | One row per athlete per event, Athens 1896 to Rio 2016, with team, NOC, games, event, medal | https://github.com/rfordatascience/tidytuesday/tree/main/data/2021/2021-07-27 ; original https://www.kaggle.com/heesoo37/120-years-of-olympic-history-athletes-and-results | TidyTuesday repo CC0 1.0; the Kaggle page shows no licence when fetched; underlying data from sports-reference.com / OlyMADMen | to Rio 2016; repo HEAD b4a59a5 on 2026-12-17 | 2026-12-17: CSV downloaded from raw.githubusercontent.com, recomputed |
| S2 | Wikipedia, "Indonesia at the Asian Games", medals by Games table | Competitors, gold, silver, bronze, total, rank per Games | https://en.wikipedia.org/wiki/Indonesia_at_the_Asian_Games | CC BY-SA 4.0 | stored copy dated 23 Nov 2026 | 2026-12-17: reachable, all four rows match |
| S3 | Wikipedia, "Pencak silat at the 2018 Asian Games" | Events and medal table | https://en.wikipedia.org/wiki/Pencak_silat_at_the_2018_Asian_Games | CC BY-SA 4.0 | stored copy dated 4 Sep 2026 | 2026-12-17: 16 events, Indonesia 14 golds |
| S4 | Jakarta Globe, "Pencak Silat Makes Debut at Asian Games" | Debut on Thursday 23 Aug 2018 | https://jakartaglobe.id/news/pencak-silat-makes-debut-asian-games/ | News, all rights reserved | 24 Aug 2018 | 2026-12-17: reachable, matches |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Indonesia won 31 golds at the 2018 Asian Games and finished fourth; 4 golds in Incheon 2014; 7 in Hangzhou 2022 | as stated | S2 | typed into `studies/catalog-five-studies/olympics_analysis.py` (INA) | checked at source |
| C2 | Athletes: 938 (2018), 186 (2014), 415 (2022); chart also 216 (2010) | as stated | S2 | typed into `studies/catalog-five-studies/olympics_analysis.py` (INA) | checked at source |
| C3 | Five times more athletes than 2014, almost eight times more golds | 5.0x and 7.75x | S2 | text only | recomputed |
| C4 | Medals per 100 athletes: 10.4 (2018) vs 10.8 (2014); table also 12.0 (2010) and 8.7 (2022); totals 26, 20, 98, 36 | 10.45, 10.75, 12.04, 8.67 | S2 | text only | recomputed |
| C5 | The usual explanation is crowd support, no travel, familiar venues | common view, no source | none | none | interpretation |
| C6 | Medals awarded rose from 439 (London 1948) to 973 (Rio 2016), team medals counted once | 439 and 973 | S1 | `studies/catalog-five-studies/olympics_analysis.py` (medals_total) | recomputed |
| C7 | All 16 hosts 1948 to 2016 (excluding the boycotted 1980 and 1984 Games) had a larger medal share at home; median 1.34x | 16 of 16; 1.34 | S1 | `studies/catalog-five-studies/olympics_analysis.py` (median_medal_ratio) | recomputed |
| C8 | Examples: China 2008 10.5% vs 8.0%; Great Britain 2012 6.8% vs 6.0%; Mexico 1968 1.7% vs 0.2% | 10.45/7.97; 6.76/5.95; 1.71/0.18 | S1 | `studies/catalog-five-studies/olympics_analysis.py` | recomputed |
| C9 | Hosts usually get automatic places in many sports without qualifying | general rule, no source in the article | none | none | interpretation |
| C10 | Median rise in athlete share 1.70x, above the 1.34x medal rise; athlete share rose faster than medal share in 13 of 16 hosts | 1.70; 13 | S1 | `studies/catalog-five-studies/olympics_analysis.py` | recomputed |
| C11 | Australia 1956: athletes 3.4x, medals 2.1x; Greece 2004: athletes 3.0x, medals 1.9x; above the line: Mexico 1968, Spain 1992, Italy 1960 | 3.44/2.09; 2.98/1.89; the three named | S1 | `studies/catalog-five-studies/olympics_analysis.py` | recomputed |
| C12 | Medals per athlete fell for 13 of 16 hosts; Mexico 1968 +303%, Spain 1992 +29%, Italy 1960 +1%; Great Britain 1948 −2% to Finland 1952 −43%; Great Britain 2012 −32%; China 2008 −14%; median −14% | as stated | S1 | `studies/catalog-five-studies/olympics_analysis.py` (eff) | recomputed |
| C13 | The extra athletes are those who would not normally qualify, and most do not reach the podium | a reading of C10 and C12 | none | none | interpretation |
| C14 | Same individual events: medals per start median +2%, 9 hosts up and 7 down | 1.02; 9 and 7 | S1 | `studies/catalog-five-studies/olympics_analysis.py` (same_events) | recomputed |
| C15 | Examples per 100 starts: China 2008 21.8 to 24.4; Great Britain 2012 14.9 to 15.1; USA 1996 17.7 to 17.1 | as stated | S1 | `studies/catalog-five-studies/olympics_analysis.py` (same_events) | recomputed |
| C16 | All 16 hosts entered more athletes per event in those events, median +11% | 16 of 16 (lowest 1.02x); 1.11 | S1 | `studies/catalog-five-studies/olympics_analysis.py` (same_events) | recomputed |
| C17 | If crowds changed results, points would sit clearly above the line; they do not | a reading of C14 | none | none | interpretation |
| C18 | Pencak silat was contested for the first time at the 2018 Asian Games | debut 23 Aug 2018 | S4 | text only | checked at source |
| C19 | Pencak silat had 16 golds and Indonesia won 14 | as stated | S3 | text only | checked at source |
| C20 | Almost half of Indonesia's 31 golds came from that one sport; without it, 17 golds | 45%; 17 | S2, S3 | text only | recomputed |
| C21 | Medals per 100 athletes in 2018 stayed around 10, as in 2010 and 2014 | 10.4 vs 12.0 and 10.8 | S2 | text only | recomputed |
| C22 | Hosts sometimes help choose which sports are contested | the article's reading; S4 notes the sport was added for the Games Indonesia hosted, but who chose it is not in the sources read | none | none | interpretation |
| C23 | The data stops at Rio 2016 and does not include Tokyo 2020 or Paris 2024 | last summer Games in S1 is 2016 | S1 | none | recomputed |
| C24 | Mexico 1968 won 9 medals at home | 9 | S1 | `studies/catalog-five-studies/olympics_analysis.py` | recomputed |

No claim is unverified.

Points found while checking:

- The Indonesia figures come from Wikipedia (S2), not from an official OCA or KOI source. The article says this in its method notes.
- In the medal-share chart caption, "18 hosts" includes the two boycotted Games drawn in grey; the analysis uses 16.

## How the data was cleaned

1. Keep `season == "Summer"`.
2. Medals: drop duplicate rows on (year, event, NOC, medal), so a team medal counts once. Medal share = a NOC's medals ÷ all medals that year.
3. Athletes: drop duplicates on (year, athlete id, NOC), so each athlete counts once per Games. Athlete share = a NOC's athletes ÷ all athletes that year.
4. Hosts: a typed-in list of 18 host NOCs from 1948 to 2016. For each, the comparison is the mean share at the two nearest other Summer Games the NOC entered, leaving out 1980, 1984 and any Games it hosted itself.
5. Ratios: medal share ratio, athlete share ratio, and "medals per athlete" = (host medal share ÷ host athlete share) ÷ (base medal share ÷ base athlete share). Medians over the 16 hosts outside 1980 and 1984.
6. Same events: an event is a team event in a year if any NOC's single medal in it is shared by more than one athlete id; those events are dropped. For each host, keep individual events it entered both at home and in the two comparison Games, then compare entrants per event and medal rows per entry.
7. Indonesia Asian Games: four rows typed in from S2.

## Caveats

- Medals per athlete mixes events where hosts add many entrants with events where they add none, so a fall can come from weaker extra entrants even if the core athletes improved (the article says this).
- Event names change between Games, so the "same events" set can miss events that are really the same.
- The two-nearest-Games baseline can sit far from the host year for countries that skipped Games (for example Mexico).
- The Kaggle file stops at 2016 and carries sports-reference.com's historical corrections only up to May 2018.
- Wikipedia competitor counts for Indonesia may differ from the organisers' official entry lists.

## Open questions

- Extend the Olympic file to Tokyo 2020 and Paris 2024 (Olympedia or IOC results) and check whether Japan and France follow the same pattern.
- Compare Indonesia's 2018 results in the sports it also entered in 2014 and 2022, excluding pencak silat and other new sports, to apply the "same events" test to the opening case.
- Check Indonesia's 2018 athlete count against the OCA or INASGOC official entry list.
- Test the boycott Games separately with a baseline that excludes the boycotting countries' rivals, instead of dropping them.
- Look for a per-athlete strength measure (world ranking before the Games) for a few host nations to test the "core athletes improved" reading directly.
