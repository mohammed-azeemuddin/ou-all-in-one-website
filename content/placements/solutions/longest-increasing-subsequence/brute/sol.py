import sys
sys.setrecursionlimit(30000)

n = int(input())
a = list(map(int, input().split()))

def best(i, last):
    # longest increasing subsequence from position i on, when the last number taken is `last`
    if i == n:
        return 0
    result = best(i + 1, last)                 # skip a[i]
    if last is None or a[i] > last:
        result = max(result, 1 + best(i + 1, a[i]))   # take a[i]
    return result

print(best(0, None))
