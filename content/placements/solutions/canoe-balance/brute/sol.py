import sys
data = sys.stdin.read().split()
n = int(data[0])
families = {}                              # family -> list of weights
total = 0
for i in range(n):
    f, w = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    families.setdefault(f, []).append(w)
    total += w
groups = list(families.values())

best = total
def choose(idx, front):
    # families before idx are decided; front = weight in the front so far
    global best
    if idx == len(groups):
        best = min(best, abs(total - 2 * front))
        return
    choose(idx + 1, front)                 # nobody from this family sits in front
    for w in groups[idx]:                  # or exactly one member does
        choose(idx + 1, front + w)

choose(0, 0)
print(best)
