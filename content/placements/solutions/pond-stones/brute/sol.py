import sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
n = data[0]
height = [data[1 + r * n: 1 + (r + 1) * n] for r in range(n)]
off = 1 + n * n
colour = [data[off + r * n: off + (r + 1) * n] for r in range(n)]

best = -1
for start in range(n):               # try every top-row stone on its own
    # dist[r][c] = fewest jumps from (0, start) to (r, c), -1 if not reached
    dist = [[-1] * n for _ in range(n)]
    dist[0][start] = 0
    q = deque([(0, start)])
    while q:
        r, c = q.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= nr < n and 0 <= nc < n and dist[nr][nc] == -1:
                # jump only onto a strictly lower stone of a different colour
                if height[nr][nc] < height[r][c] and colour[nr][nc] != colour[r][c]:
                    dist[nr][nc] = dist[r][c] + 1
                    q.append((nr, nc))
    for d in dist[n - 1]:            # keep the best bottom-row distance over all starts
        if d != -1 and (best == -1 or d < best):
            best = d
print(best)
