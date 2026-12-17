"""Chart rules shared by every study, from the chart research of 17 December 2026.

Import next to a study's own style.py:

    import sys; sys.path.insert(0, '../_shared')
    from chart_rules import focus_colors, label_line_ends, check_title

1. The title is one sentence that names the finding, with a verb.
   check_title() warns when it reads like a label ("Sales by year").
2. Name each line at its right end instead of a legend.
   label_line_ends() does it and pushes labels apart when they touch.
3. One strong colour for the line the text is about; the rest grey.
   focus_colors() returns the colour for each series.
4. Animate only when each mark is the same thing in every step. When the
   unit changes, draw separate still charts instead.
5. On the one chart the article turns on, ask the reader to draw their
   guess first (Studio: under the image, "Add draw the line first").
"""
import matplotlib.pyplot as plt

GREY = '#b9b5ad'
STRONG = '#257de0'

_LABEL_WORDS = ('by ', 'per ', 'vs', 'over time', 'menurut', 'per tahun', 'distribution', 'sebaran')


def check_title(title):
    """Warn when a title names a topic instead of a finding."""
    words = title.split()
    weak = len(words) < 4 or any(title.lower().startswith(w) or f' {w}' in title.lower() for w in _LABEL_WORDS)
    if weak:
        print(f'  title reads like a label, say what the chart shows: "{title}"')
    return not weak


def focus_colors(keys, focus=None, strong=STRONG):
    """Colour for each series: the focus strong, the others grey.

    With no focus, every series keeps the strong colour only when there is
    just one; with several, pick the one the paragraph is about.
    """
    if focus is None and len(keys) == 1:
        return {keys[0]: strong}
    return {k: (strong if k == focus else GREY) for k in keys}


def label_line_ends(ax, lines, gap_pt=11, pad_pt=6, fontsize=10):
    """Write each line's name at its last point and drop the legend.

    lines: list of (label, x_values, y_values, colour). Labels sit just
    right of the last point; when two would overlap they are pushed apart
    vertically and a thin leader joins label and point.
    """
    fig = ax.figure
    fig.canvas.draw()
    to_px = ax.transData.transform
    px_per_pt = fig.dpi / 72
    ends = []
    for label, xs, ys, colour in lines:
        x, y = list(xs)[-1], list(ys)[-1]
        ends.append([to_px((x, y))[1], label, x, y, colour])
    ends.sort(key=lambda e: e[0])
    gap = gap_pt * px_per_pt
    for i in range(1, len(ends)):
        if ends[i][0] - ends[i - 1][0] < gap:
            ends[i][0] = ends[i - 1][0] + gap
    inv = ax.transData.inverted()
    for py, label, x, y, colour in ends:
        _, ly = inv.transform((to_px((x, y))[0], py))
        ax.annotate(label, xy=(x, y), xytext=(pad_pt, 0), textcoords='offset points',
                    va='center', ha='left', fontsize=fontsize, color=colour if colour != GREY else '#77736b',
                    fontweight='bold' if colour != GREY else 'normal', annotation_clip=False)
        if abs(ly - y) > 1e-9:
            dy = (py - to_px((x, y))[1]) / px_per_pt
            ax.texts[-1].xyann = (pad_pt + 7, dy)
            ax.annotate('', xy=(x, y), xytext=(pad_pt + 5, dy),
                        textcoords='offset points', arrowprops=dict(arrowstyle='-', color=GREY, lw=0.7))
    leg = ax.get_legend()
    if leg is not None:
        leg.remove()
    ax.margins(x=0.02)
