import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
saplings = sorted(data[2:2 + n])
pots = sorted(data[2 + n:2 + n + m])

j = 0          # next unused pot
count = 0
for r in saplings:                   # narrowest sapling first
    while j < m and pots[j] < r:     # too narrow for this and every later sapling
        j += 1
    if j < m and pots[j] <= 2 * r:   # the narrowest pot that is wide enough fits
        count += 1
        j += 1
print(count)
