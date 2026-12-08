import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

odd, even = 0, 1                     # prefix sums seen so far; the empty prefix (0) is even
s = 0
count = 0
for x in a:
    s += x
    if s % 2 != 0:
        count += even                # odd - even = odd
        odd += 1
    else:
        count += odd                 # even - odd = odd
        even += 1
print(count)
