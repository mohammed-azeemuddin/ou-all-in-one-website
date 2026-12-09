"""
Hidden test cases for the coding problems. Run:  python3 scripts/coding-tests.py
Each generator below makes a valid input for its problem (in the exact input format of the
statement); the expected output comes from running the problem's checked Python solution
(scripts/coding-src.py). Writes content/placements/coding-tests.json:
  { id: [ { "in": ..., "out": ... }, ... ] }   samples first, then generated tests, small to large.
A problem without a generator gets only its samples (and the build says so).
"""
import io, os, sys, json, random, string, contextlib, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
src_path = os.path.join(HERE, 'coding-src.py')
argv = sys.argv
sys.argv = [src_path, '--check']
ns = {'__file__': src_path, '__name__': 'coding_src'}
with contextlib.redirect_stdout(io.StringIO()):
    try:
        exec(compile(open(src_path).read(), src_path, 'exec'), ns)
    except SystemExit:
        pass
sys.argv = argv
PROBLEMS = {p['id']: p for p in ns['P']}


def run(sol, text):
    out = io.StringIO(); old = sys.stdin
    sys.stdin = io.StringIO(text + '\n')
    try:
        with contextlib.redirect_stdout(out):
            exec(sol, {'__name__': '__main__'})
    finally:
        sys.stdin = old
    return out.getvalue().rstrip()


# ---------- helpers ----------
def ints(r, n, lo, hi): return [r.randint(lo, hi) for _ in range(n)]
def j(a): return ' '.join(map(str, a))
def arr(r, n, lo, hi): a = ints(r, n, lo, hi); return f'{n}\n{j(a)}'
def word(r, n, letters=string.ascii_lowercase): return ''.join(r.choice(letters) for _ in range(n))
WORDS = 'the quick brown fox jumps over a lazy dog placement test code array string number students college exam'.split()
def sentence(r, n): return ' '.join(r.choice(WORDS) for _ in range(n))
def N(size, small, big): return small if size == 0 else (big if size == 2 else (small + big) // 4 or small)
def is_prime(n):
    if n < 2: return False
    i = 2
    while i * i <= n:
        if n % i == 0: return False
        i += 1
    return True


# size: 0 = small, 1 = medium, 2 = largest. Each returns one input string.
G = {}
def gen(pid):
    def d(f): G[pid] = f; return f
    return d

gen('second-largest')(lambda r, s: arr(r, N(s, 4, 3000), -50 if s else 1, 50 if s == 0 else 10**9))
gen('array-rotation')(lambda r, s: (lambda n: f'{n}\n{j(ints(r, n, -100, 100))}\n{r.randint(0, 10**9 if s == 2 else 20)}')(N(s, 3, 3000)))
@gen('missing-number')
def _(r, s):
    n = N(s, 3, 5000); a = list(range(1, n + 1)); a.remove(r.randint(1, n)); r.shuffle(a); return f'{n}\n{j(a)}'
for pid in ['move-zeros', 'even-first', 'record-breakers', 'right-greatest', 'longest-decreasing-run', 'odd-even-count-diff', 'red-green-pen', 'remove-duplicates']:
    gen(pid)(lambda r, s: arr(r, N(s, 5, 3000), 0, 9 if s == 0 else 1000))
gen('middle-sum-triplets')(lambda r, s: arr(r, N(s, 5, 3000), -5, 5))
@gen('cruise-peak')
def _(r, s):
    h = N(s, 4, 3000); cur = 0; e = []; x = []
    for _ in range(h):
        b = r.randint(0, 50); cur += b; l = r.randint(0, cur); cur -= l; e.append(b); x.append(l)
    return f'{h}\n{j(e)}\n{j(x)}'
gen('first-odd-count')(lambda r, s: (lambda n: f'{n}\n' + ' '.join(r.choice(['red', 'blue', 'green', 'pink', 'white'][:r.randint(2, 5)]) for _ in range(n)))(N(s, 4, 3000)))
@gen('row-most-ones')
def _(r, s):
    R, C = N(s, 2, 60), N(s, 3, 60); return f'{R} {C}\n' + '\n'.join(j(sorted(ints(r, C, 0, 1))) for _ in range(R))
gen('max-subarray-sum')(lambda r, s: arr(r, N(s, 4, 3000), -10**4 if s else -9, 10**4 if s else 9))
@gen('merge-sorted')
def _(r, s):
    n, m = N(s, 2, 2000), N(s, 3, 2000); return f'{n}\n{j(sorted(ints(r, n, -100, 100)))}\n{m}\n{j(sorted(ints(r, m, -100, 100)))}'
gen('subarray-sum-k')(lambda r, s: (lambda n: f'{n}\n{j(ints(r, n, -5, 5))}\n{r.randint(-6, 6)}')(N(s, 4, 3000)))
gen('odd-sum-subarrays')(lambda r, s: arr(r, N(s, 4, 3000), -20, 20))
gen('count-within-diff')(lambda r, s: (lambda n: f'{n}\n{j(ints(r, n, 0, 100))}\n{r.randint(0, 100)}\n{r.randint(0, 10)}')(N(s, 4, 3000)))
gen('pair-min-sum')(lambda r, s: (lambda n: f'{2*n}\n{j(ints(r, 2*n, -100, 100))}')(N(s, 2, 1500)))
gen('diagonal-sum')(lambda r, s: (lambda n: f'{n}\n' + '\n'.join(j(ints(r, n, -50, 50)) for _ in range(n)))(N(s, 2, 60)))
gen('rat-count-house')(lambda r, s: (lambda n: f'{r.randint(1, 20)}\n{r.randint(1, 10)}\n{n}\n{j(ints(r, n, 0, 20))}')(N(s, 3, 3000)))
gen('longest-increasing-subsequence')(lambda r, s: arr(r, N(s, 5, 1500), 0, 50 if s == 0 else 10**6))
@gen('coin-change')
def _(r, s):
    n = N(s, 2, 10); return f'{n}\n{j(r.sample(range(1, 60), n))}\n{r.randint(0, 40 if s == 0 else 5000)}'
gen('palindrome')(lambda r, s: (lambda w: w + (w[::-1] if r.random() < 0.5 else word(r, 3)))(word(r, N(s, 2, 1500), 'abcAB')))
gen('vowel-count')(lambda r, s: sentence(r, N(s, 3, 800)).capitalize())
gen('frequency')(lambda r, s: word(r, N(s, 4, 3000), 'abcde' if s == 0 else string.ascii_lowercase))
gen('reverse-words')(lambda r, s: sentence(r, N(s, 3, 800)))
gen('first-unique-char')(lambda r, s: word(r, N(s, 5, 3000), 'abcd' if s < 2 else string.ascii_lowercase))
@gen('anagram')
def _(r, s):
    w = word(r, N(s, 4, 2000), 'abcdeABC'); t = list(w); r.shuffle(t)
    if r.random() < 0.4: t[r.randrange(len(t))] = 'z'
    return f'{w}\n{"".join(t)}'
@gen('valid-brackets')
def _(r, s):
    n = N(s, 3, 1500)
    if r.random() < 0.5:
        st = []; out = []
        for _ in range(n):
            if st and r.random() < 0.5: out.append({'(': ')', '[': ']', '{': '}'}[st.pop()])
            else: c = r.choice('([{'); st.append(c); out.append(c)
        out += [{'(': ')', '[': ']', '{': '}'}[c] for c in reversed(st)]
        return ''.join(out)
    return word(r, 2 * n, '()[]{}')
gen('longest-unique-substring')(lambda r, s: word(r, N(s, 5, 3000), 'abcdef' if s < 2 else string.ascii_letters))
gen('backspace-compare')(lambda r, s: f'{word(r, N(s, 4, 2000), "ab#")}\n{word(r, N(s, 4, 2000), "ab#")}')
gen('pangram')(lambda r, s: ' '.join(r.sample(list(string.ascii_lowercase), 26 - r.randint(0, 1))) + ' ' + sentence(r, N(s, 2, 300)))
gen('longest-sentence')(lambda r, s: ' '.join(sentence(r, r.randint(1, 12)).capitalize() + r.choice('.?!') for _ in range(N(s, 2, 150))))
gen('caesar-shift')(lambda r, s: f'{r.randint(0, 10**9 if s == 2 else 30)}\n{word(r, N(s, 6, 2000), string.ascii_letters + string.digits + " !?-")}'.rstrip())
gen('star-hash-balance')(lambda r, s: word(r, N(s, 5, 3000), '*#'))
@gen('password-checker')
def _(r, s):
    w = word(r, r.randint(5, 14), string.ascii_letters + string.digits + '@#/ ')
    return w.strip() or 'Abcdefg1'
@gen('binary-string-ops')
def _(r, s):
    n = N(s, 3, 1500); return str(r.randint(0, 1)) + ''.join(r.choice('ABC') + str(r.randint(0, 1)) for _ in range(n))
gen('move-hyphens')(lambda r, s: word(r, N(s, 6, 3000), 'ab-C-d'))
gen('count-unique-chars')(lambda r, s: word(r, N(s, 6, 3000), 'aAbBcdxyz'))
gen('equal-01-substring')(lambda r, s: word(r, N(s, 6, 3000), '01'))
gen('prime-string')(lambda r, s: word(r, r.randint(1, 12 if s < 2 else 900), string.ascii_letters))
gen('char-run-count')(lambda r, s: ''.join(r.choice('abc') * r.randint(1, 4) for _ in range(N(s, 3, 600))))
gen('reverse-string')(lambda r, s: word(r, N(s, 5, 3000), string.ascii_letters + string.digits))
gen('longest-common-subsequence')(lambda r, s: f'{word(r, N(s, 5, 400), "ABCD")}\n{word(r, N(s, 5, 400), "ABCD")}')
gen('prime-range')(lambda r, s: (lambda L: f'{L} {L + r.randint(0, 50 if s < 2 else 50000)}')(r.randint(1, 1000 if s < 2 else 900000)))
@gen('vehicle-wheels')
def _(r, s):
    v = r.randint(0, 10**9 if s == 2 else 50); w = 2 * v + 2 * r.randint(0, v) + (r.random() < 0.2)
    return f'{v} {w}'
gen('armstrong')(lambda r, s: str(r.choice([153, 370, 371, 407, 1634, 8208, 9474, 0, 1, 10, 100, 9475, r.randint(0, 10**9)])))
gen('power-of-two')(lambda r, s: str(r.choice([2 ** r.randint(0, 59), r.randint(1, 10**18)])))
gen('difference-of-sums')(lambda r, s: f'{r.randint(1, 10)} {r.randint(1, 50 if s < 2 else 10**6)}')
gen('number-of-carries')(lambda r, s: f'{r.randint(0, 10**(3 if s == 0 else 18))} {r.randint(0, 10**(3 if s == 0 else 18))}')
gen('decimal-to-base')(lambda r, s: f'{r.randint(0, 10**(3 if s == 0 else 18))} {r.randint(2, 36)}')
gen('toggle-bits')(lambda r, s: str(r.randint(1, 10**(3 if s == 0 else 18))))
gen('k-set-bits')(lambda r, s: f'{r.randint(1, 100 if s == 0 else 10**5)} {r.randint(0, 6)}')
gen('set-bit-positions')(lambda r, s: str(r.randint(1, 10**(3 if s == 0 else 18))))
@gen('remove-digit-max')
def _(r, s):
    n = r.randint(2, 8 if s < 2 else 100); x = str(r.randint(1, 9)) + word(r, n - 1, string.digits); return f'{x}\n{r.choice(x)}'
gen('buzz-number')(lambda r, s: str(r.randint(0, 10**(3 if s == 0 else 18))))
gen('clothes-on-rope')(lambda r, s: (lambda n: f'{n} {r.randint(1, 40 if s == 0 else 10**6)}\n{j(ints(r, n, 1, 10 if s == 0 else 10**4))}')(N(s, 4, 3000)))
gen('hallway-tiling')(lambda r, s: str(r.randint(1, 15 if s == 0 else 200000)))
gen('birdsong-subsequences')(lambda r, s: (lambda w: f'{w}\n{r.randint(1, min(len(w), 6))}\n{r.randint(0, 4)}')(word(r, N(s, 4, 150), 'abc')))
gen('paper-folding')(lambda r, s: (lambda n: f'{n}\n{j(ints(r, n, 1, 20))}')(r.randint(1, 5 if s == 0 else 9)))
gen('sandwich-profit')(lambda r, s: f'{r.randint(0, 30 if s == 0 else 10**6)} {r.randint(0, 30 if s == 0 else 10**6)} {r.randint(1, 20)} {r.randint(1, 30)}')
gen('loose-stones')(lambda r, s: (lambda n: f'{n}\n{word(r, n, "0001")}\n{r.randint(1, 9)} {r.randint(1, 9)}')(N(s, 3, 3000)))
gen('common-substrings')(lambda r, s: f'{word(r, N(s, 3, 300), "ab")}\n{word(r, N(s, 3, 300), "ab")}')
gen('cut-the-strips')(lambda r, s: (lambda n, L: f'{n} {r.randint(0, 20 if s < 2 else 10**9)} {L}\n{j([L * r.randint(1, 5) if r.random() < 0.4 else r.randint(1, 30) for _ in range(n)])}')(N(s, 3, 3000), r.randint(1, 6)))
gen('pick-cards-ends')(lambda r, s: (lambda n: (lambda k: f'{n} {k} {r.randint(0, k)}\n{j(ints(r, n, -100, 100))}')(r.randint(1, n)))(N(s, 4, 3000)))
gen('bike-gears')(lambda r, s: (lambda n, G_: f'{n} {G_} {r.randint(0, 20)}\n' + '\n'.join(f'{r.randint(0, 12)} {r.randint(1, 20)}' for _ in range(n)))(N(s, 2, 150), N(s, 3, 60)))
@gen('pond-stones')
def _(r, s):
    n = N(s, 2, 40)
    return f'{n}\n' + '\n'.join(j(ints(r, n, 1, 3 * n)) for _ in range(n)) + '\n' + '\n'.join(j(ints(r, n, 1, 3)) for _ in range(n))
gen('painter-buckets')(lambda r, s: (lambda n: f'{n}\n{j(ints(r, n, 1, 50 if s < 2 else 10**9))}\n{r.randint(1, 12)} {r.randint(1, 10)} {r.randint(1, 60)}')(N(s, 2, 3000)))
gen('saplings-pots')(lambda r, s: (lambda n, m: f'{n} {m}\n{j(ints(r, n, 1, 30))}\n{j(ints(r, m, 1, 60))}')(N(s, 3, 3000), N(s, 3, 3000)))
gen('loyalty-stickers')(lambda r, s: (lambda n: f'{n}\n' + '\n'.join(f'{r.randint(0, 20)} {r.randint(0, 20)}' for _ in range(n)) + f'\n{r.randint(1, 25)} {r.randint(1, 60 if s < 2 else 10**14)}')(N(s, 3, 3000)))
gen('domino-squares')(lambda r, s: str(r.randint(1, 10 if s == 0 else 20000)))
gen('speaker-selection')(lambda r, s: (lambda n: f'{n}\n' + '\n'.join(f'{r.randint(1, 100)} {r.randint(1, 5)}' for _ in range(n)) + f'\n{r.randint(1, n)} {r.randint(1, n)}')(N(s, 3, 1000)))
gen('two-ships')(lambda r, s: (lambda n: f'{n}\n{j(ints(r, n, 1, 20))}\n{r.randint(1, 120)} {r.randint(1, 120)} {r.randint(1, 60)}')(N(s, 3, 40)))
gen('defeat-monsters')(lambda r, s: (lambda n: f'{n} {r.randint(0, 20)}\n{j(ints(r, n, 0, 60))}\n{j(ints(r, n, 0, 10))}')(N(s, 3, 3000)))
gen('divisor-chains')(lambda r, s: f'{r.randint(1, 20 if s == 0 else 3000)} {r.randint(1, 5 if s == 0 else 30)}')
gen('lis-bitwise')(lambda r, s: arr(r, N(s, 4, 800), 0, 64 if s < 2 else 10**9))
gen('binary-ugliness')(lambda r, s: (lambda n: f'{n}\n{word(r, n, "01")}\n{r.randint(0, 20)} {r.randint(1, 6)} {r.randint(1, 6)}')(N(s, 3, 200)))
gen('max-xor-half')(lambda r, s: (lambda n: f'{n}\n{j(ints(r, n, 1, 63 if s == 0 else 4000))}')(2 * N(s, 1, 20)))
gen('max-xor-sum')(lambda r, s: (lambda n: f'{n} {r.randint(0, 60 if s == 0 else 10**9)}\n{j(ints(r, n, 0, 60 if s == 0 else 10**9))}')(N(s, 3, 3000)))
gen('same-digit-base')(lambda r, s: str(r.randint(1, 500 if s == 0 else 10**10)))
@gen('vacation-days')
def _(r, s):
    n = r.randint(5, 30 if s < 2 else 10**9); m = r.randint(1, min(n, 6 if s < 2 else 3000))
    days = sorted(r.sample(range(1, n + 1), m)) if n < 10**6 else sorted(set(r.randint(1, n) for _ in range(m)))
    return f'{n} {len(days)} {r.randint(0, len(days))}\n{j(days)}'
gen('terrain-digging')(lambda r, s: arr(r, N(s, 3, 3000), 0, 20 if s < 2 else 10**6))
gen('mountain-array')(lambda r, s: (lambda n, b: f'{n}\n{j([b + min(i, n - 1 - i) + (r.randint(-2, 2) if r.random() < 0.3 else 0) for i in range(n)])}')(N(s, 4, 3000), r.randint(-5, 5)))
@gen('equal-pieces')
def _(r, s):
    # k copies of the same letters, shuffled (sometimes one extra letter so the answer is smaller)
    k = r.randint(1, 6 if s < 2 else 600); letters = list(word(r, r.randint(1, 4), 'abcd') * k)
    if r.random() < 0.3: letters.append(r.choice('abcd'))
    r.shuffle(letters); return ''.join(letters)
gen('gym-tired')(lambda r, s: (lambda n: f'{r.randint(1, 100 if s < 2 else 10**9)}\n{n}\n{j(ints(r, n, 1, 20 if s < 2 else 10**6))}')(N(s, 3, 3000)))
gen('heroes-villains')(lambda r, s: (lambda n: f'{n} {r.randint(1, 4)} {r.randint(5, 20)}\n{j(ints(r, n, 1, 15))}')(N(s, 4, 3000)))
@gen('date-after-days')
def _(r, s):
    d = datetime.date(r.randint(1900, 2100), r.randint(1, 12), r.randint(1, 28)); return f'{d.day:02d}.{d.month:02d}.{d.year:04d}\n{r.randint(0, 400 if s < 2 else 10**6)}'
gen('stock-k-trades')(lambda r, s: (lambda n: f'{n} {r.randint(1, 3 if s < 2 else 20)}\n{j(ints(r, n, 1, 20 if s < 2 else 10**4))}')(N(s, 4, 2000)))
@gen('railway-platforms')
def _(r, s):
    n = N(s, 3, 2000); rows = []
    for _ in range(n):
        a = r.randint(0, 1400); d = min(1439, a + r.randint(0, 40)); rows.append(f'{a // 60:02d}:{a % 60:02d} {d // 60:02d}:{d % 60:02d}')
    return f'{n}\n' + '\n'.join(rows)
@gen('grid-paths-blocked')
def _(r, s):
    R, C = N(s, 2, 60), N(s, 3, 60); return f'{R} {C}\n' + '\n'.join(''.join('#' if r.random() < 0.2 else '.' for _ in range(C)) for _ in range(R))
@gen('weighted-jobs')
def _(r, s):
    n = N(s, 3, 2000); rows = []
    for _ in range(n):
        a = r.randint(0, 100 if s < 2 else 10**8); rows.append(f'{a} {a + r.randint(1, 20 if s < 2 else 10**6)} {r.randint(1, 100)}')
    return f'{n}\n' + '\n'.join(rows)
gen('average-sales')(lambda r, s: (lambda n: f'{n}\n' + '\n'.join(f'{word(r, r.randint(3, 7))} {r.randint(0, 9999) / 4} {r.randint(0, 50)}' for _ in range(n)))(N(s, 2, 800)))
gen('interleaved-series')(lambda r, s: str(r.randint(1, 30 if s < 2 else 10**9)))
gen('bubble-sort')(lambda r, s: arr(r, N(s, 4, 600), -50, 50))
gen('prime-check')(lambda r, s: str(r.choice([r.randint(1, 100), r.randint(1, 10**(6 if s < 2 else 12)), 999983, 1000000007, 1])))
gen('fibonacci-nth-sum')(lambda r, s: str(r.randint(1, 12 if s < 2 else 90)))
gen('number-triangle')(lambda r, s: str(r.randint(1, 6 if s < 2 else 50)))
gen('closest-multiple')(lambda r, s: f'{r.randint(-99999, 99999)}\n{r.randint(1, 12 if s < 2 else 10**5)}')
@gen('password-encrypt')
def _(r, s):
    w = word(r, r.randint(6, 16 if s < 2 else 100), string.ascii_letters + string.digits + '@#!$')
    return f'{w}\n{r.randint(1, 25)}'
gen('distinct-subarray-or')(lambda r, s: arr(r, N(s, 4, 3000), 0, 15 if s < 2 else 10**9))
gen('sort-012')(lambda r, s: arr(r, N(s, 5, 3000), 0, 2))


gen('street-blocks')(lambda r, s: (lambda n: f'{n} {r.choice([1, 2, 3, r.randint(1, 10**5)])} {r.choice([1, n // 2, n // 2 + 1, r.randint(1, max(1, n // 2))])}')(N(s, r.randint(1, 9), 10**4)))

@gen('choir-rows')
def _(r, s):
    n = N(s, r.randint(1, 8), 20000); w = r.randint(1, max(1, n // r.choice([1, 2, 5, 50]))); hi = r.choice([10, 1000, 10**9])
    g = r.choice([0, 1, r.randint(0, hi // 10 + 1)])
    return f'{n} {w} {g}\n{j(ints(r, n, 1, hi))}'


@gen('two-photos-frame')
def _(r, s):
    n = N(s, r.randint(2, 8), 20000); hi = r.choice([10, 1000, 10**6])
    w = ints(r, n, 1, hi); L = r.randint(2, hi)
    return f'{n} {L}\n{j(ints(r, n, 1, r.choice([10, 10**6])))}\n{j(w)}'


@gen('least-change')
def _(r, s):
    n = N(s, r.randint(1, 8), 20000); hi = r.choice([30, 10**4])
    P = ints(r, n, 1, hi)
    c = r.choice([0, r.randint(0, 10), r.randint(0, 2 * n), r.randint(0, 10**5)])
    return f'{n} {c}\n{j(P)}'


@gen('street-lamps')
def _(r, s):
    n = N(s, r.randint(1, 8), 10000); g = r.randint(1, 10)
    mode = r.choice(['random', 'near', 'apart'])
    if mode == 'near': base = r.randint(0, 5000); a = [min(10000, max(0, base + i * g + r.randint(-3, 3))) for i in range(n)]
    else: a = ints(r, n, 0, r.choice([20, 10000]))
    r.shuffle(a)
    return f'{n} {g}\n{j(a)}'


@gen('half-fare-pass')
def _(r, s):
    n = N(s, r.randint(1, 8), 20000); hi = r.choice([10, 10**4])
    h = r.randint(0, min(hi, 20)); fare = ints(r, n, 0, hi); pay = ints(r, n, 0, hi)
    need = sum(max(0, f - p + h) for f, p in zip(fare, pay))
    m = r.choice([r.randint(0, 20), max(0, need // 2 + r.randint(-5, 5)), r.randint(0, 10**6)])
    c = r.choice([r.randint(0, 20), r.randint(0, max(1, need // 3)), r.randint(0, 10**6), r.randint(0, 10**9), 10**9])
    return f'{n} {min(m, 10**6)} {h} {min(c, 10**9)}\n{j(pay)}\n{j(fare)}'


@gen('arcade-credits')
def _(r, s):
    n = N(s, r.randint(1, 8), 20000)
    sk = r.sample(range(1, 10**9 + 1), n) if n > 50 else r.sample(range(1, 60), n)
    hi = r.choice([0, 1, 2, 5, 10**5])
    return f'{n}\n{j(sk)}\n{j(ints(r, n, 0, hi))}'


@gen('canoe-balance')
def _(r, s):
    n = N(s, r.randint(1, 8), 200); fam = r.choice([2, 5, 20, 200])
    return f'{n}\n' + '\n'.join(f'{r.randint(1, fam)} {r.randint(1, 100)}' for _ in range(n))


@gen('keyframes')
def _(r, s):
    n = N(s, r.randint(1, 8), 200); k = r.choice([1, 2, r.randint(1, n), n, max(1, n - 1)])
    return f'{n} {max(1, min(k, n))}\n{j(ints(r, n, 1, r.choice([10, 10**4])))}'


@gen('bead-pieces')
def _(r, s):
    n = N(s, r.randint(1, 10), 20000); colours = r.choice([1, 2, 3, 30])
    a = r.randint(1, min(n, r.choice([1, 2, 5, 50]))); b = r.randint(a, min(n, a + r.choice([0, 1, 5, 100, 300])))  # window B - A stays small so the table step passes
    return f'{n} {a} {b} {r.randint(1, 10**4)}\n{j(ints(r, n, 1, colours))}'


def main():
    # Optional: --only id ... [--out file]  (writes just those problems to another file; used while writing solutions)
    args = sys.argv[1:]; only = None; path = os.path.join(HERE, '..', 'content', 'placements', 'coding-tests.json')
    if '--out' in args:
        i = args.index('--out'); path = args[i + 1]; del args[i:i + 2]
    if '--only' in args:
        only = set(args[args.index('--only') + 1:])
    out = {}; missing = []
    for pid, p in PROBLEMS.items():
        if only is not None and pid not in only: continue
        tests = [{'in': x, 'out': run(p['solution'], x)} for x in p['samples']]
        f = G.get(pid)
        if not f:
            missing.append(pid)
        else:
            r = random.Random(f'tests-{pid}')
            seen = {t['in'] for t in tests}
            for size in [0, 0, 0, 1, 1, 1, 2, 2]:
                for _ in range(5):  # retry a few times for a new input
                    x = f(r, size)
                    if x not in seen: break
                if x in seen: continue  # small input space (e.g. one small number): skip repeats
                seen.add(x)
                tests.append({'in': x, 'out': run(p['solution'], x)})
        # Extra large tests that a brute force cannot finish (content/placements/solutions/<id>/gen.py: def big(r)).
        big = os.path.join(HERE, '..', 'content', 'placements', 'solutions', pid, 'gen.py')
        if os.path.exists(big):
            bns = {'random': random, 'j': j, 'ints': ints}
            exec(compile(open(big).read(), big, 'exec'), bns)
            for x in bns['big'](random.Random(f'big-{pid}')):
                if x not in seen:
                    seen.add(x); tests.append({'in': x, 'out': run(p['solution'], x)})
        out[pid] = tests
    with open(path, 'w') as fh:
        json.dump(out, fh, ensure_ascii=False, separators=(',', ':'))
    size = os.path.getsize(path)
    print(f'{len(out)} problems, {sum(len(v) for v in out.values())} tests, {size // 1024} KB; no generator: {", ".join(missing) or "none"}')


if __name__ == '__main__':
    main()
