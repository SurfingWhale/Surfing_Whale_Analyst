"""Charts for the deeper versions of four published studies (Dec 2026).
Run: python3 -I charts.py <data_dir> <out_dir>
data_dir holds owid/energy.csv, owid/co2.csv, gppd/gppd.csv, cpi/cpi.csv (all public)."""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pandas as pd
import style
from style import new, save, BLUE, ORANGE, MUTE, INK, SUB, AQUA
D, OUT = sys.argv[1], sys.argv[2]
style.OUT = OUT
SRC_E = "Source: Our World in Data energy dataset (Ember, Energy Institute), downloaded 12 Dec 2026. 2024 figures may still be revised."
SRC_C = "Source: Our World in Data CO₂ dataset (Global Carbon Budget), downloaded 12 Dec 2026."
SRC_P = "Source: World Bank consumer price index (annual average), via the datahub.io cpi dataset on GitHub. Each line starts at Rp 1 million in its own year."
SRC_G = "Source: WRI Global Power Plant Database v1.3.0 (2021). Five plants placed by their names; eight left unplaced."

e = pd.read_csv(f"{D}/owid/energy.csv")
c = pd.read_csv(f"{D}/owid/co2.csv")

# 1. Carbon per kWh, 2000-2024
fig, ax = new(8, 4.6)
names = {"Indonesia": "Indonesia", "World": "World", "Vietnam": "Vietnam", "Thailand": "Thailand", "China": "China", "India": "India"}
for k in ["India", "Vietnam", "World", "Indonesia"]:
    s = e[(e.country == k) & e.year.between(2000, 2024)].set_index("year").carbon_intensity_elec
    col = BLUE if k == "Indonesia" else (INK if k == "World" else MUTE)
    lw = 2.6 if k in ("Indonesia", "World") else 1.4
    ax.plot(s.index, s.values, color=col, lw=lw)
    ax.text(2024.4, s.iloc[-1] + {"Vietnam": 12, "World": -12}.get(k, 0), f"{k} {s.iloc[-1]:.0f}", va="center", fontsize=9.5, color=col if col != MUTE else SUB)
ax.set_xlim(2000, 2028.5); ax.set_ylim(250, 850)
ax.set_ylabel("grams of CO₂ per kWh generated")
ax.set_title("Indonesia's kWh got dirtier; the world's got cleaner")
save(fig, "electricity", "carbon-per-kwh", SRC_E)

# 2. kWh per person 2024
fig, ax = new(8, 4.4)
rows = []
for k in ["Malaysia", "World", "Vietnam", "Thailand", "India", "Indonesia", "Philippines"]:
    rows.append((k, float(e[(e.country == k) & (e.year == 2024)].per_capita_electricity.iloc[0])))
rows = rows[::-1]
ax.barh([r[0] for r in rows], [r[1] for r in rows], color=[BLUE if r[0] == "Indonesia" else MUTE for r in rows], height=0.6)
for i, r in enumerate(rows): ax.text(r[1] + 60, i, f"{r[1]:,.0f}", va="center", fontsize=10)
ax.set_xlabel("kWh generated per person in 2024"); ax.grid(axis="y", visible=False); ax.set_xlim(0, 6400)
ax.set_title("Per person, Indonesia makes under half of Thailand's power")
save(fig, "electricity", "kwh-per-person", SRC_E)

# 3. Land-use CO2 spikes
fig, ax = new(8, 4.6)
i = c[(c.country == "Indonesia") & c.year.between(1990, 2025)].set_index("year")
lu = i.land_use_change_co2; fo = i.co2
spikes = {1997, 2006, 2015}
ax.bar(lu.index, lu.values, color=[ORANGE if y in spikes else MUTE for y in lu.index], width=0.75, label="Land use (fires, peat, clearing)")
ax.plot(fo.index, fo.values, color=BLUE, lw=2.4, label="Fossil fuels and industry")
for y in spikes: ax.text(y, lu[y] + 50, f"{y}\n{lu[y]:,.0f}", ha="center", fontsize=9, color=INK)
ax.set_ylabel("million tonnes of CO₂"); ax.set_ylim(0, 3000); ax.legend(frameon=False, loc="upper right", fontsize=9.5)
ax.set_title("Indonesia's land emissions jump in drought years, then fall back")
save(fig, "emissions", "land-use-spikes", SRC_C)

# 4. Fossil CO2 per person 2024
fig, ax = new(8, 4.4)
rows = []
for k in ["United States", "China", "Malaysia", "World", "Thailand", "Vietnam", "Indonesia", "India", "Philippines"]:
    rows.append((k, float(c[(c.country == k) & (c.year == 2024)].co2_per_capita.iloc[0])))
rows = rows[::-1]
ax.barh([r[0] for r in rows], [r[1] for r in rows], color=[BLUE if r[0] == "Indonesia" else MUTE for r in rows], height=0.6)
for j, r in enumerate(rows): ax.text(r[1] + 0.15, j, f"{r[1]:.2f}", va="center", fontsize=10)
ax.set_xlabel("tonnes of fossil CO₂ per person in 2024"); ax.grid(axis="y", visible=False); ax.set_xlim(0, 16)
ax.set_title("Per person, Indonesia's fossil CO₂ is below the world's")
save(fig, "emissions", "co2-per-person", SRC_C)

# 5. Envelopes started in different years
cpi = pd.read_csv(f"{D}/cpi/cpi.csv"); p = cpi[cpi["Country Code"] == "IDN"].set_index("Year").CPI
fig, ax = new(8, 4.8)
for s, col in [(2000, MUTE), (2005, MUTE), (2010, MUTE), (2015, MUTE), (2020, BLUE)]:
    ys = list(range(s, 2026)); v = [1e6 * p[s] / p[y] / 1000 for y in ys]
    col = BLUE if s == 2010 else (INK if s == 2000 else MUTE)
    ax.plot(ys, v, color=col, lw=2.4 if s in (2000, 2010) else 1.5)
    ax.text(2025.3, v[-1], f"from {s}: {v[-1]:.0f}k", va="center", fontsize=9.5, color=col if col != MUTE else SUB)
ax.axhline(500, color=SUB, lw=0.9, ls="--"); ax.text(2000.2, 515, "half gone", fontsize=9, color=SUB)
ax.set_xlim(2000, 2030); ax.set_ylim(0, 1050); ax.set_ylabel("buying power left, thousand rupiah")
ax.set_title("Half gone in 8 years from 2000; not yet from 2010")
save(fig, "purchasing-power", "envelopes-by-year", SRC_P)

# 6. Region capacity, as listed and after placing five plants (outside Java)
fig, ax = new(8, 4.4)
reg = [("Sumatra", 7424.0, 7649.0), ("Sulawesi", 2075.8, 2075.8), ("Bali-Nusa Tenggara", 1194.8, 1224.8), ("Kalimantan", 810.0, 884.0), ("Maluku-Papua", 216.1, 216.1), ("No reliable location", 451.0, 122.0)][::-1]
import numpy as np
y = np.arange(len(reg))
ax.barh(y + 0.18, [r[1] for r in reg], height=0.34, color=MUTE, label="As listed")
ax.barh(y - 0.18, [r[2] for r in reg], height=0.34, color=BLUE, label="Five plants placed by name")
for k, r in enumerate(reg):
    ax.text(r[2] + 80, k - 0.18, f"{r[2]:,.0f} MW", va="center", fontsize=9.5)
ax.set_yticks(y, [r[0] for r in reg]); ax.grid(axis="y", visible=False); ax.set_xlim(0, 9000)
ax.set_xlabel("listed capacity, MW (Java, 36,580 MW, left out)"); ax.legend(frameon=False, loc="lower right", fontsize=9.5)
ax.set_title("Five plants placed by name lift Kalimantan by 9%")
save(fig, "power-plants", "placed-by-name", SRC_G)
print("ok")
