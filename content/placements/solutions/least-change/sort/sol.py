import sys

data = list(map(int, sys.stdin.read().split()))
n, c = data[0], data[1]
rem = [p % 5 for p in data[2:2 + n] if p % 5 != 0]

# Each stall paid with notes only adds 5 coins to what we can spend (5 - r back, r not spent).
short = sum(rem) - c                 # coins missing if every stall is paid exactly
k = max(0, (short + 4) // 5)         # stalls that must be paid with notes only

# Give that job to the largest remainders: they return the fewest coins (5 - r).
rem.sort(reverse=True)
print(sum(5 - r for r in rem[:k]))
