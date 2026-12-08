L = int(input())
MOD = 10**9 + 7
START, ONE, OK, NEED = 0, 1, 2, 3   # what the last tile is (NEED = a 3 still waiting for a 1)

# memo[last][pos] = ways to finish the row from pos, or -1 if not worked out yet
memo = [[-1] * (L + 1) for _ in range(4)]


def ways(pos, last):
    if pos == L:
        return 0 if last == NEED else 1      # the row may not end with a waiting 3
    if memo[last][pos] != -1:
        return memo[last][pos]
    res = ways(pos + 1, ONE)                 # a 1 can always go next
    if pos + 3 <= L and last != NEED:
        res += ways(pos + 3, OK if last == ONE else NEED)
    memo[last][pos] = res % MOD
    return memo[last][pos]


# Fill the memo from the far end first, so the recursion never goes deep.
for pos in range(L, 0, -1):
    for last in (ONE, OK, NEED):
        ways(pos, last)
print(ways(0, START))
