import sys

data = sys.stdin.read().split()
n = int(data[0])
rating = [int(data[1 + 2 * i]) for i in range(n)]
topic = [int(data[2 + 2 * i]) for i in range(n)]
k, q = int(data[1 + 2 * n]), int(data[2 + 2 * n])

# Try every group of speakers. chosen[] counts up like a binary odometer.
chosen = [False] * n
best = 0
while True:
    count = 0
    total = 0
    used = {}            # topic -> speakers chosen with it
    ok = True
    for i in range(n):
        if chosen[i]:
            count += 1
            total += rating[i]
            used[topic[i]] = used.get(topic[i], 0) + 1
            if used[topic[i]] > q:
                ok = False
    if ok and count <= k:
        best = max(best, total)
    # Move to the next group.
    i = n - 1
    while i >= 0 and chosen[i]:
        chosen[i] = False
        i -= 1
    if i < 0:            # tried every group
        break
    chosen[i] = True
print(best)
