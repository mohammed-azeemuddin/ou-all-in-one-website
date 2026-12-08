import sys

data = sys.stdin.read().split()
n, k, r = int(data[0]), int(data[1]), int(data[2])

# R blocks of 2+ houses need 2R houses; two or more blocks need two colours.
if 2 * r > n or (r > 1 and k < 2):
    print(-1)
else:
    first = n - 2 * (r - 1)          # the first block takes every spare house
    colours = [1] * first
    for b in range(1, r):            # every later block has exactly 2 houses
        colours += [2 if b % 2 == 1 else 1] * 2
    print(*colours)
