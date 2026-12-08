import sys

data = list(map(int, sys.stdin.read().split()))
n, e = data[0], data[1]
power = data[2:2 + n]
bonus = data[2 + n:2 + 2 * n]

monsters = sorted(zip(power, bonus))    # weakest first
count = 0
for p, b in monsters:
    if e < p:
        break                           # every monster after this is at least as strong
    e += b
    count += 1
print(count)
