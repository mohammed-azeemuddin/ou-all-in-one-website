import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
m = [data[1 + i * n:1 + (i + 1) * n] for i in range(n)]

total = 0
for i in range(n):
    for j in range(n):
        if i == j or i + j == n - 1:     # on either diagonal (the centre is added once)
            total += m[i][j]
print(total)
