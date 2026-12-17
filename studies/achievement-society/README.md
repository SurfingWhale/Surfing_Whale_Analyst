# The achievement society and the cost beneath it

The scripts that compute the numbers and draw the charts for this folder's studies. Each study page on the site ends with "Method, sources and limits", which names the dataset, where it was downloaded and when; that page is the final word on the source.

## Scripts and their sources

- `charts.py`
  - Source: 120 years of Olympic history (sports-reference.com, compiled by R. Griffin), Summer Games 1928–2016. Each medallist once per Games. Age rules: FIG, as summarised by Wikipedia. Some recorded ages are known to be false. My chart.
  - Source: 120 years of Olympic history (sports-reference.com, compiled by R. Griffin). Each athlete counted once per Games. 2016: {ath.loc[2016].size:,} athletes. Indonesia: {ia.size} athlete appearances. My chart.
  - Source: Global Entrepreneurship Monitor adult survey, via Our World in Data; GDP from {PWT}. {len(z)} countries, averages over the years each was surveyed between 2013 and 2017. My chart.
  - Source: {PWT}. Annual hours per worker, 1970–2019. My chart.
  - Source: {PWT}. {len(c)} countries with hours data, 2019. A correlation, not a cause: richer countries can afford to work less. My chart.
  - Reads: `data/Olympic_history/data/athlete_events.csv`

## Rerun

Raw data is not committed (see the branch README). Download the source named above into `data/` next to the scripts, or pass the folder as the first argument where a script takes one, then:

```bash
pip install numpy pandas matplotlib
python3 -I <script>.py
```

`style.py` holds the shared colours and the `save()` helper. Charts land in `out/` or in the folder given as the last argument.

## Licence

The code is MIT, see `LICENSE` at the branch root. The data keeps its own source's licence.
