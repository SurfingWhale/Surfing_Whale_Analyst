import os, sys
import matplotlib; matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from data import *
OUT = sys.argv[1]
os.makedirs(OUT, exist_ok=True)
for f in fm.findSystemFonts():
    if '/inter/' in f.lower(): fm.fontManager.addfont(f)
INK='#191919'; SUB='#666666'; GRID='#ececec'; MUTE='#b5b5b5'; FAINT='#d6d6d6'
BLUE='#257de0'; ORANGE='#f47230'; AQUA='#00b894'; YELLOW='#f2a600'
plt.rcParams.update({'font.family':'Inter','font.size':11,'text.color':INK,'axes.edgecolor':MUTE,
 'axes.labelcolor':SUB,'xtick.color':SUB,'ytick.color':SUB,'axes.spines.top':False,'axes.spines.right':False,
 'axes.grid':True,'grid.color':GRID,'grid.linewidth':0.8,'axes.axisbelow':True,'figure.facecolor':'white',
 'axes.facecolor':'white','axes.titlelocation':'left','axes.titlesize':15,'axes.titleweight':'bold','axes.titlepad':10})

def finish(fig, name, title, sub, src):
    for a in fig.axes: a.xaxis.labelpad = 8
    fig.suptitle(title, x=0.015, y=0.985, ha='left', va='top', fontsize=16, fontweight='bold')
    fig.text(0.015, 0.925, sub, ha='left', va='top', fontsize=11, color=SUB)
    fig.text(0.015, 0.012, src, ha='left', va='bottom', fontsize=8.5, color=SUB)
    fig.savefig(f'{OUT}/{name}.png', dpi=200); plt.close(fig)
    print('wrote', name)

def fmt(n):
    if n >= 1e6: return f'{n/1e6:.2f} million'.replace('.00','')
    return f'{n:,.0f}'

# 1 ── How many third places? It depends who counts.
rows = [
 ('One chain: Fore Coffee outlets (Sep 2024)', 217, BLUE),
 ('Kopi Kenangan outlets, six countries (end 2025)', 1324, BLUE),
 ('Chain coffee outlets in big cities (TOFFIN, 2019)', 2950, BLUE),
 ('12 café chains tracked by GapMaps (2023)', 3800, BLUE),
 ('“Coffee-related” places on a map (Nov 2025)', 461991, YELLOW),
 ('Every food and drink business, BPS (2023)', 4.85e6, AQUA),
 ('Every food and drink business, BPS (2024)', 5.28e6, AQUA),
]
fig, ax = plt.subplots(figsize=(8, 5.4))
fig.subplots_adjust(left=0.45, right=0.93, top=0.80, bottom=0.19)
y = np.arange(len(rows))[::-1]
for yi,(lab,v,c) in zip(y, rows):
    ax.barh(yi, v, color=c, height=0.62, left=1)
    ax.text(v*1.25, yi, ('about ' if v in (3800,) else '')+fmt(v), va='center', fontsize=10.5, color=INK)
ax.set_yticks(y); ax.set_yticklabels([r[0] for r in rows], fontsize=10.5, color=INK)
ax.set_xscale('log'); ax.set_xlim(100, 6e7)
ax.set_xticks([100,1e3,1e4,1e5,1e6,1e7]); ax.set_xticklabels(['100','1,000','10,000','100,000','1 million','10 million'])
ax.grid(axis='y', visible=False); ax.tick_params(axis='y', length=0)
ax.spines['left'].set_visible(False)
ax.set_xlabel('Count, on a log scale: each gridline is ten times the last', fontsize=9.5)
finish(fig, 'how-many', 'How many cafés does Indonesia have? Pick a definition',
 'The answers sit 24,000 times apart, depending on who counts and what counts as a café.',
 'Sources: Fore Kopi prospectus (2025); BCA Sekuritas on Kopi Kenangan (Jan 2026); TOFFIN via VOI (2019); GapMaps (2023);\nreported OpenStreetMap figure via SEAsia (Jan 2026); BPS Statistik Penyediaan Makanan dan Minuman 2023 and 2024.')

# 2 ── Residents per food and drink business.
tot_pop = sum(POP.values())
rest_n = BPS_2023['n'] - sum(v for _,v in TOP10)
rest_pop = tot_pop - sum(POP[k] for k,_ in TOP10)
data = [(k, POP[k]/v) for k,v in TOP10] + [('The other 28 provinces', rest_pop/rest_n)]
data.sort(key=lambda r: r[1])
fig, ax = plt.subplots(figsize=(8, 5.8))
fig.subplots_adjust(left=0.27, right=0.95, top=0.80, bottom=0.18)
nat = tot_pop/BPS_2023['n']
for i,(k,v) in enumerate(data):
    c = ORANGE if k=='Jakarta' else (MUTE if k.startswith('The other') else BLUE)
    ax.barh(i, v, color=c, height=0.62)
    ax.text(v+1.5, i, f'{v:.0f}', va='center', fontsize=10.5, bbox=dict(facecolor='white', edgecolor='none', pad=1.2), zorder=5)
ax.axvline(nat, color=INK, lw=1, ls=(0,(3,3)))
ax.text(nat+1, -0.75, f'Indonesia: {nat:.0f}', fontsize=9.5, color=INK, va='bottom')
ax.set_ylim(len(data)-0.5, -1.2)
ax.set_yticks(range(len(data))); ax.set_yticklabels([d[0] for d in data], color=INK)
ax.grid(axis='y', visible=False); ax.tick_params(axis='y', length=0); ax.spines['left'].set_visible(False)
ax.set_xlabel('Residents per food and drink business (fewer = more places to go)', fontsize=9.5)
finish(fig, 'residents-per-business', 'In Jakarta there is a place to eat or drink for every 30 people',
 'Residents per food and drink business, for the ten provinces with the most businesses and everyone else.',
 'Businesses: BPS, Statistik Penyediaan Makanan dan Minuman 2023 (top ten via Databoks). Residents: BPS mid-2025 estimates.\nThe two are two years apart, so treat each figure as close, not exact.')

# 3 ── Food and drink output per resident.
g = sorted([(k, v*1e9/POP[k]/1e6) for k,v in GRDP], key=lambda r: r[1], reverse=True)
natg = GRDP_NATIONAL_AVG*38*1e9/tot_pop/1e6
fig, ax = plt.subplots(figsize=(8, 5.8))
fig.subplots_adjust(left=0.24, right=0.93, top=0.80, bottom=0.18)
for i,(k,v) in enumerate(g):
    c = ORANGE if k in ('Jakarta','Bali') else BLUE
    ax.barh(i, v, color=c, height=0.62)
    lab = f'{v:.1f} million' if v >= 0.1 else f'{v*1000:.0f} thousand'
    ax.text(v+0.2, i, lab, va='center', fontsize=10.5, bbox=dict(facecolor='white', edgecolor='none', pad=1.2), zorder=5)
ax.axvline(natg, color=INK, lw=1, ls=(0,(3,3)))
ax.text(natg+0.15, -0.75, f'Indonesia: about {natg:.1f} million', fontsize=9.5, va='bottom')
ax.set_ylim(len(g)-0.5, -1.2)
ax.set_yticks(range(len(g))); ax.set_yticklabels([d[0] for d in g], color=INK)
ax.grid(axis='y', visible=False); ax.tick_params(axis='y', length=0); ax.spines['left'].set_visible(False)
ax.set_xlim(0, 19.5)
ax.set_xlabel('Food and drink output per resident in 2025, rupiah', fontsize=9.5)
finish(fig, 'output-per-resident', 'The money in eating out sits in Jakarta and Bali',
 'Value added by restaurants, cafés and food stalls in 2025, divided by each province’s residents.',
 'Output: BPS regional GDP (PDRB at current prices), food and drink services, 2025, via Databoks; only the provinces it lists.\nResidents: BPS mid-2025 estimates. Bali’s figure includes what tourists spend; it is output per resident, not spending by residents.')

# 4 ── Fore: three small multiples on one time axis.
labels = list(FORE.keys())
fig, axs = plt.subplots(1, 3, figsize=(8, 4.4))
fig.subplots_adjust(left=0.06, right=0.98, top=0.72, bottom=0.17, wspace=0.42)
x = np.arange(len(labels)); short = ['2021','2022','2023','9M 24']
o = [FORE[k]['outlets'] for k in labels]
axs[0].bar(x, o, color=BLUE, width=0.62)
for xi,v in zip(x,o): axs[0].text(xi, v+5, str(v), ha='center', fontsize=10)
axs[0].set_title('Outlets', fontsize=12)
s = [FORE[k]['sales'] for k in labels]
axs[1].bar(x, s, color=BLUE, width=0.62)
for xi,v in zip(x,s): axs[1].text(xi, v+15, f'{v:.0f}', ha='center', fontsize=10)
axs[1].set_title('Sales, billion rupiah', fontsize=12)
m = [100*FORE[k]['net']/FORE[k]['sales'] for k in labels]
cols = [ORANGE if v<0 else AQUA for v in m]
axs[2].bar(x, m, color=cols, width=0.62); axs[2].axhline(0, color=INK, lw=0.8)
for xi,v in zip(x,m): axs[2].text(xi, v+(1.5 if v>=0 else -1.5), f'{v:+.1f}%', ha='center', va='bottom' if v>=0 else 'top', fontsize=10)
axs[2].set_title('Net profit, % of sales', fontsize=12); axs[2].set_ylim(-40, 15)
for a in axs:
    a.set_xticks(x); a.set_xticklabels(short, fontsize=9.5); a.grid(axis='x', visible=False)
axs[0].set_ylim(0, 250); axs[1].set_ylim(0, 820)
finish(fig, 'fore-path', 'One chain’s road from losses to profit',
 'Fore Coffee, from its listing prospectus. More outlets came first; profit came once sales caught up.',
 'Source: PT Fore Kopi Indonesia, abridged prospectus (March 2025). 9M 24 = nine months to September 2024, not a full year.')

# 5 ── Where 100 rupiah of sales went.
fig, ax = plt.subplots(figsize=(8, 4.6))
fig.subplots_adjust(left=0.13, right=0.95, top=0.74, bottom=0.2)
for i,k in enumerate(labels):
    d = FORE[k]; c = 100*d['cogs']/d['sales']; ox = 100*(d['sales']-d['cogs']-d['op'])/d['sales']; op = 100*d['op']/d['sales']
    yi = len(labels)-1-i
    ax.barh(yi, c, color=YELLOW, height=0.6, edgecolor='white', linewidth=2)
    ax.barh(yi, ox, left=c, color=BLUE, height=0.6, edgecolor='white', linewidth=2)
    ax.text(c/2, yi, f'{c:.0f}', ha='center', va='center', fontsize=10.5, color=INK)
    ax.text(c+ox/2, yi, f'{ox:.0f}', ha='center', va='center', fontsize=10.5, color='white')
    if op > 0.5:
        ax.barh(yi, op, left=c+ox, color=AQUA, height=0.6, edgecolor='white', linewidth=2)
        ax.text(c+ox+op+1.5, yi, f'{op:.0f} left over', va='center', fontsize=10)
    elif op < -0.5:
        ax.text(c+ox+1.5, yi, f'{-op:.0f} short', va='center', fontsize=10, color=INK)
    else:
        ax.text(c+ox+1.5, yi, 'break even', va='center', fontsize=10)
ax.axvline(100, color=INK, lw=1.2)
ax.text(100, len(labels)-0.45, '100 rupiah of sales', ha='center', fontsize=9.5)
ax.set_yticks(range(len(labels))); ax.set_yticklabels(['2021','2022','2023','9M 2024'][::-1], color=INK)
ax.set_xlim(0, 150); ax.grid(axis='y', visible=False); ax.tick_params(axis='y', length=0); ax.spines['left'].set_visible(False)
from matplotlib.patches import Patch
ax.legend(handles=[Patch(color=YELLOW,label='Coffee, milk, sugar, cups'),Patch(color=BLUE,label='Running the business'),Patch(color=AQUA,label='Operating profit')],
 loc='upper center', bbox_to_anchor=(0.45,-0.12), ncol=3, frameon=False, fontsize=9.5)
finish(fig, 'where-100-rupiah-goes', 'Where every 100 rupiah of coffee goes',
 'Fore Coffee. “Running the business” means staff, rent, delivery fees and head office.',
 'Source: PT Fore Kopi Indonesia, abridged prospectus (March 2025). Ingredients = cost of goods sold. Rounded to whole rupiah.')

# 6 ── Survival curves.
fig, ax = plt.subplots(figsize=(8, 5.4))
fig.subplots_adjust(left=0.08, right=0.80, top=0.80, bottom=0.18)
ax.plot(range(len(ALLPRIV[1994])), ALLPRIV[1994], color=MUTE, lw=2, ls=(0,(4,3)))
ax.text(16, 17, 'Dashed: all US businesses\nopened in 1994', fontsize=9, color=SUB, va='top')
cmap = {1994:'#9cc3f0', 2004:'#5c9fe8', 2014:BLUE, 2019:ORANGE}
for yr, ser in FOOD.items():
    ax.plot(range(len(ser)), ser, color=cmap[yr], lw=2.2)
    ax.plot(len(ser)-1, ser[-1], 'o', color=cmap[yr], ms=7, mec='white', mew=1.5)
    ax.text(len(ser)-1+0.6, ser[-1]+(3 if yr in (2019,1994) else 0), f'Opened {yr}: {ser[-1]:.0f}%', fontsize=9.5, va='center', clip_on=False)
ax.axhline(50, color=INK, lw=0.8, ls=(0,(2,3)))
ax.text(0.3, 51.5, 'half', fontsize=9.5)
ax.annotate('After one year, 80 to 87% are still open.\nNot the “90% close in year one” of the myth.',
 xy=(1, 82), xytext=(4.5, 92), fontsize=9.5, arrowprops=dict(arrowstyle='-', color=SUB, lw=0.8))
ax.set_xlim(0, 32); ax.set_ylim(0, 102)
ax.set_xlabel('Years since opening'); ax.set_ylabel('% still open')
finish(fig, 'survival', 'Half of new restaurants and cafés are still open after five to seven years',
 'United States, restaurants, cafés and hotels: share still open, by the year they opened.',
 'Source: US Bureau of Labor Statistics, Business Employment Dynamics, Table 7 (establishments by opening year, to March 2026).\nIndonesia publishes no equivalent; these are American figures, shown for their shape, not as an Indonesian estimate.')

# 7 ── Years to earn back an outlet (MODEL).
fig, ax = plt.subplots(figsize=(8, 5.3))
fig.subplots_adjust(left=0.09, right=0.85, top=0.79, bottom=0.19)
daily = np.linspace(4, 20, 200)
for mg, c in [(0.10, ORANGE), (0.15, YELLOW), (0.20, BLUE), (0.25, AQUA)]:
    yrs = FORE_CAPEX / (daily*365*mg)
    ax.plot(daily, yrs, color=c, lw=2.2)
    ax.text(20.3, {0.10:2.75,0.15:2.0,0.20:1.25,0.25:0.5}[mg], f'{int(mg*100)}% kept', fontsize=9.5, va='center', clip_on=False)
fd = 727.371*4/3/194.5*1000/365
ax.axvline(fd, color=INK, lw=0.8, ls=(0,(3,3)))
ax.text(fd+0.2, 14.3, f'Fore’s average outlet,\n2024: about {fd:.1f} million a day', fontsize=9.5, va='top')
ax.set_xlim(4, 20); ax.set_ylim(0, 15)
ax.set_xlabel('Sales per day, million rupiah'); ax.set_ylabel('Years to earn back 2 billion rupiah')
finish(fig, 'payback', 'Selling twice as much halves the wait. Keeping more does too',
 'Years to earn back a 2 billion rupiah outlet, by daily sales and the share of sales it keeps.',
 'Model, not data. Inputs: build cost of 2 billion rupiah per Fore outlet (Fore director, Bisnis.com, Feb 2026); Fore’s 2024 sales per\naverage outlet, annualised from the prospectus. The “kept” shares are assumptions, because outlet-level profit is not published.')

from matplotlib.ticker import FuncFormatter
COMMA=FuncFormatter(lambda v,_: f'{v:,.0f}')
# 8 ── Padel: Indonesia's boom next to Sweden's.
fig, axs = plt.subplots(1, 2, figsize=(8, 4.6), gridspec_kw=dict(width_ratios=[1, 1]))
fig.subplots_adjust(left=0.08, right=0.97, top=0.74, bottom=0.22, wspace=0.35)
axs[0].bar([0,1], [240, 947], color=[BLUE, BLUE], width=0.55)
for xi,v in zip([0,1],[240,947]): axs[0].text(xi, v+25, f'{v:,}', ha='center', fontsize=11)
axs[0].set_xticks([0,1]); axs[0].set_xticklabels(['2024','2025']); axs[0].set_ylim(0, 4000)
axs[0].set_title('Indonesia: padel courts', fontsize=12); axs[0].grid(axis='x', visible=False)
axs[0].text(0.5, 1500, '×3.9 in a year', ha='center', fontsize=11, fontweight='bold')
axs[1].bar([0,1], [300, 3500], color=[MUTE, ORANGE], width=0.55)
for xi,v,l in zip([0,1],[300,3500],['300','about 3,500']): axs[1].text(xi, v+60, l, ha='center', fontsize=11)
axs[1].set_xticks([0,1]); axs[1].set_xticklabels(['Before the boom','At the peak']); axs[1].set_ylim(0, 4000)
axs[1].set_title('Sweden: padel courts', fontsize=12); [a.yaxis.set_major_formatter(COMMA) for a in axs]; axs[1].grid(axis='x', visible=False)
axs[1].text(0, 1300, 'Then, in 2023,\n90 padel operators\nwent bankrupt', ha='center', fontsize=10.5)
finish(fig, 'padel-sweden', 'Indonesia’s padel boom, next to Sweden’s',
 'Court counts. Sweden grew about twelvefold in a few years, then the shake-out came.',
 'Indonesia: Growell, via GoodStats (an industry count, not an official one). Sweden: court counts as quoted by Bloomberg;\nbankruptcies from Creditsafe via Bloomberg and The Straits Times, as reported by Katadata (2025).')
