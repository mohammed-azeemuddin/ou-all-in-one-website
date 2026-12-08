import sys
sys.setrecursionlimit(1000000)

data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
price = data[2:2 + n]

# memo[holding][i][j] = answer of best(i, j, holding), or None if not worked out yet.
memo = [[[None] * (k + 1) for _ in range(n)] for _ in range(2)]

def best(i, j, holding):
    # Most extra money from day i on, with j trades left (a trade is counted when we buy).
    if i == n or (j == 0 and not holding):
        return 0
    if memo[holding][i][j] is not None:
        return memo[holding][i][j]
    wait = best(i + 1, j, holding)
    if holding:
        act = price[i] + best(i + 1, j, 0)       # sell today
    else:
        act = -price[i] + best(i + 1, j - 1, 1)  # buy today
    memo[holding][i][j] = max(wait, act)
    return memo[holding][i][j]

print(best(0, k, 0))
