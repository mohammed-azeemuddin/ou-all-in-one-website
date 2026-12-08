import sys

data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
a = data[2:2 + n]
B = 30  # every value is at most 10^9 < 2^30

# ones[b] = how many A values have a 1 in bit b.
ones = [0] * B
for v in a:
    b = 0
    while v:
        if v & 1:
            ones[b] += 1
        v >>= 1
        b += 1

def xor_sum(x):
    # Bit b of x decides which values give a 1 in that bit of the XOR.
    total = 0
    for b in range(B):
        count = (n - ones[b]) if (x >> b) & 1 else ones[b]
        total += count << b
    return total

# Best choice with no limit: set a bit when most values have a 0 there.
unlimited = 0
for b in range(B):
    if n - ones[b] > ones[b]:
        unlimited |= 1 << b

# Candidates: K itself, or K's higher bits, a 0 where K has a 1, and the unlimited choice below.
best = xor_sum(k)
for i in range(B):
    if (k >> i) & 1:
        x = ((k >> (i + 1)) << (i + 1)) | (unlimited & ((1 << i) - 1))
        best = max(best, xor_sum(x))
print(best)
