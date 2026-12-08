import sys

data = sys.stdin.read().split()
n = int(data[0])
speakers = []
for i in range(n):
    rating = int(data[1 + 2 * i])
    topic = int(data[2 + 2 * i])
    speakers.append((rating, topic))
k, q = int(data[1 + 2 * n]), int(data[2 + 2 * n])

# Best ratings first.
speakers.sort(reverse=True)

used = {}          # topic -> how many speakers already chosen with it
total = 0
chosen = 0
for rating, topic in speakers:
    if chosen == k:                  # no seats left
        break
    if used.get(topic, 0) < q:       # this topic still has room
        used[topic] = used.get(topic, 0) + 1
        total += rating
        chosen += 1
print(total)
