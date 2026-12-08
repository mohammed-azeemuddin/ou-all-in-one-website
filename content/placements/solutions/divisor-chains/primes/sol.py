import sys

n, k = map(int, sys.stdin.read().split()[:2])
MOD = 10**9 + 7
MAXE = 17                                # 2^17 > 10^5, so no exponent is bigger

# Pascal's triangle mod MOD, big enough for C(e + k - 1, e).
rows = MAXE + k
C = [[0] * (MAXE + 1) for _ in range(rows + 1)]
for a in range(rows + 1):
    C[a][0] = 1
    for b in range(1, min(a, MAXE) + 1):
        C[a][b] = (C[a - 1][b - 1] + C[a - 1][b]) % MOD
# chains[e]: ways for one prime's exponent to climb to e over the array
chains = [C[e + k - 1][e] for e in range(MAXE + 1)]

# smallest prime factor of every number up to n
spf = list(range(n + 1))
for p in range(2, int(n ** 0.5) + 1):
    if spf[p] == p:
        for q in range(p * p, n + 1, p):
            if spf[q] == q:
                spf[q] = p

answer = 0
for m in range(1, n + 1):
    ways = 1
    x = m
    while x > 1:
        p = spf[x]
        e = 0
        while x % p == 0:                # exponent of p in m
            x //= p
            e += 1
        ways = ways * chains[e] % MOD
    answer = (answer + ways) % MOD       # chains that end at m
print(answer)
