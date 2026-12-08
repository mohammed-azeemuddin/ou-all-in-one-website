import sys

data = list(map(int, sys.stdin.read().split()))
n, m, k = data[0], data[1], data[2]

if k >= m:
    print(n)                       # cancel everything
else:
    # Sort the days and add walls at day 0 and day n + 1.
    p = [0] + sorted(data[3:3 + m]) + [n + 1]
    best = 0
    for i in range(len(p) - k - 1):
        # Cancel the k appointments between p[i] and p[i + k + 1].
        best = max(best, p[i + k + 1] - p[i] - 1)
    print(best)
