# Perang sepatu lari: kenapa Hoka dan On ada di kaki semua pelari

- Site folder: `public/work/running-shoes/` · Slug: `perang-sepatu-lari-kenapa-hoka-dan-on-ada-di-kaki-semua-pelari`
- Article text read for this note: the Indonesian draft in `app/lib/projectDrafts.ts` and the hand-written English version in `app/lib/projectArguments/en/catalog.ts` ("The running shoe war: why Hoka and On are on every runner's feet"), both on `main` @ ba94890. The two versions carry the same numbers. The published text lives in the site database and may have been edited since.
- Scripts: `studies/catalog-five-studies/shoes.py` (all five charts; every input figure is typed in), output kept in `studies/catalog-five-studies/shoes-figures.json`
- Note written: 2026-12-17

## The question

People see thick Hoka soles and hollow On soles everywhere and say the new brands won on better shoes. The study asks whether the companies' own annual results show something else: did Nike lose ground mainly through its own choice to move sales away from partner stores, leaving shelf space that Hoka and On filled?

## Data and sources

All inputs are typed into the script by hand from company results releases. No aggregator site is used.

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | NIKE, Inc., FY2020 results, Exhibit 99.1 to Form 8-K | FY2020 and FY2019: revenues, NIKE Direct, wholesale, Converse, gross margin, inventories | https://www.sec.gov/Archives/edgar/data/320187/000032018720000033/q4fy20exhibit991er.htm | US public company filing (SEC EDGAR, free to read) | year to 31 May 2020 | 2026-12-17: reachable, all six figures for both years match |
| S2 | NIKE, Inc., FY2022 results, Exhibit 99.1 | FY2021 comparatives | https://www.sec.gov/Archives/edgar/data/320187/000032018722000029/q4fy22exhibit991er.htm | SEC EDGAR | year to 31 May 2022 | 2026-12-17: reachable, FY2021 figures match |
| S3 | NIKE, Inc., FY2023 results, Exhibit 99.1 | FY2023 and FY2022 | https://www.sec.gov/Archives/edgar/data/320187/000032018723000026/q4fy23exhibit991er.htm | SEC EDGAR | year to 31 May 2023 | 2026-12-17: reachable, all figures match |
| S4 | NIKE, Inc., FY2025 results, Exhibit 99.1 | FY2025 and FY2024, Converse by year | https://sec.gov/Archives/edgar/data/320187/000032018725000034/q4fy25exhibit991er.htm | SEC EDGAR | year to 31 May 2025 | 2026-12-17: reachable; Converse 1,692 and 2,082 read; other FY2025 and FY2024 figures were matched in an earlier working note |
| S5 | NIKE, Inc., "Reports Fiscal 2026 Fourth Quarter and Full Year Results" | FY2026 totals, rounded to US$0.1 billion in the text | https://about.nike.com/en/newsroom/releases/nike-inc-reports-fiscal-2026-fourth-quarter-and-full-year-results | Company press release | 30 Jun 2026 | 2026-12-17: reachable, rounded figures match |
| S6 | Deckers Brands, FY2021 results, Exhibit 99.1 to Form 8-K | FY2021 and FY2020 totals; HOKA FY2021 and growth rate | https://www.sec.gov/Archives/edgar/data/910521/000091052121000014/deckex991pressrelease-q4fy.htm | SEC EDGAR | year to 31 Mar 2021 | 2026-12-17: reachable, matches |
| S7 | Deckers Brands, FY2023 results, Exhibit 99.1 | FY2023 and FY2022 | https://www.sec.gov/Archives/edgar/data/910521/000091052123000014/deckex991pressrelease-3312.htm | SEC EDGAR | year to 31 Mar 2023 | 2026-12-17: reachable, matches |
| S8 | Deckers Brands, FY2025 results, Exhibit 99.1 | FY2025 and FY2024 | https://www.sec.gov/Archives/edgar/data/910521/000091052125000013/deckex991pressrelease-3312.htm | SEC EDGAR | year to 31 Mar 2025 | 2026-12-17: reachable, matches |
| S9 | Deckers Brands, FY2026 results (Business Wire) | FY2026 and FY2025 | https://www.businesswire.com/news/home/20260521892098/en | Press release | 21 May 2026 | 2026-12-17: reachable, matches |
| S10 | On Holding AG, FY2021 results, Exhibit 99.1 to Form 6-K | 2021 and 2020 | https://www.sec.gov/Archives/edgar/data/1858985/000185898522000008/a991pressreleasedatedmarch.htm | SEC EDGAR | year to 31 Dec 2021 | 2026-12-17: reachable, matches |
| S11 | On Holding AG, FY2023 results, Exhibit 99.1 | 2023 and 2022 | https://www.sec.gov/Archives/edgar/data/1858985/000185898524000014/ex991pressreleasedatedmarc.htm | SEC EDGAR | year to 31 Dec 2023 | 2026-12-17: reachable, matches |
| S12 | On Holding AG, FY2025 results (Business Wire) | 2025 and 2024 | https://www.businesswire.com/news/home/20260303925083/en | Press release | 3 Mar 2026 | 2026-12-17: reachable, matches |
| S13 | CNBC, "Nike CEO acknowledges it went too far in direct push" | Donahoe interview with Sara Eisen | https://www.cnbc.com/2024/04/12/nike-ceo-acknowledges-it-went-too-far-in-direct-push.html | News, all rights reserved | 12 Apr 2024 (date from the URL; page says "Friday") | 2026-12-17: reachable, quote matches |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | Hoka sales rose from US$352.6 million (FY2020) to US$2.59 billion (FY2026) | 352.6 and 2,587 | S6, S9 | typed into `studies/catalog-five-studies/shoes.py` | checked at source |
| C2 | On sales rose from CHF 425.3 million (2020) to CHF 3.01 billion (2025) | 425.3 and 3,014.0 | S10, S12 | typed into `studies/catalog-five-studies/shoes.py` | checked at source |
| C3 | Nike sales rose from US$37.4 billion to a peak of US$51.4 billion (FY2024), then fell to US$46.4 billion (FY2026) | 37,403; 51,362; 46,398 | S1, S4, S5 | typed into `studies/catalog-five-studies/shoes.py` | checked at source |
| C4 | Sales index (FY2020 = 100): Hoka 734 (FY2026), On 709 (2025), Nike 137 (FY2024) and 124 (FY2026) | 733.7, 708.7, 137.3, 124.0 | C1 to C3 | `studies/catalog-five-studies/shoes.py` | recomputed |
| C5 | Hoka and On grew "about sevenfold" in five to six years; Nike "by about a quarter" | 7.3x, 7.1x; Nike +24% | C1 to C3 | `studies/catalog-five-studies/shoes.py` | recomputed |
| C6 | Adding US$2 billion is sevenfold for Hoka but only about 4% for Nike | 3.9% to 4.3% depending on the Nike base year | C1, C3 | text only | recomputed |
| C7 | Nike is still about 18 times bigger than Hoka | 17.9 (FY2026) | C1, C3 | text only | recomputed |
| C8 | From FY2024 to FY2026 Nike's sales fell by US$4.96 billion, almost twice Hoka's whole FY2026 sales | 4,964; 1.92x | C1, C3 | `studies/catalog-five-studies/shoes.py` (lost) | recomputed |
| C9 | Hoka added US$0.78 billion from FY2024 to FY2026 | 2,587 − 1,807 = 780 | S8, S9 | `studies/catalog-five-studies/shoes.py` | recomputed |
| C10 | Converse fell from US$2.08 billion to US$1.17 billion (FY2024 to FY2026) | 2,082 (S4); FY2026 is "$1.2 billion, down 31%" in S5, which from 1,692 gives about 1,167 | S4, S5 | text only | checked at source |
| C11 | Company reports do not split running shoes from lifestyle shoes, so running-shoe market share cannot be worked out | none of the releases read gives a running-only line | S1 to S12 | none | interpretation |
| C12 | Scatter ranges: On margin 56 to 63%, growth 30 to 70%; Deckers margin 50 to 58%, growth 5 to 24%; Nike margin 43 to 46%, growth −10 to 19% | On growth 29.4 to 70.4; Deckers 5.6 to 23.8; Nike −9.8 to 19.1 | S1 to S12 | `studies/catalog-five-studies/shoes.py` (scatter) | recomputed |
| C13 | Gross margin: On 62.8% (2025), Deckers 57.7% (FY2026), Nike 42.9% (FY2026) | as stated | S12, S9, S5 | typed into `studies/catalog-five-studies/shoes.py` | checked at source |
| C14 | From every 1,000 rupiah of sales On keeps about 628, Nike about 429 | arithmetic on C13 | C13 | text only | recomputed |
| C15 | Deckers does not report a Hoka-only margin; the 57.7% includes UGG | releases give gross margin for the company only | S8, S9 | none | checked at source |
| C16 | Comfortable runners rarely haggle and recommend shoes to their club | the article itself calls this a reading | none | none | interpretation |
| C17 | Nike direct share rose from 31.6% (FY2019) to 43.7% (FY2023) and fell to 39.2% (FY2026); heading says "to 44%" | 31.6, 43.7 (FY2024 43.7 too), 39.2 | S1 to S5 | `studies/catalog-five-studies/shoes.py` (dtc) | recomputed |
| C18 | Deckers direct share 35 to 43%, 41% in FY2026; On 36 to 42%, 42% in 2025 | Deckers 34.6 to 43.3, 41.4; On 36.4 to 41.8 | S6 to S12 | `studies/catalog-five-studies/shoes.py` (dtc) | recomputed |
| C19 | Donahoe, April 2024: "We had over-rotated away from wholesale a little more than we intended." | full sentence starts "We recognize that in our movement toward digital, ..." | S13 | text only | checked at source |
| C20 | Shelves Nike left were filled by other brands, Hoka and On among them | no shelf or sell-through data in the sources | none | none | interpretation |
| C21 | Hoka and On "never picked one side", stay near 40% direct and lean on specialist run stores | the 40% part is C18; the run-store part has no source | none | none | interpretation |
| C22 | Inventory days: On 167 (2021), 269 (2022), 137 (2025); Nike 127 (FY2020), 122 (FY2022), about 103 (FY2026); Deckers 120 (FY2022) to 77 (FY2026) | 166.5, 268.5, 136.7; 127.0, 121.8, 103.3; 119.8, 76.8 | S1 to S12 | `studies/catalog-five-studies/shoes.py` (days) | recomputed |
| C23 | Nike's gross margin fell from 46.0% to 43.5% in FY2023, after the stock build-up; "big discounts followed" | 46.0 and 43.5 | S3 | typed into `studies/catalog-five-studies/shoes.py` | checked at source |
| C24 | On's 2022 gross margin fell to 56.0% | 56.0 | S11 | typed into `studies/catalog-five-studies/shoes.py` | checked at source |
| C25 | On brought stock down every year after 2022 without losing growth | inventory days fell each year (179.7, 167.5, 136.7); stock in CHF rose in 2024 (356.5 to 419.2); growth 46.6%, 29.4%, 30.0% | S10 to S12 | `studies/catalog-five-studies/shoes.py` (days) | recomputed |
| C26 | Nike's direct share was already rising from FY2019, when Hoka's FY2020 sales were under 1% of Nike's | 0.94% | C1, C3, C17 | text only | recomputed |
| C27 | Nike's fall was spread out, including at Converse, which does not compete with Hoka | Converse figures are C10; "spread" and "no competition" are readings | S4, S5 | none | interpretation |
| C28 | Summary table: Hoka and On margins are 15 to 20 points above Nike | Deckers 14.8, On 19.9 (latest years) | C13 | text only | recomputed |
| C29 | Fiscal years end 31 May (Nike), 31 Mar (Deckers), 31 Dec (On) | as stated | S1, S6, S10 | none | checked at source |
| C30 | Nike FY2026 direct share uses the rounded US$17.7 billion and US$27.5 billion | as stated | S5 | typed into `studies/catalog-five-studies/shoes.py` | checked at source |

No claim is unverified.

Smaller points found while checking:

- On's 2022 direct sales are typed as 445.1; S11 gives only the 2023 figure and a 50.9% growth rate, which implies about 445.2. The share changes by less than 0.01 points.
- Deckers FY2020 direct sales (736.9) and On 2020 direct share (37.7%) are back-calculated from growth rates in S6 and S10. They match those rates.
- Deckers FY2019 inputs (sales 2,020.4, margin 51.5%, inventory 278.8) were not opened for this note. They feed only the 2020 Deckers point on the scatter and the 2019 inventory-days point, and no number in the text uses them.
- The footnotes list Deckers releases for FY2020, 2022, 2023, 2025 and 2026 and Nike releases for FY2020, 2022, 2023, 2025 and 2026. FY2021 Hoka (571.2) comes from the FY2021 Deckers release, which the footnote does not list.

## How the data was cleaned

1. All figures are typed into dictionaries at the top of the script, by company and fiscal year, in reporting currency (US$ million for Nike and Deckers, CHF million for On).
2. No years are shifted. "2024" means each company's own fiscal year.
3. Index: each series divided by its 2020 value, times 100, for years from 2020.
4. Scatter: year-on-year sales growth against that year's gross margin, for every year that has both.
5. Direct share: Nike = NIKE Direct ÷ (NIKE Direct + NIKE Brand wholesale), so Converse is left out. Deckers = company DTC ÷ company sales. On = DTC ÷ net sales; 2020 typed as 37.7.
6. Inventory days: year-end inventory ÷ (sales × (1 − gross margin)) × 365. This uses the year-end balance, not an average.
7. Lost sales bar: Nike FY2024 − FY2026 = 4,964, set against Hoka FY2026 (2,587) and Hoka's FY2024 to FY2026 gain (780).

## Caveats

- No source here measures running shoes. Nike's and Deckers' totals include lifestyle shoes, apparel and UGG boots.
- Deckers margin and direct share are company-wide, so they stand in for Hoka only roughly.
- Inventory days with year-end stock and a cost-of-sales estimate are a rough guide. A late-year shipping delay or a timing change moves them a lot.
- Comparing companies with different year ends mixes different months: Deckers FY2026 ends March 2026, On's 2025 ends December 2025, Nike FY2026 ends May 2026.
- The shelf argument (C20, C21, C27) is a reading of timing, not something these numbers show. The article says so itself.

## Open questions

- Find a source for US specialty run store share by brand (for example Running Industry Association or Circana summaries) to test the "empty shelf" reading in C20.
- Read the Nike FY2023 10-K section on gross margin to see how much of the 2.5-point drop Nike puts on markdowns versus freight and currency (C23).
- Check whether Deckers gives a HOKA wholesale versus DTC split in its 10-K brand tables, so the direct share stops being company-wide.
- Add Adidas (annual reports, EUR) as a fourth line to see whether the pattern is Nike-only or affects other large brands too.
- Recompute inventory days with average inventory and reported cost of sales from each 10-K or 20-F and see whether the 2022 peaks hold.
