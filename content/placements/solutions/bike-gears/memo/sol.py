import sys
sys.setrecursionlimit(10000)

data = list(map(int, sys.stdin.read().split()))
n, G, s = data[0], data[1], data[2]
slope = data[3:3 + 2 * n:2]
length = data[4:4 + 2 * n:2]
memo = {}                            # memo[(i, h)] = cost(i, h), once we know it

def cost(i, h):
    # cheapest cost of segments 0..i, riding segment i in gear h
    if (i, h) in memo:
        return memo[(i, h)]          # already solved
    ride = abs(slope[i] - h) * length[i]
    if i == 0:
        return ride                  # no gear change before it
    best = float('inf')
    for g in range(1, G + 1):        # try every gear for the segment before
        best = min(best, cost(i - 1, g) + s * abs(g - h))
    memo[(i, h)] = ride + best       # write it down
    return ride + best

print(min(cost(n - 1, h) for h in range(1, G + 1)))
