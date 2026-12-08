import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
num = data[1 + n]
d = data[2 + n]

count = 0
for x in a:
    if abs(x - num) <= d:            # within distance D of num
        count += 1
print(count if count > 0 else -1)
