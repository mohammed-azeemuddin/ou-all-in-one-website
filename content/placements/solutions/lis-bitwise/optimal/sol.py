import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = data[1:1 + n]

# Two neighbours pass the rule exactly when the next one has a higher highest bit.
# level[g] = longest chain so far that ends with a number of bit length g (0 for the value 0).
level = [0] * 32
for x in a:
    g = x.bit_length()
    here = 1 + max(level[:g], default=0)
    if here > level[g]:
        level[g] = here
print(max(level))
