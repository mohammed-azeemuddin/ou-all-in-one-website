import sys
data = sys.stdin.read().split()
n = int(data[0])
families = {}
total = 0
for i in range(n):
    f, w = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    families.setdefault(f, []).append(w)
    total += w

reach = [False] * (total + 1)      # reach[f] = can the front weigh exactly f so far?
reach[0] = True
for ws in families.values():
    new = reach[:]                 # nobody from this family in front
    for w in set(ws):              # or exactly one member
        for f in range(total - w + 1):
            if reach[f]:
                new[f + w] = True
    reach = new

best = total
for f in range(total + 1):
    if reach[f]:
        best = min(best, abs(total - 2 * f))
print(best)
