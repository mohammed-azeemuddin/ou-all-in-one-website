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

used = [False] * len(need)
while True:
    pick = -1
    for i in range(len(need)):         # scan everyone for the cheapest customer not helped yet
        if not used[i] and (pick == -1 or need[i] < need[pick]):
            pick = i
    if pick == -1 or need[pick] > B:   # nobody left, or even the cheapest is too expensive
        break
    used[pick] = True
    B -= need[pick]
    count += 1
print(count)
