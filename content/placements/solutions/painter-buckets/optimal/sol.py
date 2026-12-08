import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
liters = data[1:1 + n]
s, a, b = data[1 + n], data[2 + n], data[3 + n]

total = 0
for l in liters:
    q = l // s                           # full buckets that fit inside l
    best = l * a                         # only single litres
    best = min(best, q * b + (l - q * s) * a)   # q buckets + the rest in litres
    best = min(best, (q + 1) * b)        # one extra bucket covers the rest
    total += best
print(total)
