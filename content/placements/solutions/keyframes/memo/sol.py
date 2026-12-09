import sys
sys.setrecursionlimit(10000)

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

memo = {}

def f(used, j):
    # cheapest cover of the first j frames with exactly `used` keyframes
    if used == 0:
        return 0 if j == 0 else INF
    if j < used:
        return INF
    key = used * 256 + j
    if key in memo:
        return memo[key]
    best = INF
    for i in range(used - 1, j):          # the last segment starts at frame i
        v = f(used - 1, i) + cost[i][j]
        if v < best:
            best = v
    memo[key] = best
    return best

print(f(k, n))
