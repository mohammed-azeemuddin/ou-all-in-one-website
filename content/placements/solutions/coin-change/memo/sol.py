import sys
sys.setrecursionlimit(30000)

n = int(input())
coins = list(map(int, input().split()))
amount = int(input())
INF = float('inf')
memo = {}                        # memo[x] = fewest(x), once we know it

def fewest(x):
    # fewest coins that make exactly x (INF if it cannot be made)
    if x == 0:
        return 0
    if x in memo:
        return memo[x]           # already solved
    best = INF
    for v in coins:              # try every coin as the last one
        if v <= x:
            best = min(best, 1 + fewest(x - v))
    memo[x] = best               # write it down
    return best

ans = fewest(amount)
print(ans if ans != INF else -1)
