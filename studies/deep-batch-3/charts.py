"""Charts for the deeper versions, batch 3 (Dec 2026): the corner shop, the commute,
the motorbike and Korea's missing babies.
Run: python3 -I charts.py <data_dir> <out_dir>
data_dir holds owid/datasets/ (owid/owid-datasets on GitHub). All public."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pandas as pd
import style
from style import new, save, BLUE, ORANGE, MUTE, INK, SUB
import matplotlib.pyplot as plt
D, OUT = sys.argv[1], sys.argv[2]
style.OUT = OUT
O = f"{D}/owid/datasets"
def owid(name):
    return pd.read_csv(f"{O}/{name}/{name}.csv")

# 1. Corner shop: people per store, all residents vs urban residents only
u = owid("Urban and rural population 1950-2050 - UN World Urbanization Prospects 2018")
u.columns = ["e", "y", "urb", "rur"]; u["sh"] = u.urb / (u.urb + u.rur)
stores = [("South Korea", "South Korea", 943, 2024), ("Taiwan", "Taiwan", 1703, 2023), ("Japan", "Japan", 2201, 2025),
          ("Thailand (7-Eleven only)", "Thailand", 4492, 2025), ("Indonesia (3 chains)", "Indonesia", 6102, 2025)]
fig, ax = new(8, 4.8)
for i, (lab, e, p, y) in enumerate(stores):
    sh = u[(u.e == e) & (u.y == y)].sh.iloc[0]; q = p * sh
    print(lab, y, round(sh * 100, 1), round(q))
    ax.plot([q, p], [i, i], color=MUTE, lw=2.5, zorder=1)
    ax.scatter([p], [i], s=70, color=MUTE, zorder=2, label="All residents" if i == 0 else None)
    ax.scatter([q], [i], s=70, color=BLUE if e != "Indonesia" else ORANGE, zorder=3, label="City residents only" if i == 0 else None)
    ax.text(p + 120, i, f"{p:,}".replace(",", "."), va="center", fontsize=9, color=SUB)
    ax.text(q - 120, i, f"{round(q):,}".replace(",", "."), va="center", ha="right", fontsize=9, color=INK)
ax.set_yticks(range(len(stores))); ax.set_yticklabels([s[0] for s in stores]); ax.invert_yaxis()
ax.set_xlim(0, 7300); ax.set_xlabel("People per store (fewer = denser)")
ax.legend(frameon=False, fontsize=9, loc="upper right")
ax.set_title("Count only city residents: the gap shrinks, but stays")
save(fig, "minimarket", "urban-only", "Source: store counts as in the study; urban share from UN World Urbanization Prospects 2018 (projection for 2023–2025), via Our World in Data. City-only assumes every store is in a city, so it is the densest possible reading.")

# 2. Commute: total minutes a day spent travelling, working-age adults
m = owid("Multinational Time Use Study (MTUS) - Gershuny and Fisher (2013)")
m["t"] = m["Minutes spent commuting (MTUS (2013))"] + m["Minutes spent on travel (MTUS (2013))"]
fig, ax = new(8, 4.8)
ax.axhspan(55, 70, color="#f2f2f2", zorder=0)
show = {"United States": BLUE, "United Kingdom": ORANGE, "Netherlands": "#00b894", "Canada": "#f2a600", "Norway": "#ee7fac"}
for e, c in show.items():
    s = m[(m.Entity == e) & m.t.notna()].sort_values("Year")
    ax.plot(s.Year, s.t, color=c, lw=2, marker="o", ms=3.5)
    ax.text(s.Year.iloc[-1] + 0.8, s.t.iloc[-1], e.replace("United ", "U. "), color=c, fontsize=9, va="center")
k = m[(m.Entity == "South Korea") & m.t.notna()]
ax.scatter(k.Year, k.t, color=INK, s=40, zorder=4); ax.text(k.Year.iloc[0] - 1, k.t.iloc[0] + 2, "South Korea", fontsize=9, ha="right")
ax.set_xlim(1959, 2019); ax.set_ylim(30, 90); ax.set_ylabel("Minutes a day spent travelling")
ax.text(1960, 56.5, "55–70 minutes", fontsize=8.5, color=SUB)
ax.set_title("About an hour a day on the move, for fifty years")
save(fig, "commute", "an-hour-a-day", "Source: Multinational Time Use Study (Gershuny and Fisher 2013), adults aged 21–65, commuting plus other travel, via Our World in Data. Averages of those who logged any travel.")

# 3. Motorbike: crashes vs deaths on German roads
g = owid("German road deaths and accidents - destatis")
g.columns = ["e", "y", "acc", "inj", "mat", "cas", "deaths", "injuries"]
fig, (a1, a2) = plt.subplots(2, 1, figsize=(8, 5.8), sharex=True)
for ax, col, scale, c, lab in [(a1, "acc", 1e6, MUTE, "Crashes reported to police (millions)"), (a2, "deaths", 1e3, ORANGE, "Road deaths (thousands)")]:
    for lo, hi in [(1950, 1990), (1991, 2016)]:
        s = g[(g.y >= lo) & (g.y <= hi)]
        ax.plot(s.y, s[col] / scale, color=c if col == "deaths" else "#7a7a7a", lw=2.2)
    ax.axvline(1990.5, color=SUB, lw=0.8, ls=":")
    ax.set_title(lab, fontsize=11, fontweight="normal", color=SUB, pad=6)
a1.set_ylim(0, 2.8); a2.set_ylim(0, 21)
a2.annotate("19.193 in 1970", (1970, 19.193), (1976, 18.5), fontsize=9, arrowprops=dict(arrowstyle="-", color=SUB))
a2.annotate("3.206 in 2016", (2016, 3.206), (2004, 8.5), fontsize=9, arrowprops=dict(arrowstyle="-", color=SUB))
a1.text(1991.3, 0.25, "West Germany until 1990, then all of Germany", fontsize=8.5, color=SUB)
fig.suptitle("Crashes kept rising. Deaths fell by five-sixths", x=0.01, ha="left", fontsize=14, fontweight="bold")
save(fig, "motorbikes", "germany-crashes-deaths", "Source: Destatis (German federal statistics office) via Our World in Data. Until 1990 the figures cover West Germany only.")

# 4. Korea: age at marriage vs births, Asia
a = owid("Estimated average age at marriage, by gender (UN)")
a.columns = ["e", "y", "men", "women"]
f = owid("Fertility - UN Population Division (2015 revision)"); f.columns = ["e", "y", "tfr"]
f15 = f[f.y == 2015].set_index("e").tfr.rename({"South Korea": "Korea"})
last = a.dropna(subset=["women"]).sort_values("y").groupby("e").tail(1)
last = last[last.y >= 2005].set_index("e").join(f15, how="inner")
print("countries", len(last), "corr", round(last[["women", "tfr"]].corr().iloc[0, 1], 2))
asia = ["Bangladesh", "Nepal", "Laos", "India", "Cambodia", "Indonesia", "Vietnam", "Myanmar", "Mongolia", "Pakistan",
        "Philippines", "Sri Lanka", "Thailand", "China", "Malaysia", "Singapore", "Japan", "Hong Kong", "Korea"]
s = last.loc[[c for c in asia if c in last.index]]
print(s[["y", "women", "tfr"]].sort_values("women"))
fig, ax = new(8, 5.2)
ax.axhline(2.1, color=SUB, lw=0.8, ls=":"); ax.text(32.8, 2.16, "2.1 replacement level", ha="right", fontsize=8.5, color=SUB)
for e, r in s.iterrows():
    hot = e in ("Indonesia", "Korea")
    ax.scatter(r.women, r.tfr, s=60 if hot else 38, color=ORANGE if e == "Indonesia" else (BLUE if e == "Korea" else MUTE), zorder=3)
    lab = {"Korea": "South Korea"}.get(e, e)
    if e in ("Indonesia", "Korea", "Japan", "Singapore", "Hong Kong", "Pakistan", "Philippines", "Bangladesh", "Thailand", "China", "Malaysia", "Vietnam", "Laos"):
        dx, dy = {"China": (0.15, -0.12), "Thailand": (-0.15, -0.16), "Malaysia": (0.15, 0.04), "Hong Kong": (0.1, -0.13), "Japan": (0.15, 0.04), "Vietnam": (0.15, -0.12), "Bangladesh": (0.05, -0.24)}.get(e, (0.15, 0.04))
        ax.text(r.women + dx, r.tfr + dy, lab, fontsize=9, color=INK if hot else SUB, fontweight="bold" if hot else "normal", ha="right" if dx < 0 else "left")
ax.set_xlim(18, 33); ax.set_ylim(0.9, 4.0)
ax.set_xlabel("Women's average age at marriage (UN estimate, latest year)"); ax.set_ylabel("Children per woman, 2010–2015")
ax.set_title("In Asia, later weddings sit with fewer children")
save(fig, "korea-births", "marriage-age-asia", "Source: UN World Marriage Data (singulate mean age at marriage, latest year 2010–2017) and UN World Population Prospects 2015, via Our World in Data. A pattern across countries, not proof of cause.")
