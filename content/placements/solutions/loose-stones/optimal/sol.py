import sys

data = sys.stdin.read().split()
n, s = int(data[0]), data[1]
x, y = int(data[2]), int(data[3])

next1, next2 = 0, 0                  # answers for pos + 1 and pos + 2
for pos in range(n, -1, -1):         # fill from the far bank back to the start
    best = float('inf')
    for step, price in ((1, x), (2, y)):
        land = pos + step
        if land > n + 1:
            continue                 # cannot jump past the far bank
        if land <= n and s[land - 1] == '1':
            land -= 1                # loose stone: slip back one place
        if land <= pos:
            continue                 # went nowhere
        rest = next1 if land == pos + 1 else next2
        best = min(best, price + rest)
    next2, next1 = next1, best       # slide one step left
print(next1)                         # the answer for position 0
