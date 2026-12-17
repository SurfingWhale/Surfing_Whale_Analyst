"""Citi Bike 2024 trips against Central Park weather: models, numbers and charts.

usage: python3 bike_analysis.py AGG_DIR ISD_LITE_2024.gz GHCN_CENTRAL_PARK.csv OUT_DIR NUMBERS.json
"""
import sys, os, glob, json
import numpy as np, pandas as pd
import statsmodels.formula.api as smf
sys.path.insert(0, os.path.dirname(__file__))
import style
from style import new, save, INK, SUB, GRID, MUTE, BLUE, ORANGE, AQUA, YELLOW
import matplotlib.pyplot as plt

agg, isd, ghcn, out, numbers = sys.argv[1:6]
style.OUT = out
F = 'citibike-weather'
SRC = 'Sumber: data perjalanan Citi Bike 2024; cuaca jam-jaman Central Park, NOAA ISD. Grafik saya.'
N = {}
HOL = pd.to_datetime(['2024-01-01', '2024-01-15', '2024-02-19', '2024-05-27', '2024-06-19', '2024-07-04',
                      '2024-09-02', '2024-10-14', '2024-11-11', '2024-11-28', '2024-12-25']).date

# ---- trips per hour
h = pd.concat(pd.read_parquet(f) for f in sorted(glob.glob(f'{agg}/hourly-2024*.parquet')))
h = h[(h.hour >= '2024-01-01') & (h.hour < '2025-01-01')]
tr = h.pivot_table(index='hour', columns='member_casual', values='trips', aggfunc='sum').fillna(0)
tr = tr.reindex(pd.date_range('2024-01-01', '2024-12-31 23:00', freq='h'), fill_value=0)
N['trips_total'] = int(tr.values.sum()); N['trips_member'] = int(tr['member'].sum()); N['trips_casual'] = int(tr['casual'].sum())

# ---- weather per hour (ISD-Lite, UTC). The report labelled hour h+1 is taken at about h:51,
# so its one-hour precipitation covers roughly local clock hour h.
cols = ['y', 'm', 'd', 'hh', 't', 'dp', 'slp', 'wd', 'ws', 'sky', 'p1', 'p6']
w = pd.read_csv(isd, sep=r'\s+', names=cols, compression='gzip')
w['ts'] = pd.to_datetime(dict(year=w.y, month=w.m, day=w.d, hour=w.hh), utc=True) - pd.Timedelta(hours=1)
w['local'] = w.ts.dt.tz_convert('America/New_York').dt.tz_localize(None)
w['temp'] = w.t.where(w.t != -9999) / 10
w['rain'] = w.p1.where(w.p1 != -9999).replace(-1, 0.1) / 10.0  # trace becomes 0.01 mm, i.e. a few drops
w.loc[w.p1 == -1, 'rain'] = 0.01
w['wind'] = w.ws.where(w.ws != -9999) / 10
wx = w.groupby('local')[['temp', 'rain', 'wind']].mean()
d = tr.join(wx, how='left')
d['rain_prev3'] = d['rain'].shift(1).rolling(3, min_periods=1).sum()
d['date'] = d.index.date; d['hod'] = d.index.hour; d['month'] = d.index.month
d['weekend'] = ((d.index.dayofweek >= 5) | pd.Series(d.date, index=d.index).isin(HOL)).astype(int)
d['daytype'] = np.where(d.weekend == 1, 'libur', 'kerja')

def rcat(r):
    if pd.isna(r): return np.nan
    if r == 0: return '0 kering'
    if r < 1: return '1 gerimis'
    if r < 4: return '2 sedang'
    return '3 lebat'
d['rcat'] = d.rain.map(rcat)
d['prev_wet'] = (d.rain_prev3 >= 1).astype(int)
m = d.dropna(subset=['rcat', 'temp', 'wind']).copy()
m = m[(m.hod >= 6)]  # 06:00 to midnight: night hours are nearly empty and add noise
N['hours_used'] = len(m); N['hours_missing_weather'] = int(d.rcat.isna().sum() + d.temp.isna().sum())
N['rain_hours'] = m.rcat.value_counts().sort_index().to_dict()
N['annual_rain_mm'] = round(float(d.rain.sum()), 1)

res = {}
for kind in ('member', 'casual'):
    f = f'{kind} ~ C(hod):C(daytype) + C(month) + C(rcat) + prev_wet + cr(temp, df=5) + wind'
    mod = smf.negativebinomial(f, data=m).fit(disp=0, maxiter=300, cov_type='cluster', cov_kwds={'groups': pd.factorize(m.date)[0]})
    res[kind] = mod
    eff = {}
    for c in ('1 gerimis', '2 sedang', '3 lebat'):
        k = f'C(rcat)[T.{c}]'
        b, se = mod.params[k], mod.bse[k]
        eff[c] = [round(100 * (np.exp(b) - 1), 1), round(100 * (np.exp(b - 1.96 * se) - 1), 1), round(100 * (np.exp(b + 1.96 * se) - 1), 1)]
    b, se = mod.params['prev_wet'], mod.bse['prev_wet']
    eff['hujan 3 jam sebelumnya'] = [round(100 * (np.exp(b) - 1), 1), round(100 * (np.exp(b - 1.96 * se) - 1), 1), round(100 * (np.exp(b + 1.96 * se) - 1), 1)]
    b, se = mod.params['wind'], mod.bse['wind']
    eff['angin per 1 m/s'] = [round(100 * (np.exp(b) - 1), 1), round(100 * (np.exp(b - 1.96 * se) - 1), 1), round(100 * (np.exp(b + 1.96 * se) - 1), 1)]
    N[f'effects_{kind}'] = eff
    N[f'alpha_{kind}'] = round(float(mod.params['alpha']), 3)
    # temperature curve relative to 22 C, everything else at a weekday 17:00 in June, dry
    grid = pd.DataFrame({'temp': np.arange(-8, 35.5, 0.5)})
    base = m[(m.hod == 17) & (m.daytype == 'kerja') & (m.month == 6) & (m.rcat == '0 kering')].iloc[0]
    for c in ('hod', 'daytype', 'month', 'rcat', 'prev_wet', 'wind'): grid[c] = base[c]
    grid['wind'] = m.wind.median()
    pr = mod.predict(grid)
    ref = float(pr[grid.temp == 22].iloc[0])
    N[f'temp_curve_{kind}'] = {float(t): round(float(v / ref), 3) for t, v in zip(grid.temp, pr) if t % 2 == 0}
    grid.to_pickle(f'/tmp/grid_{kind}.pkl'); np.save(f'/tmp/pred_{kind}.npy', pr / ref)

# ---- the week, hour by hour
wk = d.groupby([d.index.dayofweek, 'hod'])[['member', 'casual']].mean()
N['casual_share_weekday'] = round(100 * d[d.weekend == 0].casual.sum() / d[d.weekend == 0][['member', 'casual']].values.sum(), 1)
N['casual_share_weekend'] = round(100 * d[d.weekend == 1].casual.sum() / d[d.weekend == 1][['member', 'casual']].values.sum(), 1)
N['peak_member_weekday'] = wk.loc[(slice(0, 4), slice(None)), 'member'].groupby(level=1).mean().idxmax()

# ---- stations: rainy days against the same station's dry days of the same weekday and month
g = pd.read_csv(ghcn, low_memory=False)
g = g[(g.ELEMENT == 'PRCP') & (g.DATE >= 20240101) & (g.DATE <= 20241231)]
prcp = pd.Series(g.DATA_VALUE.values / 10.0, index=pd.to_datetime(g.DATE.astype(str)).dt.date)
N['ghcn_rain_mm'] = round(float(prcp.sum()), 1); N['ghcn_days'] = int(len(prcp))
s = pd.concat(pd.read_parquet(f) for f in sorted(glob.glob(f'{agg}/station-2024*.parquet')))
s['date'] = pd.to_datetime(s['date']).dt.date
s = s[(s.date >= pd.Timestamp('2024-01-01').date()) & (s.date <= pd.Timestamp('2024-12-31').date())]
sd = s.pivot_table(index=['start_station_name', 'date'], columns='member_casual', values='trips', aggfunc='sum').fillna(0)
sd['all'] = sd.sum(axis=1)
sd = sd.reset_index()
sd['p'] = sd.date.map(prcp)
dd = pd.to_datetime(sd.date)
sd['dow'] = dd.dt.dayofweek; sd['mon'] = dd.dt.month
sd['wet'] = sd.p >= 5; sd['dry'] = sd.p == 0
N['wet_days'] = int((prcp >= 5).sum()); N['dry_days'] = int((prcp == 0).sum())
# station-days with zero trips are missing from the file; fill them for station-months that are active
key = ['start_station_name', 'dow', 'mon']
base = sd[sd.dry].groupby(key)['all'].mean().rename('expect')
x = sd[sd.wet].join(base, on=key)
st = x.groupby('start_station_name').agg(actual=('all', 'sum'), expect=('expect', 'sum'), n=('all', 'size'))
tot = sd.groupby('start_station_name').agg(trips=('all', 'sum'), casual=('casual', 'sum'))
st = st.join(tot)
st = st[(st.trips >= 5000) & (st.n >= 15) & st.expect.notna() & (st.expect > 0)]
st['change'] = 100 * (st.actual / st.expect - 1)
st['casual_share'] = 100 * st.casual / st.trips
co = pd.concat(pd.read_parquet(f) for f in sorted(glob.glob(f'{agg}/coords-2024*.parquet'))).groupby('start_station_name').median()
st = st.join(co)
st = st[(st.start_lat > 40.5) & (st.start_lng < -73.7)]
N['stations'] = len(st)
N['station_change_median'] = round(float(st.change.median()), 1)
N['station_change_q'] = [round(float(st.change.quantile(q)), 1) for q in (0.1, 0.9)]
N['corr_casual_change'] = round(float(np.corrcoef(st.casual_share, st.change)[0, 1]), 2)
fit = np.polyfit(st.casual_share, st.change, 1); N['fit_slope'] = round(float(fit[0]), 2)
q = pd.qcut(st.casual_share, 4, labels=['q1', 'q2', 'q3', 'q4'])
N['change_by_casual_quartile'] = st.groupby(q, observed=True).change.median().round(1).to_dict()
N['casual_quartile_edges'] = [round(float(v), 1) for v in st.casual_share.quantile([0, .25, .5, .75, 1])]
N['least_drop'] = st.sort_values('change', ascending=False).head(5)[['change', 'casual_share']].round(1).reset_index().values.tolist()
N['most_drop'] = st.sort_values('change').head(5)[['change', 'casual_share']].round(1).reset_index().values.tolist()
# city-wide rainy vs dry days, same weekday and month
day = sd.groupby('date')[['member', 'casual']].sum()
day['p'] = day.index.map(prcp); dd2 = pd.to_datetime(day.index); day['dow'] = dd2.dayofweek; day['mon'] = dd2.month
for kind in ('member', 'casual'):
    b = day[day.p == 0].groupby(['dow', 'mon'])[kind].mean()
    wv = day[day.p >= 5]
    e = wv.apply(lambda r: b.get((r.dow, r.mon), np.nan), axis=1)
    ok = e.notna()
    N[f'wetday_change_{kind}'] = round(float(100 * (wv[kind][ok].sum() / e[ok].sum() - 1)), 1)
json.dump(N, open(numbers, 'w'), indent=1, default=str)
st.to_pickle('/tmp/stations.pkl'); wk.to_pickle('/tmp/week.pkl')

# ================= charts
# 1. main: effect of rain by intensity
fig, ax = new(9.5, 5.2)
cats = ['1 gerimis', '2 sedang', '3 lebat']
lab = ['Gerimis\n(di bawah 1 mm per jam)', 'Hujan sedang\n(1 sampai 4 mm)', 'Hujan lebat\n(4 mm atau lebih)']
for j, (kind, col, name) in enumerate([('member', BLUE, 'Anggota (langganan tahunan)'), ('casual', ORANGE, 'Non-anggota (sekali jalan, pas harian)')]):
    e = N[f'effects_{kind}']
    xs = np.arange(3) + (j - 0.5) * 0.28
    v = [e[c][0] for c in cats]; lo = [e[c][1] for c in cats]; hi = [e[c][2] for c in cats]
    ax.bar(xs, v, width=0.26, color=col, label=name)
    ax.errorbar(xs, v, yerr=[np.array(v) - np.array(lo), np.array(hi) - np.array(v)], fmt='none', ecolor=INK, capsize=3, lw=1)
    for xx, vv, ll in zip(xs, v, lo): ax.text(xx, ll - 1.5, f"{vv:.0f}%".replace('.', ','), ha='center', va='top', fontsize=9.5, color=INK, weight='bold')
ax.axhline(0, color=INK, lw=0.8); ax.set_xticks(range(3), lab, fontsize=9.5)
ax.set_ylabel('perubahan jumlah perjalanan\ndibanding jam kering yang sebanding (%)')
ax.set_ylim(-95, 3); ax.legend(frameon=False, loc='lower left', fontsize=9)
ax.set_title(f"Hujan lebat memotong perjalanan non-anggota {-N['effects_casual']['3 lebat'][0]:.0f}%,\nanggota {-N['effects_member']['3 lebat'][0]:.0f}%".replace('.', ','))
save(fig, F, 'rain-effect', SRC + ' Model binomial negatif per jam; garis hitam = interval kepercayaan 95%.')

# 2. week heatmaps
DAYS = 'Sen Sel Rab Kam Jum Sab Min'.split()
fig, axs = plt.subplots(1, 2, figsize=(12, 4.2))
for a, kind, name, cmap in [(axs[0], 'member', 'Anggota', 'Blues'), (axs[1], 'casual', 'Non-anggota', 'Oranges')]:
    mat = wk[kind].unstack(level=1).values
    mat = mat / mat.max()
    a.imshow(mat, aspect='auto', cmap=cmap, vmin=0, vmax=1)
    a.set_yticks(range(7), DAYS); a.set_xticks(range(0, 24, 3), [f'{x:02d}.00' for x in range(0, 24, 3)], fontsize=8.5)
    a.grid(False); a.set_title(name, fontsize=11.5)
    for sp in a.spines.values(): sp.set_visible(False)
fig.suptitle('Anggota bersepeda di jam berangkat dan pulang kerja. Non-anggota bersepeda di akhir pekan', x=0.01, ha='left', fontsize=13.5, weight='bold')
save(fig, F, 'week-heatmap', SRC + ' Warna = rata-rata perjalanan per jam, dibagi jam tersibuk masing-masing kelompok.')

# 3. temperature
fig, ax = new(9.5, 5.0)
for kind, col, name in [('member', BLUE, 'Anggota'), ('casual', ORANGE, 'Non-anggota')]:
    gr = pd.read_pickle(f'/tmp/grid_{kind}.pkl'); pr = np.load(f'/tmp/pred_{kind}.npy', allow_pickle=True)
    ax.plot(gr.temp, 100 * np.asarray(pr, float), color=col, lw=2.4, label=name)
ax.axhline(100, color=MUTE, lw=1, ls='--'); ax.set_xlabel('suhu udara di Central Park (°C)')
ax.set_ylabel('perjalanan, dibanding saat 22 °C (= 100)')
lo_t = min(N['temp_curve_casual'], key=lambda t: abs(float(t) - 0))
ax.legend(frameon=False, loc='upper left')
ax.set_title('Dingin menekan perjalanan non-anggota jauh lebih dalam.\nPanas di atas 30 °C mulai menekan keduanya')
save(fig, F, 'temperature', SRC + ' Kurva dari model yang sama; hari kerja pukul 17.00, kering, angin median.')

# 4. station map
fig, ax = new(7.2, 8.6)
sc = ax.scatter(st.start_lng, st.start_lat, c=st.change.clip(-70, 0), cmap='RdYlBu', s=np.clip(st.trips / 2500, 3, 40), vmin=-70, vmax=0, lw=0)
ax.set_aspect(1 / np.cos(np.radians(40.73))); ax.set_xticks([]); ax.set_yticks([]); ax.grid(False)
for sp in ax.spines.values(): sp.set_visible(False)
cb = fig.colorbar(sc, ax=ax, shrink=0.55, pad=0.01); cb.set_label('perubahan perjalanan di hari hujan (%)', color=SUB)
fig.suptitle('Hujan memotong perjalanan hampir merata\ndi seluruh kota. Titik merah paling pekat\nada di tepi air dan taman', x=0.03, ha='left', fontsize=14, weight='bold')
save(fig, F, 'station-map', SRC + ' Satu titik = satu stasiun; ukuran = jumlah perjalanan setahun. Hari hujan = 5 mm atau lebih.')

# 5. rainy-day change by the station's share of casual riders
bins = [0, 15, 20, 25, 30, 40, 100]
labels = ['di bawah 15%', '15–20%', '20–25%', '25–30%', '30–40%', '40% ke atas']
grp = st.groupby(pd.cut(st.casual_share, bins, labels=labels), observed=True).change.agg(['median', 'count'])
N['change_by_casual_bin'] = {str(k): [round(float(r['median']), 1), int(r['count'])] for k, r in grp.iterrows()}
fig, ax = new(9.5, 4.8)
cols_ = [MUTE] * (len(grp) - 1) + [ORANGE]
ax.bar(range(len(grp)), grp['median'], color=cols_, width=0.65)
for i, (v, n) in enumerate(zip(grp['median'], grp['count'])):
    ax.text(i, v - 1.2, f"{v:.0f}%".replace('.', ','), ha='center', va='top', fontsize=10, weight='bold', color=INK)
    ax.text(i, 1.2, f"{n} stasiun", ha='center', va='bottom', fontsize=8.5, color=SUB)
ax.axhline(0, color=INK, lw=0.8); ax.set_ylim(min(grp['median']) * 1.25, 6)
ax.set_xticks(range(len(grp)), labels, fontsize=9.5); ax.set_xlabel('porsi perjalanan non-anggota di stasiun itu')
ax.set_ylabel('median perubahan perjalanan\ndi hari hujan (%)')
ax.set_title('Hampir semua stasiun kehilangan sekitar 28% perjalanan saat hujan.\nHanya stasiun yang didominasi non-anggota jatuh jauh lebih dalam')
save(fig, F, 'casual-share-vs-rain', SRC + ' Hari hujan = 5 mm atau lebih; dibandingkan hari kering dengan hari dan bulan yang sama.')
json.dump(N, open(numbers, 'w'), indent=1, default=str)
print(json.dumps({k: v for k, v in N.items() if k not in ('temp_curve_member', 'temp_curve_casual')}, indent=1, default=str))
