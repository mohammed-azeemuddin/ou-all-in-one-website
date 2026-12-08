import sys

data = list(map(int, sys.stdin.read().split()))
n, k, r = data[0], data[1], data[2]
cards = data[3:3 + n]

pre = [0] * (n + 1)              # pre[i] = sum of the first i cards
for i in range(1, n + 1):
    pre[i] = pre[i - 1] + cards[i - 1]

best = None
for right in range(min(r, k) + 1):   # try every count of cards taken from the right
    left = k - right
    total = pre[left] + (pre[n] - pre[n - right])
    if best is None or total > best:
        best = total
print(best)
