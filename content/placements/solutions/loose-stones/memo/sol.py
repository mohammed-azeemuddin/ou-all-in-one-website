import sys
sys.setrecursionlimit(10000)

data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
x, y = int(data[2]), int(data[3])
memo = [-1] * (n + 2)                # memo[pos] = answer for pos, once we know it

def min_cost(pos):
    if pos == n + 1:
        return 0
    if memo[pos] != -1:
        return memo[pos]             # already solved
    best = float('inf')
    for step, price in ((1, x), (2, y)):
        land = pos + step
        if land > n + 1:
            continue                 # cannot jump past the far bank
        if land <= n and s[land - 1] == '1':
            land -= 1                # loose stone: slip back one place
        if land <= pos:
            continue                 # went nowhere
        best = min(best, price + min_cost(land))
    memo[pos] = best                 # write it down
    return best

print(min_cost(0))
