# Catalog five studies: chart and data scripts

Each study's charts are drawn from these files. Output goes to `public/work/<folder>/`.

- Running shoe war (`running-shoes`): every figure is typed into `shoes.py` from the companies' annual result releases. `python3 shoes.py ../../../public/work shoes-figures.json` draws the charts and writes the derived numbers (indexes, shares, inventory days) to `shoes-figures.json`.
- Personal ledger (`ledger`): synthetic data only, one invented persona.
  `python3 ledger_gen.py /tmp/ledger.db` builds the ledger from `ledger_schema.sql` with a fixed seed, then
  `python3 ledger_analysis.py /tmp/ledger.db ../../../public/work /tmp/ledger-numbers.json` runs `ledger_queries.sql` and draws the charts.
- Weather and bikes (`citibike-weather`): public Citi Bike trip files and NOAA weather. Neither the raw data nor the aggregates are committed, because the Citi Bike data use policy does not allow redistributing the data.
  `python3 bike_aggregate.py 2024 /tmp/bike/agg` downloads each month's trip file and keeps hourly and per-station counts.
  Weather: ISD-Lite `725053-94728-2024.gz` from `noaa-isd-pds` and GHCN-Daily `USW00094728.csv` from `noaa-ghcn-pds` (both on Amazon S3).
  `python3 bike_analysis.py /tmp/bike/agg 725053-94728-2024.gz USW00094728.csv ../../../public/work /tmp/bike-numbers.json` fits the models and draws the charts.

- 100-mile ultra running (`ultra-100-mil`): ITRA race results compiled by Benjamin Nowak, published by TidyTuesday on 2021-10-26 (`race.csv` and `ultra_rankings.csv` in `rfordatascience/tidytuesday`, folder `data/2021/2021-10-26`). Raw data is not committed.
  `python3 ultra_analysis.py race.csv ultra_rankings.csv ../../../public/work /tmp/ultra-numbers.json` filters solo races of 150 km or more, compares women and men at the same percentile, corrects the scrape-time age, and draws the charts.
- Olympic host advantage (`olimpiade-tuan-rumah`): "120 years of Olympic history" (sports-reference.com via Kaggle), published by TidyTuesday on 2021-07-27 (`olympics.csv`, folder `data/2021/2021-07-27`). Raw data is not committed.
  `python3 olympics_analysis.py olympics.csv ../../../public/work /tmp/olympics-numbers.json` compares each host since 1948 with its two nearest other Summer Games and draws the charts. The Indonesia Asian Games figures are typed in from Wikipedia's "Indonesia at the Asian Games" medal table.

Needs Python 3 with numpy and matplotlib (the bike study also needs pandas, pyarrow and statsmodels).

## Source and rerun

The source for each study is named in its line above and in "Method, sources and limits" on its page. To rerun, download that source, then run the commands in its line. The code is MIT (see `LICENSE` at the branch root); the data keeps its own source's licence.
