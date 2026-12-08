import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

count = 1                       # the first value is always a record
best = a[0]                     # the largest value seen so far
for x in a[1:]:
    if x > best:                # strictly bigger than everything before it
        count += 1
        best = x
print(count)
