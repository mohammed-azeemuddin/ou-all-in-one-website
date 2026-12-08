import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

# The base each element suggests, sorted so equal bases sit together.
base = sorted(a[i] - min(i, n - 1 - i) for i in range(n))

# The longest block of equal values is the most common base.
best = 1
run = 1
for i in range(1, n):
    run = run + 1 if base[i] == base[i - 1] else 1
    best = max(best, run)
print(n - best)
