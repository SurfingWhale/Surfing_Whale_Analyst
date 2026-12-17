# What a million rupiah from 2000 buys today

- Site folder: `public/work/purchasing-power/` · Slug: `what-a-million-rupiah-from-2000-buys-today`
- Article text read for this note: the English draft in `app/lib/projectDrafts.ts` and the Indonesian rewrite in `app/lib/projectArguments` on `main` @ ba94890 (dumped as plain text). The published text lives in the site database and may have been edited since.
- Scripts: `studies/titanic/charts.py` (charts `rp1-million-since-2000`, `asean-kept`, `inflation-yearly`), `studies/titanic/numbers2.py` (buying power kept and average rates), `studies/deep-batch-1/charts.py` (chart `envelopes-by-year`, rewrite only). The "years to lose half" figures are read off the envelopes chart; no script prints them.
- Note written: 2026-12-17

## The question

A million rupiah kept as cash since 2000 buys about a quarter of what it did. The study asks when most of that loss happened, and whether Indonesia still loses buying power faster than its neighbours. The rewrite adds why slow inflation is easy to ignore.

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | World Bank WDI consumer price index FP.CPI.TOTL (2010 = 100, annual average), via the datahub.io `cpi` dataset on GitHub | CPI by country and year, 1960 to 2025 | https://github.com/datasets/cpi | data CC BY 4.0 (World Bank); processing code GPL-3.0. Version 3 changed the data licence label from PDDL to CC BY 4.0 | v3.0.0; World Bank source dated 11 November 2026; the article says downloaded 12 December 2026 | 2026-12-17: downloaded again; every number matched |
| S2 | Shafir, Diamond and Tversky (1997), "Money Illusion", Quarterly Journal of Economics 112(2), 341 to 374 | Survey experiments on nominal vs real thinking, including the Ann and Barbara question | https://ideas.repec.org/a/oup/qjecon/v112y1997i2p341-374..html | journal article; RePEc page is a bibliographic record | published 1997 | 2026-12-17: record found; authors, volume and pages match |

## Claims and where they come from

Status: `recomputed` (data downloaded again, number matched), `checked at source` (typed-in figure found at the source), `from script` (computed by the script named; data not downloaded again for this note), `interpretation` (a reading of the evidence, not a number), `unverified` (source not found, not reachable or does not match; see the note under the table).

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | A million rupiah from 2000 is worth 250,025 rupiah of 2000 buying power in 2025 | 250,025 | S1 | `studies/titanic/numbers2.py` | recomputed |
| C2 | Prices rose about four times, an average of 5.70% a year over 25 years | ×4.00; 5.70% | S1 | `studies/titanic/numbers2.py` | recomputed |
| C3 | The million bought about 440 thousand in 2010 and 286 thousand in 2020 | 440,160 and 285,672 | S1 | `studies/titanic/charts.py` (`rp1-million-since-2000`) | recomputed |
| C4 | From 2015 to 2025 prices rose 2.90% a year on average | 2.90% | S1 | `studies/titanic/numbers2.py` | recomputed |
| C5 | Inflation 58.5% in 1998 and 20.5% in 1999; 10.5% (2005), 13.1% (2006), 10.2% (2008) | as listed (year-on-year change of the CPI) | S1 | `studies/titanic/charts.py` (`inflation-yearly`) | recomputed |
| C6 | Since 2020 inflation between 1.6% and 4.2% a year, 1.9% in 2025 | 1.9, 1.6, 4.2, 3.7, 2.2, 1.9 (2020 to 2025) | S1 | `studies/titanic/charts.py` (`inflation-yearly`) | recomputed |
| C7 | Peer table: kept in 2025 / prices since 2000 / average 2015 to 2025: Thailand 63.2% / ×1.58 / 1.04%; Malaysia 59.8 / 1.67 / 1.78; Philippines 39.2 / 2.55 / 3.47; Indonesia 25.0 / 4.00 / 2.90; Vietnam 24.5 / 4.08 / 3.09 | all match | S1 | `studies/titanic/numbers2.py`, `studies/titanic/charts.py` (`asean-kept`) | recomputed |
| C8 | Envelopes valued in 2025: from 2005 390,152; from 2010 568,032; from 2015 751,511; from 2020 875,217 | all match | S1 | `studies/deep-batch-1/charts.py` (`envelopes-by-year`) | recomputed |
| C9 | The 2000 envelope lost half in eight years (2008); the 2005 one in 12 years; the 2007 one in 16 years; from 2008 on none had lost half by 2025 (rewrite) | 8 / 12 / 16 years; none from 2008 | S1 | no script prints these; recomputed for this note | recomputed |
| C10 | The 2020 envelope lost about 12.5% in five years; the 2010 one lost more than 40% (rewrite) | 12.5% and 43.2% | S1 | `studies/deep-batch-1/charts.py` | recomputed |
| C11 | Over 2015 to 2025 Indonesia's inflation was lower than the Philippines' and Vietnam's, and the gap with Vietnam is small (2.90 vs 3.09) | as listed | S1 | `studies/titanic/numbers2.py` | recomputed |
| C12 | Most of the damage happened before 2010; the low 25-year score is mostly a legacy of that period | n/a | S1 | n/a | interpretation |
| C13 | Money illusion: people tend to judge money by its nominal number; Shafir, Diamond and Tversky tested it by survey (rewrite) | citation matches (authors, journal, 112(2), 341 to 374) | S2 | none | checked at source |
| C14 | The survey item: Ann gets a 2% raise with no inflation, Barbara a 5% raise with 4% inflation (rewrite) | not checked in the paper's text | S2 | none | unverified |
| C15 | Calm inflation still erodes idle money, and because it is not felt people leave money idle (rewrite) | n/a | S2 | n/a | interpretation |

Unverified claims:

- C14 : only the bibliographic record of the paper (RePEc) was opened. The full text is behind the publisher's paywall and was not read, so the Ann and Barbara numbers were not matched to the paper.

## How the data was cleaned

- Rows kept by country: Indonesia (the envelopes chart selects by `Country Code` IDN), Thailand, Malaysia, Philippines and Vietnam. `charts.py` renames "Viet Nam" to "Vietnam" to match the v3 country names.
- Buying power kept = 1,000,000 × CPI(start year) / CPI(2025). Average rate = (CPI(end) / CPI(start))^(1/years) − 1. Yearly inflation = CPI(t) / CPI(t−1) − 1.
- "Years to lose half" = first year in which the kept ratio falls below 0.5.
- Nothing is typed in by hand.

## Caveats

- Before datahub `cpi` v3.0.0 the file held annual inflation (FP.CPI.TOTL.ZG) labelled as a CPI index. The numbers here only match the v3 index, so anyone rerunning with an older copy of the file will get nonsense. The scripts do not check the version.
- CPI is a national average basket. Food, rent or school fees can move faster than the index.
- Cash under a mattress is a thought experiment. Wages, interest and investments also moved; the study says it is not a verdict on living standards.
- Each country is measured in its own currency, so the peer table compares inflation, not exchange rates.
- 2025 is the latest year and can be revised by the World Bank.

## Open questions

- Add a version check (or a test that 2010 = 100 for Indonesia) to the scripts so an old datahub file cannot be used by mistake.
- Repeat the envelope test with a deposit rate (Bank Indonesia or LPS guarantee rate) to show what money kept in a bank would have kept.
- Split Indonesia's CPI into food and non-food from BPS to see whether the slower decade holds for food prices.
- Compare buying power of the minimum or average wage (BPS) over the same years, so the cash example sits next to income.
