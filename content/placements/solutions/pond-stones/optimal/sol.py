import sys
from collections import deque

data = list(map(int, sys.stdin.read().split()))
n = data[0]
height = [data[1 + r * n: 1 + (r + 1) * n] for r in range(n)]
off = 1 + n * n
colour = [data[off + r * n: off + (r + 1) * n] for r in range(n)]

# dist[r][c] = fewest jumps to reach stone (r, c), -1 if not reached yet
dist = [[-1] * n for _ in range(n)]
q = deque()
for c in range(n):                   # every top-row stone is a start
    dist[0][c] = 0
    q.append((0, c))

while q:
    r, c = q.popleft()
    for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
        if 0 <= nr < n and 0 <= nc < n and dist[nr][nc] == -1:
            # jump only onto a strictly lower stone of a different colour
            if height[nr][nc] < height[r][c] and colour[nr][nc] != colour[r][c]:
                dist[nr][nc] = dist[r][c] + 1
                q.append((nr, nc))

reached = [d for d in dist[n - 1] if d != -1]
print(min(reached) if reached else -1)
