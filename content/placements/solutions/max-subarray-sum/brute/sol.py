import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

best = a[0]
# Try every start. Extending the end one step at a time keeps a running sum.
for start in range(n):
    total = 0
    for end in range(start, n):
        total += a[end]
        if total > best:
            best = total
print(best)
