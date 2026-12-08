import sys

data = list(map(int, sys.stdin.read().split()))
r, u, n = data[0], data[1], data[2]
food = data[3:3 + n]
need = r * u

answer = 0
for k in range(1, n + 1):            # try the first k houses
    total = 0
    for i in range(k):               # add them up from scratch
        total += food[i]
    if total >= need:
        answer = k
        break
print(answer)
