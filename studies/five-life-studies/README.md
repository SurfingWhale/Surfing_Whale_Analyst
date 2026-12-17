# Charts for the five life studies (December 2026)

Draws the PNGs in public/work/{marathon,minimarket,commute,motorbikes,korea-births}.
Numbers come from the sources named in each study's "Method, sources and limits".

- ch_marathon.py reads the data4marathons package (github.com/byuidatascience/data4marathons),
  cloned to /tmp/sw5/dl/m.
- ch_others.py has its figures typed in from the cited sources, except the Korea hours and
  births-outside-marriage charts, which read owid/owid-datasets (Penn World Table 10.0;
  Births outside of marriage), cloned to /tmp/sw5/dl/owid.
- style.py holds the shared colours and the save() helper; set OUT to this repo's public/work.

Run with: python3 -I ch_marathon.py && python3 -I ch_others.py (needs pandas, matplotlib).

## Rerun

Clone the two source repositories named above to the paths given, then run the command above. The code is MIT (see `LICENSE` at the branch root); the data keeps its own source's licence.
