import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
m = [data[1 + i * n:1 + (i + 1) * n] for i in range(n)]

total = 0
for i in range(n):
    total += m[i][i] + m[i][n - 1 - i]   # the two diagonal cells of row i
if n % 2 == 1:
    total -= m[n // 2][n // 2]           # the centre was added twice
print(total)
