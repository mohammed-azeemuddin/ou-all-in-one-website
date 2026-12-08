import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

out = []
for i in range(n):
    if i == n - 1:
        out.append(-1)               # nothing on the right of the last element
    else:
        out.append(max(a[i + 1:]))   # scan every element to the right
print(*out)
