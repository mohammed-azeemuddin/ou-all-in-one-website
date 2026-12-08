import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:n]))   # the N - 1 numbers that remain

# Try 1, 2, 3, ... and scan the list for each one.
for x in range(1, n + 1):
    if x not in a:              # "in" on a list scans it from the start
        print(x)
        break
