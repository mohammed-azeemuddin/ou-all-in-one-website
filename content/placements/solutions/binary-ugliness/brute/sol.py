import sys

data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
cash, A, B = int(data[2]), int(data[3]), int(data[4])
MOD = 10**9 + 7

ones = [i for i, ch in enumerate(s) if ch == '1']    # highest 1 first
zeros = [i for i, ch in enumerate(s) if ch == '0']

one_rank = {i: k for k, i in enumerate(ones)}       # position of each 1 among the ones
zero_rank = {i: k for k, i in enumerate(zeros)}
best = s
# Try every number of swaps w and every number of flips f that we can pay for.
for w in range(min(len(ones), len(zeros)) + 1):
    if w * A > cash:
        break
    most_flips = min(len(ones) - w, (cash - w * A) // B)
    for f in range(most_flips + 1):
        # Build the new string one character at a time.
        bits = []
        for i in range(n):
            if s[i] == '1':
                bits.append('0' if one_rank[i] < w + f else '1')                # clear the top w + f ones
            else:
                bits.append('1' if zero_rank[i] >= len(zeros) - w else '0')     # swapped 1s land on the lowest zeros
        t = ''.join(bits)
        if t < best:                            # same length, so string order = number order
            best = t

value = 0
for ch in best:
    value = (value * 2 + int(ch)) % MOD
print(value)
