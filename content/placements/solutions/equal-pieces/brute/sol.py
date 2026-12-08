import sys

s = sys.stdin.read().split()[0]

# How many times each letter appears (only the letters that appear).
count = {}
for ch in s:
    count[ch] = count.get(ch, 0) + 1

# Try every number of pieces k from the largest down; k must divide every count.
for k in range(len(s), 0, -1):
    if all(c % k == 0 for c in count.values()):
        print(k)
        break
