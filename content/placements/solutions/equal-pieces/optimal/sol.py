import sys
from math import gcd

s = sys.stdin.read().split()[0]

# How many times each letter appears.
count = [0] * 26
for ch in s:
    count[ord(ch) - 97] += 1

# The answer is the GCD of all the counts (gcd(g, 0) = g, so missing letters change nothing).
g = 0
for c in count:
    g = gcd(g, c)
print(g)
