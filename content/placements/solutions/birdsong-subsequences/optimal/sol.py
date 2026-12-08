import sys

data = sys.stdin.read().split()
s, m, g = data[0], int(data[1]), int(data[2])
n = len(s)
MOD = 10**9 + 7
c = [ord(ch) - 97 for ch in s]

# ways[i] = ways to record j notes so that the last one is note i (j = 1 at first)
ways = [1] * n
for _ in range(m - 1):
    nxt = [0] * n
    window = 0                 # sum of ways[p] for p in the allowed window
    letter = [0] * 26          # the same sum, split by the letter at p
    for i in range(n):
        if i >= 1:             # note i - 1 enters the window
            window = (window + ways[i - 1]) % MOD
            letter[c[i - 1]] = (letter[c[i - 1]] + ways[i - 1]) % MOD
        out = i - g - 2        # this note is now too far back
        if out >= 0:
            window = (window - ways[out]) % MOD
            letter[c[out]] = (letter[c[out]] - ways[out]) % MOD
        nxt[i] = (window - letter[c[i]]) % MOD   # skip notes with the same letter
    ways = nxt
print(sum(ways) % MOD)
