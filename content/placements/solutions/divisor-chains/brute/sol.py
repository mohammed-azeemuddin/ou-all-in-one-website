import sys
sys.setrecursionlimit(10000)

n, k = map(int, sys.stdin.read().split()[:2])
MOD = 10**9 + 7


def count(v, length):
    # number of ways to finish an array whose last element is v and has `length` elements
    if length == k:
        return 1
    total = 0
    for m in range(v, n + 1, v):        # the next element must be a multiple of v
        total += count(m, length + 1)
    return total % MOD


print(sum(count(v, 1) for v in range(1, n + 1)) % MOD)
