import sys

data = list(map(int, sys.stdin.read().split()))
n, G, s = data[0], data[1], data[2]
slope = data[3:3 + 2 * n:2]
length = data[4:4 + 2 * n:2]

# dp[i][h] = cheapest cost of segments 0..i, riding segment i in gear h
dp = [[0] * (G + 1) for _ in range(n)]
for h in range(1, G + 1):
    dp[0][h] = abs(slope[0] - h) * length[0]   # no gear change before it
for i in range(1, n):
    for h in range(1, G + 1):
        best = float('inf')
        for g in range(1, G + 1):    # try every gear for the segment before
            best = min(best, dp[i - 1][g] + s * abs(g - h))
        dp[i][h] = abs(slope[i] - h) * length[i] + best
print(min(dp[n - 1][1:]))
