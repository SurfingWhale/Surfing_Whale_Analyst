# The third-place economy: analysis files

The numbers and charts behind the study "The third-place economy: what it
takes to keep a coffee shop open" (draft in app/lib/projectDrafts.ts).

- `data.py`: every input, each with the public source it came from.
- `charts.py`: draws the eight charts in public/work/third-places/.
  Run `python3 charts.py OUTPUT_DIR` (needs numpy and matplotlib).
- The calculator is public/work/third-places/break-even.html, plain HTML and
  JavaScript with no outside requests. Add `?lang=id` for the Indonesian copy.

The payback chart and the calculator are models, not data. Their example
inputs are labelled as examples on the chart, in the calculator and in the
study's "Method, sources and limits" section.
