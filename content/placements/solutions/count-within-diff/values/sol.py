import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
num = data[1 + n]
d = data[2 + n]

count = 0
for v in range(num - d, num + d + 1):   # every value within distance D of num
    count += a.count(v)                 # how many times it appears in the array
print(count if count > 0 else -1)
