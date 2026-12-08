import sys

data = sys.stdin.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))

# Drop the repeats, then sort from smallest to largest.
values = sorted(set(a))
# The second largest distinct value sits just before the last one.
print(values[-2] if len(values) >= 2 else -1)
