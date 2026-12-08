import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
m = data[1 + n]
b = data[2 + n:2 + n + m]

out = []
i = j = 0                            # front of each array
while i < n and j < m:
    if a[i] <= b[j]:                 # take the smaller front element
        out.append(a[i]); i += 1
    else:
        out.append(b[j]); j += 1
out += a[i:] + b[j:]                 # one array is finished: copy the rest of the other
print(*out)
