import sys

n, k = map(int, sys.stdin.read().split()[:2])
MOD = 10**9 + 7

ways = [0] + [1] * n                  # ways[v]: arrays of length 1 ending in v
for _ in range(k - 1):                # add one more element, k - 1 times
    new = [0] * (n + 1)
    for v in range(1, n + 1):
        if ways[v]:
            for m in range(v, n + 1, v):      # an array ending in v can continue with any multiple
                new[m] = (new[m] + ways[v]) % MOD
    ways = new
print(sum(ways) % MOD)
