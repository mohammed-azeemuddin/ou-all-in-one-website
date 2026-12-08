import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]
k = data[1 + n]

seen = {0: 1}                        # prefix sum -> how many times it has appeared (empty prefix = 0)
s = 0
count = 0
for x in a:
    s += x
    count += seen.get(s - k, 0)      # earlier prefixes that leave exactly K for this subarray
    seen[s] = seen.get(s, 0) + 1
print(count)
