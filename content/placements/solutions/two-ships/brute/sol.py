import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
w = data[1:1 + n]
ca, cb, d = data[1 + n], data[2 + n], data[3 + n]
MOD = 10**9 + 7

def go(i, a, b):
    # Containers 0..i-1 are loaded: ship A has a, ship B has b.
    if i == n:
        return 1 if a <= ca and b <= cb and abs(a - b) < d else 0
    # Container i goes on ship A, or on ship B.
    return (go(i + 1, a + w[i], b) + go(i + 1, a, b + w[i])) % MOD

print(go(0, 0, 0))
