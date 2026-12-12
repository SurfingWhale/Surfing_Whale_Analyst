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

Needs Python 3 with numpy and matplotlib (the bike study also needs pandas, pyarrow and statsmodels).
