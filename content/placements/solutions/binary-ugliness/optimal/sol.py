import sys

data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
cash, A, B = int(data[2]), int(data[3]), int(data[4])
MOD = 10**9 + 7

ones = [i for i, ch in enumerate(s) if ch == '1']    # highest 1 first
zeros = [i for i, ch in enumerate(s) if ch == '0']

best = s
# For each number of swaps w, spend every coin left over on flips.
for w in range(min(len(ones), len(zeros)) + 1):
    if w * A > cash:
        break
    f = min(len(ones) - w, (cash - w * A) // B)
    bits = list(s)
    for i in ones[:w + f]:                      # clear the top w + f ones
        bits[i] = '0'
    for i in zeros[len(zeros) - w:]:            # swapped 1s land on the lowest zeros
        bits[i] = '1'
    t = ''.join(bits)
    if t < best:                                # same length, so string order = number order
        best = t

value = 0
for ch in best:
    value = (value * 2 + int(ch)) % MOD
print(value)
