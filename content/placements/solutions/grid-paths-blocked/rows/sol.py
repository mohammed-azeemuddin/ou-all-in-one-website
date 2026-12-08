import sys

data = sys.stdin.read().split()
R, C = int(data[0]), int(data[1])
grid = data[2:2 + R]
MOD = 10**9 + 7

# prev = the row above, cur = the row being filled (1-based, index 0 is a zero border).
prev = [0] * (C + 1)
for r in range(R):
    cur = [0] * (C + 1)
    for c in range(1, C + 1):
        if grid[r][c - 1] == '#':
            continue                      # blocked: stays 0
        if r == 0 and c == 1:
            cur[c] = 1                    # the start
        else:
            cur[c] = (prev[c] + cur[c - 1] + prev[c - 1]) % MOD
    prev = cur                            # this row is the row above for the next one
print(prev[C])
