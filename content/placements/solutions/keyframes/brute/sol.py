import sys
from itertools import combinations

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
b = list(map(int, data[2:2 + n]))

best = float('inf')
# Frame 0 is always a keyframe. Try every choice of the other k-1 keyframes.
for others in combinations(range(1, n), k - 1):
    chosen = set(others)
    chosen.add(0)
    total = 0
    key = 0                              # the most recent keyframe
    for t in range(n):
        if t in chosen:
            key = t                      # a keyframe costs 0
        else:
            total += abs(b[t] - b[key])  # other frames pay the gap to it
    best = min(best, total)
print(best)
