import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

# The base element i suggests: its value minus its distance to the nearer end.
base = [a[i] - min(i, n - 1 - i) for i in range(n)]

best = 0
for i in range(n):
    # Count the elements that already fit a mountain with this base.
    count = 0
    for j in range(n):
        if base[j] == base[i]:
            count += 1
    best = max(best, count)
print(n - best)
