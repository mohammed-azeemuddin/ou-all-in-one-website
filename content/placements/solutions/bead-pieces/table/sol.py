import sys

data = sys.stdin.read().split()
n, a, b, p = int(data[0]), int(data[1]), int(data[2]), int(data[3])
c = list(map(int, data[4:4 + n]))
INF = 10 ** 18

# mask[j]: bit x is set if colour x appeared an odd number of times in the first j beads
mask = [0] * (n + 1)
for i in range(n):
    mask[i + 1] = mask[i] ^ (1 << c[i])

dp = [INF] * (n + 1)   # dp[j] = cheapest way to cut the first j beads
dp[0] = 0
for j in range(a, n + 1):
    lo = max(0, j - b)          # the last piece starts after bead i, with i in [lo, j - a]
    hi = j - a + 1
    window = dp[lo:hi]
    best = min(window) + p      # treat every piece as unbalanced...
    mj = mask[j]
    # ...unless its two masks are equal: then it is balanced and costs only 1
    for d, m in zip(window, mask[lo:hi]):
        if m == mj and d + 1 < best:
            best = d + 1
    dp[j] = best if best < INF else INF
print(dp[n] if dp[n] < INF else -1)
