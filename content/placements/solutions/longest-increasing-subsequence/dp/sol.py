n = int(input())
a = list(map(int, input().split()))

dp = [1] * n          # dp[i] = longest increasing subsequence that ends at a[i]
for i in range(n):
    x = a[i]
    for j in range(i):
        if a[j] < x and dp[j] + 1 > dp[i]:
            dp[i] = dp[j] + 1     # put a[i] after the subsequence ending at a[j]

print(max(dp))
