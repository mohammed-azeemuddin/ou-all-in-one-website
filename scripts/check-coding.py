"""
Checks coding reference solutions against slow brute-force answers on many small random inputs.
Run:  python3 scripts/check-coding.py
Only problems with a brute force below are checked; add one when you add a tricky problem.
"""
import io, sys, random, itertools, contextlib, os
from functools import lru_cache

path = os.path.join(os.path.dirname(__file__), 'coding-src.py')
sys.argv = [path, '--check']
ns = {'__file__': path, '__name__': 'coding_src'}
try:
    exec(compile(open(path).read(), path, 'exec'), ns)
except SystemExit:
    pass
SOL = {p['id']: p['solution'] for p in ns['P']}


def run(pid, text):
    out = io.StringIO(); old = sys.stdin
    sys.stdin = io.StringIO(text + '\n')
    try:
        with contextlib.redirect_stdout(out):
            exec(SOL[pid], {'__name__': '__main__'})
    finally:
        sys.stdin = old
    return out.getvalue().strip()


R = random.Random(7)
M = 10**9 + 7
def arr(n, lo, hi): return [R.randint(lo, hi) for _ in range(n)]
def j(a): return ' '.join(map(str, a))

# ---- brute forces: each returns (input text, expected answer) ----
def b_clothes():
    n = R.randint(1, 6); L = R.randint(1, 25); a = arr(n, 1, 8)
    best = max(len(c) for k in range(n + 1) for c in itertools.combinations(a, k) if (not c) or sum(c) + len(c) + 1 <= L)
    return f'{n} {L}\n{j(a)}', best

def b_hallway():
    L = R.randint(1, 16); c = 0
    def ok(seq):
        for i, t in enumerate(seq):
            if t == 3 and not ((i > 0 and seq[i-1] == 1) or (i + 1 < len(seq) and seq[i+1] == 1)): return False
        return True
    def gen(rem, seq):
        nonlocal c
        if rem == 0: c += ok(seq); return
        for t in (1, 3):
            if t <= rem: gen(rem - t, seq + [t])
    gen(L, [])
    return str(L), c % M

def b_bird():
    n = R.randint(1, 8); s = ''.join(R.choice('ab' if R.random() < .5 else 'abc') for _ in range(n)); m = R.randint(1, n); g = R.randint(0, n)
    c = sum(1 for idx in itertools.combinations(range(n), m) if all(idx[i+1] - idx[i] - 1 <= g and s[idx[i]] != s[idx[i+1]] for i in range(m - 1)))
    return f'{s}\n{m}\n{g}', c

def b_stones():
    n = R.randint(1, 8); s = ''.join(R.choice('01') for _ in range(n)); x, y = R.randint(1, 5), R.randint(1, 5)
    # Dijkstra-free: Bellman-Ford over positions
    INF = 10**9; d = [INF] * (n + 2); d[0] = 0
    for _ in range(n + 3):
        for p in range(n + 1):
            if d[p] == INF: continue
            for st, c in ((1, x), (2, y)):
                q = p + st
                if q > n + 1: continue
                if 1 <= q <= n and s[q-1] == '1': q -= 1
                d[q] = min(d[q], d[p] + c)
    return f'{n}\n{s}\n{x} {y}', d[n+1] if d[n+1] < INF else -1

def b_common():
    a = ''.join(R.choice('ab') for _ in range(R.randint(1, 6))); b = ''.join(R.choice('ab') for _ in range(R.randint(1, 6)))
    c = sum(1 for i in range(len(a)) for k in range(i+1, len(a)+1) for x in range(len(b)) for y in range(x+1, len(b)+1) if a[i:k] == b[x:y])
    return f'{a}\n{b}', c

def b_strips():
    n = R.randint(1, 4); k = R.randint(0, 6); L = R.randint(1, 4); a = arr(n, 1, 12)
    def pieces(x, c):
        if x % L == 0 and c >= x // L - 1: return x // L
        return min(c, x // L)
    best = 0
    for cs in itertools.product(range(k + 1), repeat=n):
        if sum(cs) <= k: best = max(best, sum(pieces(x, c) for x, c in zip(a, cs)))
    return f'{n} {k} {L}\n{j(a)}', best

def b_cards():
    n = R.randint(1, 7); k = R.randint(1, n); r = R.randint(0, k); a = arr(n, -5, 9); best = None
    for mask in itertools.product('LR', repeat=k):
        if mask.count('R') > r: continue
        lo, hi, s = 0, n - 1, 0
        for ch in mask:
            if ch == 'L': s += a[lo]; lo += 1
            else: s += a[hi]; hi -= 1
        best = s if best is None else max(best, s)
    return f'{n} {k} {r}\n{j(a)}', best

def b_gears():
    n = R.randint(1, 4); G = R.randint(1, 4); s = R.randint(0, 5); seg = [(R.randint(0, 6), R.randint(1, 5)) for _ in range(n)]
    best = min(sum(abs(sl - g) * ln for (sl, ln), g in zip(seg, gs)) + sum(s * abs(gs[i] - gs[i+1]) for i in range(n - 1)) for gs in itertools.product(range(1, G + 1), repeat=n))
    return f'{n} {G} {s}\n' + '\n'.join(f'{a} {b}' for a, b in seg), best

def b_painter():
    n = R.randint(1, 3); L = arr(n, 1, 20); S, a, b = R.randint(1, 7), R.randint(1, 5), R.randint(1, 20)
    tot = sum(min(k * b + max(0, l - k * S) * a for k in range(0, l + 2)) for l in L)
    return f'{n}\n{j(L)}\n{S} {a} {b}', tot

def b_saplings():
    n, m = R.randint(1, 5), R.randint(1, 5); r = arr(n, 1, 8); p = arr(m, 1, 16); best = 0
    for perm in itertools.permutations(range(m), min(n, m)):
        pass
    # max bipartite matching by brute over assignments
    def rec(i, used):
        if i == n: return 0
        res = rec(i + 1, used)
        for k in range(m):
            if not used >> k & 1 and r[i] <= p[k] <= 2 * r[i]: res = max(res, 1 + rec(i + 1, used | 1 << k))
        return res
    return f'{n} {m}\n{j(r)}\n{j(p)}', rec(0, 0)

def b_loyalty():
    n = R.randint(1, 6); cs = [(R.randint(0, 8), R.randint(0, 8)) for _ in range(n)]; Rr, B = R.randint(1, 10), R.randint(1, 15); best = 0
    for sub in itertools.product((0, 1), repeat=n):
        cost = 0; ok = True
        for (s, e), t in zip(cs, sub):
            if t:
                need = max(0, Rr - s)
                if need > e: ok = False
                cost += need
        if ok and cost <= B: best = max(best, sum(sub))
    return f'{n}\n' + '\n'.join(f'{s} {e}' for s, e in cs) + f'\n{Rr} {B}', best

def b_domino():
    n = R.randint(1, 7)
    @lru_cache(None)
    def count(cells, monos):
        cells = set(cells)
        free = [(r, c) for c in range(n) for r in (0, 1) if (r, c) not in cells]
        if not free: return 1
        r, c = free[0]; tot = 0
        # square
        if not any((r + dr, c + dc) in monos for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            tot += count(tuple(sorted(cells | {(r, c)})), monos | frozenset([(r, c)]))
        if r == 0 and (1, c) not in cells: tot += count(tuple(sorted(cells | {(0, c), (1, c)})), monos)
        if c + 1 < n and (r, c + 1) not in cells: tot += count(tuple(sorted(cells | {(r, c), (r, c + 1)})), monos)
        return tot
    return str(n), count((), frozenset()) % M

def b_speakers():
    n = R.randint(1, 7); sp = [(R.randint(1, 9), R.randint(1, 3)) for _ in range(n)]; k, q = R.randint(1, n), R.randint(1, n); best = 0
    for sub in itertools.product((0, 1), repeat=n):
        ch = [x for x, t in zip(sp, sub) if t]
        if len(ch) <= k and all(sum(1 for _, tp in ch if tp == T) <= q for T in (1, 2, 3)): best = max(best, sum(r for r, _ in ch))
    return f'{n}\n' + '\n'.join(f'{a} {b}' for a, b in sp) + f'\n{k} {q}', best

def b_ships():
    n = R.randint(1, 7); w = arr(n, 1, 6); ca, cb, d = R.randint(1, 20), R.randint(1, 20), R.randint(1, 10); tot = sum(w)
    c = sum(1 for sub in itertools.product((0, 1), repeat=n) if (lambda A: A <= ca and tot - A <= cb and abs(2 * A - tot) < d)(sum(x for x, t in zip(w, sub) if t)))
    return f'{n}\n{j(w)}\n{ca} {cb} {d}', c

def b_monsters():
    n = R.randint(1, 5); e = R.randint(0, 6); p = arr(n, 0, 10); b = arr(n, 0, 4); best = 0
    for perm in itertools.permutations(range(n)):
        x = e; c = 0
        for i in perm:
            if x < p[i]: break
            x += b[i]; c += 1
        best = max(best, c)
    return f'{n} {e}\n{j(p)}\n{j(b)}', best

def b_divchain():
    n, k = R.randint(1, 7), R.randint(1, 4)
    c = sum(1 for a in itertools.product(range(1, n + 1), repeat=k) if all(a[i+1] % a[i] == 0 for i in range(k - 1)))
    return f'{n} {k}', c

def b_lisbit():
    n = R.randint(1, 8); a = arr(n, 0, 20); best = 0
    for k in range(1, n + 1):
        for idx in itertools.combinations(range(n), k):
            v = [a[i] for i in idx]
            if all(v[i] < v[i+1] and (v[i] & v[i+1]) * 2 < (v[i] | v[i+1]) for i in range(k - 1)): best = max(best, k)
    return f'{n}\n{j(a)}', best

def b_ugly():
    n = R.randint(1, 6); s = ''.join(R.choice('01') for _ in range(n)); cash, A, B = R.randint(0, 8), R.randint(1, 4), R.randint(1, 4)
    seen = {}; best = int(s, 2); stack = [(s, cash)]
    while stack:
        st, c = stack.pop()
        if seen.get(st, -1) >= c: continue
        seen[st] = c; best = min(best, int(st, 2))
        if c >= B:
            for i in range(n): stack.append((st[:i] + ('1' if st[i] == '0' else '0') + st[i+1:], c - B))
        if c >= A:
            for i in range(n):
                for k in range(i + 1, n):
                    if st[i] != st[k]:
                        l = list(st); l[i], l[k] = l[k], l[i]; stack.append((''.join(l), c - A))
    return f'{n}\n{s}\n{cash} {A} {B}', best

def b_xorhalf():
    n = R.choice([2, 4, 6]); a = arr(n, 1, 40); best = 0
    for k in range(0, n // 2 + 1):
        for c in itertools.combinations(a, k):
            x = 0
            for v in c: x ^= v
            best = max(best, x)
    return f'{n}\n{j(a)}', best

def b_xorsum():
    n = R.randint(1, 5); k = R.randint(0, 40); a = arr(n, 0, 40)
    return f'{n} {k}\n{j(a)}', max(sum(x ^ v for v in a) for x in range(k + 1))

def b_base():
    m = R.randint(1, 3000)
    def same(m, b):
        d = []
        while m: d.append(m % b); m //= b
        return len(set(d)) == 1
    b = 2
    while not same(m, b): b += 1
    return str(m), b

def b_vacation():
    n = R.randint(1, 12); m = R.randint(1, n); days = sorted(R.sample(range(1, n + 1), m)); k = R.randint(0, m); best = 0
    for c in itertools.combinations(days, m - k):
        busy = set(c); run = 0
        for d in range(1, n + 1):
            run = 0 if d in busy else run + 1; best = max(best, run)
    return f'{n} {m} {k}\n{j(days)}', best

def b_terrain():
    n = R.randint(1, 5); h = arr(n, 0, 9)
    for T in range(0, 6):
        sums = {sum(1 << i for i in range(T) if mask >> i & 1) for mask in range(1 << T)}
        prev = None; ok = True
        for x in h:
            choices = [x - s for s in sums if prev is None or x - s < prev]
            if not choices: ok = False; break
            prev = max(choices)
        if ok: return f'{n}\n{j(h)}', T

def b_mountain():
    n = R.randint(1, 6); a = arr(n, -2, 4); best = n
    for base in range(-10, 10):
        best = min(best, sum(1 for i in range(n) if a[i] != base + min(i, n - 1 - i)))
    return f'{n}\n{j(a)}', best

def b_gym():
    n = R.randint(1, 4); e = R.randint(1, 30); a = arr(n, 1, 8); best = -1
    for reps in itertools.product(range(3), repeat=n):
        if sum(r * x for r, x in zip(reps, a)) >= e and (best < 0 or sum(reps) < best): best = sum(reps)
    return f'{e}\n{n}\n{j(a)}', best

def b_heroes():
    n, m, H = R.randint(1, 6), R.randint(1, 3), R.randint(1, 8); v = arr(n, 1, 9)
    def win(s):
        heroes = m; h = H; i = s
        while i < n:
            if heroes == 0: return False
            if h > v[i]: h -= v[i]; i += 1
            elif h == v[i]: heroes -= 1; h = H; i += 1
            else: heroes -= 1; h = H
        return True
    return f'{n} {m} {H}\n{j(v)}', next(s for s in range(n + 1) if win(s))

def b_date():
    import datetime as _d
    y = R.randint(1900, 2100); m = R.randint(1, 12); dd = R.randint(1, 28); n = R.randint(0, 3000)
    ml = lambda y, m: [31, 29 if (y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)) else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]
    D, Mo, Y = dd, m, y
    for _ in range(n):
        D += 1
        if D > ml(Y, Mo): D = 1; Mo += 1
        if Mo > 12: Mo = 1; Y += 1
    return f'{dd:02d}.{m:02d}.{y:04d}\n{n}', f'{D:02d}.{Mo:02d}.{Y:04d}'

def b_stock():
    n = R.randint(1, 7); k = R.randint(1, 3); p = arr(n, 1, 9)
    @lru_cache(None)
    def f(i, left, hold):
        if i == n: return 0 if not hold else -10**9
        best = f(i + 1, left, hold)
        if hold is None:
            if left: best = max(best, f(i + 1, left, p[i]))
        else: best = max(best, p[i] - hold + f(i + 1, left - 1, None))
        return best
    return f'{n} {k}\n{j(p)}', f(0, k, None)

def b_platforms():
    n = R.randint(1, 6); tr = []
    for _ in range(n):
        a = R.randint(0, 30); d = a + R.randint(0, 10); tr.append((a, d))
    best = max(sum(1 for a, d in tr if a <= t <= d) for t in range(0, 45))
    fmt = lambda x: f'{x // 60:02d}:{x % 60:02d}'
    return f'{n}\n' + '\n'.join(f'{fmt(a + 600)} {fmt(d + 600)}' for a, d in tr), best

def b_grid():
    Rr, C = R.randint(1, 4), R.randint(1, 4); g = [''.join('#' if R.random() < .25 else '.' for _ in range(C)) for _ in range(Rr)]
    @lru_cache(None)
    def f(r, c):
        if r >= Rr or c >= C or g[r][c] == '#': return 0
        if (r, c) == (Rr - 1, C - 1): return 1
        return f(r + 1, c) + f(r, c + 1) + f(r + 1, c + 1)
    return f'{Rr} {C}\n' + '\n'.join(g), f(0, 0) % M

def b_subk():
    n = R.randint(1, 8); a = arr(n, -3, 3); k = R.randint(-4, 4)
    return f'{n}\n{j(a)}\n{k}', sum(1 for i in range(n) for e in range(i + 1, n + 1) if sum(a[i:e]) == k)

def b_or():
    n = R.randint(1, 7); a = arr(n, 0, 20)
    vals = set()
    for i in range(n):
        v = 0
        for e in range(i, n): v |= a[e]; vals.add(v)
    return f'{n}\n{j(a)}', len(vals)

def b_closest():
    x = R.randint(-60, 60); y = R.randint(1, 12)
    best = min((m for m in range(-200, 201) if m % y == 0), key=lambda m: (abs(m - x), -m))
    return f'{x}\n{y}', best

def b_sort012():
    n = R.randint(1, 9); a = arr(n, 0, 2)
    return f'{n}\n{j(a)}', j(sorted(a))

def b_jobs():
    n = R.randint(1, 7); js = []
    for _ in range(n):
        s0 = R.randint(0, 10); js.append((s0, s0 + R.randint(1, 5), R.randint(1, 20)))
    best = 0
    for sub in itertools.product((0, 1), repeat=n):
        ch = sorted(x for x, t in zip(js, sub) if t)
        if all(ch[i][1] <= ch[i + 1][0] for i in range(len(ch) - 1)): best = max(best, sum(x[2] for x in ch))
    return f'{n}\n' + '\n'.join(f'{a} {b} {c}' for a, b, c in js), best

def b_street():
    n = R.randint(1, 9); k = R.randint(1, 4); r = R.randint(1, 5)
    for c in itertools.product(range(1, k + 1), repeat=n):
        runs = [len(list(g)) for _, g in itertools.groupby(c)]
        if len(runs) == r and min(runs) >= 2: return f'{n} {k} {r}', j(c)
    return f'{n} {k} {r}', -1

def b_choir():
    n = R.randint(1, 7); w = R.randint(1, 3); g = R.randint(0, 3); h = arr(n, 1, 8)
    best = 0
    for a in itertools.product(range(n // w + 1), repeat=n):  # 0 = left out, k = row k
        m = max(a)
        rows = [[h[i] for i in range(n) if a[i] == k] for k in range(1, m + 1)]
        if all(len(r) == w for r in rows) and all(min(rows[k + 1]) >= max(rows[k]) + g for k in range(m - 1)):
            best = max(best, m)
    return f'{n} {w} {g}\n{j(h)}', best

def b_photos():
    n = R.randint(2, 7); L = R.randint(1, 16); sc = arr(n, 1, 9); w = arr(n, 1, 9)
    best = max([sc[a] + sc[b] for a in range(n) for b in range(a + 1, n) if w[a] + w[b] <= L], default=-1)
    return f'{n} {L}\n{j(sc)}\n{j(w)}', best

def b_change():
    # Every order of stalls, and at each stall every number of coins to hand over (notes cover the rest).
    from functools import lru_cache
    n = R.randint(1, 6); c = R.randint(0, 8); P = arr(n, 1, 30)
    @lru_cache(None)
    def f(mask, coins):
        if mask == (1 << n) - 1: return 0
        best = 10**9
        for i in range(n):
            if mask >> i & 1: continue
            for k in range(min(coins, P[i]) + 1):
                notes = -(-(P[i] - k) // 5); ch = k + 5 * notes - P[i]
                best = min(best, ch + f(mask | 1 << i, coins - k + ch))
        return best
    return f'{n} {c}\n{j(P)}', f(0, c)

def b_lamps():
    n = R.randint(1, 7); g = R.randint(1, 4); P = arr(n, 0, 20)
    best = min(sum(abs(a - b) for a, b in zip(sorted(P), [x + i * g for i in range(n)])) for x in range(-40, 60))
    best2 = min(sum(abs(P[q] - (x + pi * g)) for pi, q in enumerate(perm)) for x in range(-10, 30) for perm in __import__('itertools').permutations(range(n))) if n <= 5 else best
    assert best == best2
    return f'{n} {g}\n{j(P)}', best

def b_halfpass():
    n = R.randint(1, 6); m = R.randint(0, 30); h = R.randint(0, 5); c = R.randint(0, 25)
    pay = arr(n, 0, 12); fare = arr(n, 0, 12)
    best = -1
    for d in [None] + list(range(n)):          # buy on day d (or never): simulate every day
        money = m; ok = True
        for i in range(n):
            money += pay[i]
            f = fare[i]
            if d is not None and i >= d: f = (f + 1) // 2
            money -= h + f
            if d == i: money -= c
            if money < 0: ok = False; break
        if ok: best = max(best, money)
    return f'{n} {m} {h} {c}\n{j(pay)}\n{j(fare)}', best

def b_credits():
    from functools import lru_cache
    n = R.randint(1, 5); sk = R.sample(range(1, 30), n); cr = arr(n, 0, 4)
    @lru_cache(None)
    def f(state):                              # state: sorted tuple of (skill, credits) still in
        if len(state) == 1: return 0
        best = 10**9
        for a in range(len(state)):
            for b in range(a + 1, len(state)):
                (s1, c1), (s2, c2) = state[a], state[b]
                extra = (c1 == 0) + (c2 == 0)
                lo, hi = (a, b) if s1 < s2 else (b, a)
                rest = [x for k, x in enumerate(state) if k != lo and k != hi]
                rest.append((state[hi][0], max(state[hi][1] - 1, 0)))
                best = min(best, extra + f(tuple(sorted(rest))))
        return best
    return f'{n}\n{j(sk)}\n{j(cr)}', f(tuple(sorted(zip(sk, cr))))

def b_canoe():
    n = R.randint(1, 8); fam = arr(n, 1, 4); w = arr(n, 1, 9)
    best = 10**9
    for mask in range(1 << n):
        seen = set(); ok = True; front = 0
        for i in range(n):
            if mask >> i & 1:
                if fam[i] in seen: ok = False; break
                seen.add(fam[i]); front += w[i]
        if ok: best = min(best, abs(sum(w) - 2 * front))
    return f'{n}\n' + '\n'.join(f'{a} {b}' for a, b in zip(fam, w)), best

def b_keyframes():
    from itertools import combinations
    n = R.randint(1, 8); k = R.randint(1, n); b = arr(n, 1, 15)
    best = 10**9
    for rest in combinations(range(1, n), k - 1):
        keys = {0, *rest}; cost = 0; last = 0
        for i in range(n):
            if i in keys: last = i
            else: cost += abs(b[i] - b[last])
        best = min(best, cost)
    return f'{n} {k}\n{j(b)}', best

def b_beads():
    n = R.randint(1, 9); a = R.randint(1, 4); bb = R.randint(a, 6); pc = R.randint(1, 9); c = arr(n, 1, 3)
    best = 10**9
    def go(pos, cost):
        nonlocal best
        if pos == n: best = min(best, cost); return
        for L in range(a, bb + 1):
            if pos + L > n: break
            seg = c[pos:pos + L]
            go(pos + L, cost + (1 if all(seg.count(v) % 2 == 0 for v in set(seg)) else pc))
    go(0, 0)
    return f'{n} {a} {bb} {pc}\n{j(c)}', (best if best < 10**9 else -1)

CHECKS = {
    'clothes-on-rope': b_clothes, 'hallway-tiling': b_hallway, 'birdsong-subsequences': b_bird, 'loose-stones': b_stones,
    'common-substrings': b_common, 'cut-the-strips': b_strips, 'pick-cards-ends': b_cards, 'bike-gears': b_gears,
    'painter-buckets': b_painter, 'saplings-pots': b_saplings, 'loyalty-stickers': b_loyalty, 'domino-squares': b_domino,
    'speaker-selection': b_speakers, 'two-ships': b_ships, 'defeat-monsters': b_monsters, 'divisor-chains': b_divchain,
    'lis-bitwise': b_lisbit, 'binary-ugliness': b_ugly, 'max-xor-half': b_xorhalf, 'max-xor-sum': b_xorsum,
    'same-digit-base': b_base, 'vacation-days': b_vacation, 'terrain-digging': b_terrain, 'mountain-array': b_mountain,
    'gym-tired': b_gym, 'heroes-villains': b_heroes,
    'date-after-days': b_date, 'stock-k-trades': b_stock, 'railway-platforms': b_platforms, 'grid-paths-blocked': b_grid,
    'subarray-sum-k': b_subk, 'distinct-subarray-or': b_or, 'closest-multiple': b_closest, 'sort-012': b_sort012, 'weighted-jobs': b_jobs, 'street-blocks': b_street, 'choir-rows': b_choir, 'two-photos-frame': b_photos, 'least-change': b_change, 'street-lamps': b_lamps, 'half-fare-pass': b_halfpass, 'arcade-credits': b_credits, 'canoe-balance': b_canoe, 'keyframes': b_keyframes, 'bead-pieces': b_beads,
}
bad = 0
for pid, gen in CHECKS.items():
    for _ in range(int(os.environ.get('TRIES', 200))):
        text, want = gen()
        got = run(pid, text)
        if got != str(want):
            bad += 1
            print(f'MISMATCH {pid}\n{text}\nwant {want} got {got}\n')
            break
print(f'{len(CHECKS)} problems checked, {bad} mismatches')
sys.exit(1 if bad else 0)
