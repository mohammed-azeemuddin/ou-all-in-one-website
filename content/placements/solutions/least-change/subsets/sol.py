import sys

data = list(map(int, sys.stdin.read().split()))
n, c = data[0], data[1]
rem = [p % 5 for p in data[2:2 + n] if p % 5 != 0]   # stalls that a ₹5 note can't pay exactly
m = len(rem)
need = sum(rem)                                     # coins needed if every such stall is paid exactly

best = None
# Try every set of stalls to pay with notes only (bit i set = stall i gets change).
for mask in range(1 << m):
    change = 0
    coins = c
    for i in range(m):
        if mask >> i & 1:
            change += 5 - rem[i]      # notes only: 5 - r coins come back
            coins += 5 - rem[i]
        else:
            coins -= rem[i]           # pay r coins, no change
    # Collect all the change first, then spend: the plan works if coins never go negative.
    if coins >= 0 and (best is None or change < best):
        best = change

print(best)
