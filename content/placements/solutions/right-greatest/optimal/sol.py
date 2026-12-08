import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

out = [0] * n
best = -1                      # greatest element seen so far, walking from the right
for i in range(n - 1, -1, -1):
    out[i] = best              # everything on the right of i has been seen
    best = max(best, a[i])
print(*out)
