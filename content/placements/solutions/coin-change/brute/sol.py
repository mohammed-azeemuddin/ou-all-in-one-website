import sys
sys.setrecursionlimit(30000)

n = int(input())
coins = list(map(int, input().split()))
amount = int(input())
INF = float('inf')

def fewest(x):
    # fewest coins that make exactly x (INF if it cannot be made)
    if x == 0:
        return 0
    best = INF
    for v in coins:              # try every coin as the last one
        if v <= x:
            best = min(best, 1 + fewest(x - v))
    return best

ans = fewest(amount)
print(ans if ans != INF else -1)
