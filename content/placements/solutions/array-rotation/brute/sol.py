import sys

data = sys.stdin.read().split()
n = int(data[0])
a = data[1:1 + n]
k = int(data[1 + n])

for _ in range(k):
    # One right shift: remember the last element, move the rest one step right, put it in front.
    last = a[n - 1]
    for i in range(n - 1, 0, -1):
        a[i] = a[i - 1]
    a[0] = last
print(*a)
