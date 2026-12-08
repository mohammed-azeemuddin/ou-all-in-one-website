import sys

data = list(map(int, sys.stdin.read().split()))
n, e = data[0], data[1]
power = data[2:2 + n]
bonus = data[2 + n:2 + 2 * n]

fought = [False] * n
count = 0
while True:
    # find the weakest monster not fought yet
    weakest = -1
    for i in range(n):
        if not fought[i] and (weakest == -1 or power[i] < power[weakest]):
            weakest = i
    if weakest == -1 or e < power[weakest]:
        break                       # none left, or even the weakest is too strong
    fought[weakest] = True
    e += bonus[weakest]
    count += 1
print(count)
