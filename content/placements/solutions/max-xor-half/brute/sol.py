import sys
sys.setrecursionlimit(10000)

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
half = n // 2


def best_from(i, taken, xor):
    # Largest XOR we can finish with, deciding numbers i, i+1, ... with `taken` already chosen.
    if i == n:
        return xor
    best = best_from(i + 1, taken, xor)                        # skip a[i]
    if taken < half:
        best = max(best, best_from(i + 1, taken + 1, xor ^ a[i]))  # take a[i]
    return best


print(best_from(0, 0, 0))
