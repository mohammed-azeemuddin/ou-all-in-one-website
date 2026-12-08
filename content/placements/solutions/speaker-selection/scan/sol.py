import sys

data = sys.stdin.read().split()
n = int(data[0])
rating = [int(data[1 + 2 * i]) for i in range(n)]
topic = [int(data[2 + 2 * i]) for i in range(n)]
k, q = int(data[1 + 2 * n]), int(data[2 + 2 * n])

taken = [False] * n
used = {}            # topic -> speakers chosen with it
total = 0
for _ in range(k):
    # Scan everyone for the best speaker whose topic still has room.
    pick = -1
    for i in range(n):
        if not taken[i] and used.get(topic[i], 0) < q and (pick == -1 or rating[i] > rating[pick]):
            pick = i
    if pick == -1:   # nobody left who is allowed
        break
    taken[pick] = True
    used[topic[pick]] = used.get(topic[pick], 0) + 1
    total += rating[pick]
print(total)
