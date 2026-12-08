import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
saplings = sorted(data[2:2 + n])
pots = data[2 + n:2 + n + m]

used = [False] * m
count = 0
for r in saplings:                   # narrowest sapling first
    pick = -1
    for j in range(m):               # look at every pot for the narrowest one that fits
        if not used[j] and r <= pots[j] <= 2 * r:
            if pick == -1 or pots[j] < pots[pick]:
                pick = j
    if pick != -1:
        used[pick] = True
        count += 1
print(count)
