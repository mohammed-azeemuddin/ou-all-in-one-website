a = input().strip()
b = input().strip()
n, m = len(a), len(b)

# dp[i][j] = LCS of the first i characters of a and the first j characters of b
dp = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(1, n + 1):
    for j in range(1, m + 1):
        if a[i - 1] == b[j - 1]:
            dp[i][j] = dp[i - 1][j - 1] + 1              # match: extend the LCS without them
        else:
            dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])   # drop the last character of a or of b
print(dp[n][m])
