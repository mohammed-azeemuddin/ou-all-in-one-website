import sys

def best_in(a, lo, hi):
    # Largest subarray sum inside a[lo..hi].
    if lo == hi:
        return a[lo]
    mid = (lo + hi) // 2
    # Best sum that ends exactly at mid (grow to the left).
    total, left_best = 0, a[mid]
    for i in range(mid, lo - 1, -1):
        total += a[i]
        if total > left_best:
            left_best = total
    # Best sum that starts exactly at mid + 1 (grow to the right).
    total, right_best = 0, a[mid + 1]
    for i in range(mid + 1, hi + 1):
        total += a[i]
        if total > right_best:
            right_best = total
    crossing = left_best + right_best
    return max(best_in(a, lo, mid), best_in(a, mid + 1, hi), crossing)

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))
print(best_in(a, 0, n - 1))
