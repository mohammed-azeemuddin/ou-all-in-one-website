import sys

data = sys.stdin.read().split()
R, C = int(data[0]), int(data[1])
grid = data[2:2 + R]
MOD = 10**9 + 7

# w[r][c] = paths to cell (r, c), 1-based; row 0 and column 0 are zeros so edges need no special case.
w = [[0] * (C + 1) for _ in range(R + 1)]
for r in range(1, R + 1):
    for c in range(1, C + 1):
        if grid[r - 1][c - 1] == '#':
            continue                      # blocked: stays 0
        if r == 1 and c == 1:
            w[r][c] = 1                   # the start
        else:
            w[r][c] = (w[r - 1][c] + w[r][c - 1] + w[r - 1][c - 1]) % MOD
print(w[R][C])
