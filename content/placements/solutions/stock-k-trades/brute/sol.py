import sys
sys.setrecursionlimit(10000)

data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
price = data[2:2 + n]

def best(i, j, holding):
    # Most extra money from day i on, with j trades left (a trade is counted when we buy).
    if i == n or (j == 0 and not holding):
        return 0
    wait = best(i + 1, j, holding)
    if holding:
        act = price[i] + best(i + 1, j, False)       # sell today
    else:
        act = -price[i] + best(i + 1, j - 1, True)   # buy today
    return max(wait, act)

print(best(0, k, False))
