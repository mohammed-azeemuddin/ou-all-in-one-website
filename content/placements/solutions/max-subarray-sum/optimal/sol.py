import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

# cur = best sum of a subarray that ends at the current index.
cur = best = a[0]
for x in a[1:]:
    cur = max(x, cur + x)   # start fresh at x, or extend the previous run
    best = max(best, cur)
print(best)
