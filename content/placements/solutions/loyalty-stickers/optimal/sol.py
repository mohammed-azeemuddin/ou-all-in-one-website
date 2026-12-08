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

for x in sorted(need):         # cheapest customers first
    if x > B:
        break
    B -= x
    count += 1
print(count)
