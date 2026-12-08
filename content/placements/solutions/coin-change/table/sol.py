n = int(input())
coins = list(map(int, input().split()))
amount = int(input())

INF = 10**9                       # means "cannot be made"
dp = [0] + [INF] * amount         # dp[x] = fewest coins that make exactly x
for x in range(1, amount + 1):
    for v in coins:
        if v <= x and dp[x - v] + 1 < dp[x]:
            dp[x] = dp[x - v] + 1     # make x - v, then add one coin v

print(dp[amount] if dp[amount] < INF else -1)
