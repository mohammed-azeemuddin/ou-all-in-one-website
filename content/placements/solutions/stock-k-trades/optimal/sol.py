import sys

data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
price = data[2:2 + n]

NEG = -10**18
buy = [NEG] * (k + 1)   # buy[j]: most money while holding a share in the j-th trade
sell = [0] * (k + 1)    # sell[j]: most money after finishing j trades

for x in price:
    for j in range(1, k + 1):
        buy[j] = max(buy[j], sell[j - 1] - x)    # keep holding, or buy today
        sell[j] = max(sell[j], buy[j] + x)       # keep the old result, or sell today

print(sell[k])
