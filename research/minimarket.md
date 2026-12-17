# Indomaret, Alfamart and the konbini: how far is the nearest shop?

- Site folder: `public/work/minimarket/` · Slug: `indomaret-alfamart-and-the-konbini-how-far-is-the-nearest-shop`
- Article text read for this note: the English draft and the Indonesian argument rewrite ("Indomaret di setiap sudut hanyalah kesan kota, dan warung adalah alasannya"), as held in the site repo on `main` @ ba94890. The published text lives in the site database and may have been edited since.
- Scripts: `studies/five-life-studies/ch_others.py` (MINIMARKET block: people-per-store, store-growth, where-we-buy, konbini-year), `studies/deep-batch-3/charts.py` (section 1: urban-only)
- Note written: 2026-12-17

## The question

Indonesians feel there is an Indomaret or Alfamart on every corner. The study asks whether that holds when stores are counted per person against Japan, Korea, Taiwan and Thailand, and, if it does not, what fills the gap (the warung) and why the feeling is so strong (stores cluster in cities).

## Data and sources

| # | Source | What it holds | Link | Licence / terms | Data as of | Opened for this note |
|---|---|---|---|---|---|---|
| S1 | Databoks (Katadata), "Indonesia's minimarket business expanded in 2025, Indomaret having the most stores" | End-2025 stores: Indomaret 23,195 (+513, +2.26%), Alfamart 21,120 (+4.97%), Alfamidi 2,507; based on AMRT data | https://databoks.katadata.co.id/en/trade/statistics/69dc9bfa1e996/indonesias-minimarket-business-expanded-in-2025-indomaret-having-the-most-stores | News/statistics site, all rights reserved; source detail behind paywall | 13 Apr 2026 | 2026-12-17: reachable, figures match |
| S2 | Bisnis.com, "Indomaret vs Alfamart (AMRT) bersaing sengit perluas jangkauan" | Indomaret 21,251 (2022), 22,456 (2023), 23,107 (2024) | https://market.bisnis.com/read/20250626/192/1888163/indomaret-vs-alfamart-amrt-bersaing-sengit-perluas-jangkauan | News, all rights reserved (partly paywalled) | 26 Jun 2025 | 2026-12-17: reachable, figures match |
| S3 | Bisnis.com, "Kondisi terbaru total jumlah gerai Alfamart (AMRT) saat ratusan tutup" | Alfamart 19,087 at end-Dec 2023; 300 to 400 closed in 2024 | https://market.bisnis.com/read/20241216/192/1824569/kondisi-terbaru-total-jumlah-gerai-alfamart-amrt-saat-ratusan-tutup | News, all rights reserved | 16 Dec 2024 | 2026-12-17: reachable, figures match |
| S4 | Japan Franchise Association annual figures, as reported by Jiji Press on nippon.com | 2025: sales ¥12,058.3bn, 56,054 stores, ¥737.9 per customer | https://www.nippon.com/en/news/yjj2026012000898 | News, all rights reserved; JFA publishes the monthly statistics itself | Jan 2026 | 2026-12-17: reachable, figures match; JFA's own end-2024 figure (55,736) not opened |
| S5 | Asia Business Daily (Asia Economy), "'Too many stores': number of convenience stores declines for the first time in 36 years" | Korea 54,852 (end-2024) vs 54,875 (end-2023) | https://view.asiae.co.kr/en/article/2025042116341225841 | News, all rights reserved | 21 Apr 2025 | 2026-12-17: reachable, figures match; the 2024 count is the four chains' internal estimate |
| S6 | Focus Taiwan (CNA), Ministry of Economic Affairs figures | Taiwan 13,706 stores at end-2023, one per 1,703 people | https://focustaiwan.tw/business/202403180011 | News, all rights reserved | 18 Mar 2024 | 2026-12-17: reachable, figures match |
| S7 | Kaohoon International, CP ALL 2025 results | 15,945 7-Eleven stores in Thailand at end-2025 | https://www.kaohooninternational.com/markets/577899 | News, all rights reserved | 26 Feb 2026 | 2026-12-17: reachable, figure matches |
| S8 | Databoks, "Traditional shops main offline stores for Indonesian household essentials" (Snapcart survey) | Shares by store type; 999 respondents, 621 regular offline shoppers; online survey 27 Feb to 2 Mar 2026 | https://databoks.katadata.co.id/en/trade/statistics/6a8e8d16c40d1/traditional-shops-main-offline-stores-for-indonesian-household-essentials | News/statistics site, all rights reserved | 27 Aug 2026 | 2026-12-17: reachable, all seven shares match |
| S9 | World Bank total population (SP.POP.TOTL), via the `datasets/population` repository on GitHub | Population by country and year to 2025 | https://github.com/datasets/population | ODC-PDDL 1.0 (repo); World Bank data CC BY 4.0 | to 2025 | 2026-12-17: downloaded `data/population.csv`; IDN, JPN, KOR, THA values match the script |
| S10 | UN World Urbanization Prospects 2018, urban and rural population 1950-2050, via owid/owid-datasets on GitHub | Urban and rural population by country, estimates to 2018 and projections after | https://github.com/owid/owid-datasets | Repo archived 14 Apr 2025, no licence file; UN DESA data terms apply | WUP 2018 | 2026-12-17: downloaded the CSV, recomputed the urban-only numbers |

## Claims and where they come from

| # | Claim in the article | Value | Source | Computed in | Status |
|---|---|---|---|---|---|
| C1 | End-2025 stores: Indomaret 23,195, Alfamart 21,120, Alfamidi 2,507, "about 46,800 in all" | 46,822 | S1 | typed into `studies/five-life-studies/ch_others.py` | checked at source |
| C2 | One of the three chains per 6,100 people (286 million) | 6,102 | S1, S9 | `studies/five-life-studies/ch_others.py` (people-per-store) | recomputed |
| C3 | Japan 56,054 konbini for 123 million, one per 2,200 | 2,201 | S4, S9 | `studies/five-life-studies/ch_others.py` | recomputed |
| C4 | Taiwan one per 1,700 (13,706 stores, end-2023) | 1,703 (ministry's own ratio) | S6 | typed into `studies/five-life-studies/ch_others.py` | checked at source |
| C5 | Korea 54,852 stores for 52 million, one per 943 | 943 (2024 population 51,751,065) | S5, S9 | `studies/five-life-studies/ch_others.py` | recomputed |
| C6 | Korea count is "the industry ministry's figures" | the 2024 figure is the four chains' internal estimate, citing ministry data | S5 | text only | unverified |
| C7 | Thailand, 7-Eleven only, one per 4,500 (15,945 stores) | 4,492 | S7, S9 | `studies/five-life-studies/ch_others.py` | recomputed |
| C8 | Korea about 6.5 times Indonesia's density | 6,102 / 943 = 6.47 | derived | none | recomputed |
| C9 | Snapcart: warung 53%, Alfamart 48%, Indomaret 47%, traditional market 43%, Superindo 27%, Alfamidi 25%, Hypermart 23%; 621 of 999 respondents | as stated | S8 | typed into `studies/five-life-studies/ch_others.py` (where-we-buy) | checked at source |
| C10 | Japan 2025: about 12 trillion yen sales at ¥738 a visit | ¥12,058.3bn, ¥737.9 | S4 | typed into `studies/five-life-studies/ch_others.py` (konbini-year) | checked at source |
| C11 | 16.3 billion visits, 132 per person a year, about 2.5 a week, about 800 (799) customers per store per day | 16.34bn, 132.5, 2.55, 799 | S4, S9 | `studies/five-life-studies/ch_others.py` (konbini-year) | recomputed |
| C12 | Japan 55,736 (end-2024) to 56,054 (end-2025), "just 318 stores" added | 318 | JFA via S4 for 2025; 2024 figure not opened | `studies/five-life-studies/ch_others.py` (store-growth note) | from script |
| C13 | Korea's count fell in 2024 for the first time in 36 years (54,875 to 54,852) | -23 | S5 | `studies/five-life-studies/ch_others.py` | checked at source |
| C14 | Indomaret 21,251 (2022), 22,456 (2023), 23,107 (2024), "about 900 a year" | 928 a year | S2 | `studies/five-life-studies/ch_others.py` (store-growth) | checked at source |
| C15 | Alfamart 19,087 (end-2023) to 21,120 (end-2025), "about 1,000 a year"; 2024 derived as about 20,120 from +4.97% | 1,017 a year; 20,120 | S1, S3 | `studies/five-life-studies/ch_others.py` (store-growth) | checked at source |
| C16 | Alfamart closed 300 to 400 stores in 2024 | 300 to 400 | S3 | text and chart note | checked at source |
| C17 | Indomaret's count "barely moved" between 2024 and 2025 (23,107 to 23,195) | see note | S1, S2 | text only | unverified |
| C18 | Urban share 2025: Indonesia 59.8%, Japan 92.2%, Korea 81.5% (2024), Taiwan 80.1% (2023), Thailand 55.0% | as stated | S10 | `studies/deep-batch-3/charts.py` (urban-only) | recomputed |
| C19 | City residents per store: Korea 769, Taiwan 1,363, Japan 2,030, Thailand 2,472, Indonesia 3,651; gap with Japan shrinks from about 2.8x to about 1.8x | as stated; 2.77x and 1.80x | S10 and C2 to C7 | `studies/deep-batch-3/charts.py` (urban-only) | recomputed |
| C20 | Indonesia urban / rural population table: 2000 88.9 / 122.7 million (42.0%), 2025 170.4 / 114.4 (59.8%), 2035 200.1 / 104.7 (65.6%), 2050 234.1 / 87.4 (72.8%) | as stated | S10 | none (recomputed for this note) | recomputed |
| C21 | 29.7 million more city residents by 2035 need about 8,100 stores at today's urban ratio | 29.70 million / 3,651 = 8,135 | S10 | none (recomputed for this note) | recomputed |
| C22 | The two biggest chains add about 1,900 stores a year, so 8,100 takes about four years | 928 + 1,017 = 1,945 a year | C14, C15 | none | from script |
| C23 | The "on every corner" feeling is a city feeling; stores cluster on main roads and in cities | argument; the data has no store locations | none | none | interpretation |
| C24 | The warung fills the gap and is why Indonesia may never need to catch up with Japan | argument from C9 | S8 | none | interpretation |
| C25 | A konbini is a daily habit in Japan in a way an Indonesian minimarket is only becoming | reading of C11; no Indonesian visit figure | none | none | interpretation |

Unverified claims:

- C6: The Asia Business Daily article says the 2024 figure (54,852) is the four big chains' own internal estimate, with industry sources saying it is based on the trade ministry's data. The article's wording "from the industry ministry's figures" overstates how official the 2024 number is. The 2023 figure may be the ministry's. Worth saying "industry count, reported by Asia Economy".
- C17: The two Indomaret series come from different sources and do not agree. Bisnis.com gives 23,107 for 2024; Databoks gives 23,195 for 2025 and says that is +513 (+2.26%) on the year, which implies about 22,682 for 2024. So "barely moved" is an artefact of mixing two sources with different counting bases. Using Databoks alone, Indomaret grew by about 500 stores in 2025.

## How the data was cleaned

- Every store count and survey share is typed into `ch_others.py` by hand.
- People per store = population / stores. Population is the World Bank value for 2025 (2024 for Korea, to match its store count). Taiwan's 1,703 is the ministry's own ratio, not recomputed.
- Indonesia counts only Indomaret, Alfamart and Alfamidi. Thailand counts only 7-Eleven.
- Alfamart's 2024 point on store-growth is derived: 21,120 / 1.0497.
- Japan visits = sales / average spend per customer; per person = visits / population; per store per day = visits / 365 / stores.
- urban-only: people per store x urban share in the same year from WUP 2018. For 2023 to 2025 the urban share is a projection made in 2018. This assumes every store is in a city, so it is the densest possible reading.

## Caveats

- Counts are not like for like: Japan, Korea and Taiwan count all chains; Thailand only 7-Eleven; Indonesia only three chains (Circle K, Lawson, FamilyMart and local chains left out; Databoks says each of the first few has under 1,000 outlets).
- Stores per person says nothing about distance or travel time.
- No national count of warung exists in these sources. The survey shows use, not supply.
- The Snapcart panel is online app users, which leans urban.
- "Urban" follows each country's own definition in WUP, which differ.

## Open questions

- Add the smaller chains: Databoks' end-2025 table lists Circle K, Lawson and Foodmart Mini. Adding them shows how much the Indonesia bar moves.
- Pick one source for Indomaret (company reports of PT Indoritel Makmur, ticker DNET) and redraw store-growth on one counting basis.
- Look for a warung count: BPS Sensus Ekonomi 2016 counts small retail businesses by province; compare with minimarkets per province.
- Map stores per person by province (AMRT and Indomaret publish store lists or provincial counts) to test the "city feeling" claim directly.
- Replace WUP 2018 projections with the newer World Urbanization Prospects release (degree of urbanisation method) and see whether the urban-only bars change.
