"""Host advantage at the Summer Olympics 1948-2016, split into more athletes and more medals per athlete.

usage: python3 olympics_analysis.py OLYMPICS_CSV OUT_DIR NUMBERS.json
Data: 120 years of Olympic history (sports-reference.com via Kaggle, TidyTuesday 2021-07-27).
"""
import sys, os, json
import numpy as np, pandas as pd
sys.path.insert(0, os.path.dirname(__file__))
import style
from style import new, save, INK, SUB, MUTE, BLUE, ORANGE, AQUA
import matplotlib.pyplot as plt

src, out, numbers = sys.argv[1:4]
style.OUT = out
F = 'olimpiade-tuan-rumah'
SRC = 'Sumber: data Olimpiade 1896–2016 dari sports-reference.com (Kaggle, TidyTuesday). Grafik saya.'
N = {}
o = pd.read_csv(src); o = o[o.season == 'Summer']
HOST = {1948: ('GBR', 'London'), 1952: ('FIN', 'Helsinki'), 1956: ('AUS', 'Melbourne'), 1960: ('ITA', 'Roma'),
        1964: ('JPN', 'Tokyo'), 1968: ('MEX', 'Mexico City'), 1972: ('FRG', 'München'), 1976: ('CAN', 'Montreal'),
        1980: ('URS', 'Moskwa'), 1984: ('USA', 'Los Angeles'), 1988: ('KOR', 'Seoul'), 1992: ('ESP', 'Barcelona'),
        1996: ('USA', 'Atlanta'), 2000: ('AUS', 'Sydney'), 2004: ('GRE', 'Athena'), 2008: ('CHN', 'Beijing'),
        2012: ('GBR', 'London'), 2016: ('BRA', 'Rio de Janeiro')}
NAME = {'GBR': 'Inggris Raya', 'FIN': 'Finlandia', 'AUS': 'Australia', 'ITA': 'Italia', 'JPN': 'Jepang', 'MEX': 'Meksiko',
        'FRG': 'Jerman Barat', 'CAN': 'Kanada', 'URS': 'Uni Soviet', 'USA': 'Amerika Serikat', 'KOR': 'Korea Selatan',
        'ESP': 'Spanyol', 'GRE': 'Yunani', 'CHN': 'Tiongkok', 'BRA': 'Brasil'}
BOYCOTT = (1980, 1984)
med = o[o.medal.notna()].drop_duplicates(['year', 'event', 'noc', 'medal'])  # one medal per team
mt = med.groupby('year').size(); mc = med.groupby(['year', 'noc']).size()
ath = o.drop_duplicates(['year', 'id', 'noc']); at = ath.groupby('year').size(); ac = ath.groupby(['year', 'noc']).size()
years = sorted(o.year.unique())
def sh(y, n):
    return 100 * mc.get((y, n), 0) / mt[y], 100 * ac.get((y, n), 0) / at[y]
rows = []
for y, (n, city) in HOST.items():
    others = [yy for yy in years if yy != y and yy not in BOYCOTT and ac.get((yy, n), 0) > 0 and HOST.get(yy, ('',))[0] != n]
    near = sorted(others, key=lambda yy: (abs(yy - y), yy))[:2]
    hm, ha = sh(y, n); bm = np.mean([sh(yy, n)[0] for yy in near]); ba = np.mean([sh(yy, n)[1] for yy in near])
    rows.append(dict(year=y, noc=n, city=city, near=near, medals=int(mc.get((y, n), 0)), athletes=int(ac.get((y, n), 0)),
                     m_share=hm, m_base=bm, a_share=ha, a_base=ba, m_ratio=hm / bm, a_ratio=ha / ba, eff=(hm / ha) / (bm / ba)))
t = pd.DataFrame(rows)
x = t[~t.year.isin(BOYCOTT)]
N['hosts'] = len(x)
N['table'] = t.round(3).to_dict('records')
N['median_medal_ratio'] = round(float(x.m_ratio.median()), 2)
N['median_athlete_ratio'] = round(float(x.a_ratio.median()), 2)
N['median_eff_ratio'] = round(float(x.eff.median()), 2)
N['hosts_more_medals'] = int((x.m_ratio > 1).sum())
N['hosts_more_athletes_than_medals'] = int((x.a_ratio > x.m_ratio).sum())
N['hosts_eff_up'] = x[x.eff > 1][['year', 'noc', 'eff']].round(2).values.tolist()
N['medals_total'] = {int(y): int(mt[y]) for y in (1948, 2016)}; N['athletes_total'] = {int(y): int(at[y]) for y in (1948, 2016)}

lab = [f"{NAME[r.noc]} {r.year}" for r in t.itertuples()]
# 1. dumbbell: medal share before/after vs host year
fig, ax = new(9.5, 7.6)
for i, r in enumerate(t.itertuples()):
    grey = r.year in BOYCOTT
    ax.plot([r.m_base, r.m_share], [i, i], color=MUTE, lw=2, zorder=1)
    ax.scatter(r.m_base, i, color=MUTE if grey else BLUE, s=42, zorder=2)
    ax.scatter(r.m_share, i, color=MUTE if grey else ORANGE, s=56, zorder=3)
ax.set_xscale('log'); ax.set_xticks([0.2, 0.5, 1, 2, 5, 10, 20], ['0,2', '0,5', '1', '2', '5', '10', '20'])
ax.set_yticks(range(len(t)), [l + (' (boikot)' if y in BOYCOTT else '') for l, y in zip(lab, t.year)], fontsize=9)
ax.invert_yaxis(); ax.set_xlabel('porsi dari semua medali yang dibagikan (%), skala log')
ax.scatter([], [], color=BLUE, label='dua Olimpiade terdekat saat bukan tuan rumah (rata-rata)'); ax.scatter([], [], color=ORANGE, label='saat menjadi tuan rumah')
ax.legend(frameon=False, loc='upper left', bbox_to_anchor=(0.0, 0.565), fontsize=9)
ax.set_title(f"{N['hosts_more_medals']} dari {N['hosts']} tuan rumah memenangi porsi medali\nyang lebih besar di Olimpiade mereka sendiri")
save(fig, F, 'medal-share', SRC + ' Tanpa Moskwa 1980 dan Los Angeles 1984 dalam hitungan karena boikot. Medali beregu dihitung satu.')

# 2. athletes vs medals ratios
fig, ax = new(9.5, 6.2)
ax.plot([0.8, 4.2], [0.8, 4.2], color=MUTE, lw=1, ls='--')
ax.text(2.7, 2.83, 'garis: medali dan atlet naik sama cepat', color=SUB, fontsize=9, rotation=25)
OFF = {('MEX', 1968): (6, 2), ('ESP', 1992): (6, 3), ('ITA', 1960): (-62, 6), ('AUS', 1956): (-40, 9), ('GRE', 2004): (-30, 9),
       ('CAN', 1976): (6, 4), ('USA', 1996): (6, -12), ('FIN', 1952): (6, -12),
       ('JPN', 1964): (6, 5), ('GBR', 1948): (6, 4)}
for r in x.itertuples():
    ax.scatter(r.a_ratio, min(r.m_ratio, 4.0), color=ORANGE if r.a_ratio > r.m_ratio else BLUE, s=50, zorder=3)
    if (r.noc, r.year) in OFF:
        ax.annotate(f"{NAME[r.noc]} {r.year}" + (' (9,3x)' if r.m_ratio > 4 else ''), (r.a_ratio, min(r.m_ratio, 4.0)), textcoords='offset points', xytext=OFF[(r.noc, r.year)], fontsize=8, color=SUB)
ARR = dict(arrowstyle='-', color=MUTE, lw=0.8)
for noc, yr, xy in (('CHN', 2008, (1.12, 1.72)), ('GBR', 2012, (1.9, 0.97))):
    r = x[(x.noc == noc) & (x.year == yr)].iloc[0]
    ax.annotate(f"{NAME[noc]} {yr}", (r.a_ratio, r.m_ratio), xytext=xy, textcoords='data', fontsize=8, color=SUB, arrowprops=ARR)
ax.set_xlim(0.9, 3.7); ax.set_ylim(0.9, 4.2)
ax.set_xlabel('porsi atlet saat tuan rumah, dibanding biasanya (kali lipat)')
ax.set_ylabel('porsi medali saat tuan rumah,\ndibanding biasanya (kali lipat)')
ax.set_title(f"Di {N['hosts_more_athletes_than_medals']} dari {N['hosts']} tuan rumah, porsi atlet naik\nlebih cepat daripada porsi medali")
save(fig, F, 'athletes-vs-medals', SRC + ' Titik oranye = porsi atlet naik lebih cepat. Meksiko 1968 dipotong di batas atas grafik. Tidak semua titik diberi nama agar terbaca.')

# 3. medals per athlete
y3 = x.sort_values('eff')
fig, ax = new(9.5, 6.0)
cols = [ORANGE if v < 1 else BLUE for v in y3.eff]
ax.barh(range(len(y3)), (y3.eff - 1) * 100, color=cols, height=0.65)
ax.axvline(0, color=INK, lw=0.8)
ax.set_yticks(range(len(y3)), [f"{NAME[n]} {y}" for n, y in zip(y3.noc, y3.year)], fontsize=9)
ax.set_xlabel('perubahan medali per atlet saat tuan rumah, dibanding biasanya (%)')
ax.set_xlim(-55, 60)
for i, v in enumerate(y3.eff):
    s = f"{(v - 1) * 100:+.0f}%".replace('-', '−')
    if v > 1.6:
        ax.text(57, i, f"+{(v - 1) * 100:.0f}% →", va='center', ha='right', fontsize=8.5, color='white', weight='bold'); continue
    ax.text(min((v - 1) * 100, 58) + (1.5 if v >= 1 else -1.5), i, s, va='center', ha='left' if v >= 1 else 'right', fontsize=8.5, color=INK)
ax.set_title(f"Per atlet, tuan rumah biasanya lebih jarang dapat medali.\nMediannya {100 * (N['median_eff_ratio'] - 1):.0f}%".replace('-', 'minus '))
save(fig, F, 'medals-per-athlete', SRC + ' Medali per atlet = porsi medali dibagi porsi atlet. Meksiko 1968 dipotong; nilainya +303%.')

# 5. same individual events: entrants per event and medals per entrant, host year vs nearest two Games
mm = o[o.medal.notna()].groupby(['year', 'event', 'noc', 'medal']).id.nunique()
team = mm[mm > 1].reset_index()[['year', 'event']].drop_duplicates().assign(is_team=1)
ind = o.merge(team, how='left', on=['year', 'event']); ind = ind[ind.is_team.isna()]  # individual events only
srows = []
for r in x.itertuples():
    h = ind[(ind.year == r.year) & (ind.noc == r.noc)]; b = ind[ind.year.isin(r.near) & (ind.noc == r.noc)]
    common = set(h.event) & set(b.event); hc = h[h.event.isin(common)]; bc = b[b.event.isin(common)]
    srows.append(dict(year=r.year, noc=r.noc, events=len(common),
                      ent_host=hc.groupby('event').id.nunique().mean(), ent_base=bc.groupby(['year', 'event']).id.nunique().mean(),
                      mpe_host=hc.medal.notna().mean(), mpe_base=bc.medal.notna().mean()))
s5 = pd.DataFrame(srows)
N['same_events'] = s5.round(3).to_dict('records')
N['same_entrants_ratio_median'] = round(float((s5.ent_host / s5.ent_base).median()), 2)
N['same_medals_per_entrant_ratio_median'] = round(float((s5.mpe_host / s5.mpe_base).median()), 2)
N['same_medals_per_entrant_up'] = int((s5.mpe_host > s5.mpe_base).sum())
N['same_entrants_up'] = int((s5.ent_host > s5.ent_base).sum())
fig, ax = new(9.5, 6.4)
lim = 26
ax.plot([0, lim], [0, lim], color=MUTE, lw=1, ls='--')
ax.text(19.5, 17.6, 'garis: sama seperti biasanya', color=SUB, fontsize=9, rotation=33)
for r in s5.itertuples():
    up = r.mpe_host > r.mpe_base
    ax.scatter(100 * r.mpe_base, 100 * r.mpe_host, color=BLUE if up else ORANGE, s=50, zorder=3)
LBL = {('CHN', 2008): (-90, 4), ('USA', 1996): (6, -12), ('GBR', 2012): (6, -12), ('ITA', 1960): (6, 2), ('ESP', 1992): (6, 2), ('FIN', 1952): (6, -10), ('MEX', 1968): (6, 2)}
for r in s5.itertuples():
    if (r.noc, r.year) in LBL:
        ax.annotate(f"{NAME[r.noc]} {r.year}", (100 * r.mpe_base, 100 * r.mpe_host), textcoords='offset points', xytext=LBL[(r.noc, r.year)], fontsize=8, color=SUB)
ax.set_xlim(0, lim); ax.set_ylim(0, lim)
ax.set_xlabel('medali per 100 kali bertanding di dua Olimpiade terdekat (biasanya)')
ax.set_ylabel('medali per 100 kali bertanding\nsaat menjadi tuan rumah')
ax.set_title(f"Di nomor perorangan yang biasa mereka ikuti, peluang medali\nsetiap kali bertanding hampir sama seperti biasanya")
save(fig, F, 'same-events', SRC + ' Hanya nomor perorangan yang diikuti negara itu baik saat tuan rumah maupun di dua Olimpiade terdekat. Satu atlet di dua nomor dihitung dua kali bertanding. Biru = naik, oranye = turun.')

# 4. Indonesia at the Asian Games (Wikipedia, "Indonesia at the Asian Games", medal table by Games)
INA = {2010: (216, 4, 26), 2014: (186, 4, 20), 2018: (938, 31, 98), 2022: (415, 7, 36)}
N['ina'] = INA
fig, axs = plt.subplots(1, 2, figsize=(11, 4.4))
ys = list(INA)
for ax, k, name in ((axs[0], 0, 'Jumlah atlet Indonesia'), (axs[1], 1, 'Medali emas Indonesia')):
    v = [INA[y][k] for y in ys]
    ax.bar([str(y) for y in ys], v, color=[ORANGE if y == 2018 else MUTE for y in ys], width=0.6)
    for i, vv in enumerate(v): ax.text(i, vv * 1.02 + 0.3, str(vv), ha='center', va='bottom', fontsize=10, color=INK)
    ax.set_ylim(0, max(v) * 1.18); ax.set_title(name, fontsize=12)
fig.suptitle('Asian Games 2018 di Jakarta dan Palembang: atlet lima kali lipat, emas hampir delapan kali lipat', x=0.01, ha='left', fontsize=13, weight='bold')
save(fig, F, 'indonesia-asian-games', 'Sumber: Wikipedia, “Indonesia at the Asian Games”, tabel medali per penyelenggaraan. Grafik saya. 2018 = Indonesia tuan rumah.')

json.dump(N, open(numbers, 'w'), indent=1, default=str)
print(json.dumps({k: v for k, v in N.items() if k != 'table'}, indent=1, default=str))
