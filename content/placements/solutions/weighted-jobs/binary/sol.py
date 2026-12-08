import sys
from bisect import bisect_right

data = list(map(int, sys.stdin.read().split()))
n = data[0]
jobs = sorted((data[2 + 3 * i], data[1 + 3 * i], data[3 + 3 * i]) for i in range(n))   # (end, start, profit) by end
ends = [e for e, _, _ in jobs]

# best[i] = largest profit using only the first i jobs.
best = [0] * (n + 1)
for i in range(1, n + 1):
    end, start, profit = jobs[i - 1]
    j = bisect_right(ends, start, 0, i - 1)      # how many earlier jobs end at or before start
    best[i] = max(best[i - 1], profit + best[j])  # skip it, or take it after the first j jobs
print(best[n])
