# Deeper versions of earlier studies, batch 3

The scripts that compute the numbers and draw the charts for this folder's studies. Each study page on the site ends with "Method, sources and limits", which names the dataset, where it was downloaded and when; that page is the final word on the source.

## Scripts and their sources

- `charts.py`: Charts for the deeper versions, batch 3 (Dec 2026): the corner shop, the commute,.
  - Source: Destatis (German federal statistics office) via Our World in Data. Until 1990 the figures cover West Germany only.
  - Source: Multinational Time Use Study (Gershuny and Fisher 2013), adults aged 21–65, commuting plus other travel, via Our World in Data. Averages of those who logged any travel.
  - Source: UN World Marriage Data (singulate mean age at marriage, latest year 2010–2017) and UN World Population Prospects 2015, via Our World in Data. A pattern across countries, not proof of cause.
  - Source: store counts as in the study; urban share from UN World Urbanization Prospects 2018 (projection for 2023–2025), via Our World in Data. City-only assumes every store is in a city, so it is the densest possible reading.
  - Reads: `{O}/{name}/{name}.csv`

## Rerun

Raw data is not committed (see the branch README). Download the source named above into `data/` next to the scripts, or pass the folder as the first argument where a script takes one, then:

```bash
pip install numpy pandas matplotlib
python3 -I charts.py <data_dir> <out_dir>
```

`style.py` holds the shared colours and the `save()` helper. Charts land in `out/` or in the folder given as the last argument.

## Licence

The code is MIT, see `LICENSE` at the branch root. The data keeps its own source's licence.
