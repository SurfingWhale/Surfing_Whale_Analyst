"""Checks that run on every push to this branch (see .github/workflows/check.yml).

1. Every script compiles, so nobody finds a broken file when they try to rerun a chart.
2. Every study folder has a README that says where the data comes from and how to rerun.
3. Chart titles in the scripts name a finding (warning only, from _shared/chart_rules.py).
4. For a folder that has its data in data/ (downloaded first), every *_charts.py or
   charts*.py runs and writes at least one PNG. Raw data is not committed, so on GitHub
   this step is skipped until a folder's data is committed or fetched first.

5. Every research note in research/ has its six sections, names only scripts that exist,
   gives each claim a known status, and is linked from research/README.md.

Run it yourself from the branch root:  python3 tools/check.py
"""
import ast, pathlib, re, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
STUDIES = ROOT / 'studies'
sys.path.insert(0, str(STUDIES / '_shared'))

problems, warnings = [], []

# 1. compile
for f in sorted(ROOT.rglob('*.py')):
    if '.venv' in f.parts:
        continue
    try:
        compile(f.read_text(), str(f), 'exec')
    except SyntaxError as e:
        problems.append(f'{f.relative_to(ROOT)} does not compile: line {e.lineno}: {e.msg}')

# 2. README per study folder
for d in sorted(p for p in STUDIES.iterdir() if p.is_dir() and not p.name.startswith('_')):
    readme = d / 'README.md'
    if not readme.exists():
        problems.append(f'studies/{d.name} has no README.md')
        continue
    text = readme.read_text().lower()
    for need in ('source', 'rerun'):
        if need not in text:
            problems.append(f'studies/{d.name}/README.md does not say its {need}')

# 3. chart titles
try:
    from chart_rules import check_title
except Exception:  # matplotlib missing locally
    check_title = None
if check_title:
    for f in sorted(STUDIES.rglob('*.py')):
        try:
            tree = ast.parse(f.read_text())
        except SyntaxError:
            continue
        for node in ast.walk(tree):
            if isinstance(node, ast.Call) and getattr(node.func, 'attr', '') in ('set_title', 'suptitle', 'title'):
                if node.args and isinstance(node.args[0], ast.Constant) and isinstance(node.args[0].value, str):
                    title = node.args[0].value
                    import io, contextlib
                    with contextlib.redirect_stdout(io.StringIO()):
                        ok = check_title(title)
                    if not ok:
                        warnings.append(f'{f.relative_to(ROOT)}: title "{title}" reads like a label')

# 4. rebuild where data is present
for d in sorted(p for p in STUDIES.iterdir() if p.is_dir() and (p / 'data').is_dir()):
    for f in sorted(list(d.glob('*_charts.py')) + list(d.glob('charts*.py'))):
        before = set((d / 'out').glob('*.png')) if (d / 'out').exists() else set()
        r = subprocess.run([sys.executable, f.name], cwd=d, capture_output=True, text=True, timeout=600)
        if r.returncode != 0:
            problems.append(f'{f.relative_to(ROOT)} failed: {r.stderr.strip().splitlines()[-1] if r.stderr.strip() else r.returncode}')
            continue
        after = set((d / 'out').glob('*.png')) if (d / 'out').exists() else set()
        if not after:
            problems.append(f'{f.relative_to(ROOT)} ran but wrote no PNG to out/')

# 5. research notes (research/<site folder>.md, see research/README.md)
RESEARCH = ROOT / 'research'
SECTIONS = ('## The question', '## Data and sources', '## Claims and where they come from',
            '## How the data was cleaned', '## Caveats', '## Open questions')
STATUSES = {'recomputed', 'checked at source', 'from script', 'interpretation', 'unverified'}
if RESEARCH.is_dir():
    index = (RESEARCH / 'README.md').read_text() if (RESEARCH / 'README.md').exists() else ''
    for f in sorted(RESEARCH.glob('*.md')):
        if f.name in ('README.md', '_TEMPLATE.md'):
            continue
        rel = f.relative_to(ROOT)
        text = f.read_text()
        for sec in SECTIONS:
            if sec not in text:
                problems.append(f'{rel} has no "{sec}" section')
        for path in sorted(set(re.findall(r'`(studies/[^`\s]+)`', text))):
            if '<' not in path and not (ROOT / path).exists():
                problems.append(f'{rel} names {path}, which does not exist')
        claims = text.split('## Claims and where they come from', 1)[-1].split('\n## ', 1)[0]
        rows = [l for l in claims.splitlines() if re.match(r'\|\s*C\d+\s*\|', l)]
        if not rows:
            problems.append(f'{rel} lists no claims (rows starting | C1 |)')
        for l in rows:
            status = l.rstrip().rstrip('|').rsplit('|', 1)[-1].strip().strip('`')
            if status not in STATUSES:
                problems.append(f'{rel}: claim row has status "{status}"; use one of {sorted(STATUSES)}')
        if f'({f.name})' not in index:
            problems.append(f'{rel} is not linked from research/README.md')

for w in warnings:
    print('warning:', w)
for p in problems:
    print('problem:', p)
print(f'{len(problems)} problems, {len(warnings)} warnings')
sys.exit(1 if problems else 0)
