import sys
from collections import deque

data = sys.stdin.read().split()
n, a, b, p = int(data[0]), int(data[1]), int(data[2]), int(data[3])
c = list(map(int, data[4:4 + n]))
INF = 10 ** 18

mask = [0] * (n + 1)
for i in range(n):
    mask[i + 1] = mask[i] ^ (1 << c[i])

dp = [INF] * (n + 1)
dp[0] = 0
anyq = deque()        # indices in the window, dp increasing: front = cheapest
byMask = {}           # mask -> deque of indices with that mask, dp increasing
for j in range(a, n + 1):
    i = j - a         # bead position i just entered the window [j - b, j - a]
    if dp[i] < INF:
        while anyq and dp[anyq[-1]] >= dp[i]:
            anyq.pop()
        anyq.append(i)
        q = byMask.setdefault(mask[i], deque())
        while q and dp[q[-1]] >= dp[i]:
            q.pop()
        q.append(i)
    while anyq and anyq[0] < j - b:      # too far back: leaves the window
        anyq.popleft()
    best = INF
    if anyq:
        best = dp[anyq[0]] + p           # any piece costs at most P
    q = byMask.get(mask[j])
    if q:
        while q and q[0] < j - b:
            q.popleft()
        if q:
            best = min(best, dp[q[0]] + 1)   # equal masks: balanced piece costs 1
    dp[j] = best
print(dp[n] if dp[n] < INF else -1)
