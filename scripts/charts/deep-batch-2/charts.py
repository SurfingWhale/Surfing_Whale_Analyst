"""Charts for the deeper versions, batch 2 (Dec 2026): Titanic, what waiting costs,
the achievement society and the marathon boom.
Run: python3 -I charts.py <data_dir> <out_dir>
data_dir holds titanic.csv (seaborn-data), olympics.csv (TidyTuesday 2021-07-27),
m/ (byuidatascience/data4marathons) and owid/datasets/ (owid/owid-datasets). All public."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np, pandas as pd
import style
from style import new, save, BLUE, ORANGE, MUTE, INK, SUB
import matplotlib.pyplot as plt
D, OUT = sys.argv[1], sys.argv[2]
style.OUT = OUT

# 1. Titanic: survival by family group within class
t = pd.read_csv(f"{D}/titanic.csv")
t["fam"] = t.sibsp + t.parch
t["fg"] = pd.cut(t.fam, [-1, 0, 3, 20], labels=["Alone", "1–3 relatives", "4 or more"])
g = t.groupby(["pclass", "fg"], observed=True).survived.agg(["size", "mean"])
print(g)
fig, ax = new(8, 4.8)
cols = {"Alone": MUTE, "1–3 relatives": BLUE, "4 or more": ORANGE}
w = 0.26
for j, f in enumerate(cols):
    for i, c in enumerate([1, 2, 3]):
        n, m = g.loc[(c, f)]
        x = i + (j - 1) * w
        ax.bar(x, m * 100, width=w * 0.92, color=cols[f], label=f if i == 0 else None)
        ax.text(x, m * 100 + 1.5, f"{m*100:.0f}%", ha="center", fontsize=9)
        ax.text(x, -6, f"n={int(n)}", ha="center", fontsize=7.5, color=SUB)
ax.set_xticks([0, 1, 2]); ax.set_xticklabels(["First class", "Second class", "Third class"])
ax.tick_params(axis="x", pad=14)
ax.set_ylim(-9, 122); ax.set_yticks([0, 25, 50, 75, 100]); ax.set_ylabel("Share who survived (%)")
ax.legend(frameon=False, fontsize=9, ncol=3, loc="upper left")
ax.set_title("Big families fared worst, above all in third class")
save(fig, "titanic-stayed", "family-size", "Source: 891-passenger training set (seaborn-data copy). Relatives = siblings, spouses, parents and children aboard. Second class 4+ has only 2 people.")

# 2. Healthy and sick years, 2016 (IHME)
h = pd.read_csv(f"{D}/owid/datasets/Healthy Life Expectancy - IHME/Healthy Life Expectancy - IHME.csv")
h.columns = ["Entity", "Year", "hale", "le", "yld"]
names = {"Indonesia": "Indonesia", "Philippines": "Philippines", "Vietnam": "Vietnam", "Malaysia": "Malaysia", "Thailand": "Thailand", "China": "China", "South Korea": "South Korea", "Japan": "Japan", "World": "World"}
x = h[(h.Year == 2016) & h.Entity.isin(names)].set_index("Entity").loc[list(names)[::-1]]
print(x)
fig, ax = new(8, 4.8)
y = np.arange(len(x))
ax.barh(y, x.hale, color=[BLUE if e == "Indonesia" else MUTE for e in x.index], height=0.62, label="Healthy years")
ax.barh(y, x.yld, left=x.hale, color=ORANGE, height=0.62, label="Years in ill health")
for i, (e, r) in enumerate(x.iterrows()):
    ax.text(r["hale"] - 1, i, f"{r["hale"]:.1f}", va="center", ha="right", fontsize=8.5, color="white" if e == "Indonesia" else INK)
    ax.text(r["le"] + 0.6, i, f"+{r["yld"]:.1f} ill = {r["le"]:.1f}", va="center", fontsize=8.5, color=SUB)
ax.set_yticks(y); ax.set_yticklabels(x.index); ax.set_xlim(0, 100)
ax.set_xlabel("Years of life expected at birth, 2016")
ax.legend(frameon=False, fontsize=9, ncol=2, loc="lower left", bbox_to_anchor=(0, 1.0))
ax.set_title("Every country ends with about eight to eleven sick years", pad=30)
save(fig, "cost-of-waiting", "healthy-and-sick-years", "Source: IHME Global Burden of Disease via Our World in Data (owid-datasets), 2016. Sick years = years lived with disability.")
ii = h[h.Entity == "Indonesia"].set_index("Year")
print(ii.loc[[1990, 2016]])

# 3. Olympics: how many Games athletes attend, and medal rates
o = pd.read_csv(f"{D}/olympics.csv")
s = o[(o.season == "Summer") & (o.sport != "Art Competitions")]
a = s.groupby(["id", "games"]).medal.apply(lambda v: v.notna().any()).reset_index()
n = a.groupby("id").agg(games=("games", "nunique"), med=("medal", "any")).reset_index()
n["g"] = n.games.clip(upper=4)
share = n.g.value_counts(normalize=True).sort_index() * 100
rate = n.groupby("g").med.mean() * 100
cnt = n.g.value_counts().sort_index()
print(len(n), share.round(1).to_dict(), rate.round(1).to_dict(), cnt.to_dict())
labs = ["1 Games", "2 Games", "3 Games", "4 or more"]
fig, (a1, a2) = plt.subplots(1, 2, figsize=(9, 4.4))
a1.bar(labs, share.values, color=[BLUE, MUTE, MUTE, MUTE], width=0.6)
for i, v in enumerate(share.values): a1.text(i, v + 1.5, f"{v:.1f}%", ha="center", fontsize=9)
a1.set_ylim(0, 85); a1.set_title("Share of all athletes", fontsize=11); a1.tick_params(axis="x", labelsize=8.5)
a2.bar(labs, rate.values, color=[MUTE, MUTE, MUTE, ORANGE], width=0.6)
for i, v in enumerate(rate.values): a2.text(i, v + 1.5, f"{v:.1f}%", ha="center", fontsize=9)
a2.set_ylim(0, 85); a2.set_title("Share who ever won a medal", fontsize=11); a2.tick_params(axis="x", labelsize=8.5)
for ax_ in (a1, a2):
    ax_.spines[["top", "right"]].set_visible(False)
fig.suptitle("Most Olympians come once; the ones who stay are the winners", fontsize=12.5, fontweight="bold", x=0.02, ha="left")
save(fig, "achievement-society", "how-many-games", "Source: 120 years of Olympic history (sports-reference.com via TidyTuesday), Summer Games 1896–2016, no art competitions. 114,985 athletes.")
ina = s[s.noc == "INA"]
im = ina.dropna(subset=["medal"]).drop_duplicates(["games", "event", "medal"])
print("INA", ina.id.nunique(), ina.dropna(subset=["medal"]).id.nunique(), im.groupby("sport").size().to_dict(), im.year.min())

# 4. Marathon: more races, smaller races
r = pd.read_csv(f"{D}/m/data-raw/race_info/race_info.csv")
r = r[r.year.between(2000, 2013)]
k = r.groupby("year").agg(races=("finishers", "size"), med=("finishers", "median"), tot=("finishers", "sum"))
print(k)
fig, (a1, a2) = plt.subplots(2, 1, figsize=(8, 5.8), sharex=True)
a1.bar(k.index, k.races, color=BLUE, width=0.75)
for yy in [2000, 2013]: a1.text(yy, k.races[yy] + 15, f"{k.races[yy]}", ha="center", fontsize=9)
a1.set_ylabel("Races in the file"); a1.set_ylim(0, 900)
a2.plot(k.index, k.med, color=ORANGE, lw=2.4, marker="o", ms=3.5)
for yy in [2000, 2013]: a2.text(yy, k.med[yy] + 18, f"{k.med[yy]:.0f}", ha="center", fontsize=9)
a2.set_ylabel("Finishers in the\nmiddle race (median)"); a2.set_ylim(0, 400)
for ax_ in (a1, a2): ax_.spines[["top", "right"]].set_visible(False)
a1.set_title("Hundreds of marathons, and the typical one is small")
save(fig, "marathon", "races-and-runners", "Source: race_info table, data4marathons (Allen, Dechow, Pope & Wu 2017). Counts races in this file, which grows partly as coverage grows.")
nyc = pd.read_csv(f"{D}/m/data-raw/marathon_nyc/marathon_nyc.csv")
gg = nyc.groupby("year").agg(N=("age", "size"), women=("gender", lambda v: (v == "F").mean() * 100), over50=("age", lambda v: (v >= 50).mean() * 100), med_age=("age", "median"))
print(gg.round(1))
