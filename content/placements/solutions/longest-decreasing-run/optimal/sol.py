import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

best = cur = 1                       # cur = length of the decreasing run ending here
for i in range(1, n):
    if a[i] < a[i - 1]:
        cur += 1                     # the run continues
    else:
        cur = 1                      # broken: a new run starts here
    best = max(best, cur)
print(best)
