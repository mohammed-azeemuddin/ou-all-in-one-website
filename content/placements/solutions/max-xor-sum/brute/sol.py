import sys

data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]

# Try every allowed x and add up the XORs.
best = 0
for x in range(k + 1):
    total = 0
    for v in a:
        total += x ^ v
    best = max(best, total)
print(best)
