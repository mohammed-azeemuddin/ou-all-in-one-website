import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

best = 1
for i in range(n):                   # start a run at i
    j = i
    while j + 1 < n and a[j + 1] < a[j]:   # extend while it keeps dropping
        j += 1
    best = max(best, j - i + 1)
print(best)
