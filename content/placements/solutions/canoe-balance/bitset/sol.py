import sys
data = sys.stdin.read().split()
n = int(data[0])
families = {}
total = 0
for i in range(n):
    f, w = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    families.setdefault(f, []).append(w)
    total += w

reach = 1                          # bit f is 1 if the front can weigh exactly f
for ws in families.values():
    new = reach                    # nobody from this family in front
    for w in set(ws):
        new |= reach << w          # one member in front: every reachable weight moves up by w
    reach = new

best = total
for f in range(total + 1):
    if (reach >> f) & 1:
        best = min(best, abs(total - 2 * f))
print(best)
