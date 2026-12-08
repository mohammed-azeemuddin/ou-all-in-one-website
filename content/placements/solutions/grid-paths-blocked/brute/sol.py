import sys

data = sys.stdin.read().split()
R, C = int(data[0]), int(data[1])
grid = data[2:2 + R]
MOD = 10**9 + 7

def ways(r, c):
    # Paths from the top-left cell to (r, c).
    if r < 0 or c < 0 or grid[r][c] == '#':
        return 0
    if r == 0 and c == 0:
        return 1
    # The last step came from above, from the left, or diagonally from up-left.
    return (ways(r - 1, c) + ways(r, c - 1) + ways(r - 1, c - 1)) % MOD

print(ways(R - 1, C - 1))
