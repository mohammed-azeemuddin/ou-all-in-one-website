import sys

data = list(map(int, sys.stdin.read().split()))
n, L = data[0], data[1]
s = data[2:2 + n]
w = data[2 + n:2 + 2 * n]

# Try every pair of different photographs.
best = -1
for i in range(n):
    for j in range(i + 1, n):
        if w[i] + w[j] <= L:                 # both fit in the frame
            best = max(best, s[i] + s[j])
print(best)
