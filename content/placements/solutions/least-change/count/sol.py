import sys

data = list(map(int, sys.stdin.read().split()))
n, c = data[0], data[1]

# cnt[r] = how many stalls have price % 5 == r (r = 1..4).
cnt = [0] * 5
for p in data[2:2 + n]:
    cnt[p % 5] += 1

short = sum(r * cnt[r] for r in range(1, 5)) - c     # coins missing if every stall is paid exactly
k = max(0, (short + 4) // 5)                         # stalls that must be paid with notes only

# Take stalls with remainder 4 first (1 coin back), then 3, 2, 1.
change = 0
for r in (4, 3, 2, 1):
    take = min(k, cnt[r])
    change += take * (5 - r)
    k -= take
print(change)
