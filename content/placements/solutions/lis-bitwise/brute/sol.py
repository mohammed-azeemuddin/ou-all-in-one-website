import sys
sys.setrecursionlimit(10000)

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]


def fits(x, y):
    # x is the last number taken, y is the next one.
    return x < y and (x & y) * 2 < (x | y)


def longest(i, last):
    # Longest chain we can still build from position i, when a[last] was taken last (-1 = nothing yet).
    if i == n:
        return 0
    best = longest(i + 1, last)                 # skip a[i]
    if last == -1 or fits(a[last], a[i]):
        best = max(best, 1 + longest(i + 1, i))  # take a[i]
    return best


print(longest(0, -1))
