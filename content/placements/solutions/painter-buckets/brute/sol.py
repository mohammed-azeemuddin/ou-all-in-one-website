import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
liters = data[1:1 + n]
s, a, b = data[1 + n], data[2 + n], data[3 + n]

total = 0
for l in liters:
    best = l * a
    # try every number of buckets k, up to just enough buckets to cover l alone
    for k in range((l + s - 1) // s + 1):
        cost = k * b + max(0, l - k * s) * a
        best = min(best, cost)
    total += best
print(total)
