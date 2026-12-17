"""Synthetic double-entry ledger for one invented person ("Dita"), Dec 2024 to Nov 2026.

Nothing here is anyone's real money. Every amount comes from the assumptions
below and a fixed random seed, so the same file always yields the same ledger.

usage: python3 ledger_gen.py OUT.db
"""
import sqlite3, sys, random, datetime as dt

SEED = 12
rnd = random.Random(SEED)
D = dt.date
START, END = D(2024, 12, 1), D(2026, 11, 30)

# National holidays and joint leave, approximated from the government's yearly
# decree. For synthetic data this only needs to be close.
HOLIDAYS = {D(*x) for x in [
    (2024,12,25),(2024,12,26),
    (2025,1,1),(2025,1,27),(2025,1,28),(2025,1,29),(2025,3,28),(2025,3,31),(2025,4,1),(2025,4,2),(2025,4,3),
    (2025,4,4),(2025,4,7),(2025,4,18),(2025,5,1),(2025,5,12),(2025,5,13),(2025,5,29),(2025,5,30),(2025,6,6),
    (2025,6,9),(2025,6,27),(2025,8,18),(2025,9,5),(2025,12,25),(2025,12,26),
    (2026,1,1),(2026,1,16),(2026,2,16),(2026,2,17),(2026,3,18),(2026,3,19),(2026,3,20),(2026,3,23),(2026,3,24),
    (2026,4,3),(2026,5,1),(2026,5,14),(2026,5,15),(2026,5,27),(2026,5,28),(2026,6,1),(2026,6,16),(2026,8,17),
    (2026,8,25),
]}
RAMADAN = [(D(2025,3,1), D(2025,3,30)), (D(2026,2,18), D(2026,3,19))]
LEBARAN = [D(2025,3,31), D(2026,3,20)]
THR_DAY = [D(2025,3,21), D(2026,3,10)]

def workday(d): return d.weekday() < 5 and d not in HOLIDAYS
def in_ramadan(d): return any(a <= d <= b for a, b in RAMADAN)
def near_lebaran(d): return any(0 <= (l - d).days <= 6 for l in LEBARAN)
def payday(y, m):
    d = D(y, m, 25)
    while not workday(d): d -= dt.timedelta(days=1)
    return d

ACCOUNTS = [  # code, name, type, parent
    ('1000','Aset','asset',None),
    ('1100','Rekening bank harian','asset','1000'),
    ('1110','Dompet digital','asset','1000'),
    ('1200','Rekening dana darurat','asset','1000'),
    ('1300','Reksa dana pasar uang dan saham','asset','1000'),
    ('2000','Liabilitas','liability',None),
    ('2100','Kartu kredit','liability','2000'),
    ('2200','Kredit motor','liability','2000'),
    ('3000','Ekuitas pembuka','equity',None),
    ('4000','Pendapatan','income',None),
    ('4100','Gaji','income','4000'),
    ('4110','THR','income','4000'),
    ('4200','Pendapatan sampingan','income','4000'),
    ('4300','Selisih nilai investasi','income','4000'),
    ('5000','Beban','expense',None),
    ('5100','Sewa kos','expense','5000'),
    ('5200','Listrik, internet, pulsa','expense','5000'),
    ('5300','Transportasi','expense','5000'),
    ('5400','Makan di luar','expense','5000'),
    ('5500','Belanja dapur','expense','5000'),
    ('5600','Langganan','expense','5000'),
    ('5700','Hiburan dan nongkrong','expense','5000'),
    ('5800','Lebaran: mudik, baju, angpau','expense','5000'),
    ('5900','Tak terduga','expense','5000'),
    ('5950','Bunga kredit motor','expense','5000'),
    ('5960','Liburan akhir tahun','expense','5000'),
]

entries, lines = [], []
wallet = 0
def post(date, desc, source, *legs):
    """legs: (code, debit, credit). Refuses an unbalanced entry."""
    deb = sum(l[1] for l in legs); cre = sum(l[2] for l in legs)
    assert deb == cre and deb > 0, (date, desc, legs)
    global wallet
    for code, dr, cr in legs:
        if code == '1110': wallet += dr - cr
    eid = len(entries) + 1
    entries.append((eid, date.isoformat(), desc, source))
    for code, dr, cr in legs: lines.append((eid, code, dr, cr))

def k(x):  # round to the nearest thousand rupiah, the way people type amounts
    return int(round(x / 1000.0)) * 1000

# Opening balances on 1 Dec 2024
post(START, 'Saldo pembuka', 'opening',
     ('1100', 8_000_000, 0), ('1110', 300_000, 0), ('1200', 12_700_000, 0), ('1300', 8_000_000, 0),
     ('2200', 0, 15_300_000), ('3000', 0, 13_700_000))

SALARY = 11_000_000
ONEOFF = {
    D(2025,7,14): ('Layar ponsel pecah', 'card', '5900', 1_650_000),
    D(2025,12,22): ('Liburan akhir tahun', 'card', '5960', 4_200_000),
    D(2026,2,9): ('Biaya dokter dan obat', 'bank', '5900', 880_000),
    D(2026,8,4): ('Servis besar motor', 'bank', '5900', 1_150_000),
    D(2026,10,19): ('Kado pernikahan teman', 'bank', '5900', 750_000),
}
loan = 15_300_000
card = 0          # card spending this cycle, paid on the 15th of next month
card_open = {}    # month -> balance owed at month end
day = START
while day <= END:
    y, m, dd = day.year, day.month, day.day
    wk = workday(day)
    weekend = day.weekday() >= 5
    if dd == 1: post(day, 'Sewa kos', 'bank', ('5100', 2_800_000, 0), ('1100', 0, 2_800_000))
    if dd == 3: post(day, 'Langganan musik dan film', 'card', ('5600', 179_000, 0), ('2100', 0, 179_000)); card += 179_000
    if dd == 5:
        a = k(rnd.gauss(470_000, 35_000))
        post(day, 'Listrik, internet, pulsa', 'bank', ('5200', a, 0), ('1100', 0, a))
    if dd == 10 and loan > 0:
        interest = k(loan * 0.0095)
        pay = 920_000
        principal = min(pay - interest, loan); loan -= principal
        post(day, 'Cicilan motor', 'bank', ('2200', principal, 0), ('5950', interest, 0), ('1100', 0, principal + interest))
    if dd == 15 and card_open.get((day - dt.timedelta(days=20)).strftime('%Y-%m'), 0) > 0:
        owed = card_open[(day - dt.timedelta(days=20)).strftime('%Y-%m')]
        post(day, 'Bayar tagihan kartu kredit', 'bank', ('2100', owed, 0), ('1100', 0, owed))
    if day == payday(y, m):
        post(day, 'Gaji', 'bank', ('1100', SALARY, 0), ('4100', 0, SALARY))
    if day in THR_DAY:
        post(day, 'THR', 'bank', ('1100', SALARY, 0), ('4110', 0, SALARY))
    if dd == 26:
        post(day, 'Sisihkan ke dana darurat', 'transfer', ('1200', 1_500_000, 0), ('1100', 0, 1_500_000))
    if day in ONEOFF:
        desc, src, code, a = ONEOFF[day]
        cr = '2100' if src == 'card' else '1100'
        post(day, desc, src, (code, a, 0), (cr, 0, a))
        if src == 'card': card += a
    if dd == 27:
        post(day, 'Beli reksa dana', 'transfer', ('1300', 1_000_000, 0), ('1100', 0, 1_000_000))
    # e-wallet top-up when low: a transfer, not spending
    if wallet < 250_000:
        post(day, 'Isi saldo dompet digital', 'transfer', ('1110', 500_000, 0), ('1100', 0, 500_000))

    # transport: commute on working days, a little on weekends; mudik around Lebaran
    if wk:
        a = k(rnd.gauss(46_000, 9_000)); post(day, 'Bensin dan ojek', 'ewallet', ('5300', a, 0), ('1110', 0, a))
    elif weekend and rnd.random() < 0.45:
        a = k(rnd.gauss(32_000, 10_000)); post(day, 'Ojek akhir pekan', 'ewallet', ('5300', max(a, 10_000), 0), ('1110', 0, max(a, 10_000)))
    # food: lunch on working days (not during fasting), dinner every day
    if wk and not in_ramadan(day):
        a = k(rnd.gauss(36_000, 7_000)); post(day, 'Makan siang', 'ewallet', ('5400', a, 0), ('1110', 0, a))
    if in_ramadan(day) and rnd.random() < 0.30:
        a = k(rnd.gauss(160_000, 40_000)); post(day, 'Buka bersama', 'card', ('5400', a, 0), ('2100', 0, a)); card += a
    a = k(rnd.gauss(31_000, 9_000)); a = max(a, 12_000)
    code = '5500' if rnd.random() < 0.03 else '5400'   # a few dinners filed as groceries: noise on purpose
    post(day, 'Makan malam', 'ewallet', (code, a, 0), ('1110', 0, a))
    if weekend and rnd.random() < 0.40:
        a = k(rnd.gauss(125_000, 35_000)); post(day, 'Makan bareng teman', 'card', ('5400', a, 0), ('2100', 0, a)); card += a
    if day.weekday() == 6:
        a = k(rnd.gauss(240_000, 45_000)); post(day, 'Belanja dapur mingguan', 'card', ('5500', a, 0), ('2100', 0, a)); card += a
    if weekend and rnd.random() < 0.22:
        a = k(rnd.gauss(210_000, 80_000)); a = max(a, 50_000)
        post(day, 'Nonton, kopi, nongkrong', 'card', ('5700', a, 0), ('2100', 0, a)); card += a
    if near_lebaran(day) and day.weekday() < 6 and rnd.random() < 0.6:
        a = k(rnd.gauss(650_000, 150_000)); post(day, 'Persiapan Lebaran', 'bank', ('5800', a, 0), ('1100', 0, a))
    if dd == 18 and rnd.random() < 0.35:
        a = k(rnd.gauss(1_300_000, 400_000)); post(day, 'Proyek desain lepas', 'bank', ('1100', a, 0), ('4200', 0, a))

    # last day of month: investment revaluation and card balance snapshot
    nxt = day + dt.timedelta(days=1)
    if nxt.month != m:
        card_open[day.strftime('%Y-%m')] = card; card = 0
    day = nxt

# monthly revaluation of the fund: drift plus noise, booked on the last day
con = sqlite3.connect(sys.argv[1])
con.executescript(open(__file__.replace('ledger_gen.py', 'ledger_schema.sql')).read())
con.executemany('INSERT INTO accounts(code,name,type,parent_code) VALUES (?,?,?,?)', ACCOUNTS)
con.executemany('INSERT INTO journal_entries(entry_id,date,description,source) VALUES (?,?,?,?)', entries)
con.executemany('INSERT INTO journal_lines(entry_id,account_code,debit,credit) VALUES (?,?,?,?)', lines)
eid = len(entries)
m = START
while m <= END:
    nm = D(m.year + (m.month == 12), m.month % 12 + 1, 1); last = nm - dt.timedelta(days=1)
    bal = con.execute("SELECT SUM(debit-credit) FROM journal_lines l JOIN journal_entries e USING(entry_id) "
                      "WHERE account_code='1300' AND e.date<=?", (last.isoformat(),)).fetchone()[0]
    g = k(bal * rnd.gauss(0.006, 0.018))
    eid += 1
    con.execute('INSERT INTO journal_entries VALUES (?,?,?,?)', (eid, last.isoformat(), 'Selisih nilai reksa dana', 'revaluation'))
    if g >= 0:
        con.executemany('INSERT INTO journal_lines(entry_id,account_code,debit,credit) VALUES (?,?,?,?)', [(eid,'1300',g,0),(eid,'4300',0,g)])
    else:
        con.executemany('INSERT INTO journal_lines(entry_id,account_code,debit,credit) VALUES (?,?,?,?)', [(eid,'4300',-g,0),(eid,'1300',0,-g)])
    m = nm
# working-day calendar for the budget comparison
d = START
rows = []
while d <= END:
    rows.append((d.isoformat(), int(workday(d)), int(in_ramadan(d))))
    d += dt.timedelta(days=1)
con.executemany('INSERT INTO calendar(date,is_workday,is_ramadan) VALUES (?,?,?)', rows)
con.commit()
print(len(entries), 'entries', len(lines), 'lines')
