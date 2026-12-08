import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
h = data[1:1 + n]

# Lower each segment only as much as needed and remember the largest drop.
need = 0
cur = h[0]
for x in h[1:]:
    new = min(x, cur - 1)           # as high as possible, but below the previous one
    need = max(need, x - new)
    cur = new

# T days can make any drop from 0 to 2^T - 1.
days = 0
while (1 << days) - 1 < need:
    days += 1
print(days)
