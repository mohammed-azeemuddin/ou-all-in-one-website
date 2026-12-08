import sys

data = list(map(int, sys.stdin.read().split()))
n, k, r = data[0], data[1], data[2]
cards = data[3:3 + n]

total = sum(cards[:k])               # start: all k cards from the left
best = total
for right in range(1, min(r, k) + 1):
    total += cards[n - right] - cards[k - right]   # swap one left card for one right card
    best = max(best, total)
print(best)
