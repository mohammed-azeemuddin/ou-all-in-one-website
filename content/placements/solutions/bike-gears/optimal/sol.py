import sys

data = list(map(int, sys.stdin.read().split()))
n, G, s = data[0], data[1], data[2]
slope = data[3:3 + 2 * n:2]
length = data[4:4 + 2 * n:2]

# dp[h] = cheapest cost of the segments so far, finishing the last one in gear h
dp = [0] + [abs(slope[0] - h) * length[0] for h in range(1, G + 1)]
for i in range(1, n):
    start = dp[:]                    # start[h] = cheapest way to begin segment i in gear h
    carry = start[1]                 # sweep up: the best start so far, carried one gear higher
    for h in range(2, G + 1):
        carry += s
        if start[h] < carry:
            carry = start[h]
        else:
            start[h] = carry
    carry = start[G]                 # sweep down: the same, carried one gear lower
    for h in range(G - 1, 0, -1):
        carry += s
        if start[h] < carry:
            carry = start[h]
        else:
            start[h] = carry
    sl, ln = slope[i], length[i]
    dp = [0] + [start[h] + abs(sl - h) * ln for h in range(1, G + 1)]
print(min(dp[1:]))
