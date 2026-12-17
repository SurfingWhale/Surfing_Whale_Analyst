# Studies written toward the 50-article goal

The scripts that compute the numbers and draw the charts for this folder's studies. Each study page on the site ends with "Method, sources and limits", which names the dataset, where it was downloaded and when; that page is the final word on the source.

## Scripts and their sources

- `bb_charts.py`
  - Reads: `data/bb/billboard.csv`
- `cap_charts.py`
- `choc_charts.py`
  - Reads: `data/choc/chocolate.csv`
- `chol_charts.py`
  - Reads: `data/data6/chol.csv`
- `cof_charts.py`
  - Reads: `data/cof/coffee_survey.csv`
- `cuti_charts.py`
  - Reads: `data/data6/eplp.csv`
- `elo.py`
- `ewf_charts.py`
  - Reads: `data/ewf/ewf_matches.csv`
- `f1_charts.py`
  - Reads: `data/f1_results.csv`
- `fide_charts.py`
  - Reads: `data/fide/september.csv`
- `food_charts.py`
  - Reads: `{D}/food_security.csv`
- `games_charts.py`
  - Reads: `data/data6/games.csv`
- `green_charts.py`
  - Reads: `data/green/urban.csv`
- `him.py`
- `him_charts.py`
- `home.py`
  - Reads: `data/leagues.csv`
- `home_charts.py`
- `hs_charts.py`
  - Reads: `data/oly/gdp.csv`
- `ielts_charts.py`
- `ikea_charts.py`
  - Reads: `{D}/gdp.csv`, `{D}/ikea_seating.csv`, `{D}/pop.csv`
- `jadul_charts.py`
- `likely_charts.py`
  - Reads: `{D}/absolute_judgements.csv`, `{D}/pairwise_comparisons.csv`
- `lm_charts.py`
- `mea_charts.py`
- `money.py`
  - Reads: `data/leagues.csv`, `data/transfers/data/premier-league.csv`
- `money_charts.py`
- `names_charts.py`
  - Reads: `{D}/england_wales_names.csv`
- `nfx_charts.py`
- `nfx_explore.py`
  - Reads: `data/nfx/movies.csv`, `data/nfx/shows.csv`
- `nhl_charts.py`
- `old_charts.py`
  - Reads: `data/oly/gdp.csv`, `data/oly/population.csv`
- `oly.py`
- `oly_charts.py`
- `pass_charts.py`
  - Reads: `data/pass/merged.csv`
- `penalty_charts.py`
  - Reads: `data/results.csv`, `data/shootouts.csv`
- `prep.py`
  - Reads: `data/data7/audio_features.csv`, `data/data7/billboard.csv`
- `recipe_charts.py`
  - Reads: `{D}/all_recipes.csv`, `{D}/cuisines.csv`
- `repair_charts.py`
  - Reads: `{D}/repairs.csv`, `{D}/repairs_text.csv`
- `rs_charts.py`
  - Reads: `data/data6/health.csv`
- `timnas.py`
- `timnas_charts.py`
- `ufc_charts.py`
  - Reads: `data/ufc/ultimate_ufc_dataset.csv`
- `wald/geom.py`
- `wald/png.py`
- `wald/ts.py`
- `wald2/flat.py`
- `wald2/gen.py`

## Rerun

Raw data is not committed (see the branch README). Download the source named above into `data/` next to the scripts, or pass the folder as the first argument where a script takes one, then:

```bash
pip install numpy pandas matplotlib
python3 -I <script>.py
```

`style.py` holds the shared colours and the `save()` helper. Charts land in `out/` or in the folder given as the last argument.

## Licence

The code is MIT, see `LICENSE` at the branch root. The data keeps its own source's licence.
