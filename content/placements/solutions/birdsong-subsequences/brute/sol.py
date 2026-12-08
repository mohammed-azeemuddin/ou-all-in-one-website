import sys

data = sys.stdin.read().split()
s, m, g = data[0], int(data[1]), int(data[2])
n = len(s)
MOD = 10**9 + 7
sys.setrecursionlimit(10000)


def count_from(last, picked):
    # note `last` was just recorded as note number `picked`; count every way to finish
    if picked == m:
        return 1
    total = 0
    for p in range(last + 1, n):
        if p - last - 1 > g:          # skipped too many notes
            break
        if s[p] != s[last]:           # two recorded notes in a row must differ
            total = (total + count_from(p, picked + 1)) % MOD
    return total


answer = 0
for i in range(n):                    # try every note as the first recorded one
    answer = (answer + count_from(i, 1)) % MOD
print(answer)
