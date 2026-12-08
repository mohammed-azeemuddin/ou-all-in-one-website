import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = sorted(data[1:1 + n])

# pairs are (a[0], a[1]), (a[2], a[3]), ...: the first of each pair is its minimum
print(sum(a[0::2]))
