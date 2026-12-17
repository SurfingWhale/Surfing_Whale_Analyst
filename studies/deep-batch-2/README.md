# Deeper versions of earlier studies, batch 2

The scripts that compute the numbers and draw the charts for this folder's studies. Each study page on the site ends with "Method, sources and limits", which names the dataset, where it was downloaded and when; that page is the final word on the source.

## Scripts and their sources

- `charts.py`: Charts for the deeper versions, batch 2 (Dec 2026): Titanic, what waiting costs,.
  - Source: 120 years of Olympic history (sports-reference.com via TidyTuesday), Summer Games 1896–2016, no art competitions. 114,985 athletes.
  - Source: 891-passenger training set (seaborn-data copy). Relatives = siblings, spouses, parents and children aboard. Second class 4+ has only 2 people.
  - Source: IHME Global Burden of Disease via Our World in Data (owid-datasets), 2016. Sick years = years lived with disability.
  - Source: race_info table, data4marathons (Allen, Dechow, Pope & Wu 2017). Counts races in this file, which grows partly as coverage grows.
  - Reads: `{D}/m/data-raw/marathon_nyc/marathon_nyc.csv`, `{D}/m/data-raw/race_info/race_info.csv`, `{D}/olympics.csv`, `{D}/owid/datasets/Healthy Life Expectancy - IHME/Healthy Life Expectancy - IHME.csv`, `{D}/titanic.csv`

## Rerun

Raw data is not committed (see the branch README). Download the source named above into `data/` next to the scripts, or pass the folder as the first argument where a script takes one, then:

```bash
pip install numpy pandas matplotlib
python3 -I charts.py <data_dir> <out_dir>
```

`style.py` holds the shared colours and the `save()` helper. Charts land in `out/` or in the folder given as the last argument.

## Licence

The code is MIT, see `LICENSE` at the branch root. The data keeps its own source's licence.
