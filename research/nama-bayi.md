# Serial TV tidak menciptakan nama bayi, ia cuma menumpang

- Site folder: `public/work/nama-bayi/` · Slug: `serial-tv-tidak-menciptakan-nama-bayi-ia-cuma-menumpang`
- Article text read for this note: the draft in `app/lib/projectDrafts.ts` on `main` @ ba94890 (no rewrite version exists). The published text lives in the site database and may have been edited since.
- Scripts: `studies/fifty-articles/names_charts.py` (all four charts)
- Note written: 2026-12-17

## The question

When a big series airs, news stories say babies are being named after its characters. The study asks how large that effect is in birth registrations, whether screen names that were rare before release ever become common, and how it compares with slower shifts in naming such as old names returning and parents avoiding common names.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | ONS, baby names in England and Wales 1996–2024, via TidyTuesday | `england_wales_names.csv`: 349,987 rows of year, sex, name, number, rank; names given to fewer than 3 babies are not published | https://github.com/rfordatascience/tidytuesday/tree/main/data/2026/2026-06-16 (original: https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/livebirths/datasets/babynamesinenglandandwalesfrom1996) | ONS data: Open Government Licence v3.0 (ONS standard terms; not restated in the TidyTuesday readme). TidyTuesday repo CC0 | 1996–2024; TidyTuesday week of 16 Jun 2026 | 2026-12-17: TidyTuesday CSV downloaded, matches the script's input |
| S2 | National Records of Scotland, "Babies' First Names 2025" | Scottish ranks and counts 2025 | https://www.nrscotland.gov.uk/publications/babies-first-names-2025/ | Open Government Licence v3.0 (stated on the page) | published 26 May 2026 | 2026-12-17: reachable; Daphne joint 172nd from 476th, Eloise 91st from 124th, Penelope 71st from 81st, linked to Bridgerton. Also in TidyTuesday `scotland_names.csv` (Daphne 6 to 24 babies) |
| S3 | ONS, "Baby names since 1904: how has yours performed?" | Old names returning to the top 100 | https://cy.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/livebirths/articles/babynamessince1904howhasyoursperformed/2016-09-02 | Open Government Licence v3.0 (ONS) | 2 Sep 2016 | 2026-12-17: reachable; "Florence, Elsie, Ivy and Violet have all made somewhat of a comeback into the top 100" |

## Claims and where they come from

Recomputed from the TidyTuesday CSVs on 2026-12-17.

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Scotland 2025: Daphne 476th to 172nd (6 to 24 babies), Eloise 124th to 91st, Penelope 81st to 71st | as stated; counts 6 to 24, 36 to 48, 51 to 58 | S2 | typed in text; counts in TidyTuesday `scotland_names.csv` | checked at source |
| C2 | ONS publishes counts per name since 1996; names used by two babies or fewer are suppressed | minimum `Number` in the file is 3; years 1996–2024 | S1 | n/a | recomputed |
| C3 | Elsa 286 to 537 the year after Frozen, then 190, falling to 70 in 2024 | 286 (2013), 537 (2014), 190 (2015), 70 (2024) | S1 | `studies/fifty-articles/names_charts.py`, chart `naik-turun` | recomputed |
| C4 | Khaleesi from zero to 76 (2017) then 26; Rey zero to 21 then 12 | 76 in 2017, 26 in 2024; Rey 21 (2017), 12 (2024) | S1 | `studies/fifty-articles/names_charts.py`, chart `naik-turun` | recomputed |
| C5 | Maeve 84 (2018) to 1.265 (2024); Arya 42 to a peak of 427 then 265; Daphne 142 to 338 | 84, 1,265; 42 (2010), 427 (2019), 265; 142 (2020), 338 (2024) | S1 | `studies/fifty-articles/names_charts.py`, chart `naik-turun` | recomputed |
| C6 | Ten names under 25 babies before release never pass 200 in the five years after; highest Kylo 189 | 10 names; peaks Khaleesi 68, Sansa 11, Rey 21, Moana 11, Merida 10, Cullen 20, Kylo 189, Wednesday 15, Mirabel 37, Luna 68 | S1 | `studies/fifty-articles/names_charts.py`, chart `sebelum-puncak` | recomputed |
| C7 | Names already in use peak at 280 or more (Arya 280, Maeve 1.114, Daphne 338, Ada 811, Bella 1.042, Otis 842, Elsa 537, Eloise 556, Penelope 1.206) | all match; lowest is Arya 280 | S1 | `studies/fifty-articles/names_charts.py`, chart `sebelum-puncak` | recomputed |
| C8 | About 278 thousand boys and 258 thousand girls in the 2024 data | 277,788 and 257,986 | S1 | not printed by the script | recomputed |
| C9 | Top 20 gainers 2014 to 2024 (Muhammad +2.133 ... Rory +833); only Maeve and Arthur screen-linked | all 20 values match | S1 | `studies/fifty-articles/names_charts.py`, chart `paling-naik` | recomputed |
| C10 | Arthur doubled before Peaky Blinders: 786 (2010) to 1.559 (2013) | 786 and 1,559 | S1 | not printed by the script | recomputed |
| C11 | Ivy rank 1.222 (1996) to 5 (2024); Florence 194 to 6 | `Rank` column: 1222, 5; 194, 6 | S1 | not in the script | recomputed |
| C12 | Florence, Elsie, Ivy and Violet returned to the top 100 (ONS) | as stated | S3 | typed in text | checked at source |
| C13 | Muhammad was the top boys' name in 2024 with 5.721 babies | rank 1, 5,721 | S1 | `studies/fifty-articles/names_charts.py` | recomputed |
| C14 | The three Bridgerton names together added 479 babies 2020 to 2024 in England and Wales, under 0,2% of girls a year | 479; 0.19% of 2024 girls | S1 | not in the script | recomputed |
| C15 | Daphne rose steadily since the late 2000s | 20 (2004), 39 (2010), 62 (2014), 117 (2018), 142 (2020) | S1 | `studies/fifty-articles/names_charts.py`, chart `naik-turun` | recomputed |
| C16 | Top 10 names' share 23% to 10%; top 100 share 71% to 44% (1996 to 2024) | 23.0 to 10.2; 70.5 to 43.9 | S1 | `studies/fifty-articles/names_charts.py`, chart `makin-beragam` | recomputed |
| C17 | "Jumlah nama berbeda yang dipakai setidaknya tiga bayi naik dari 8.671 menjadi 14.298" (distinct names used by 3+ babies) | 8,671 and 14,298 are name-and-sex rows; distinct names are 8,297 and 13,592 | S1 | not printed by the script (row count) | unverified |
| C18 | Release dates: Game of Thrones Apr 2011, Peaky Blinders Sep 2013, Frozen Dec 2013, The Force Awakens Dec 2015, Sex Education Jan 2019, Bridgerton Dec 2020; first full year after UK release used as "release year" | the script's years match these dates | none opened | typed in the script (`L` list) | unverified |
| C19 | Screen names ride a trend already under way rather than create it; fear of common names is the bigger force | reading of C6, C9, C15, C16 | S1 | n/a | interpretation |

Unverified claims:

- C17: the count is of rows in the file, where a name given to both boys and girls appears twice. Counting distinct spellings gives 8,297 (1996) and 13,592 (2024). The direction holds; the wording should say "name and sex combinations" or use the distinct counts.
- C18: footnote [4] cites "distributor and TV announcements" with no links, and none was opened for this note. The years in the script fit the stated months. Some anchor years in the script are not explained in the article: Luna is anchored at 2005, Cullen and Bella at 2009, Moana at 2017, Mirabel at 2022, Wednesday at 2023. From general knowledge (not checked for this note) the Luna Lovegood character first appeared in a 2003 book and a 2007 film, so 2005 may not be the intended anchor; each anchor year should be checked against a dated release source.

## How the data was cleaned

1. Read `data/names/data/england_wales_names.csv`.
2. A name's series is its `Number` by `Year` for one `Sex`, 1996–2024; missing years (suppressed, fewer than 3) are filled with 0 for the line charts and with 1 for the log-scale dumbbell (shown as "≤2").
3. Before/after: count in the year before the anchor year, and the maximum from the anchor year to four years after. Anchor years are typed into the script. A name is "rare" if it had fewer than 25 babies the year before.
4. Top gainers: pivot by sex and name, 2024 minus 2014, top 20. Names linked to a screen show (Maeve, Arthur, Ada) are coloured by hand.
5. Concentration: per year and per sex, sort names by count, take the top 10 and top 100, sum both sexes, divide by all recorded babies that year. Babies with suppressed names are not in the denominator.
6. Scotland figures are from the NRS release and `scotland_names.csv`, not from the chart script.

## Caveats

- No cause can be shown. A rise after a release can come from a celebrity baby, a royal name or a wider trend in the same years.
- The 19 screen names were chosen by hand, not drawn from a list of all screen characters. A different list could behave differently.
- Different spellings count as different names (Muhammad and Mohammed are separate), which understates some names and overstates diversity.
- Suppressed names (fewer than 3 babies) are missing, so "zero before release" means "two or fewer".
- England and Wales only, with a Scottish comparison. Naming habits in Indonesia are not measured.

## Open questions

- Merge spelling variants (for example Muhammad, Mohammed, Mohammad; Isla, Islay) and recompute C9 and C16 to see how much "diversity" is spelling.
- Build the screen list from a source rather than by hand, for example every lead character in the top 20 UK box-office films per year, and repeat C6.
- Use `ni_names.csv` from the same TidyTuesday week to see whether Northern Ireland shows the same Bridgerton bump.
- Test "old names return" directly: for each 2024 top-100 name, check its rank in the ONS top-100 historical table for 1904–1934 (ONS dataset "Top 100 baby names historical data").
- Look at the years after a name peaks: do screen-linked names (Elsa, Khaleesi) fall faster than old names (Florence, Ivy) after their peak?
