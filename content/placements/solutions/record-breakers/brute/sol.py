import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

count = 0
for i in range(n):
    # A record must beat every value before it (the first value always counts).
    if i == 0 or a[i] > max(a[:i]):
        count += 1
print(count)
