import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

# Count how many elements suggest each base.
count = {}
best = 0
for i in range(n):
    b = a[i] - min(i, n - 1 - i)    # the base element i suggests
    count[b] = count.get(b, 0) + 1
    best = max(best, count[b])
print(n - best)
