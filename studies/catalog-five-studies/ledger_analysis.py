"""Run the study's SQL on the synthetic ledger, print the numbers and draw the charts.

usage: python3 ledger_analysis.py LEDGER.db OUT_DIR NUMBERS.json
"""
import sys, json, sqlite3, re, os, collections, datetime as dt
import numpy as np
sys.path.insert(0, os.path.dirname(__file__))
import style
from style import new, save, INK, SUB, GRID, MUTE, BLUE, ORANGE, AQUA, YELLOW, MAGENTA
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

db, out, numbers_path = sys.argv[1], sys.argv[2], sys.argv[3]
style.OUT = out
con = sqlite3.connect(db)
sql = open(os.path.join(os.path.dirname(__file__), 'ledger_queries.sql')).read()
Q = {m.group(1): m.group(2) for m in re.finditer(r'-- name: (\w+)\n(.*?)(?=\n-- name: |\Z)', sql, re.S)}
run = lambda name: con.execute(Q[name]).fetchall()

assert run('unbalanced_entries') == []
N = {}
FOLDER = 'ledger'
SRC = 'Sumber: buku besar sintetis satu persona rekaan, Desember 2024 sampai November 2026. Grafik saya.'
juta = lambda x: x / 1e6
ID_MON = 'Jan Feb Mar Apr Mei Jun Jul Agu Sep Okt Nov Des'.split()
def mlabel(m): y, mo = m.split('-'); return f"{ID_MON[int(mo)-1]} {y[2:]}"

# balance sheet
bal = collections.defaultdict(dict)
for month, code, b in run('month_end_balances'): bal[month][code] = b
months = sorted(bal)
liquid = [bal[m]['1100'] + bal[m]['1110'] for m in months]
emerg = [bal[m]['1200'] for m in months]
fund = [bal[m]['1300'] for m in months]
card = [bal[m]['2100'] for m in months]
loan = [bal[m]['2200'] for m in months]
assets = [a + b + c for a, b, c in zip(liquid, emerg, fund)]
debts = [a + b for a, b in zip(card, loan)]
nw = [a - d for a, d in zip(assets, debts)]
opening_nw = 8_000_000 + 300_000 + 12_700_000 + 8_000_000 - 15_300_000
N['nw_open'] = opening_nw
N['nw_first'] = nw[0]; N['nw_last'] = nw[-1]; N['months'] = [months[0], months[-1]]
N['assets_last'] = assets[-1]; N['debts_last'] = debts[-1]
N['loan_first'] = loan[0]; N['loan_paid_month'] = next(m for m, l in zip(months, loan) if l == 0)
N['card_last'] = card[-1]
N['emerg_last'] = emerg[-1]; N['fund_last'] = fund[-1]; N['liquid_last'] = liquid[-1]

# flows
flows = collections.defaultdict(lambda: collections.defaultdict(int))
for month, code, typ, amt in run('monthly_flows'): flows[month][code] = amt
principal = dict(run('loan_principal'))
EXP = ['5100', '5200', '5300', '5400', '5500', '5600', '5700', '5800', '5900', '5950', '5960']
ESSENTIAL = ['5100', '5200', '5300', '5400', '5500', '5950']
inc = {m: flows[m]['4100'] + flows[m]['4110'] + flows[m]['4200'] for m in months}
exp = {m: sum(flows[m][c] for c in EXP) for m in months}
sav_rate = {m: (inc[m] - exp[m]) / inc[m] for m in months}
inst = {m: (principal.get(m, 0) + flows[m]['5950']) / flows[m]['4100'] for m in months}
ess = {m: sum(flows[m][c] for c in ESSENTIAL) + principal.get(m, 0) for m in months}
ef = {}
for i, m in enumerate(months):
    w = months[max(0, i - 2): i + 1]
    ef[m] = (liquid[i] + emerg[i]) / (sum(ess[x] for x in w) / len(w))
N['savings_rate'] = {m: round(v * 100, 1) for m, v in sav_rate.items()}
N['savings_rate_all'] = round(100 * (sum(inc.values()) - sum(exp.values())) / sum(inc.values()), 1)
N['inst_ratio'] = {m: round(v * 100, 1) for m, v in inst.items()}
N['ef_months'] = {m: round(v, 1) for m, v in ef.items()}
N['income_total'] = sum(inc.values()); N['expense_total'] = sum(exp.values())
N['reval_total'] = sum(flows[m]['4300'] for m in months)
N['exp_by_cat'] = {c: sum(flows[m][c] for m in months) for c in EXP}
N['inc_month'] = {m: inc[m] for m in months}; N['exp_month'] = {m: exp[m] for m in months}
# which category drives month-to-month swings: share of variance of total expenses
tot = np.array([exp[m] for m in months], float)
share = {c: float(np.cov([flows[m][c] for m in months], tot)[0, 1] / np.var(tot, ddof=1)) for c in EXP}
N['var_share'] = {c: round(v * 100, 1) for c, v in sorted(share.items(), key=lambda x: -x[1])}
# cash moved between own accounts (not spending)
N['transfers_total'] = con.execute("SELECT SUM(l.debit) FROM journal_lines l JOIN journal_entries e USING(entry_id) WHERE e.source='transfer'").fetchone()[0]
N['card_bills_total'] = con.execute("SELECT SUM(l.debit) FROM journal_lines l JOIN journal_entries e USING(entry_id) WHERE l.account_code='2100' AND l.debit>0").fetchone()[0]
N['entries'] = con.execute('SELECT COUNT(*) FROM journal_entries').fetchone()[0]
N['lines'] = con.execute('SELECT COUNT(*) FROM journal_lines').fetchone()[0]

# budgets
bud = collections.defaultdict(list)
for month, code, actual, wd, flat, pro in run('budget_methods'): bud[code].append((month, actual, wd, flat, pro))
mape = {}
for c, rows in bud.items():
    rows = [r for r in rows if r[1] > 0]   # MAPE is undefined for a month with no spending
    fe = [abs(f - a) / a for _, a, _, f, _ in rows]; pe = [abs(p - a) / a for _, a, _, _, p in rows]
    mape[c] = (round(100 * np.mean(fe), 1), round(100 * np.mean(pe), 1), len(rows))
N['mape'] = mape
N['budget_months'] = [bud['5300'][0][0], bud['5300'][-1][0]]
# the same comparison without the two Ramadan/Lebaran months
mape_nr = {}
for c, rows in bud.items():
    keep = [r for r in rows if r[1] > 0 and r[0] not in ('2025-03', '2026-03', '2026-02', '2025-04')]
    mape_nr[c] = (round(100 * np.mean([abs(r[3] - r[1]) / r[1] for r in keep]), 1), round(100 * np.mean([abs(r[4] - r[1]) / r[1] for r in keep]), 1))
N['mape_no_ramadan'] = mape_nr
N['workdays'] = {m: wd for m, _, wd, _, _ in bud['5300']}
BM = '2025-07'
last_budget = {c: next(r for r in rows if r[0] == BM) for c, rows in bud.items()}
N['last_budget'] = last_budget

daily = run('daily_spending')
N['daily_median'] = float(np.median([s for _, s in daily]))
N['daily_top'] = sorted(daily, key=lambda r: -r[1])[:6]
wk = [s for d, s in daily if dt.date.fromisoformat(d).weekday() >= 5]
wd_ = [s for d, s in daily if dt.date.fromisoformat(d).weekday() < 5]
N['weekend_median'] = float(np.median(wk)); N['weekday_median'] = float(np.median(wd_))
json.dump(N, open(numbers_path, 'w'), indent=1, default=str)

# ---------- charts ----------
x = np.arange(len(months))
ticks = [i for i, m in enumerate(months) if m[5:] in ('01', '04', '07', '10')]

# 1. net worth with asset and liability bands
fig, ax = new(10, 5.6)
ax.stackplot(x, juta(np.array(liquid)), juta(np.array(emerg)), juta(np.array(fund)),
             colors=['#9cc6f2', BLUE, AQUA], alpha=0.9, labels=['Rekening harian dan dompet digital', 'Dana darurat', 'Reksa dana'])
ax.stackplot(x, -juta(np.array(loan)), -juta(np.array(card)), colors=[ORANGE, '#f9b38f'], alpha=0.9, labels=['Kredit motor', 'Tagihan kartu kredit'])
ax.plot(x, juta(np.array(nw)), color=INK, lw=2.4, label='Kekayaan bersih')
ax.axhline(0, color=INK, lw=0.8)
ax.annotate(f"{juta(nw[-1]):.1f} juta".replace('.', ','), (x[-1], juta(nw[-1])), xytext=(-70, 8), textcoords='offset points', fontsize=10, weight='bold')
il = months.index(N['loan_paid_month'])
ax.annotate('Kredit motor lunas', (il, 0), xytext=(il - 6, -9), fontsize=9.5, color=SUB, arrowprops=dict(arrowstyle='-', color=MUTE))
ax.set_xticks(ticks, [mlabel(months[i]) for i in ticks]); ax.set_ylabel('juta rupiah')
ax.set_title('Kekayaan bersih naik delapan kali lipat dalam dua tahun,\ndan sebagian besar tidak terlihat di rekening harian')
ax.legend(loc='upper left', fontsize=8.5, frameon=False, ncol=2)
save(fig, FOLDER, 'net-worth', SRC)

# 2. ratios small multiples
fig, axs = plt.subplots(1, 3, figsize=(12, 4.0))
for a, (data, title, col, fmt, ref) in zip(axs, [
        (N['savings_rate'], 'Rasio tabungan (%)', AQUA, '{:.0f}%', 0),
        (N['ef_months'], 'Dana darurat (bulan kebutuhan pokok)', BLUE, '{:.1f}', 6),
        (N['inst_ratio'], 'Cicilan per gaji (%)', ORANGE, '{:.0f}%', None)]):
    v = [data[m] for m in months]
    a.plot(x, v, color=col, lw=2.2); a.set_title(title, fontsize=11.5)
    if ref is not None: a.axhline(ref, color=MUTE, lw=1, ls='--')
    a.set_xticks([ticks[0], ticks[len(ticks)//2], ticks[-1]], [mlabel(months[i]) for i in (ticks[0], ticks[len(ticks)//2], ticks[-1])])
    a.annotate(fmt.format(v[-1]).replace('.', ','), (x[-1], v[-1]), xytext=(-28, 8), textcoords='offset points', fontsize=10, weight='bold', color=col)
fig.suptitle('Tiga angka yang tidak muncul di aplikasi pencatat pengeluaran biasa', x=0.01, ha='left', fontsize=14, weight='bold')
save(fig, FOLDER, 'ratios', SRC)

# 3. waterfall for March 2026 (THR and Lebaran month)
M = '2026-03'
steps = [('Gaji', flows[M]['4100']), ('THR', flows[M]['4110']), ('Sampingan', flows[M]['4200'])]
cats = [('5800', 'Lebaran'), ('5100', 'Sewa kos'), ('5400', 'Makan di luar'), ('5300', 'Transportasi'), ('5500', 'Belanja dapur'),
        ('5200', 'Tagihan'), ('5700', 'Hiburan'), ('5900', 'Tak terduga'), ('5600', 'Langganan'), ('5950', 'Bunga motor')]
steps = [s for s in steps if s[1] > 0] + [(n, -flows[M][c]) for c, n in cats if flows[M][c] > 0]
fig, ax = new(11, 5.4)
run_ = 0
for i, (n, v) in enumerate(steps):
    col = AQUA if v > 0 else ORANGE
    ax.bar(i, juta(v), bottom=juta(run_), color=col, width=0.7)
    ax.text(i, juta(run_ + max(v, 0)) + 0.25, f"{juta(abs(v)):.1f}".replace('.', ','), ha='center', fontsize=8.5, color=SUB)
    run_ += v
left = run_
ax.bar(len(steps), juta(left), color=BLUE, width=0.7)
ax.text(len(steps), juta(left) + 0.25, f"{juta(left):.1f}".replace('.', ','), ha='center', fontsize=9, weight='bold')
ax.set_xticks(range(len(steps) + 1), [n for n, _ in steps] + ['Sisa'], rotation=35, ha='right', fontsize=9)
ax.set_ylim(0, juta(max(flows[M]['4100'] + flows[M]['4110'] + flows[M]['4200'], 1)) * 1.08)
ax.set_ylabel('juta rupiah')
ax.set_title('Maret 2026 terasa boros, tapi berkat THR justru jadi bulan dengan sisa terbesar')
save(fig, FOLDER, 'waterfall-march-2026', SRC)
N['march'] = {'steps': steps, 'left': left}
json.dump(N, open(numbers_path, 'w'), indent=1, default=str)

# 4. calendar heatmap of daily spending
import matplotlib.colors as mcolors
cmap = mcolors.LinearSegmentedColormap.from_list('s', ['#f4f7fb', '#9cc6f2', BLUE, '#123f73'])
fig, axs = plt.subplots(2, 1, figsize=(13, 5.4))
dd = {dt.date.fromisoformat(d): s for d, s in daily}
cap = np.percentile(list(dd.values()), 97)
for a, (y0, y1, lab) in zip(axs, [(dt.date(2024, 12, 1), dt.date(2025, 11, 30), 'Des 2024 sampai Nov 2025'),
                                  (dt.date(2025, 12, 1), dt.date(2026, 11, 30), 'Des 2025 sampai Nov 2026')]):
    start = y0 - dt.timedelta(days=y0.weekday())
    d = y0
    while d <= y1:
        col = (d - start).days // 7; row = d.weekday()
        a.add_patch(Rectangle((col, 6 - row), 0.92, 0.92, color=cmap(min(dd[d], cap) / cap), lw=0))
        d += dt.timedelta(days=1)
    a.set_xlim(0, 53); a.set_ylim(0, 7); a.set_aspect('equal'); a.grid(False)
    a.set_yticks([6.45, 0.45], ['Sen', 'Min'], fontsize=8)
    mt = []; d = y0
    while d <= y1:
        if d.day == 1: mt.append(((d - start).days // 7, ID_MON[d.month - 1]))
        d += dt.timedelta(days=1)
    a.set_xticks([c + 0.5 for c, _ in mt], [n for _, n in mt], fontsize=8.5)
    for s in a.spines.values(): s.set_visible(False)
    a.tick_params(length=0); a.set_title(lab, fontsize=10.5, weight='normal', color=SUB, pad=4)
fig.suptitle('Hari Minggu hampir selalu paling mahal. Hari termahal lainnya adalah peristiwa langka', x=0.01, ha='left', fontsize=14, weight='bold')
save(fig, FOLDER, 'calendar', SRC + ' Warna paling gelap: belanja satu hari di atas persentil 97.')

# 5. budget method accuracy
names = {'5100': 'Sewa kos', '5200': 'Listrik, internet, pulsa', '5300': 'Transportasi', '5400': 'Makan di luar', '5500': 'Belanja dapur', '5700': 'Hiburan dan nongkrong'}
order = sorted(mape, key=lambda c: mape[c][0])
fig, ax = new(9.5, 4.6)
for i, c in enumerate(order):
    f, p_, _ = mape[c]
    ax.plot([f, p_], [i, i], color=MUTE, lw=2, zorder=1)
    ax.scatter(f, i, color=SUB, s=70, zorder=2, label='Anggaran rata tiap bulan' if i == 0 else None)
    ax.scatter(p_, i, color=BLUE, s=70, zorder=3, label='Anggaran prorata hari kerja' if i == 0 else None)
    for v, colr, dy, va in ((f, SUB, -0.2, 'top'), (p_, BLUE, 0.2, 'bottom')):
        ax.text(v, i + dy, f"{v:.1f}".replace('.', ','), ha='center', va=va, fontsize=8.5, color=colr)
ax.set_yticks(range(len(order)), [names[c] for c in order]); ax.set_xlabel('rata-rata meleset dari realisasi (MAPE, %)')
ax.set_ylim(-0.7, len(order) - 0.3)
ax.legend(loc='lower right', frameon=False, fontsize=9)
ax.set_title('Anggaran prorata hari kerja lebih tepat untuk transportasi,\ntapi malah meleset untuk sewa yang tetap')
save(fig, FOLDER, 'budget-accuracy', SRC)

# 6. bullet chart for the last month
fig, ax = new(9.5, 4.4)
LM = BM
cs = ['5100', '5400', '5300', '5500', '5200', '5700']
for i, c in enumerate(cs):
    m_, a_, wd, f, p_ = last_budget[c]
    ax.barh(i, juta(max(f, p_, a_) * 1.15), color='#f1f1f1', height=0.7)
    ax.barh(i, juta(a_), color=INK, height=0.28)
    ax.plot([juta(p_)] * 2, [i - 0.3, i + 0.3], color=BLUE, lw=3)
    ax.plot([juta(f)] * 2, [i - 0.3, i + 0.3], color=SUB, lw=2, ls=(0, (2, 1)))
    ax.text(juta(max(f, p_, a_) * 1.15) + 0.05, i, f"realisasi {juta(a_):.2f}".replace('.', ','), va='center', fontsize=8.5, color=SUB)
ax.set_yticks(range(len(cs)), [names[c] for c in cs]); ax.invert_yaxis(); ax.set_xlabel('juta rupiah')
ax.set_xlim(0, 5.3)
from matplotlib.lines import Line2D
ax.legend(handles=[Line2D([], [], color=INK, lw=6, label='Realisasi'), Line2D([], [], color=BLUE, lw=3, label='Anggaran prorata'),
                   Line2D([], [], color=SUB, lw=2, ls=(0, (2, 1)), label='Anggaran rata')], loc='lower right', frameon=False, fontsize=8.5)
ax.set_title('Juli 2025, 23 hari kerja: prorata tepat untuk transportasi,\ntapi meleset hampir satu juta untuk sewa kos')
save(fig, FOLDER, 'budget-vs-actual', SRC)
print(json.dumps({k: N[k] for k in ('savings_rate','ef_months','inst_ratio','exp_by_cat','march','daily_median','weekend_median','weekday_median','daily_top','reval_total','income_total','expense_total','transfers_total','card_bills_total','nw_open', 'nw_first', 'nw_last', 'loan_paid_month', 'savings_rate_all', 'mape', 'mape_no_ramadan', 'var_share', 'budget_months')}, indent=1, default=str))
