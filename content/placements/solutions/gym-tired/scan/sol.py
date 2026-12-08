import sys

data = sys.stdin.read().split()
e, n = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]

used = [False] * n
count = 0
for _ in range(n):
    # Find the most draining exercise we have not done yet.
    best = -1
    for i in range(n):
        if not used[i] and (best == -1 or a[i] > a[best]):
            best = i
    used[best] = True
    # Do it up to twice, stopping as soon as we are tired.
    for _ in range(2):
        e -= a[best]
        count += 1
        if e <= 0:
            print(count)
            sys.exit()
print(-1)    # every exercise twice was not enough
