import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
R, B = data[1 + 2 * n], data[2 + 2 * n]

count = 0
need = []      # bonus stickers each helpable customer still needs
for i in range(n):
    s, e = data[1 + 2 * i], data[2 + 2 * i]
    if s >= R:                 # already has enough
        count += 1
    elif R - s <= e:           # can be helped within the personal limit
        need.append(R - s)

# Try every group of helpable customers. chosen works like a binary counter:
# 0 0 0, 0 0 1, 0 1 0, ... until every group has been tried.
m = len(need)
chosen = [0] * m
most = 0
while True:
    cost = sum(need[i] for i in range(m) if chosen[i])
    if cost <= B:
        most = max(most, sum(chosen))
    i = m - 1
    while i >= 0 and chosen[i] == 1:
        chosen[i] = 0
        i -= 1
    if i < 0:                  # tried every group
        break
    chosen[i] = 1
print(count + most)
