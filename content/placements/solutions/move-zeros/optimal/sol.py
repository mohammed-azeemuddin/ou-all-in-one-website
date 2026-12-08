import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

w = 0                           # next place to write a non-zero number
for i in range(n):
    if a[i] != 0:
        a[w] = a[i]
        w += 1
for i in range(w, n):           # everything after the non-zero numbers becomes 0
    a[i] = 0
print(*a)
