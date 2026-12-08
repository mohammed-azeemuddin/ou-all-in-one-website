import sys

data = list(map(int, sys.stdin.read().split()))
n, k, L = data[0], data[1], data[2]
lengths = data[3:3 + n]

exact = [x // L for x in lengths if x % L == 0]     # m pieces for m - 1 cuts if finished
pool = sum(x // L for x in lengths if x % L != 0)   # cuts that give exactly one piece each

# Try every choice of which exact strips to finish, counting in binary: 0 0 0, 0 0 1, 0 1 0, ...
chosen = [0] * len(exact)
best = 0
while True:
    cost = sum(m - 1 for m, c in zip(exact, chosen) if c)
    if cost <= k:
        total = sum(m for m, c in zip(exact, chosen) if c)
        extra = pool + sum(m - 1 for m, c in zip(exact, chosen) if not c)
        best = max(best, total + min(k - cost, extra))
    i = len(exact) - 1
    while i >= 0 and chosen[i] == 1:
        chosen[i] = 0
        i -= 1
    if i < 0:
        break                        # tried every choice
    chosen[i] = 1
print(best)
