import sys

data = sys.stdin.read().split()
n, m, h, c = int(data[0]), int(data[1]), int(data[2]), int(data[3])
pay = [int(v) for v in data[4:4 + n]]
fare = [int(v) for v in data[4 + n:4 + 2 * n]]

# full[i] = money after i days with no pass; half[i] = the same if every fare were halved.
full = [m]
half = [m]
for i in range(n):
    full.append(full[-1] + pay[i] - h - fare[i])
    half.append(half[-1] + pay[i] - h - (fare[i] + 1) // 2)

# okUpTo[i] = true if money was never negative during the first i days without the pass.
ok = [m >= 0] * (n + 1)
for i in range(1, n + 1):
    ok[i] = ok[i - 1] and full[i] >= 0

# lowest[d] = the smallest half[j] for j >= d (a suffix minimum).
INF = float('inf')
lowest = [INF] * (n + 2)
for d in range(n, 0, -1):
    lowest[d] = min(lowest[d + 1], half[d])

best = full[n] if ok[n] else -1  # never buying
for d in range(1, n + 1):  # buy on day d (1-based)
    if not ok[d - 1]:
        break  # we could not even reach day d
    # Money after day j >= d is shift + half[j]; shift covers the days before d and the pass cost.
    shift = full[d - 1] - c - half[d - 1]
    if lowest[d] + shift >= 0:
        best = max(best, shift + half[n])
print(best)
