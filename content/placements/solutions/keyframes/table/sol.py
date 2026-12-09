import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
b = list(map(int, data[2:2 + n]))
INF = float('inf')

# cost[i][j] = cost of the segment that starts with keyframe i and covers frames i..j-1
cost = [[0] * (n + 1) for _ in range(n + 1)]
for i in range(n):
    s = 0
    for j in range(i + 1, n + 1):
        s += abs(b[j - 1] - b[i])
        cost[i][j] = s

# dp[a][j] = cheapest cover of the first j frames with exactly a keyframes
dp = [[INF] * (n + 1) for _ in range(k + 1)]
dp[0][0] = 0
for a in range(1, k + 1):
    for j in range(a, n + 1):
        dp[a][j] = min(dp[a - 1][i] + cost[i][j] for i in range(a - 1, j))
print(dp[k][n])
