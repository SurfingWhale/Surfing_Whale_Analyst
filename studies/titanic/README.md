# The Titanic batch: Staying aboard the Titanic and the studies drawn alongside it

The scripts that compute the numbers and draw the charts for this folder's studies. Each study page on the site ends with "Method, sources and limits", which names the dataset, where it was downloaded and when; that page is the final word on the source.

## Scripts and their sources

- `charts.py`
  - Source: Our World in Data CO₂ dataset (Global Carbon Budget 2026; GDP from the Maddison Project, 2011 international $).
  - Source: Our World in Data energy dataset (Ember, Energy Institute). 2024 figures may still be revised.
  - Source: World Bank consumer price index (annual average), via the datahub.io cpi dataset.
  - Reads: `{D}/cpi.csv`, `{D}/owid-co2-data.csv`, `{D}/owid-energy-data.csv`
- `charts2.py`
  - Source: WRI Global Power Plant Database v1.3.0 (2021), 178 Indonesian plants.
  - Reads: `{D}/idn_plants.csv`
- `charts3.py`
  - Source: Titanic passenger data, 891 passengers (seaborn-data copy of the widely used teaching set). Crew not included.
  - Source: Titanic passenger data, 891 passengers. Logistic regression; bars are 95% intervals.
  - Reads: `{D}/titanic.csv`
- `delay.py`
  - Source: BPS, Statistik Pemuda Indonesia, as compiled by GoodStats. 2025 is the March survey.
  - Source: WHO Global Health Observatory, Indonesia 2023: healthy life expectancy 63.7 at birth, 14.6 more at age 60. The band runs between those two readings. My calculation.
- `map.py`
  - Source: WRI Global Power Plant Database v1.3.0.
- `numbers.py`
  - Reads: `{D}/owid-energy-data.csv`
- `numbers2.py`
  - Reads: `{D}/cpi.csv`, `{D}/owid-co2-data.csv`
- `numbers3.py`
  - Reads: `{D}/global_power_plant_database.csv`
- `titanic.py`

## Rerun

Raw data is not committed (see the branch README). Download the source named above into `data/` next to the scripts, or pass the folder as the first argument where a script takes one, then:

```bash
pip install numpy pandas matplotlib
python3 -I <script>.py
```

`style.py` holds the shared colours and the `save()` helper. Charts land in `out/` or in the folder given as the last argument.

## Licence

The code is MIT, see `LICENSE` at the branch root. The data keeps its own source's licence.
