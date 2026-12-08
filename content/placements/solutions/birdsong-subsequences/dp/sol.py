import sys

data = sys.stdin.read().split()
s, m, g = data[0], int(data[1]), int(data[2])
n = len(s)
MOD = 10**9 + 7

# ways[i] = ways to record j notes so that the last one is note i (j = 1 at first)
ways = [1] * n
for _ in range(m - 1):
    nxt = [0] * n
    for i in range(n):
        total = 0
        for p in range(max(0, i - g - 1), i):   # every allowed previous note
            if s[p] != s[i]:
                total += ways[p]
        nxt[i] = total % MOD
    ways = nxt
print(sum(ways) % MOD)
