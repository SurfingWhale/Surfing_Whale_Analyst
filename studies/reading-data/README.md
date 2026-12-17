# Figures for the reading features on the study pages

The scripts that compute the numbers and draw the charts for this folder's studies. Each study page on the site ends with "Method, sources and limits", which names the dataset, where it was downloaded and when; that page is the final word on the source.

## Scripts and their sources

- `reading_data.py`: Data for the interactive reading charts. Usage: python3 -I reading_data.py DLDIR.

## Rerun

Raw data is not committed (see the branch README). Download the source named above into `data/` next to the scripts, or pass the folder as the first argument where a script takes one, then:

```bash
pip install numpy pandas matplotlib
python3 -I reading_data.py DLDIR
```

`style.py` holds the shared colours and the `save()` helper. Charts land in `out/` or in the folder given as the last argument.

## Licence

The code is MIT, see `LICENSE` at the branch root. The data keeps its own source's licence.
