import sys
sys.setrecursionlimit(10000)

a = input().strip()
b = input().strip()
n, m = len(a), len(b)
memo = [[-1] * m for _ in range(n)]          # memo[i][j] = lcs(i, j), or -1 if not solved yet

def lcs(i, j):
    # LCS of a[i:] and b[j:]
    if i == n or j == m:
        return 0                             # one string is used up
    if memo[i][j] != -1:
        return memo[i][j]                    # already solved
    if a[i] == b[j]:
        ans = 1 + lcs(i + 1, j + 1)          # take this matching character
    else:
        ans = max(lcs(i + 1, j), lcs(i, j + 1))
    memo[i][j] = ans                         # write it down
    return ans

print(lcs(0, 0))
