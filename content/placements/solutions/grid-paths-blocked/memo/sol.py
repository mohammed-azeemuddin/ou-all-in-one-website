import sys
sys.setrecursionlimit(10000)

data = sys.stdin.read().split()
R, C = int(data[0]), int(data[1])
grid = data[2:2 + R]
MOD = 10**9 + 7
memo = [[-1] * C for _ in range(R)]   # -1 means not worked out yet

def ways(r, c):
    # Paths from the top-left cell to (r, c).
    if r < 0 or c < 0 or grid[r][c] == '#':
        return 0
    if r == 0 and c == 0:
        return 1
    if memo[r][c] == -1:
        # The last step came from above, from the left, or diagonally from up-left.
        memo[r][c] = (ways(r - 1, c) + ways(r, c - 1) + ways(r - 1, c - 1)) % MOD
    return memo[r][c]

print(ways(R - 1, C - 1))
