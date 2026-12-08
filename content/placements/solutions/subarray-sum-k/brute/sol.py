import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
k = data[1 + n]

count = 0
for i in range(n):                   # start of the subarray
    s = 0
    for j in range(i, n):            # extend the end one element at a time
        s += a[j]
        if s == k:
            count += 1
print(count)
