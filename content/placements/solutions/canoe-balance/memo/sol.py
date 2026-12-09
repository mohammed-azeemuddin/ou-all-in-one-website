import sys
sys.setrecursionlimit(10000)
data = sys.stdin.read().split()
n = int(data[0])
families = {}
total = 0
for i in range(n):
    f, w = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    families.setdefault(f, []).append(w)
    total += w
groups = [sorted(set(ws)) for ws in families.values()]   # equal weights in a family act the same

best = total
seen = [bytearray(total + 1) for _ in range(len(groups) + 1)]   # seen[idx][front] = 1 if explored
def choose(idx, front):
    global best
    if seen[idx][front]:                    # we were here before: same future, skip it
        return
    seen[idx][front] = 1
    if idx == len(groups):
        best = min(best, abs(total - 2 * front))
        return
    choose(idx + 1, front)                  # nobody from this family sits in front
    for w in groups[idx]:                   # or exactly one member does
        choose(idx + 1, front + w)

choose(0, 0)
print(best)
