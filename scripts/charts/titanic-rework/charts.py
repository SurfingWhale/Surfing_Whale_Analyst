"""Titanic rework (16 Dec 2026): the first six boats, split by side of the ship.
Numbers typed in from the British Wreck Commissioner's Inquiry report (1912),
section "The boats", which itself calls them unreliable. Capacities from the
same report: lifeboats 65, emergency boats 40.
Run: python3 -I charts.py <out_dir>"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import style
from style import new, save, BLUE, ORANGE, MUTE, INK, SUB, GRID
style.OUT = sys.argv[1]

# boat, side, time, capacity, crew, men passengers, women and children
BOATS = [
    ("7", "Starboard", "12:45", 65, 3, 4, 20),
    ("5", "Starboard", "12:55", 65, 5, 6, 30),
    ("3", "Starboard", "1:00", 65, 15, 10, 25),
    ("1", "Starboard", "1:10", 40, 7, 3, 2),  # report row reads 7, 8, 2 but total 12; 3 men = 12
    ("6", "Port", "12:55", 65, 2, 2, 24),
    ("8", "Port", "1:10", 65, 4, 0, 35),
]
for side in ("Starboard", "Port"):
    rows = [b for b in BOATS if b[1] == side]
    cap = sum(b[3] for b in rows); ppl = sum(b[4] + b[5] + b[6] for b in rows)
    print(side, "seats", cap, "people", ppl, f"{ppl/cap:.1%}", "men passengers", sum(b[5] for b in rows), "empty", cap - ppl)

fig, ax = new(8.6, 5.2)
y, ticks, labels = 0, [], []
for side, note in (("Starboard", "Starboard: men let in once no women were near"), ("Port", "Port: women and children first, almost no men")):
    rows = [b for b in BOATS if b[1] == side]
    ax.text(0, y - 0.15, note, fontsize=10, fontweight="bold", color=INK, va="bottom")
    y += 0.75
    for boat, _, time, cap, crew, men, wc in rows:
        left = 0
        for v, c in ((wc, BLUE), (men, ORANGE), (crew, MUTE)):
            ax.barh(y, v, left=left, color=c, height=0.62)
            left += v
        ax.barh(y, cap - left, left=left, color="white", edgecolor=MUTE, height=0.62, linewidth=1, hatch="///")
        ax.text(cap + 1.0, y, f"{left} of {cap}", va="center", fontsize=9, color=SUB)
        ticks.append(y); labels.append(f"Boat {boat}, {time}")
        y += 0.9
    cap = sum(b[3] for b in rows); ppl = sum(b[4] + b[5] + b[6] for b in rows)
    ax.text(76, y - 0.9 * len(rows) - 0.05 + 0.9 * (len(rows) - 1) / 2, f"{ppl} of {cap} seats\n{ppl/cap:.0%} full", fontsize=10.5,
            fontweight="bold", color=INK, va="center")
    y += 0.55
ax.set_yticks(ticks); ax.set_yticklabels(labels); ax.set_ylim(y - 0.3, -0.75)
ax.set_xlim(0, 98); ax.set_xticks([0, 20, 40, 60]); ax.grid(axis="y", visible=False)
ax.set_xlabel("People in the boat when it was lowered (1912 count)")
from matplotlib.patches import Patch
ax.legend(handles=[Patch(color=BLUE, label="Women and children"), Patch(color=ORANGE, label="Men passengers"),
                   Patch(color=MUTE, label="Crew"), Patch(facecolor="white", edgecolor=MUTE, hatch="///", label="Empty seats")],
          frameon=False, fontsize=9, ncol=4, loc="lower left", bbox_to_anchor=(0, 1.0))
ax.set_title("The first boats were just as empty where men were allowed in", pad=34)
save(fig, "titanic-stayed", "early-boats-by-side",
     "Source: British Wreck Commissioner's Inquiry report (1912), table of boats; the report calls its own counts unreliable. "
     "Six boats lowered by about 1:10 a.m. Capacity: 65 per lifeboat, 40 for emergency boat 1. Boat 1's row adds up to 17 against a stated total of 12; shown as 12.")
