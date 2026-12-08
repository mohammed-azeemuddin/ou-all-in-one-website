L = int(input())
MOD = 10**9 + 7

# one[i]:  rows of length i that end with a 1-metre tile
# ok[i]:   rows that end with a 3 that already has a 1 before it
# need[i]: rows that end with a 3 that still needs a 1 after it
one = [0] * (L + 1)
ok = [0] * (L + 1)
need = [0] * (L + 1)
for i in range(1, L + 1):
    one[i] = 1 if i == 1 else (one[i - 1] + ok[i - 1] + need[i - 1]) % MOD
    if i == 3:
        need[i] = 1                  # a 3 at the very start waits for a 1
    elif i > 3:
        ok[i] = one[i - 3]           # 3 placed right after a 1
        need[i] = ok[i - 3]          # 3 after a happy 3 still needs a 1
print((one[L] + ok[L]) % MOD)        # the row may not end with a waiting 3
