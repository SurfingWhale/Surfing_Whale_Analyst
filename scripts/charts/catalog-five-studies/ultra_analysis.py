"""100-mile trail races 2012-2021 (ITRA results via Benjamin Nowak / TidyTuesday): gender gap and age.

usage: python3 ultra_analysis.py RACE_CSV RANKINGS_CSV OUT_DIR NUMBERS.json
"""
import sys, os, json
import numpy as np, pandas as pd
sys.path.insert(0, os.path.dirname(__file__))
import style
from style import new, save, INK, SUB, MUTE, BLUE, ORANGE, AQUA
import matplotlib.pyplot as plt

race_p, rank_p, out, numbers = sys.argv[1:5]
style.OUT = out
F = 'ultra-100-mil'
SRC = 'Sumber: hasil lomba ITRA 2012–2021, dihimpun Benjamin Nowak (TidyTuesday). Grafik saya.'
N = {}
r = pd.read_csv(race_p); u = pd.read_csv(rank_p)
r['year'] = pd.to_datetime(r.date).dt.year
r = r[(r.participation.str.lower() == 'solo') & (r.distance >= 150)]
d = u.merge(r[['race_year_id', 'year', 'distance', 'event', 'race', 'country']], on='race_year_id')
d = d[d.time_in_seconds.notna() & d.gender.isin(['M', 'W'])].copy()
N['races'] = int(d.race_year_id.nunique()); N['finishers'] = len(d)
N['finishers_w'] = int((d.gender == 'W').sum())
N['distance_median_km'] = float(r[r.race_year_id.isin(d.race_year_id)].distance.median())
N['share_w'] = round(100 * N['finishers_w'] / N['finishers'], 1)
yr = d.groupby('year').agg(n=('gender', 'size'), w=('gender', lambda g: (g == 'W').mean() * 100), races=('race_year_id', 'nunique'))
N['by_year'] = {int(k): [int(v.n), round(float(v.w), 1), int(v.races)] for k, v in yr.iterrows()}

# ---- UTMB 2021
x = d[(d.year == 2021) & (d.race == 'UTMB®')]
s = x.groupby('gender').time_in_seconds.agg(['size', 'mean', 'median', 'min'])
N['utmb2021'] = {g: {k: round(float(v) / 3600, 2) if k != 'size' else int(v) for k, v in s.loc[g].items()} for g in s.index}
fig, ax = new(9.5, 4.8)
bins = np.arange(20, 47, 1)
ax.hist(x[x.gender == 'M'].time_in_seconds / 3600, bins=bins, color=BLUE, alpha=0.85, label=f"Laki-laki ({s.loc['M','size']:,} orang)".replace(',', '.'))
ax2 = ax.twinx()
ax2.hist(x[x.gender == 'W'].time_in_seconds / 3600, bins=bins, histtype='step', lw=2.2, color=ORANGE, label=f"Perempuan ({s.loc['W','size']} orang)")
ax2.set_ylabel('jumlah perempuan', color=ORANGE); ax2.tick_params(axis='y', colors=ORANGE); ax2.grid(False)
ax2.spines['right'].set_visible(True); ax2.spines['right'].set_color(ORANGE)
for g, col in (('M', BLUE), ('W', ORANGE)):
    ax.axvline(s.loc[g, 'mean'] / 3600, color=col, ls='--', lw=1.4)
ax.set_xlabel('waktu finis (jam)'); ax.set_ylabel('jumlah laki-laki', color=BLUE)
h1, l1 = ax.get_legend_handles_labels(); h2, l2 = ax2.get_legend_handles_labels()
ax.legend(h1 + h2, l1 + l2, frameon=False, loc='upper left', fontsize=9)
ax.set_title('Di UTMB 2021, rata-rata perempuan finis sedikit lebih cepat.\nTapi pemenang perempuannya 1 jam 45 menit di belakang')
save(fig, F, 'utmb-2021', SRC + ' Garis putus-putus = rata-rata waktu finis. Skala kiri laki-laki, skala kanan perempuan.')

# ---- gap at the same rank and at the same percentile, races with >= 20 women finishers
rows = []
for rid, g in d.groupby('race_year_id'):
    m = np.sort(g[g.gender == 'M'].time_in_seconds.values); w = np.sort(g[g.gender == 'W'].time_in_seconds.values)
    if len(w) < 20 or len(m) < 20: continue
    row = {'rid': rid, 'nw': len(w), 'nm': len(m)}
    for k in range(1, 11): row[f'k{k}'] = 100 * (w[k - 1] / m[k - 1] - 1)
    for p in range(5, 100, 5): row[f'p{p}'] = 100 * (np.quantile(w, p / 100) / np.quantile(m, p / 100) - 1)
    slow = max(m[-1], w[-1])
    row['m90_slow'] = np.quantile(m, .9) / slow; row['w90_slow'] = np.quantile(w, .9) / slow
    row['m10_slow'] = np.quantile(m, .1) / slow; row['w10_slow'] = np.quantile(w, .1) / slow
    row['mean'] = 100 * (w.mean() / m.mean() - 1); row['median'] = 100 * (np.median(w) / np.median(m) - 1)
    rows.append(row)
t = pd.DataFrame(rows)
N['gap_races'] = len(t); N['gap_men_per_woman'] = round(float((t.nm / t.nw).median()), 1)
N['gap_rank'] = {k: round(float(t[f'k{k}'].median()), 1) for k in range(1, 11)}
N['gap_pct'] = {p: round(float(t[f'p{p}'].median()), 1) for p in range(5, 100, 5)}
N['vs_slowest'] = {c: round(float(100 * t[c].median()), 1) for c in ('m10_slow', 'w10_slow', 'm90_slow', 'w90_slow')}
N['gap_mean'] = round(float(t['mean'].median()), 1); N['gap_median'] = round(float(t['median'].median()), 1)
N['gap_pct_iqr'] = {p: [round(float(t[f'p{p}'].quantile(.25)), 1), round(float(t[f'p{p}'].quantile(.75)), 1)] for p in (10, 50, 90)}
fig, ax = new(9.5, 5.0)
ps = list(range(5, 100, 5))
lo = [t[f'p{p}'].quantile(.25) for p in ps]; hi = [t[f'p{p}'].quantile(.75) for p in ps]
ax.fill_between(ps, lo, hi, color=ORANGE, alpha=0.18, lw=0, label='setengah lomba di tengah')
ax.plot(ps, [N['gap_pct'][p] for p in ps], color=ORANGE, lw=2.6, marker='o', ms=4, label='median semua lomba')
ax.axhline(0, color=INK, lw=0.8)
ax.set_xticks([5, 10, 25, 50, 75, 90, 95], ['5%\n(depan)', '10%', '25%', '50%', '75%', '90%', '95%\n(belakang)'])
ax.set_xlabel('posisi di dalam kelompok masing-masing (persentil waktu finis)')
ax.set_ylabel('perempuan lebih lambat dari laki-laki (%)')
for p in (10, 50, 90):
    ax.annotate(f"{N['gap_pct'][p]:.1f}%".replace('.', ','), (p, N['gap_pct'][p]), textcoords='offset points', xytext=(0, 9), ha='center', fontsize=10, weight='bold', color=INK)
ax.legend(frameon=False, loc='upper right', fontsize=9)
ax.set_title('Di depan, perempuan 8 sampai 10% lebih lambat.\nDi belakang, selisihnya hampir hilang')
save(fig, F, 'gap-by-percentile', SRC + f" {N['gap_races']} lomba 100 mil dengan sedikitnya 20 finisher perempuan dan 20 laki-laki. Waktu perempuan dibandingkan waktu laki-laki di persentil yang sama.")

# ---- gap at equal rank
fig, ax = new(9.5, 4.4)
ks = list(range(1, 11))
ax.bar(ks, [N['gap_rank'][k] for k in ks], color=MUTE, width=0.65)
ax.bar([1], [N['gap_rank'][1]], color=ORANGE, width=0.65)
for k in ks:
    ax.text(k, N['gap_rank'][k] + 0.5, f"{N['gap_rank'][k]:.0f}%", ha='center', va='bottom', fontsize=9.5, color=INK)
ax.set_xticks(ks, ['juara'] + [f'ke-{k}' for k in ks[1:]]); ax.set_ylim(0, max(N['gap_rank'].values()) * 1.18)
ax.set_xlabel('perempuan tercepat ke-k dibanding laki-laki tercepat ke-k di lomba yang sama')
ax.set_ylabel('perempuan lebih lambat (%)')
ax.set_title(f"Juara perempuan rata-rata {N['gap_rank'][1]:.0f}% lebih lambat dari juara laki-laki.\nSebagian karena laki-lakinya {N['gap_men_per_woman']:.0f} kali lebih banyak")
save(fig, F, 'gap-by-rank', SRC + ' Median dari lomba yang sama dengan grafik sebelumnya.')

# ---- age. The file's age is the runner's age when the data was collected in 2021,
# not on race day: the same runner shows the same age in every year. Age on race day ~ age - (2021 - year).
d['age_race'] = np.where((d.age >= 18) & (d.age <= 90), d.age - (2021 - d.year), np.nan)
same = d.groupby('runner').agg(ny=('year', 'nunique'), na=('age', 'nunique'))
N['age_constant_share'] = round(float((same[same.ny >= 3].na == 1).mean() * 100), 1)
a = d[(d.age_race >= 18) & (d.age_race <= 85)].copy()
N['age_median'] = {g: float(a[a.gender == g].age_race.median()) for g in ('M', 'W')}
N['age_share_40plus'] = round(float((a.age_race >= 40).mean() * 100), 1)
N['age_share_under30'] = round(float((a.age_race < 30).mean() * 100), 1)
a['pct'] = a.groupby(['race_year_id', 'gender']).time_in_seconds.rank(pct=True)
groups = [(18, 29, '18–29'), (30, 34, '30–34'), (35, 39, '35–39'), (40, 44, '40–44'), (45, 49, '45–49'), (50, 54, '50–54'), (55, 59, '55–59'), (60, 85, '60+')]
a['ag'] = pd.cut(a.age_race, [17, 29, 34, 39, 44, 49, 54, 59, 85], labels=[g[2] for g in groups])
pa = a.groupby(['ag', 'gender'], observed=True).agg(n=('pct', 'size'), pct=('pct', 'median'))
N['age_groups'] = {f'{k[0]} {k[1]}': [int(v.n), round(float(100 * (1 - v.pct)), 1)] for k, v in pa.iterrows()}
top = a[a['rank'] <= 3]
N['podium_age_median'] = float(top.age_race.median())
fig, axs = plt.subplots(1, 2, figsize=(12, 4.6))
ax = axs[0]
labs = [g[2] for g in groups]
for j, (g, col, name) in enumerate((('M', BLUE, 'Laki-laki'), ('W', ORANGE, 'Perempuan'))):
    n = [pa.loc[(l, g), 'n'] if (l, g) in pa.index else 0 for l in labs]
    share = 100 * np.array(n) / sum(n)
    ax.bar(np.arange(len(labs)) + (j - 0.5) * 0.38, share, width=0.36, color=col, label=name)
ax.set_xticks(range(len(labs)), labs, fontsize=9); ax.set_ylabel('porsi finisher (%)'); ax.legend(frameon=False, fontsize=9)
ax.set_title('Siapa yang finis: kebanyakan umur 35 sampai 49', fontsize=12)
ax = axs[1]
for g, col, name in (('M', BLUE, 'Laki-laki'), ('W', ORANGE, 'Perempuan')):
    v = [100 * (1 - pa.loc[(l, g), 'pct']) if (l, g) in pa.index else np.nan for l in labs]
    ax.plot(range(len(labs)), v, color=col, lw=2.4, marker='o', ms=5, label=name)
ax.axhline(50, color=MUTE, lw=1, ls='--')
ax.set_xticks(range(len(labs)), labs, fontsize=9); ax.set_ylabel('mengalahkan berapa persen\nsesama jenis kelamin di lomba itu')
ax.set_title('Siapa yang cepat: paling cepat di bawah 35', fontsize=12)
fig.suptitle('Lari 100 mil adalah olahraga usia 40-an', x=0.01, ha='left', fontsize=14, weight='bold')
save(fig, F, 'age', SRC + ' Umur dihitung ulang ke hari lomba: berkas aslinya mencatat umur pelari saat data dikumpulkan pada 2021.')

# ---- growth and women's share
fig, ax = new(9.5, 4.6)
ys = [y for y in N['by_year']]
ax.bar(ys, [N['by_year'][y][0] for y in ys], color=MUTE, width=0.7)
ax.set_ylabel('jumlah finisher di data'); ax.set_xticks(ys, [str(y) for y in ys])
ax2 = ax.twinx(); ax2.plot(ys, [N['by_year'][y][1] for y in ys], color=ORANGE, lw=2.6, marker='o')
ax2.set_ylim(0, 30); ax2.set_ylabel('porsi perempuan (%)', color=ORANGE); ax2.tick_params(axis='y', colors=ORANGE); ax2.grid(False)
ax2.spines['right'].set_visible(True); ax2.spines['right'].set_color(ORANGE)
for y in ys: ax2.text(y, N['by_year'][y][1] + 1.2, f"{N['by_year'][y][1]:.0f}%", ha='center', fontsize=8.5, color=ORANGE)
ax.set_title('Jumlah finisher naik sampai 2019,\ntapi porsi perempuan tetap sekitar 15%')
save(fig, F, 'women-share', SRC + ' Batang = finisher lomba 100 mil yang tercatat di data, bukan seluruh pelari di dunia. 2020 turun karena pandemi, dan data 2021 hanya sampai awal September.')

json.dump(N, open(numbers, 'w'), indent=1, default=str)
print(json.dumps(N, indent=1, default=str))
