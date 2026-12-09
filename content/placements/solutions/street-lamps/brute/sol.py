import sys

data = sys.stdin.read().split()
n, g = int(data[0]), int(data[1])
p = sorted(int(v) for v in data[2:2 + n])

# The i-th smallest lamp goes to x + i*g, so its cost is |b[i] - x|.
b = [p[i] - i * g for i in range(n)]

# Try every start x between the smallest and largest b (the best x is always inside).
best = None
for x in range(min(b), max(b) + 1):
    cost = 0
    for v in b:
        cost += abs(v - x)
    if best is None or cost < best:
        best = cost
print(best)
