n = int(input())
MOD = 10**9 + 7

def valid(outs):
    # Build the tiling column by column from the chosen outs and check every rule.
    cov, sq = 0, 0
    for col in range(n):
        out = outs[col]
        if out & cov:                  # that cell is already covered
            return False
        if out and col == n - 1:       # a domino cannot stick out of the board
            return False
        rest = 3 & ~cov & ~out         # cells still empty in this column
        if rest == 3:                  # both empty: one vertical domino
            sq = 0
        elif rest & sq:                # a square beside a square on the left
            return False
        else:
            sq = rest
        cov = out
    return True

# outs[col] = rows where a horizontal domino starts in column col (0 to 3).
# Count up like an odometer through all 4^N choices.
outs = [0] * n
ways = 0
while True:
    if valid(outs):
        ways = (ways + 1) % MOD
    i = n - 1
    while i >= 0 and outs[i] == 3:
        outs[i] = 0
        i -= 1
    if i < 0:                          # tried every choice
        break
    outs[i] += 1
print(ways)
