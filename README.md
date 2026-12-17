# Surfing Whale data

The code behind the charts on [surfing-whale.vercel.app](https://surfing-whale.vercel.app), my data analyst portfolio. Every chart on a study page was drawn by a script on this branch, so anyone can check how a number was made, run it again, or argue with it.

This is the `surfing-whale-data` branch of the site's repository. It holds only the chart code; the website itself is on `main`.

## What is here

| Folder | Studies | Notes |
| --- | --- | --- |
| `studies/catalog-five-studies` | Running shoe war, personal ledger (synthetic), weather and bikes, 100-mile ultra running, Olympic host advantage | Has its own README with the download steps |
| `studies/five-life-studies` | Marathon, minimarket, commute, motorbikes, Korea births | Has its own README with the download steps |
| `studies/deep-batch-1` to `deep-batch-3` | Longer rewrites of earlier studies | One `charts.py` per batch |
| `studies/fifty-articles` | The studies written toward the 50-article goal | One `<topic>_charts.py` per study; a file without `_charts` prepares the data for it |
| `studies/titanic` | Staying aboard the Titanic | `titanic.py` and `numbers*.py` compute, `charts*.py` draw |
| `studies/achievement-society` | The achievement society and the cost beneath it | `ach-numbers.json` holds the figures typed in from the sources |
| `studies/reading-data` | Figures for the reading features on the study pages | |

Each study page on the site ends with "Method, sources and limits", which names the dataset, where it was downloaded and when. The scripts follow the same order.

## New studies: one folder each

From 17 December 2026, each new study gets its own folder, `studies/<slug>/`, named after the study's address on the site (`/work/p/<slug>`). The article's "How this article was made" box links straight to that folder; the studio's "Chart code on GitHub" field sets it. The batch folders above stay as they are.

## Chart rules

From 17 December 2026, new charts follow five rules. `studies/_shared/chart_rules.py` has helpers for the first three.

1. **Title:** one sentence that names the finding, with a verb ("Indonesia pulled away after the 2016 rule", not "Share by year"). `check_title()` warns.
2. **Names at the line ends:** no legend; `label_line_ends()` writes each name at its last point.
3. **One strong colour:** the line the paragraph is about; the rest grey. `focus_colors()` picks them.
4. **Motion only for the same things:** animate between steps only when each mark stands for the same thing in every step; when the unit changes, draw separate still charts.
5. **Guess first:** on the one chart the article turns on, the reader draws their guess before the line shows (Studio, under the image: "Add draw the line first").

Charts made before this date keep their legends until their data is downloaded again and the script is rerun.

## Checks on every push

`tools/check.py` runs on GitHub for every push to this branch (`.github/workflows/check.yml`). It fails when a script no longer compiles or a study folder has no README that names its source and how to rerun it, and it warns when a chart title reads like a label. When a folder has its data in `data/`, it also reruns that folder's chart scripts and fails if one breaks or writes no PNG. Raw data is not committed, so on GitHub that last part waits until a folder's data is.

## Research notes

`research/` holds one note per study: the question, every dataset with its link, licence and date, every number the article states and where it comes from (source and the script that computes it), how the data was cleaned, caveats and open questions. Each claim carries a status: `recomputed`, `checked at source`, `from script`, `interpretation` or `unverified`. Start at [`research/README.md`](research/README.md). The check on every push fails if a note names a script that does not exist or leaves a claim without a status.

## How to run one

```bash
git clone --branch surfing-whale-data --single-branch https://github.com/SurfingWhale/Surfing_Whale_Analyst.git surfing-whale-data
cd surfing-whale-data
python3 -m venv .venv && . .venv/bin/activate
pip install numpy pandas matplotlib
cd studies/<folder>
python3 <script>.py
```

- Scripts read raw data from `data/` and write PNGs to `out/` next to them. A few older ones still name a `/tmp/...` folder; their folder README says what to download there.
- `style.py` in each folder holds the shared colours and the `save()` helper.
- Some studies need more: the bike study also uses `pyarrow` and `statsmodels`.

## Data

Raw data is not committed. Most of it can be downloaded again from the source named on the study page, and some sources (Citi Bike, for example) do not allow redistribution. Small figures typed in by hand from a report are kept in the scripts or in a `.json` next to them, with the source named.

## How these were made

I chose the questions, checked the numbers and published the studies. Most of the scripts were written with Claude, an AI assistant from Anthropic, working from my questions and the public datasets.

The split I work by: I choose the question, find the tension, write my own guess before reading Claude's draft, judge whether the data makes sense, and write the final claim. Claude pulls and cleans the data, writes the chart code and a first draft, and checks numbers and sources. Newer articles show my guess next to what the data showed. Each article on the site ends with a "How this article was made" box that says the same for its text.

## License

Code: MIT (see `LICENSE`). Data and figures belong to their original sources and keep those sources' terms.
