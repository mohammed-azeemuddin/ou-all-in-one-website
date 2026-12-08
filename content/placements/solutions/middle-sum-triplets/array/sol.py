import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

count = 0
for i in range(n - 2):               # the group a[i], a[i+1], a[i+2]
    if a[i] + a[i + 2] == a[i + 1]:
        count += 1
print(count)
