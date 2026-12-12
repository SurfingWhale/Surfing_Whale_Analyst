# Catalog five studies: chart and data scripts

Each study's charts are drawn from these files. Output goes to `public/work/<folder>/`.

- Running shoe war (`running-shoes`): every figure is typed into `shoes.py` from the companies' annual result releases. `python3 shoes.py ../../../public/work shoes-figures.json` draws the charts and writes the derived numbers (indexes, shares, inventory days) to `shoes-figures.json`.
- Personal ledger (`ledger`): synthetic data only, one invented persona.
  `python3 ledger_gen.py /tmp/ledger.db` builds the ledger from `ledger_schema.sql` with a fixed seed, then
  `python3 ledger_analysis.py /tmp/ledger.db ../../../public/work /tmp/ledger-numbers.json` runs `ledger_queries.sql` and draws the charts.

Needs Python 3 with numpy and matplotlib.
