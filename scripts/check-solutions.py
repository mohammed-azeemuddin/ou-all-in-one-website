"""
Checks the published solutions in content/placements/solutions/<id>/ on every hidden test
(content/placements/coding-tests.json) and writes <id>/results.json, which the problem page shows.

Layout of one problem:
  about.json      {"approaches": [{"key", "title", "expect": "slow" | "pass", "idea": [...], "time", "space"}, ...]}
                  ordered from brute force to the optimal solution (the last one must pass every test).
  <key>/          sol.py, sol.cpp, Main.java (Scanner), sol.js for each approach.
  gen.py          optional: def big(r): returns extra large inputs that the brute force cannot finish
                  (scripts/coding-tests.py appends them to the hidden tests).

Rules: only the first approach (trying everything) may have expect "slow"; every better step has
expect "pass" and must pass every test in all four languages. A "slow" approach must never print a wrong answer and must run out of time on at least one test in
Python. The hidden tests follow the problem's own constraints, so whether the brute force passes depends on the level:
Easy and Medium may let it pass when its complexity fits the limits (then it is expect "pass"); a Hard problem's
brute force must be "slow", and so must a Medium one whose complexity is far too large for the limits. Like the site, a language stops at its first time-out (the rest count as not run).
Every run has a 3 s limit; C++ is compiled without -O2. Every passing Python must stay under 0.6 s
locally: the site runs Python in the browser (Pyodide), which is slower (more so on phones), with a 5 s limit.
Run:  python3 scripts/check-solutions.py [id ...]
"""
import json, os, shutil, subprocess, sys, tempfile, time

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
SOLS = os.path.join(ROOT, 'content', 'placements', 'solutions')
ARGS = sys.argv[1:]
TESTS_PATH = os.path.join(ROOT, 'content', 'placements', 'coding-tests.json')
if '--tests' in ARGS:  # a tests file made with: coding-tests.py --only <ids> --out <file>
    i = ARGS.index('--tests'); TESTS_PATH = ARGS[i + 1]; del ARGS[i:i + 2]
TESTS = json.load(open(TESTS_PATH))
LEVEL = dict(__import__('re').findall(r'"id": "([^"]+)",\n(?:  "[^\n]*\n)*?  "level": "([^"]+)"', open(os.path.join(ROOT, 'content', 'placements', 'coding.mjs')).read()))
LIMIT = 3
LANGS = ['python', 'cpp', 'java', 'javascript']
norm = lambda s: '\n'.join(' '.join(l.split()) for l in s.strip().splitlines())


def build(d, tmp):
    subprocess.run(['g++', '-std=c++17', '-I', os.path.join(ROOT, 'scripts', 'cpp-shim'), '-o', os.path.join(tmp, 'a'), os.path.join(d, 'sol.cpp')], check=True)
    subprocess.run(['javac', '-d', tmp, os.path.join(d, 'Main.java')], check=True)
    shutil.copy(os.path.join(d, 'sol.js'), os.path.join(tmp, 'sol.cjs'))  # the repo is an ES module package; run as CommonJS like the site
    return {'python': [sys.executable, os.path.join(d, 'sol.py')], 'cpp': [os.path.join(tmp, 'a')],
            'java': ['java', '-Xss64m', '-cp', tmp, 'Main'], 'javascript': ['node', '--stack-size=65500', os.path.join(tmp, 'sol.cjs')]}


def run_lang(pid, key, lang, cmd, tests):
    res = {'pass': 0, 'wrong': 0, 'error': 0, 'tle': 0, 'skipped': 0, 'slowest': 0.0}
    for k, t in enumerate(tests):
        if res['tle']:
            res['skipped'] += 1; continue
        t0 = time.time()
        try:
            r = subprocess.run(cmd, input=t['in'] + '\n', capture_output=True, text=True, timeout=LIMIT)
        except subprocess.TimeoutExpired:
            res['tle'] += 1; continue
        took = time.time() - t0
        if r.returncode != 0:
            res['error'] += 1
            if res['error'] == 1: print(f'    {pid}/{key} {lang} test {k + 1} crashed: {r.stderr.strip()[:300]}')
        elif norm(r.stdout) != norm(t['out']):
            res['wrong'] += 1
            if res['wrong'] == 1: print(f'    {pid}/{key} {lang} test {k + 1}: want {t["out"][:60]!r} got {r.stdout[:60]!r}')
        else:
            res['pass'] += 1; res['slowest'] = max(res['slowest'], took)
    return res


def check(pid):
    d = os.path.join(SOLS, pid)
    about = json.load(open(os.path.join(d, 'about.json')))
    aps = about.get('approaches') or []
    problems = []
    if len(aps) < 2: problems.append('needs at least two approaches (brute force first, optimal last)')
    # Only the first step (trying everything) may be slow: every better step must pass all tests.
    if any(ap.get('expect') != 'pass' for ap in aps[1:]): problems.append('every step after the first must have expect "pass"')
    # "bruteFitsLimits": the question's own limits are so small that even trying everything finishes (paper-folding: N <= 14).
    if LEVEL.get(pid) == 'Hard' and aps and aps[0].get('expect') != 'slow' and not about.get('bruteFitsLimits'): problems.append('a Hard problem\'s brute force must be "slow" (run out of time on the bigger tests)')
    tests = TESTS[pid]; out = {}
    for ap in aps:
        key = ap['key']
        for f in ('key', 'title', 'expect', 'idea', 'time', 'space'):
            if not ap.get(f): problems.append(f'{key}: about.json is missing {f}')
        tmp = tempfile.mkdtemp()
        cmds = build(os.path.join(d, key), tmp)
        out[key] = {}
        for lang in LANGS:
            r = run_lang(pid, key, lang, cmds[lang], tests)
            out[key][lang] = {'passed': r['pass'], 'total': len(tests)}
            print(f'{pid:24} {key:10} {lang:10} pass {r["pass"]:2}/{len(tests)}  wrong {r["wrong"]}  error {r["error"]}  tle {r["tle"]}  not run {r["skipped"]}  slowest pass {r["slowest"]:.2f}s')
            if r['wrong'] or r['error']: problems.append(f'{key} {lang}: wrong answers or crashes')
            if ap.get('expect') == 'pass' and r['pass'] != len(tests): problems.append(f'{key} {lang}: must pass every test')
            if ap.get('expect') == 'pass' and lang == 'python' and r['slowest'] > 0.6: problems.append(f'{key} python: {r["slowest"]:.2f}s is too slow for the browser runner (keep under 0.6 s)')
            if ap.get('expect') == 'slow' and lang == 'python' and not r['tle']: problems.append(f'{key}: brute force never runs out of time in Python; add big tests in gen.py')
    json.dump(out, open(os.path.join(d, 'results.json'), 'w'), indent=1)
    for p in problems: print(f'  PROBLEM {pid}: {p}')
    return not problems


ids = ARGS or sorted(x for x in os.listdir(SOLS) if os.path.isdir(os.path.join(SOLS, x)))
bad = [p for p in ids if not check(p)]
print('ALL PASS' if not bad else f'FAILED: {" ".join(bad)}')
sys.exit(1 if bad else 0)
