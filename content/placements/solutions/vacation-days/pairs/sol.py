import sys

data = list(map(int, sys.stdin.read().split()))
n, m, k = data[0], data[1], data[2]
# Sort the days and add walls at day 0 and day n + 1.
p = [0] + sorted(data[3:3 + m]) + [n + 1]

best = 0
for i in range(len(p)):
    for j in range(i + 1, len(p)):
        # Everything strictly between p[i] and p[j] must be cancelled.
        if j - i - 1 <= k:
            best = max(best, p[j] - p[i] - 1)
print(best)
