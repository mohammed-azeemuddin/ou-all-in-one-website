n = int(input())
MOD = 10**9 + 7

# dp[cov][sq]: ways to fill the columns so far, where
#   cov = rows of the current column already covered by a horizontal domino (bit 0 = top, bit 1 = bottom)
#   sq  = rows of the previous column that hold a 1 x 1 square
dp = [[0] * 4 for _ in range(4)]
dp[0][0] = 1

for col in range(n):
    nd = [[0] * 4 for _ in range(4)]
    for cov in range(4):
        for sq in range(4):
            w = dp[cov][sq]
            if w == 0:
                continue
            for out in range(4):               # rows that start a horizontal domino here
                if out & cov:                  # that cell is already covered
                    continue
                if out and col == n - 1:       # a domino cannot stick out of the board
                    continue
                rest = 3 & ~cov & ~out         # cells still empty in this column
                if rest == 3:                  # both empty: one vertical domino (two squares would touch)
                    nd[out][0] = (nd[out][0] + w) % MOD
                elif rest & sq == 0:           # fill with squares, none beside a square on the left
                    nd[out][rest] = (nd[out][rest] + w) % MOD
    dp = nd

print(sum(dp[0]) % MOD)
