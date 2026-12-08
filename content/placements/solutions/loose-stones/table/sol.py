import sys

data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
x, y = int(data[2]), int(data[3])

f = [0] * (n + 2)                    # f[pos] = cheapest way from pos to the far bank; f[n + 1] = 0
for pos in range(n, -1, -1):         # fill from the far bank back to the start
    best = float('inf')
    for step, price in ((1, x), (2, y)):
        land = pos + step
        if land > n + 1:
            continue                 # cannot jump past the far bank
        if land <= n and s[land - 1] == '1':
            land -= 1                # loose stone: slip back one place
        if land <= pos:
            continue                 # went nowhere
        best = min(best, price + f[land])
    f[pos] = best
print(f[0])
