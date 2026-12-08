import sys

data = list(map(int, sys.stdin.read().split()))
n, k, r = data[0], data[1], data[2]
cards = data[3:3 + n]

best = None
for right in range(min(r, k) + 1):   # cards taken from the right
    left = k - right                 # the rest come from the left
    total = 0
    for i in range(left):            # add them up one by one
        total += cards[i]
    for i in range(n - right, n):
        total += cards[i]
    if best is None or total > best:
        best = total
print(best)
