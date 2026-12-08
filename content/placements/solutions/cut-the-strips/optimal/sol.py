import sys

data = list(map(int, sys.stdin.read().split()))
n, k, L = data[0], data[1], data[2]
lengths = data[3:3 + n]

# strips that are an exact multiple of L: m pieces for only m - 1 cuts
exact = sorted(x // L for x in lengths if x % L == 0)
# cuts that give exactly one piece each
pool = sum(x // L for x in lengths if x % L != 0)

total, cuts = 0, k
for m in exact:                  # finish the cheapest exact strips first
    if m - 1 <= cuts:
        cuts -= m - 1
        total += m
    else:
        pool += m - 1            # cannot finish it, but its cuts still give one piece each
print(total + min(cuts, pool))   # spend the cuts that are left
