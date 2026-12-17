# Deeper versions of earlier studies, batch 1

The scripts that compute the numbers and draw the charts for this folder's studies. Each study page on the site ends with "Method, sources and limits", which names the dataset, where it was downloaded and when; that page is the final word on the source.

## Scripts and their sources

- `charts.py`: Charts for the deeper versions of four published studies (Dec 2026).
  - Source: Our World in Data CO₂ dataset (Global Carbon Budget), downloaded 12 Dec 2026.
  - Source: Our World in Data energy dataset (Ember, Energy Institute), downloaded 12 Dec 2026. 2024 figures may still be revised.
  - Source: WRI Global Power Plant Database v1.3.0 (2021). Five plants placed by their names; eight left unplaced.
  - Source: World Bank consumer price index (annual average), via the datahub.io cpi dataset on GitHub. Each line starts at Rp 1 million in its own year.
  - Reads: `{D}/cpi/cpi.csv`, `{D}/owid/co2.csv`, `{D}/owid/energy.csv`

## Rerun

Raw data is not committed (see the branch README). Download the source named above into `data/` next to the scripts, or pass the folder as the first argument where a script takes one, then:

```bash
pip install numpy pandas matplotlib
python3 -I charts.py <data_dir> <out_dir>
```

`style.py` holds the shared colours and the `save()` helper. Charts land in `out/` or in the folder given as the last argument.

## Licence

The code is MIT, see `LICENSE` at the branch root. The data keeps its own source's licence.
