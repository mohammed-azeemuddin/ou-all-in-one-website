import sys

data = sys.stdin.read().split()
n = int(data[0])
a = sorted(map(int, data[1:n]))

# In a full sorted list, index i holds i + 1. The first index that does not is the gap.
missing = n                     # if no gap is found, N itself is missing
for i in range(n - 1):
    if a[i] != i + 1:
        missing = i + 1
        break
print(missing)
